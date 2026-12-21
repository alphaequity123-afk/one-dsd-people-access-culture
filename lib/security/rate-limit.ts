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

/** The front doors send the reader's address in this header (PAC_TRUSTED_PROXY=google-front-door). */
export const READER_ADDRESS_HEADER = "x-pac-reader-address";

/** URL serialization canonicalizes alternate IPv6 spellings before hashing. */
function canonicalAddress(address: string | null): string | null {
  if (!address || address.length > 45) return null;
  const kind = isIP(address);
  if (!kind) return null;
  return kind === 6 ? new URL(`http://[${address}]/`).hostname : address;
}

/**
 * The service account that called this service, read from the identity token Cloud Run has already
 * checked. Cloud Run passes X-Serverless-Authorization on with the signature removed, so the token is
 * proof only on a service that requires sign-in (no public invoker); the mode below is documented so.
 * https://cloud.google.com/run/docs/authenticating/service-to-service
 */
function callingServiceIdentities(request: NextRequest): string[] {
  const token = /^Bearer ([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)\.[A-Za-z0-9_-]*$/.exec(request.headers.get("x-serverless-authorization") ?? "");
  if (!token || token[2].length > 4096) return [];
  try {
    const claims = JSON.parse(Buffer.from(token[2], "base64url").toString("utf8")) as Record<string, unknown>;
    if (claims.iss !== "https://accounts.google.com" && claims.iss !== "accounts.google.com") return [];
    return [claims.email_verified === true ? claims.email : undefined, claims.sub]
      .filter((value): value is string => typeof value === "string" && value.length > 0 && value.length <= 320)
      .map(value => value.toLowerCase());
  } catch {
    return [];
  }
}

function trustedNetworkSubject(request: NextRequest): string {
  if (process.env.PAC_TRUSTED_PROXY === "railway") {
    // Explicitly configured for Railway public HTTP ingress only (no TCP
    // exposure or untrusted private-network proxy). Railway documents
    // X-Real-IP as the client remote address; never use a client-selected XFF.
    // https://docs.railway.com/networking/public-networking/specs-and-limits
    if (!process.env.RAILWAY_DEPLOYMENT_ID) throw new Error("Railway request limits require a Railway deployment.");
    const address = canonicalAddress(request.headers.get("x-real-ip"));
    if (!address) throw new Error("Railway request limits require a valid edge client address.");
    return address;
  }
  if (process.env.PAC_TRUSTED_PROXY === "google-front-door") {
    // Opt-in for the Google Cloud Run copy of this application. Its meaning:
    //   - this service requires sign-in and only the two front-door services may call it (Cloud Run IAM);
    //   - a front door forwards the reader's request and states the reader's address in
    //     X-Pac-Reader-Address, taken from its own position behind Google's front end, after removing
    //     any value the reader sent under that name;
    //   - PAC_FRONT_DOOR_IDENTITIES lists the front doors' service account (email or numeric ID).
    // X-Forwarded-For is not used. By the time a forwarded request arrives here it holds whatever the
    // reader sent, then entries added in front of the front door (which differ with a load balancer or
    // sign-in proxy), then the front door's own outbound address. Google's Cloud Run pages do not fix
    // which entry is the reader's for that chain, so no position in it is taken on trust.
    if (!process.env.K_SERVICE) throw new Error("Google front-door request limits require a Cloud Run service.");
    const allowed = (process.env.PAC_FRONT_DOOR_IDENTITIES ?? "").split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
    if (!allowed.length) throw new Error("Google front-door request limits require PAC_FRONT_DOOR_IDENTITIES.");
    if (!callingServiceIdentities(request).some(identity => allowed.includes(identity))) {
      throw new Error("Google front-door request limits require a request from a listed front-door service.");
    }
    const address = canonicalAddress(request.headers.get(READER_ADDRESS_HEADER));
    if (!address) throw new Error("Google front-door request limits require a valid reader address from the front door.");
    return address;
  }
  if (process.env.RAILWAY_DEPLOYMENT_ID) throw new Error("Railway request limits require explicit trusted proxy configuration.");
  // Cloud Run sets K_SERVICE. Without the opt-in above, refuse: falling through would file every
  // visitor under one shared identity, so one person reaching a limit would throttle everyone.
  // The refusal is logged by the callers below, so it is never silent.
  if (process.env.K_SERVICE) throw new Error("Cloud Run request limits require explicit trusted proxy configuration.");
  if (process.env.VERCEL === "1") {
    const forwarded = request.headers.get("x-forwarded-for")?.split(",", 1)[0]?.trim();
    if (forwarded && forwarded.length <= 64 && /^[0-9a-f:.]+$/i.test(forwarded)) return forwarded;
  }
  return "unidentified-local-request";
}

/**
 * One line for every request limit that could not be applied, whatever the calling route then does.
 * It carries the limit's scope and the reason only: never a network address, an account or a question.
 */
export function logRequestLimitFailure(scope: string, error: unknown): void {
  const message = error instanceof Error ? `${error.name}: ${error.message}` : "unknown";
  console.error("request_limit_unavailable", {
    event: "request_limit_unavailable",
    scope,
    // A database or network error can quote an address; none is written to the log.
    error: message.replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b|(?:[0-9a-f]{0,4}:){2,7}[0-9a-f]{0,4}/gi, "[address]").slice(0, 300),
  });
}

function subjectHash(request: NextRequest, scope: string): string {
  return createHmac("sha256", configuredSecret())
    .update(`pac-rate-limit-v1\0${scope}\0${trustedNetworkSubject(request)}`)
    .digest("hex");
}

export function requestLimitSubjectHash(request: NextRequest, scope: string): string {
  try {
    return subjectHash(request, scope);
  } catch (error) {
    logRequestLimitFailure(scope, error);
    throw error;
  }
}

export async function consumeRequestLimit(
  request: NextRequest,
  options: { scope: string; limit: number; windowSeconds: number },
): Promise<RateLimitDecision> {
  try {
    const hashedSubject = subjectHash(request, options.scope);
    assertRuntimeRateLimitRequest(
      options.scope,
      hashedSubject,
      options.limit,
      options.windowSeconds,
    );
    return await getStore().consumeRateLimit(
      options.scope,
      hashedSubject,
      options.limit,
      options.windowSeconds,
    );
  } catch (error) {
    logRequestLimitFailure(options.scope, error);
    throw error;
  }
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
  try {
    const hashedSubject = createHmac("sha256", configuredSecret())
      .update("pac-rate-limit-v2\0" + options.scope + "\0account_or_token\0" + subject)
      .digest("hex");
    assertRuntimeRateLimitRequest(
      options.scope,
      hashedSubject,
      options.limit,
      options.windowSeconds,
    );
    return await getStore().consumeRateLimit(
      options.scope,
      hashedSubject,
      options.limit,
      options.windowSeconds,
    );
  } catch (error) {
    logRequestLimitFailure(options.scope, error);
    throw error;
  }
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
