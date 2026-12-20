import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const assistant = vi.hoisted(() => ({
  availability: vi.fn(async () => ({ available: true, title: "Anti-Racism as Ordinary Work" })),
  answer: vi.fn(async () => ({ answer: "ok", grounded: true, sources: [] })),
}));
vi.mock("@/lib/intelligence/learning/resource-learning-assistant", () => ({
  learningResourcePath: (value: string) => (value.startsWith("/courses/") ? value : undefined),
  resourceLearningModes: { explain: {} },
  ResourcePublicationChanged: class extends Error {},
  resourceStudyAvailability: assistant.availability,
  resourceLearningAnswer: assistant.answer,
}));
vi.mock("@/lib/intelligence/orchestrator", () => ({ paused: async () => false }));
vi.mock("@/lib/auth/mutation", () => ({ isSameOriginMutation: () => true }));

import { resetLearningLimitsForTest } from "@/lib/intelligence/learning/gemini-learning-limit";
import { GET, POST } from "./route";

const PAGE = "/courses/anti-racism-resource";
const get = (headers: Record<string, string> = {}) =>
  GET(new NextRequest(`https://zone.example/api/learn/resources?resourcePath=${encodeURIComponent(PAGE)}`, { headers }));
const post = () => POST(new NextRequest("https://zone.example/api/learn/resources", {
  method: "POST", headers: { "content-type": "application/json", origin: "https://zone.example" },
  body: JSON.stringify({ question: "What is this course about?", resourcePath: PAGE }),
}));

let errors: ReturnType<typeof vi.spyOn>;
let warnings: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  resetLearningLimitsForTest();
  assistant.availability.mockClear(); assistant.answer.mockClear();
  errors = vi.spyOn(console, "error").mockImplementation(() => undefined);
  warnings = vi.spyOn(console, "warn").mockImplementation(() => undefined);
  vi.spyOn(console, "info").mockImplementation(() => undefined);
  vi.stubEnv("RAILWAY_DEPLOYMENT_ID", "");
  vi.stubEnv("VERCEL", "");
  vi.stubEnv("PAC_TRUSTED_PROXY", "");
  vi.stubEnv("GEMINI_API_KEY", "test-key-not-used");
});
afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });

describe("learning assistant on Google Cloud Run without a trusted reader subject", () => {
  beforeEach(() => vi.stubEnv("K_SERVICE", "one-dsd-pac-zone"));

  it("still answers the availability check, under the service-wide cap, and logs why the reader limit was skipped", async () => {
    const response = await get({ "x-forwarded-for": "203.0.113.9" });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ available: true, title: "Anti-Racism as Ordinary Work" });
    expect(errors).toHaveBeenCalledTimes(1);
    expect(errors).toHaveBeenCalledWith("request_limit_unavailable", expect.objectContaining({ scope: "resource-learning-availability" }));
    expect(JSON.stringify(errors.mock.calls)).not.toContain("203.0.113.9");
  });

  it("stops at the service-wide cap of 120 checks a minute", async () => {
    for (let i = 0; i < 120; i += 1) expect((await get()).status).toBe(200);
    const limited = await get();
    expect(limited.status).toBe(429);
    expect(Number(limited.headers.get("retry-after"))).toBeGreaterThan(0);
    expect(await limited.json()).toEqual({ available: false });
  });

  it("refuses a question, which costs money, with the plain message and a log line", async () => {
    const response = await post();
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ error: "The learning assistant is temporarily unavailable. You can still open the resources." });
    expect(assistant.answer).not.toHaveBeenCalled();
    expect(errors).toHaveBeenCalledWith("request_limit_unavailable", expect.objectContaining({ scope: "water-learning" }));
    expect(warnings).toHaveBeenCalledWith("resource_learning_question_refused", expect.objectContaining({ scope: "water-learning" }));
  });

  it("logs when the availability lookup itself fails", async () => {
    assistant.availability.mockRejectedValueOnce(new TypeError("catalog unavailable"));
    const response = await get();
    expect(response.status).toBe(503);
    expect(errors).toHaveBeenCalledWith("resource_learning_availability_failed", expect.objectContaining({ error: "TypeError" }));
  });
});

describe("learning assistant where a reader subject is available", () => {
  beforeEach(() => vi.stubEnv("K_SERVICE", ""));

  it("keeps the per-reader limit of 35 availability checks a minute", async () => {
    for (let i = 0; i < 35; i += 1) expect((await get()).status).toBe(200);
    expect((await get()).status).toBe(429);
    expect(errors).not.toHaveBeenCalled();
  });

  it("answers a question", async () => {
    const response = await post();
    expect(response.status).toBe(200);
    expect(assistant.answer).toHaveBeenCalledTimes(1);
  });
});
