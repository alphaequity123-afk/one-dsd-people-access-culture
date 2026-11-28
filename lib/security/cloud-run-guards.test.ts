import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { isSameOriginMutation } from "@/lib/auth/mutation";
import { requestLimitSubjectHash } from "./rate-limit";

/**
 * On Google Cloud Run the application must refuse to run half-configured rather than run wrong.
 * Cloud Run sets K_SERVICE, which is how these checks know where they are.
 */
describe("Cloud Run without its settings", () => {
  afterEach(() => vi.unstubAllEnvs());

  const request = (headers: Record<string, string> = {}) =>
    new NextRequest("https://service.example/api/ask", { headers });

  it("refuses request limits instead of treating every visitor as one person", () => {
    vi.stubEnv("PAC_TRUSTED_PROXY", "");
    vi.stubEnv("RAILWAY_DEPLOYMENT_ID", "");
    vi.stubEnv("K_SERVICE", "one-dsd-pac");
    expect(() => requestLimitSubjectHash(request({ "x-forwarded-for": "203.0.113.9" }), "ask"))
      .toThrow(/Cloud Run request limits require explicit trusted proxy configuration/);
  });

  it("counts an owner-only private deployment as one visitor, only when asked to by name", () => {
    vi.stubEnv("RAILWAY_DEPLOYMENT_ID", "");
    vi.stubEnv("K_SERVICE", "one-dsd-pac-zone");
    vi.stubEnv("PAC_TRUSTED_PROXY", "google-private");
    const one = requestLimitSubjectHash(request({ "x-forwarded-for": "203.0.113.9" }), "ask");
    expect(requestLimitSubjectHash(request({ "x-forwarded-for": "198.51.100.1" }), "ask")).toBe(one);
  });

  it("still gives a local run one shared identity, as before", () => {
    vi.stubEnv("PAC_TRUSTED_PROXY", "");
    vi.stubEnv("RAILWAY_DEPLOYMENT_ID", "");
    vi.stubEnv("K_SERVICE", "");
    vi.stubEnv("VERCEL", "");
    expect(requestLimitSubjectHash(request(), "ask")).toMatch(/^[a-f0-9]{64}$/);
  });

  it("does not take a forwarded address on trust just because it is present", () => {
    vi.stubEnv("PAC_TRUSTED_PROXY", "");
    vi.stubEnv("RAILWAY_DEPLOYMENT_ID", "");
    vi.stubEnv("K_SERVICE", "one-dsd-pac");
    // The same refusal whatever the header claims: nothing here has been verified on a real service.
    for (const forwarded of ["203.0.113.9", "198.51.100.1, 203.0.113.9", ""]) {
      expect(() => requestLimitSubjectHash(request(forwarded ? { "x-forwarded-for": forwarded } : {}), "ask")).toThrow();
    }
  });

  it("refuses a change when no public address is configured, rather than trusting the Host header", () => {
    vi.stubEnv("RAILWAY_DEPLOYMENT_ID", "");
    vi.stubEnv("K_SERVICE", "one-dsd-pac");
    // PAC_PUBLIC_ORIGIN deliberately left unset for this check.
    const original = process.env.PAC_PUBLIC_ORIGIN;
    delete process.env.PAC_PUBLIC_ORIGIN;
    try {
      const headers = new Headers({ origin: "https://service.example", host: "service.example" });
      expect(isSameOriginMutation({ headers, url: "https://service.example/api/notes" })).toBe(false);
    } finally {
      if (original !== undefined) process.env.PAC_PUBLIC_ORIGIN = original;
    }
  });

  it("accepts a change from exactly the configured public address", () => {
    vi.stubEnv("K_SERVICE", "one-dsd-pac");
    vi.stubEnv("PAC_PUBLIC_ORIGIN", "https://pac.example");
    vi.stubEnv("NEXT_PUBLIC_DHS_AGENCY_ZONE", "");
    const from = (origin: string) => isSameOriginMutation({ headers: new Headers({ origin }), url: "https://pac.example/api/notes" });
    expect(from("https://pac.example")).toBe(true);
    expect(from("https://other.example")).toBe(false);
  });
});
