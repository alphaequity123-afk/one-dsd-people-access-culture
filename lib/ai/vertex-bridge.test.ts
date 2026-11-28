import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { OpenAIAdapter } from "@/lib/intelligence/providers/openai";
import { writeFastAnswer } from "@/lib/intelligence/agents/fast-answer";
import { toVertexRequest, vertexFetch, vertexModelFor } from "./vertex-bridge";

/** No call leaves the machine: Google is played by a stand-in. The application's own readers check the replies. */
describe("Vertex bridge", () => {
  const sent: Array<{ url: string; body: any }> = [];
  let google: (url: string) => Response;
  const send = (async (url: RequestInfo | URL, init?: RequestInit) => {
    sent.push({ url: String(url), body: init?.body ? JSON.parse(String(init.body)) : undefined });
    return google(String(url));
  }) as typeof fetch;
  const bridged = vertexFetch(send);
  const candidate = (text: string, finishReason?: string) => ({ candidates: [{ content: { parts: [{ text }] }, ...(finishReason ? { finishReason } : {}) }] });
  const sse = (...chunks: unknown[]) => () => new Response(chunks.map(c => `data: ${JSON.stringify(c)}\r\n\r\n`).join(""));

  beforeEach(() => {
    sent.length = 0;
    vi.stubEnv("VERTEX_PROJECT", "test-project");
    vi.stubEnv("VERTEX_ACCESS_TOKEN", "test-token");
    vi.stubEnv("OPENAI_API_KEY", "placeholder");
  });
  afterEach(() => vi.unstubAllEnvs());

  it("never lets a request reach OpenAI, and refuses what it cannot translate", async () => {
    google = () => new Response("{}");
    for (const [url, body] of [
      ["https://api.openai.com/v1/audio/transcriptions", "x"],
      ["https://api.openai.com/v1/responses", JSON.stringify({ input: "q", tools: [{ type: "web_search" }] })],
      ["https://api.openai.com/v1/responses", JSON.stringify({ input: [{ role: "user", content: [{ type: "input_image", image_url: "data:" }] }] })],
      ["https://api.openai.com/v1/embeddings", "{}"],
    ]) expect((await bridged(url, { method: "POST", body })).status).toBe(501);
    expect(sent).toHaveLength(0);
  });

  it("leaves other addresses alone", async () => {
    google = () => new Response("ok");
    await bridged("https://example.org/page");
    expect(sent[0].url).toBe("https://example.org/page");
  });

  it("carries instructions, earlier turns, the answer format and the budget", () => {
    const request = toVertexRequest({ instructions: "a", input: [{ role: "developer", content: "b" }, { role: "user", content: "q" }, { role: "assistant", content: "r" }], max_output_tokens: 600, text: { format: { type: "json_schema", schema: { type: "object" } } } }) as any;
    expect(request.systemInstruction.parts[0].text).toBe("a\n\nb");
    expect(request.contents.map((c: any) => c.role)).toEqual(["user", "model"]);
    expect(request.generationConfig).toEqual({ maxOutputTokens: 4096, thinkingConfig: { thinkingLevel: "LOW" }, responseMimeType: "application/json", responseJsonSchema: { type: "object" } });
    expect(vertexModelFor("gpt-4o-mini")).toBe("gemini-3.5-flash-lite");
    expect(vertexModelFor("gpt-5.6-sol")).toBe("gemini-3.8-flash");
    expect(vertexModelFor("gemini-3.8-flash")).toBe("gemini-3.8-flash");
  });

  it("answers the quick Ask path, streaming", async () => {
    google = sse(candidate("Listen first. "), candidate("Then write it down.", "STOP"));
    const seen: string[] = [];
    const answer = await writeFastAnswer({ question: "What do I do?", sources: [{ id: "a", title: "T", excerpt: "E" }], history: [], onText: t => seen.push(t), fetcher: bridged });
    expect(answer.text).toContain("Then write it down.");
    expect(seen.length).toBeGreaterThan(0);
    expect(sent[0].url).toMatch(/aiplatform\.googleapis\.com\/v1\/projects\/test-project\/locations\/global\/.*:streamGenerateContent\?alt=sse$/);
  });

  it("answers the structured Ask path, whole or streamed, and reports a cut-off reply as unfinished", async () => {
    const schema = z.object({ answer: z.string() });
    const record = { provider_model_ref: "gpt-5.6-sol" } as any;
    const request = { model_id: "m", system: "s", user: "u", schema, trace_id: "t" } as any;
    const adapter = new OpenAIAdapter({ fetcher: bridged, credential: () => "placeholder" });
    google = () => new Response(JSON.stringify(candidate('{"answer":"yes"}', "STOP")));
    expect((await adapter.complete(request, record)).parsed).toEqual({ answer: "yes" });
    google = sse(candidate('{"answer":"y'), candidate('es"}', "STOP"));
    expect((await adapter.complete({ ...request, onText: () => {} }, record)).parsed).toEqual({ answer: "yes" });
    google = () => new Response(JSON.stringify(candidate('{"answer":"y', "MAX_TOKENS")));
    await expect(adapter.complete(request, record)).rejects.toThrow("openai_incomplete");
  });

  it("does not call a stream finished when Google never said so", async () => {
    google = sse(candidate("half"));
    const response = await bridged("https://api.openai.com/v1/responses", { method: "POST", body: JSON.stringify({ input: "q", stream: true }) });
    const text = await response.text();
    expect(text).toContain('"type":"error"');
    expect(text).not.toContain("response.completed");
  });

  it("asks again in words when Google rejects the answer's schema", async () => {
    let calls = 0;
    google = () => ++calls === 1 ? new Response('{"error":"unsupported keyword"}', { status: 400 }) : new Response(JSON.stringify(candidate('{"answer":"yes"}', "STOP")));
    const response = await bridged("https://api.openai.com/v1/responses", { method: "POST", body: JSON.stringify({ instructions: "s", input: "q", text: { format: { type: "json_schema", schema: { type: "object", minProperties: 1 } } } }) });
    expect(response.status).toBe(200);
    expect(sent[1].body.generationConfig.responseJsonSchema).toBeUndefined();
    expect(sent[1].body.systemInstruction.parts[0].text).toContain("minProperties");
  });

  it("can use the Gemini API with a key", async () => {
    vi.stubEnv("AI_PROVIDER", "gemini");
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    google = () => new Response(JSON.stringify(candidate("ok", "STOP")));
    await bridged("https://api.openai.com/v1/responses", { method: "POST", body: JSON.stringify({ input: "q" }) });
    expect(sent[0].url).toBe("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent");
  });
});
