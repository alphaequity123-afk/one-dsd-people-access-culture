import { beforeEach, describe, expect, it, vi } from "vitest";

const sameOrigin = vi.fn(() => true);
const configured = vi.fn(() => ({ endpoint: "https://x.modal.run/speech", key: "k", secret: "s" }) as { endpoint: string; key: string; secret: string } | null);
const speak = vi.fn(async () => new ReadableStream<Uint8Array>({ start(c) { c.enqueue(new TextEncoder().encode("{\"done\":true}\n")); c.close(); } }));
vi.mock("@/lib/auth/mutation", () => ({ isSameOriginMutation: () => sameOrigin() }));
const limit = vi.fn(async () => ({ allowed: true }));
vi.mock("@/lib/security/rate-limit", () => ({ consumeRequestLimit: () => limit() }));
vi.mock("@/lib/intelligence/clone/voice", () => ({ reserveVoice: async () => true }));
vi.mock("@/lib/intelligence/clone/hosted-voice", () => ({ hostedVoiceConfiguration: () => configured(), requestHostedVoice: () => speak() }));
const johnReady = vi.fn(() => true);
const john = vi.fn(async () => new ReadableStream<Uint8Array>({ start(c) { c.enqueue(new TextEncoder().encode("{\"voice\":\"john\"}\n")); c.close(); } }));
vi.mock("@/lib/intelligence/clone/john-voice", () => ({ johnVoiceAvailable: () => johnReady(), requestJohnVoice: () => john() }));

const post = async (body: unknown) => {
  const { POST } = await import("./route");
  return POST(new Request("https://culture.example/api/ask/read-aloud", { method: "POST", headers: { "content-type": "application/json", origin: "https://front.example" }, body: JSON.stringify(body) }) as never);
};

describe("read-aloud for front doors without a voice key", () => {
  beforeEach(() => { sameOrigin.mockReturnValue(true); configured.mockReturnValue({ endpoint: "https://x.modal.run/speech", key: "k", secret: "s" }); });
  it("streams the voice for an allowed page, without needing the clone agents", async () => {
    const response = await post({ text: "Hello there." });
    expect(response.status).toBe(200);
    expect(await response.text()).toBe("{\"done\":true}\n");
  });
  it("refuses another site and an empty answer, and says so when no voice is set up", async () => {
    sameOrigin.mockReturnValue(false);
    expect((await post({ text: "Hi" })).status).toBe(403);
    sameOrigin.mockReturnValue(true);
    expect((await post({ text: "  " })).status).toBe(400);
    configured.mockReturnValue(null);
    expect((await post({ text: "Hi" })).status).toBe(503);
  });
  it("reads the leadership styles in John's voice only when asked, and Ask keeps its own voice", async () => {
    speak.mockClear(); john.mockClear(); johnReady.mockReturnValue(true);
    const asked = await post({ text: "Hello there.", voice: "john" });
    expect(asked.status).toBe(200);
    expect(await asked.text()).toBe("{\"voice\":\"john\"}\n");
    expect(john).toHaveBeenCalledTimes(1); expect(speak).not.toHaveBeenCalled();
    expect((await post({ text: "Hello there." })).status).toBe(200);
    expect((await post({ text: "Hello there.", voice: "kelly" })).status).toBe(200);
    expect(speak).toHaveBeenCalledTimes(2); expect(john).toHaveBeenCalledTimes(1);
    johnReady.mockReturnValue(false);
    expect((await post({ text: "Hello there.", voice: "john" })).status).toBe(503);
  });
  it("still reads aloud when the shared limit store can't be reached", async () => {
    limit.mockRejectedValueOnce(new Error("store down"));
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await post({ text: "Hello." })).status).toBe(200);
    quiet.mockRestore();
  });
});
