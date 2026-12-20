import type { NextRequest } from "next/server";
import { isSameOriginMutation } from "@/lib/auth/mutation";
import { consumeRequestLimit } from "@/lib/security/rate-limit";
import { readBoundedJson } from "@/lib/http/request";
import { reserveVoice } from "@/lib/intelligence/clone/voice";
import { johnVoiceAvailable, requestJohnVoice } from "@/lib/intelligence/clone/john-voice";
import { kellyVoiceAvailable, requestKellyVoice } from "@/lib/intelligence/clone/kelly-voice";
import { chooseVoice } from "@/lib/intelligence/clone/voice-choice";

/**
 * Reads text aloud in the voice the page names (owner rule, 2026-12-20; lib/intelligence/clone/voice-choice.ts):
 * John for Ask, which is also the voice when a request names none, and Kelly for trainings and every other
 * read-aloud. Each voice has its own service. A voice that cannot be produced is refused plainly with the
 * written text kept; a name that is neither is refused with the list of voices. Text is never sent to another
 * voice in place of the one asked for, and never to the hosted voice at PAC_HOSTED_VOICE_URL.
 * It serves the front doors as well (they reach it through their zone rewrite), using the voice key this service
 * already holds; nothing is stored. Unlike /api/ask/voice it does not depend on the clone agents being switched on.
 * Same-origin only, with the same per-visitor limit.
 */
export const runtime = "nodejs";
export const maxDuration = 600;
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export async function POST(request: NextRequest) {
  if (!isSameOriginMutation(request)) return reply({ error: "Please use Ask from its page on this site." }, 403);
  // The shared limit lives in the runtime store; when that store can't be reached, a limit kept in this process
  // applies instead, so a store outage doesn't silence read-aloud.
  let allowed: boolean;
  try { allowed = (await consumeRequestLimit(request, { scope: "ask-voice", limit: 120, windowSeconds: 600 })).allowed; }
  catch (error) {
    console.error("read_aloud_limit_store_unavailable", error instanceof Error ? error.message.slice(0, 120) : "unknown");
    allowed = localLimit(request);
  }
  if (!allowed) return reply({ error: "Please wait a moment before listening again." }, 429);
  const body = await readBoundedJson(request, 16_000);
  if (!body.ok) return reply({ error: body.message }, body.status);
  const input = body.value as { text?: unknown; voice?: unknown };
  const choice = chooseVoice(input?.voice);
  if (!choice.ok) return reply({ error: choice.error }, 400);
  const available = choice.voice === "kelly" ? kellyVoiceAvailable() : johnVoiceAvailable();
  if (!available) {
    console.error("read_aloud_unavailable", { event: "read_aloud_unavailable", voice: choice.voice, error: "voice_not_configured" });
    return reply({ error: "Listening is not available yet. The written text is still here." }, 503);
  }
  if (typeof input?.text !== "string" || !input.text.trim() || input.text.length > 10000) return reply({ error: "Only answers of up to 10,000 characters can be read aloud." }, 400);
  try {
    await reserveVoice("speech", input.text.length).catch(() => true);
    const audio = choice.voice === "kelly" ? await requestKellyVoice(input.text, request.signal) : await requestJohnVoice(input.text, request.signal);
    return new Response(audio, { headers: { "content-type": "application/x-ndjson", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  } catch (error) {
    console.error("read_aloud_voice_failed", { event: "read_aloud_voice_failed", voice: choice.voice, error: error instanceof Error ? error.message.slice(0, 120) : "unknown" });
    return reply({ error: "Listening is not available right now, but the written answer is still here." }, 503);
  }
}

const recent = new Map<string, number[]>();
function localLimit(request: NextRequest) {
  const who = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown", now = Date.now();
  const times = (recent.get(who) ?? []).filter(at => now - at < 600_000);
  if (times.length >= 120) return false;
  times.push(now); recent.set(who, times); if (recent.size > 5000) recent.clear();
  return true;
}
