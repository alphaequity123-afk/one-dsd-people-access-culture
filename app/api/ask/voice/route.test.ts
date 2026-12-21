import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/intelligence/clone/config", () => ({ cloneAgentsEnabled: () => true }));
vi.mock("@/lib/intelligence/orchestrator", () => ({ paused: async () => false }));
vi.mock("@/lib/auth/mutation", () => ({ isSameOriginMutation: () => true }));
vi.mock("@/lib/security/rate-limit", () => ({ consumeRequestLimit: async () => ({ allowed: true }) }));
vi.mock("@/lib/intelligence/clone/voice", () => ({ reserveVoice: async () => true, voiceStatus: () => ({ transcription: true, speech: true, voice: "Approved program voice" }) }));
// Neither the hosted voice nor the local worker is a named voice. Nothing may be sent to either.
const hosted = vi.fn();
const queued = vi.fn();
vi.mock("@/lib/intelligence/clone/hosted-voice", () => ({ hostedVoiceConfiguration: () => ({ endpoint: "https://x.modal.run/speech", key: "k", secret: "s" }), hostedVoiceSelected: () => true, requestHostedVoice: hosted }));
vi.mock("@/lib/intelligence/clone/voice-queue", () => ({ queueVoice: queued, voiceWorkerReady: () => true }));
const stream = (voice: string) => new ReadableStream<Uint8Array>({ start(c) { c.enqueue(new TextEncoder().encode(`{"voice":"${voice}"}\n`)); c.close(); } });
const johnReady = vi.fn(() => true);
const john = vi.fn(async () => stream("john"));
vi.mock("@/lib/intelligence/clone/john-voice", () => ({ johnVoiceAvailable: () => johnReady(), requestJohnVoice: () => john() }));
const kellyReady = vi.fn(() => true);
const kelly = vi.fn(async () => stream("kelly"));
vi.mock("@/lib/intelligence/clone/kelly-voice", () => ({ kellyVoiceAvailable: () => kellyReady(), requestKellyVoice: () => kelly() }));

import { GET, POST } from "./route";

const post = (body: unknown) => POST(new Request("https://culture.example/api/ask/voice", { method: "POST", headers: { "content-type": "application/json", origin: "https://culture.example" }, body: JSON.stringify(body) }) as never);

beforeEach(() => {
  johnReady.mockReturnValue(true); kellyReady.mockReturnValue(true);
  john.mockClear(); kelly.mockClear(); hosted.mockClear(); queued.mockClear();
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

describe("Ask voice: one voice for each area (owner rule, 2026-12-20)", () => {
  it("answers Ask in John's voice, named or not", async () => {
    for (const body of [{ text: "Hello there." }, { text: "Hello there.", voice: "john" }]) {
      const response = await post(body);
      expect(response.status).toBe(200);
      expect(await response.text()).toBe("{\"voice\":\"john\"}\n");
    }
    expect(john).toHaveBeenCalledTimes(2);
    expect(kelly).not.toHaveBeenCalled(); expect(hosted).not.toHaveBeenCalled(); expect(queued).not.toHaveBeenCalled();
  });

  it("reads in Kelly's voice only from Kelly's own service", async () => {
    const response = await post({ text: "A lesson passage.", voice: "kelly" });
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("{\"voice\":\"kelly\"}\n");
    expect(john).not.toHaveBeenCalled(); expect(hosted).not.toHaveBeenCalled(); expect(queued).not.toHaveBeenCalled();
  });

  it("refuses plainly when the voice cannot be produced, with the hosted voice and local worker both ready", async () => {
    kellyReady.mockReturnValue(false);
    const noKelly = await post({ text: "A lesson passage.", voice: "kelly" });
    expect(noKelly.status).toBe(503);
    expect(await noKelly.json()).toEqual({ error: "Listening is not available yet. The written answer is still here." });
    johnReady.mockReturnValue(false);
    expect((await post({ text: "Hello there." })).status).toBe(503);
    expect(john).not.toHaveBeenCalled(); expect(kelly).not.toHaveBeenCalled(); expect(hosted).not.toHaveBeenCalled(); expect(queued).not.toHaveBeenCalled();
  });

  it("refuses any other voice name with the list of voices", async () => {
    for (const voice of ["geffen", "owner", "unknown", ""]) {
      const response = await post({ text: "Hello there.", voice });
      expect(response.status).toBe(400);
      expect(await response.json()).toEqual({ error: "That voice is not available here. The available voices are John and Kelly." });
    }
    expect(john).not.toHaveBeenCalled(); expect(kelly).not.toHaveBeenCalled(); expect(hosted).not.toHaveBeenCalled(); expect(queued).not.toHaveBeenCalled();
  });

  it("reports John's availability as Ask's speech, not the hosted voice's", async () => {
    johnReady.mockReturnValue(false);
    expect(await (await GET()).json()).toMatchObject({ speech: false, johnSpeech: false, kellySpeech: true });
    johnReady.mockReturnValue(true); kellyReady.mockReturnValue(false);
    expect(await (await GET()).json()).toMatchObject({ speech: true, johnSpeech: true, kellySpeech: false });
  });
});
