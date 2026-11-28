import "server-only";

import { createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";
import type { NextRequest } from "next/server";
import { getStore, type RateLimitDecision } from "@/lib/intelligence/memory/store";
import { assertRuntimeRateLimitRequest } from "@/lib/trust/work-object-contract";

let localSecret: Buffer | undefined;

function configuredSecret(): Buffer {
  const configured = process.env.PAC_RATE_LIMIT_SECRET?.trim();
  if (configured) {
    const value = Buffer.from(configured, "utf8");
    if ((process.env.NODE_ENV === "production" || process.env.VERCEL === "1") && value.byteLength < 32) {
      throw new Error("PAC_RATE_LIMIT_SECRET must be at least 32 bytes when deployed.");
    }
    return value;
  }
  if (process.env.NODE_ENV === "production" || process.env.VERCEL === "1") {
    throw new Error("PAC_RATE_LIMIT_SECRET is required for deployed request limits.");
  }
  localSecret ??= randomBytes(32);
  return localSecret;
}

function trustedNetworkSubject(request: NextRequest): string {
  if (process.env.PAC_TRUSTED_PROXY === "railway") {
    // Explicitly configured for Railway public HTTP ingress only (no TCP
    // exposure or untrusted private-network proxy). Railway documents
    // X-Real-IP as the client remote address; never use a client-selected XFF.
    // https://docs.railway.com/networking/public-networking/specs-and-limits
    if (!process.env.RAILWAY_DEPLOYMENT_ID) throw new Error("Railway request limits require a Railway deployment.");
    const address = request.headers.get("x-real-ip");
    if (!address || address.length > 45 || !isIP(address)) {
      throw new Error("Railway request limits require a valid edge client address.");
    }
    // URL serialization canonicalizes alternate IPv6 spellings before hashing.
    return isIP(address) === 6 ? new URL(`http://[${address}]/`).hostname : address;
  }
  if (process.env.RAILWAY_DEPLOYMENT_ID) throw new Error("Railway request limits require explicit trusted proxy configuration.");
  // Cloud Run sets K_SERVICE. Which forwarded address can be trusted there depends on whether a load
  // balancer sits in front of the service, and that has to be confirmed on the real deployment before
  // it is relied on. Until a Google mode is written from that confirmation, refuse: falling through
  // would file every visitor under one shared identity, so one person reaching a limit would throttle
  // everyone, and nothing would report it.
  if (process.env.K_SERVICE) {
    // "google-private" is for testing while only the owner can reach the service (Google sign-in or
    // internal access): every request then counts as that one person. It must be replaced with a real
    // per-visitor address before anyone else is let in.
    if (process.env.PAC_TRUSTED_PROXY === "google-private") return "google-private-owner";
    throw new Error("Cloud Run request limits require explicit trusted proxy configuration.");
  }
  if (process.env.VERCEL === "1") {
    const forwarded = request.headers.get("x-forwarded-for")?.split(",", 1)[0]?.trim();
    if (forwarded && forwarded.length <= 64 && /^[0-9a-f:.]+$/i.test(forwarded)) return forwarded;
  }
  return "unidentified-local-request";
}

export function requestLimitSubjectHash(request: NextRequest, scope: string): string {
  return createHmac("sha256", configuredSecret())
    .update(`pac-rate-limit-v1\0${scope}\0${trustedNetworkSubject(request)}`)
    .digest("hex");
}

export async function consumeRequestLimit(
  request: NextRequest,
  options: { scope: string; limit: number; windowSeconds: number },
): Promise<RateLimitDecision> {
  const hashedSubject = requestLimitSubjectHash(request, options.scope);
  assertRuntimeRateLimitRequest(
    options.scope,
    hashedSubject,
    options.limit,
    options.windowSeconds,
  );
  return getStore().consumeRateLimit(
    options.scope,
    hashedSubject,
    options.limit,
    options.windowSeconds,
  );
}

/**
 * Throttle a targeted account or one-time code without ever persisting its raw
 * value. Callers should pass a bounded canonical account identifier or the
 * exact bounded invitation token; only the HMAC reaches the store.
 */
export async function consumePseudonymousLimit(
  subject: string,
  options: { scope: string; limit: number; windowSeconds: number },
): Promise<RateLimitDecision> {
  if (!subject || Buffer.byteLength(subject, "utf8") > 512 || subject.includes("\0")) {
    throw new Error("Invalid rate-limit subject.");
  }
  const hashedSubject = createHmac("sha256", configuredSecret())
    .update("pac-rate-limit-v2\0" + options.scope + "\0account_or_token\0" + subject)
    .digest("hex");
  assertRuntimeRateLimitRequest(
    options.scope,
    hashedSubject,
    options.limit,
    options.windowSeconds,
  );
  return getStore().consumeRateLimit(
    options.scope,
    hashedSubject,
    options.limit,
    options.windowSeconds,
  );
}

export function rateLimitHeaders(decision: RateLimitDecision): Record<string, string> {
  const retryAfter = Math.max(1, Math.ceil((Date.parse(decision.resetAt) - Date.now()) / 1000));
  return {
    "cache-control": "no-store",
    "retry-after": String(retryAfter),
    "x-ratelimit-remaining": String(decision.remaining),
    "x-ratelimit-reset": decision.resetAt,
  };
}
