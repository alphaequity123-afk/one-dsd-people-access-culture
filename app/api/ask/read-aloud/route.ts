import type { NextRequest } from "next/server";
import { isSameOriginMutation } from "@/lib/auth/mutation";
import { consumeRequestLimit } from "@/lib/security/rate-limit";
import { readBoundedJson } from "@/lib/http/request";
import { reserveVoice } from "@/lib/intelligence/clone/voice";
import { hostedVoiceConfiguration, requestHostedVoice } from "@/lib/intelligence/clone/hosted-voice";

/**
 * Reads a written Ask answer aloud in the approved Kelly voice (owner, 2026-12-01). It serves the front doors that
 * have no voice key of their own (the Railway sites reach it through their zone rewrite), using the hosted voice
 * key this service already holds; nothing is copied to another service and nothing is stored. Unlike /api/ask/voice
 * it does not depend on the clone agents being switched on. Same-origin only, with the same per-visitor limit.
 */
export const runtime = "nodejs";
export const maxDuration = 600;
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export async function POST(request: NextRequest) {
  if (!isSameOriginMutation(request)) return reply({ error: "Please use Ask from its page on this site." }, 403);
  if (!hostedVoiceConfiguration()) return reply({ error: "Listening is not available yet. The written answer is still here." }, 503);
  let allowed: boolean;
  try { allowed = (await consumeRequestLimit(request, { scope: "ask-voice", limit: 120, windowSeconds: 600 })).allowed; }
  catch { return reply({ error: "Listening is not available right now, but the written answer is still here." }, 503); }
  if (!allowed) return reply({ error: "Please wait a moment before listening again." }, 429);
  const body = await readBoundedJson(request, 16_000);
  if (!body.ok) return reply({ error: body.message }, body.status);
  const input = body.value as { text?: unknown };
  if (typeof input?.text !== "string" || !input.text.trim() || input.text.length > 10000) return reply({ error: "Only answers of up to 10,000 characters can be read aloud." }, 400);
  try {
    await reserveVoice("speech", input.text.length).catch(() => true);
    const audio = await requestHostedVoice(input.text, request.signal);
    return new Response(audio, { headers: { "content-type": "application/x-ndjson", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  } catch { return reply({ error: "Listening is not available right now, but the written answer is still here." }, 503); }
}
