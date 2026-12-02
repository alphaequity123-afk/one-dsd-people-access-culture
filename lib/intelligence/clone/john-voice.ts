import "server-only";

import { hostedVoiceConfiguration, postToModal, voiceEventsToLines } from "./hosted-voice";

/**
 * John (C4), the read-aloud voice for the 16 leadership styles (owner, 2026-12-02). A sibling of the hosted voice
 * Ask uses, reached the same way: the same Modal key this service already holds (as the overview voices are), and
 * only the address differs. Nothing changes for any caller that does not ask for John.
 */
const JOHN_VOICE_URL = "https://alphaequity123-afk--one-dsd-john-live-voice-johnvoice-web.us-east.modal.run/speech";

function johnConfiguration() {
  const hosted = hostedVoiceConfiguration();
  if (!hosted) return null;
  try {
    const url = new URL(process.env.PAC_JOHN_VOICE_URL?.trim() || JOHN_VOICE_URL);
    if (url.protocol !== "https:" || !url.hostname.endsWith(".modal.run") ||
      url.port || url.username || url.password || url.search || url.hash) return null;
    return { endpoint: url, key: hosted.key, secret: hosted.secret };
  } catch {
    return null;
  }
}

export function johnVoiceAvailable() {
  return Boolean(johnConfiguration());
}

export async function requestJohnVoice(text: string, signal: AbortSignal): Promise<ReadableStream<Uint8Array>> {
  const configuration = johnConfiguration();
  if (!configuration) throw new Error("john_voice_not_configured");
  const response = await postToModal(
    configuration.endpoint,
    { "Modal-Key": configuration.key, "Modal-Secret": configuration.secret },
    JSON.stringify({ text }),
    AbortSignal.any([signal, AbortSignal.timeout(580_000)]),
  );
  if (!response?.ok || !response.body || !response.headers.get("content-type")?.startsWith("text/event-stream")) {
    await response?.body?.cancel();
    throw new Error("john_voice_unavailable");
  }
  return response.body.pipeThrough(voiceEventsToLines());
}
