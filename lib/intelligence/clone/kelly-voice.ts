import "server-only";

import { hostedVoiceConfiguration, postToModal, voiceEventsToLines } from "./hosted-voice";

/**
 * Kelly (C3), the read-aloud voice for trainings and every read-aloud outside Ask (owner, 2026-12-20).
 * She has her own voice service (cloud/voice/kelly_live_app.py), the same one the front doors use. It is
 * reached the way John's is: the Modal key this service already holds, and only the address differs.
 * PAC_KELLY_VOICE_URL names another address for it. Kelly's text is never sent to any other voice service.
 */
const KELLY_VOICE_URL = "https://alphaequity123-afk--one-dsd-kelly-live-voice-kellyvoice-web.modal.run/speech";

function kellyConfiguration() {
  const hosted = hostedVoiceConfiguration();
  if (!hosted) return null;
  try {
    const url = new URL(process.env.PAC_KELLY_VOICE_URL?.trim() || KELLY_VOICE_URL);
    if (url.protocol !== "https:" || !url.hostname.endsWith(".modal.run") ||
      url.port || url.username || url.password || url.search || url.hash) return null;
    return { endpoint: url, key: hosted.key, secret: hosted.secret };
  } catch {
    return null;
  }
}

export function kellyVoiceAvailable() {
  return Boolean(kellyConfiguration());
}

export async function requestKellyVoice(text: string, signal: AbortSignal): Promise<ReadableStream<Uint8Array>> {
  const configuration = kellyConfiguration();
  if (!configuration) throw new Error("kelly_voice_not_configured");
  const response = await postToModal(
    configuration.endpoint,
    { "Modal-Key": configuration.key, "Modal-Secret": configuration.secret },
    JSON.stringify({ text }),
    AbortSignal.any([signal, AbortSignal.timeout(580_000)]),
  );
  if (!response?.ok || !response.body || !response.headers.get("content-type")?.startsWith("text/event-stream")) {
    await response?.body?.cancel();
    throw new Error("kelly_voice_unavailable");
  }
  return response.body.pipeThrough(voiceEventsToLines());
}
