import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

afterEach(() => vi.restoreAllMocks());

const sameOrigin = vi.fn(() => true);
vi.mock("@/lib/auth/mutation", () => ({ isSameOriginMutation: () => sameOrigin() }));
const limit = vi.fn(async () => ({ allowed: true }));
vi.mock("@/lib/security/rate-limit", () => ({ consumeRequestLimit: () => limit() }));
vi.mock("@/lib/intelligence/clone/voice", () => ({ reserveVoice: async () => true }));
// The hosted voice at PAC_HOSTED_VOICE_URL is not a named voice. Nothing may be sent to it.
const hosted = vi.fn(async () => new ReadableStream<Uint8Array>({ start(c) { c.enqueue(new TextEncoder().encode("{\"voice\":\"hosted\"}\n")); c.close(); } }));
vi.mock("@/lib/intelligence/clone/hosted-voice", () => ({ hostedVoiceConfiguration: () => ({ endpoint: "https://x.modal.run/speech", key: "k", secret: "s" }), requestHostedVoice: () => hosted() }));
const stream = (voice: string) => new ReadableStream<Uint8Array>({ start(c) { c.enqueue(new TextEncoder().encode(`{"voice":"${voice}"}\n`)); c.close(); } });
const johnReady = vi.fn(() => true);
const john = vi.fn(async () => stream("john"));
vi.mock("@/lib/intelligence/clone/john-voice", () => ({ johnVoiceAvailable: () => johnReady(), requestJohnVoice: () => john() }));
const kellyReady = vi.fn(() => true);
const kelly = vi.fn(async () => stream("kelly"));
vi.mock("@/lib/intelligence/clone/kelly-voice", () => ({ kellyVoiceAvailable: () => kellyReady(), requestKellyVoice: () => kelly() }));

const post = async (body: unknown) => {
  const { POST } = await import("./route");
  return POST(new Request("https://culture.example/api/ask/read-aloud", { method: "POST", headers: { "content-type": "application/json", origin: "https://front.example" }, body: JSON.stringify(body) }) as never);
};

const UNAVAILABLE = "Listening is not available yet. The written text is still here.";

describe("read-aloud: one voice for each area (owner rule, 2026-12-20)", () => {
  beforeEach(() => {
    sameOrigin.mockReturnValue(true); johnReady.mockReturnValue(true); kellyReady.mockReturnValue(true);
    john.mockClear(); kelly.mockClear(); hosted.mockClear();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("reads Ask in John's voice, named or not, without needing the clone agents", async () => {
    for (const body of [{ text: "Hello there." }, { text: "Hello there.", voice: "john" }, { text: "Hello there.", voice: " John " }]) {
      const response = await post(body);
      expect(response.status).toBe(200);
      expect(await response.text()).toBe("{\"voice\":\"john\"}\n");
    }
    expect(john).toHaveBeenCalledTimes(3); expect(kelly).not.toHaveBeenCalled(); expect(hosted).not.toHaveBeenCalled();
  });

  it("reads in Kelly's voice only from Kelly's own service", async () => {
    const response = await post({ text: "Hello there.", voice: "kelly" });
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("{\"voice\":\"kelly\"}\n");
    expect(kelly).toHaveBeenCalledTimes(1); expect(john).not.toHaveBeenCalled(); expect(hosted).not.toHaveBeenCalled();
  });

  it("refuses plainly when the voice asked for cannot be produced, and never reads it in another voice", async () => {
    kellyReady.mockReturnValue(false);
    const noKelly = await post({ text: "Hello there.", voice: "kelly" });
    expect(noKelly.status).toBe(503);
    expect(await noKelly.json()).toEqual({ error: UNAVAILABLE });
    johnReady.mockReturnValue(false); kellyReady.mockReturnValue(true);
    const noJohn = await post({ text: "Hello there.", voice: "john" });
    expect(noJohn.status).toBe(503);
    expect(await noJohn.json()).toEqual({ error: UNAVAILABLE });
    expect((await post({ text: "Hello there." })).status).toBe(503);
    expect(john).not.toHaveBeenCalled(); expect(kelly).not.toHaveBeenCalled(); expect(hosted).not.toHaveBeenCalled();
  });

  it("refuses any other voice name with the list of voices", async () => {
    for (const voice of ["geffen", "owner", "narrator", "hosted", "", 7, true, ["john"], { name: "john" }]) {
      const response = await post({ text: "Hello there.", voice });
      expect(response.status).toBe(400);
      expect(await response.json()).toEqual({ error: "That voice is not available here. The available voices are John and Kelly." });
    }
    expect(john).not.toHaveBeenCalled(); expect(kelly).not.toHaveBeenCalled(); expect(hosted).not.toHaveBeenCalled();
  });

  it("says so when a voice service fails, without trying another", async () => {
    kelly.mockRejectedValueOnce(new Error("kelly_voice_unavailable"));
    const response = await post({ text: "Hello there.", voice: "kelly" });
    expect(response.status).toBe(503);
    expect(john).not.toHaveBeenCalled(); expect(hosted).not.toHaveBeenCalled();
  });

  it("refuses another site and an empty answer", async () => {
    sameOrigin.mockReturnValue(false);
    expect((await post({ text: "Hi" })).status).toBe(403);
    sameOrigin.mockReturnValue(true);
    expect((await post({ text: "  " })).status).toBe(400);
  });

  it("still reads aloud when the shared limit store can't be reached", async () => {
    limit.mockRejectedValueOnce(new Error("store down"));
    expect((await post({ text: "Hello." })).status).toBe(200);
  });
});
