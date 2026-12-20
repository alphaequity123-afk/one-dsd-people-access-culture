import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { kellyVoiceAvailable, requestKellyVoice } from "./kelly-voice";
import { chooseVoice } from "./voice-choice";

const KELLY = "https://alphaequity123-afk--one-dsd-kelly-live-voice-kellyvoice-web.modal.run/speech";
const sse = () => new Response("data: {\"done\":true}\n\n", { headers: { "content-type": "text/event-stream" } });

beforeEach(() => {
  vi.stubEnv("PAC_HOSTED_VOICE_URL", "https://someone--approved-voice.modal.run/speech");
  vi.stubEnv("PAC_HOSTED_VOICE_KEY", "key");
  vi.stubEnv("PAC_HOSTED_VOICE_SECRET", "secret");
  vi.stubEnv("PAC_KELLY_VOICE_URL", "");
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("Kelly's voice service", () => {
  it("sends the text to Kelly's own address, never to the hosted voice address", async () => {
    const send = vi.fn(async (address: URL | string) => (address ? sse() : sse()));
    vi.stubGlobal("fetch", send);
    expect(kellyVoiceAvailable()).toBe(true);
    const audio = await requestKellyVoice("A lesson passage.", new AbortController().signal);
    expect(await new Response(audio).text()).toBe("{\"done\":true}\n");
    expect(send).toHaveBeenCalledTimes(1);
    expect(String(send.mock.calls[0][0])).toBe(KELLY);
  });

  it("uses PAC_KELLY_VOICE_URL when it names another Modal address", async () => {
    vi.stubEnv("PAC_KELLY_VOICE_URL", "https://someone--kelly-two.modal.run/speech");
    const send = vi.fn(async (address: URL | string) => (address ? sse() : sse()));
    vi.stubGlobal("fetch", send);
    await requestKellyVoice("A lesson passage.", new AbortController().signal);
    expect(String(send.mock.calls[0][0])).toBe("https://someone--kelly-two.modal.run/speech");
  });

  it("is unavailable, rather than replaced, without the voice key or with an address that is not a voice service", async () => {
    vi.stubEnv("PAC_KELLY_VOICE_URL", "https://voice.example/speech");
    expect(kellyVoiceAvailable()).toBe(false);
    await expect(requestKellyVoice("Text.", new AbortController().signal)).rejects.toThrow("kelly_voice_not_configured");
    vi.stubEnv("PAC_KELLY_VOICE_URL", "");
    vi.stubEnv("PAC_HOSTED_VOICE_KEY", "");
    expect(kellyVoiceAvailable()).toBe(false);
  });

  it("fails plainly when the service does not answer with audio", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("no", { status: 500 })));
    await expect(requestKellyVoice("Text.", new AbortController().signal)).rejects.toThrow("kelly_voice_unavailable");
  });
});

describe("choosing a voice", () => {
  it("gives Ask to John when no voice is named, and accepts only John and Kelly by name", () => {
    expect(chooseVoice(undefined)).toEqual({ ok: true, voice: "john" });
    expect(chooseVoice(null)).toEqual({ ok: true, voice: "john" });
    expect(chooseVoice("john")).toEqual({ ok: true, voice: "john" });
    expect(chooseVoice("Kelly")).toEqual({ ok: true, voice: "kelly" });
    for (const other of ["geffen", "owner", "", "john,kelly", 1, {}]) expect(chooseVoice(other)).toMatchObject({ ok: false });
  });
});
