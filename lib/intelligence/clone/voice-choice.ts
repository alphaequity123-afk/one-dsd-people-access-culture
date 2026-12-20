/**
 * One voice for each area (owner, 2026-12-20; AGENTS.md):
 *   - John answers Ask: written answers read aloud and spoken conversation.
 *   - Kelly reads trainings and every other read-aloud.
 *   - Gary Banks, the program owner, reads the cultural briefs from his own approved recordings only.
 *     Those are recordings, so no voice service here can produce his voice and none may stand in for it.
 *
 * The Ask voice routes read in the voice they were asked for, or say plainly that they cannot.
 * A voice that is not named here is refused; it is never read by another voice.
 */
export const LIVE_VOICES = ["john", "kelly"] as const;
export type LiveVoice = (typeof LIVE_VOICES)[number];

export type VoiceChoice = { ok: true; voice: LiveVoice } | { ok: false; error: string };

export const UNKNOWN_VOICE_MESSAGE = "That voice is not available here. The available voices are John and Kelly.";

/** Reads the `voice` field of an Ask voice request. Ask is John's area, so a request that names no voice is John's. */
export function chooseVoice(requested: unknown): VoiceChoice {
  if (requested === undefined || requested === null) return { ok: true, voice: "john" };
  const name = typeof requested === "string" ? requested.trim().toLowerCase() : "";
  return (LIVE_VOICES as readonly string[]).includes(name) ? { ok: true, voice: name as LiveVoice } : { ok: false, error: UNKNOWN_VOICE_MESSAGE };
}
