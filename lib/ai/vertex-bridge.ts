/**
 * Google Cloud only (AI_PROVIDER=vertex). The application was written against OpenAI's Responses
 * interface in several places. Rather than change each one, every request headed to OpenAI is caught
 * here: text requests are translated to Vertex AI and the reply is handed back in the shape the caller
 * already reads. Anything that cannot be translated is refused, so nothing reaches OpenAI by accident.
 *
 * Refused on purpose for now (owner decision: Ask and search first): web search tools (research),
 * images and audio transcription. Those features report themselves unavailable.
 *
 * Without AI_PROVIDER=vertex none of this is installed and the application behaves as before.
 */
type Json = Record<string, unknown>;

// AI_PROVIDER=vertex signs in as the Cloud Run service. AI_PROVIDER=gemini uses the same models through the
// Gemini API with GEMINI_API_KEY, for use outside Google Cloud.
const geminiKey = () => process.env.AI_PROVIDER === "gemini";
export const vertexSelected = () => process.env.AI_PROVIDER === "vertex" || geminiKey();

const answerModel = () => process.env.VERTEX_ASK_MODEL || "gemini-3.8-flash";
const smallModel = () => process.env.VERTEX_RERANK_MODEL || "gemini-3.5-flash-lite";
/** The callers name OpenAI models; their small ones map to Google's small one. */
// Whole words only: "gemini" contains "mini".
export const vertexModelFor = (requested: unknown) => /(^|-)(mini|nano|lite)(-|$)/i.test(String(requested ?? "")) ? smallModel() : answerModel();

function endpoint(model: string, method: string): string {
  if (geminiKey()) return `${process.env.VERTEX_API_BASE || "https://generativelanguage.googleapis.com"}/v1beta/models/${model}:${method}`;
  const project = process.env.VERTEX_PROJECT;
  if (!project) throw new Error("VERTEX_PROJECT is not set.");
  const location = process.env.VERTEX_LOCATION || "global";
  // VERTEX_API_BASE exists so a local check can point at a stand-in instead of Google.
  const base = process.env.VERTEX_API_BASE || (location === "global" ? "https://aiplatform.googleapis.com" : `https://${location}-aiplatform.googleapis.com`);
  return `${base}/v1/projects/${project}/locations/${location}/publishers/google/models/${model}:${method}`;
}

let cached: { token: string; expires: number } | undefined;

async function accessToken(send: typeof fetch): Promise<string> {
  if (process.env.VERTEX_ACCESS_TOKEN) return process.env.VERTEX_ACCESS_TOKEN;
  if (cached && cached.expires > Date.now()) return cached.token;
  const response = await send("http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token", {
    headers: { "Metadata-Flavor": "Google" }, signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) throw new Error(`Google sign-in failed (${response.status}).`);
  const reply = await response.json() as { access_token: string; expires_in?: number };
  cached = { token: reply.access_token, expires: Date.now() + Math.max(0, (reply.expires_in ?? 300) - 60) * 1000 };
  return reply.access_token;
}

class Untranslatable extends Error {}

function textOf(content: unknown): string {
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) throw new Untranslatable("unreadable content");
  return content.map(part => {
    const p = part as Json;
    if ((p.type === "input_text" || p.type === "output_text" || p.type === "text") && typeof p.text === "string") return p.text;
    throw new Untranslatable(`content of type ${String(p.type)}`);
  }).join("\n");
}

/** OpenAI Responses request -> Vertex generateContent request. */
export function toVertexRequest(body: Json): Json {
  if (Array.isArray(body.tools) && body.tools.length) throw new Untranslatable("tools");
  const system: string[] = typeof body.instructions === "string" && body.instructions ? [body.instructions] : [];
  const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];
  const turns = typeof body.input === "string" ? [{ role: "user", content: body.input }] : body.input;
  if (!Array.isArray(turns)) throw new Untranslatable("input");
  for (const turn of turns as Json[]) {
    const text = textOf(turn.content);
    if (turn.role === "system" || turn.role === "developer") system.push(text);
    else contents.push({ role: turn.role === "assistant" ? "model" : "user", parts: [{ text }] });
  }
  const format = ((body.text as Json | undefined)?.format ?? {}) as Json;
  const generation: Json = {};
  // Gemini counts its own reasoning inside this budget, so a small OpenAI-sized budget gets a floor.
  if (typeof body.max_output_tokens === "number") generation.maxOutputTokens = Math.max(body.max_output_tokens, Number(process.env.VERTEX_MIN_OUTPUT_TOKENS || 4096));
  // Reasoning is kept low so a person is not left waiting before the first words appear.
  const thinking = process.env.VERTEX_THINKING_LEVEL || "LOW";
  if (thinking !== "off") generation.thinkingConfig = { thinkingLevel: thinking };
  if (format.type === "json_schema") Object.assign(generation, { responseMimeType: "application/json", responseJsonSchema: format.schema });
  else if (format.type === "json_object") generation.responseMimeType = "application/json";
  return { ...(system.length ? { systemInstruction: { parts: [{ text: system.join("\n\n") }] } } : {}), contents, generationConfig: generation };
}

type Reply = {
  candidates?: Array<{ content?: { parts?: Array<{ text?: string; thought?: boolean }> }; finishReason?: string }>;
  promptFeedback?: { blockReason?: string };
  usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number };
};

const partsText = (reply: Reply) => (reply.candidates?.[0]?.content?.parts ?? []).filter(p => !p.thought).map(p => p.text ?? "").join("");
const reasonOf = (reply: Reply) => reply.candidates?.[0]?.finishReason?.replace(/^FINISH_REASON_/, "");

/** The finished reply, in the shape the callers check: completed, incomplete or refused. */
function envelope(text: string, reason: string | undefined, blocked: boolean, usage?: Reply["usageMetadata"]): Json {
  const base = { id: `vertex-${Date.now()}`, usage: { input_tokens: usage?.promptTokenCount ?? 0, output_tokens: usage?.candidatesTokenCount ?? 0 } };
  if (blocked || (reason && !["STOP", "MAX_TOKENS"].includes(reason))) {
    return { ...base, status: "completed", output: [{ type: "message", content: [{ type: "refusal", refusal: "blocked" }] }] };
  }
  const message = [{ type: "message", content: [{ type: "output_text", text }] }];
  if (reason === "STOP") return { ...base, status: "completed", output: message, output_text: text };
  return { ...base, status: "incomplete", incomplete_details: { reason: reason === "MAX_TOKENS" ? "max_output_tokens" : "unknown" }, output: message };
}

/** Say why Google refused. Its error text describes the request, not the person's question. */
async function report(model: string, response: Response) {
  const detail = (await response.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 300);
  console.warn("vertex_request_failed", { model, status: response.status, detail });
}

function withSchemaInWords(request: Json): Json {
  const { responseJsonSchema, ...generation } = request.generationConfig as Json;
  const system = (request.systemInstruction as { parts: Array<{ text: string }> } | undefined)?.parts[0]?.text ?? "";
  const shape = `Reply with only a JSON value matching this JSON Schema:\n${JSON.stringify(responseJsonSchema)}`;
  return { ...request, generationConfig: generation, systemInstruction: { parts: [{ text: system ? `${system}\n\n${shape}` : shape }] } };
}

const json = (value: unknown, status = 200) => new Response(JSON.stringify(value), { status, headers: { "content-type": "application/json" } });

function streamed(upstream: ReadableStream<Uint8Array>): Response {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let pending = "", text = "", reason: string | undefined, blocked = false, usage: Reply["usageMetadata"];
  const event = (type: string, data: Json) => encoder.encode(`event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`);
  const handle = (line: string, out: TransformStreamDefaultController<Uint8Array>) => {
    if (!line.startsWith("data:")) return;
    let reply: Reply;
    try { reply = JSON.parse(line.slice(5).trim()); } catch { return; }
    if (reply.promptFeedback?.blockReason) blocked = true;
    reason = reasonOf(reply) ?? reason;
    usage = reply.usageMetadata ?? usage;
    const delta = partsText(reply);
    if (delta) { text += delta; out.enqueue(event("response.output_text.delta", { delta })); }
  };
  return new Response(upstream.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, out) {
      pending += decoder.decode(chunk, { stream: true });
      let at: number;
      while ((at = pending.indexOf("\n")) >= 0) { handle(pending.slice(0, at).replace(/\r$/, ""), out); pending = pending.slice(at + 1); }
    },
    flush(out) {
      if (pending.trim()) handle(pending.trim(), out);
      // Only a reply Google marked finished is reported as finished.
      if (!reason && !blocked) { out.enqueue(event("error", { message: "stream ended early" })); return; }
      const response = envelope(text, reason, blocked, usage);
      const ok = response.status === "completed" && reason === "STOP" && !blocked;
      out.enqueue(event(ok ? "response.completed" : response.status === "incomplete" ? "response.incomplete" : "response.failed", { response }));
    },
  })), { status: 200, headers: { "content-type": "text/event-stream" } });
}

/** Wraps a fetch so OpenAI requests go to Vertex or are refused; everything else passes through. */
export function vertexFetch(send: typeof fetch): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    if (url.hostname !== "api.openai.com") return send(input, init);
    if (url.pathname !== "/v1/responses" || typeof init?.body !== "string") {
      return json({ error: { message: "Not available on this deployment." } }, 501);
    }
    let body: Json, request: Json;
    try { body = JSON.parse(init.body) as Json; request = toVertexRequest(body); }
    catch (error) {
      if (error instanceof Untranslatable) return json({ error: { message: `Not available on this deployment: ${error.message}.` } }, 501);
      throw error;
    }
    const stream = body.stream === true;
    const method = stream ? "streamGenerateContent?alt=sse" : "generateContent";
    const [name, query] = method.split("?");
    const model = vertexModelFor(body.model);
    const target = `${endpoint(model, name)}${query ? `?${query}` : ""}`;
    const auth: Record<string, string> = geminiKey() ? { "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" } : { authorization: `Bearer ${await accessToken(send)}` };
    const ask = (payload: Json) => send(target, { method: "POST", headers: { ...auth, "content-type": "application/json" }, body: JSON.stringify(payload), signal: init.signal });
    let upstream = await ask(request);
    if (upstream.status === 400 && (request.generationConfig as Json).responseJsonSchema) {
      // Google accepts only part of the JSON Schema language. Ask again with the shape written into the
      // instructions; the application still checks the reply against its own schema.
      await report(model, upstream);
      upstream = await ask(withSchemaInWords(request));
    }
    if (!upstream.ok) {
      await report(model, upstream);
      return json({ error: { message: `Vertex AI failed with ${upstream.status}.` } }, upstream.status);
    }
    if (stream) return upstream.body ? streamed(upstream.body) : json({ error: { message: "No reply." } }, 502);
    const reply = await upstream.json() as Reply;
    return json(envelope(partsText(reply), reasonOf(reply), Boolean(reply.promptFeedback?.blockReason), reply.usageMetadata));
  }) as typeof fetch;
}

let installed = false;

/**
 * Called once at startup. The application asks "is OPENAI_API_KEY set" before it offers Ask, so a
 * placeholder is set; it is never sent anywhere, because every OpenAI address is intercepted here.
 */
export function installVertexBridge(): void {
  if (installed || !vertexSelected()) return;
  installed = true;
  process.env.OPENAI_API_KEY = "vertex-service-identity";
  // Owner decision: Ask and search only. Other assistants stay off, and no other company is a fallback,
  // so a Google outage cannot quietly send questions elsewhere.
  for (const name of ["PAC_CONSULTANT_OPENAI_API_KEY", "ANTHROPIC_API_KEY", "OPENROUTER_API_KEY", "PERPLEXITY_API_KEY", "CONSENSUS_API_KEY", "TYPESAFE_API_KEY"]) delete process.env[name];
  process.env.PAC_RESEARCH_ENABLED = "off";
  process.env.PAC_CONSULTANT_ANALYSIS_ENABLED = "off";
  globalThis.fetch = vertexFetch(globalThis.fetch.bind(globalThis));
}
