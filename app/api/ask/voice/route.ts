import type { NextRequest } from "next/server";
import { cloneAgentsEnabled } from "@/lib/intelligence/clone/config";
import { paused } from "@/lib/intelligence/orchestrator";
import { isSameOriginMutation } from "@/lib/auth/mutation";
import { consumeRequestLimit } from "@/lib/security/rate-limit";
import { readBoundedJson } from "@/lib/http/request";
import { reserveVoice, voiceStatus } from "@/lib/intelligence/clone/voice";
import { johnVoiceAvailable, requestJohnVoice } from "@/lib/intelligence/clone/john-voice";
import { kellyVoiceAvailable, requestKellyVoice } from "@/lib/intelligence/clone/kelly-voice";
import { chooseVoice } from "@/lib/intelligence/clone/voice-choice";

/**
 * Ask's voice route. One voice for each area (owner rule, 2026-12-20; lib/intelligence/clone/voice-choice.ts):
 * John answers Ask and is the voice when a request names none; Kelly reads trainings and every other read-aloud.
 * A voice that cannot be produced is refused plainly; a name that is neither is refused with the list of voices.
 * Text is never read by another voice in place of the one asked for: not the hosted voice at PAC_HOSTED_VOICE_URL
 * and not the local voice worker.
 */
export const runtime = "nodejs";
export const maxDuration = 600;
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });
export async function GET() {
  if (!cloneAgentsEnabled()) return reply({ error: "Unavailable" }, 404);
  // "speech" is Ask's own voice, John. It no longer reports the hosted voice or the local worker.
  return reply({ ...voiceStatus(), speech: johnVoiceAvailable(), johnSpeech: johnVoiceAvailable(), kellySpeech: kellyVoiceAvailable(), paused: await paused() });
}
export async function POST(request: NextRequest) {
  if (!cloneAgentsEnabled()) return reply({ error: "Unavailable" }, 404);
  if (!isSameOriginMutation(request)) return reply({ error: "Please use Ask from its page on this site." }, 403);
  if (await paused()) return reply({ error: "Ask is paused for now." }, 503);
  let allowed: boolean;
  try { allowed = (await consumeRequestLimit(request, { scope: "ask-voice", limit: 120, windowSeconds: 600 })).allowed; }
  catch { return reply({ error: "Listening is not available right now, but the written answer is still here." }, 503); }
  if (!allowed) return reply({ error: "Please wait a moment before listening again." }, 429);
  const body = await readBoundedJson(request, 16_000);
  if (!body.ok) return reply({ error: body.message }, body.status);
  const input = body.value as { text?: unknown; voice?: unknown };
  if (typeof input?.text !== "string" || !input.text.trim() || input.text.length > 10000) return reply({ error: "Only answers of up to 10,000 characters can be read aloud." }, 400);
  const choice = chooseVoice(input.voice);
  if (!choice.ok) return reply({ error: choice.error }, 400);
  const available = choice.voice === "kelly" ? kellyVoiceAvailable() : johnVoiceAvailable();
  if (!available) {
    console.error("ask_voice_unavailable", { event: "ask_voice_unavailable", voice: choice.voice, error: "voice_not_configured" });
    return reply({ error: "Listening is not available yet. The written answer is still here." }, 503);
  }
  try {
    if (!(await reserveVoice("speech", input.text.length))) return reply({ error: "Listening has reached its limit for now. You can keep reading the written answers." }, 429);
    const audio = choice.voice === "kelly" ? await requestKellyVoice(input.text, request.signal) : await requestJohnVoice(input.text, request.signal);
    if (await paused()) { await audio.cancel(); return reply({ error: "Ask was paused." }, 503); }
    return new Response(audio, { headers: { "content-type": "application/x-ndjson", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
  } catch (error) {
    console.error("ask_voice_failed", { event: "ask_voice_failed", voice: choice.voice, error: error instanceof Error ? error.message.slice(0, 120) : "unknown" });
    return reply({ error: "Listening is not available right now, but the written answer is still here." }, 503);
  }
}
