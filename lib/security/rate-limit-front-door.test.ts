import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { consumeRequestLimit, logRequestLimitFailure, READER_ADDRESS_HEADER, requestLimitSubjectHash } from "./rate-limit";

/** An identity token as a Cloud Run container receives it: checked by Google, signature removed. */
function identityToken(claims: Record<string, unknown>): string {
  const part = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");
  return `Bearer ${part({ alg: "RS256", typ: "JWT" })}.${part({ iss: "https://accounts.google.com", aud: "https://zone.example", ...claims })}.SIGNATURE_REMOVED_BY_GOOGLE`;
}
const FRONT_DOOR = "pac-run@project.iam.gserviceaccount.com";
const request = (headers: Record<string, string> = {}) => new NextRequest("https://zone.example/api/learn/resources", { headers });
const fromFrontDoor = (address: string, extra: Record<string, string> = {}) => request({
  "x-serverless-authorization": identityToken({ email: FRONT_DOOR, email_verified: true, sub: "1234567890" }),
  [READER_ADDRESS_HEADER]: address, ...extra,
});

let logged: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  logged = vi.spyOn(console, "error").mockImplementation(() => undefined);
  vi.stubEnv("RAILWAY_DEPLOYMENT_ID", "");
  vi.stubEnv("VERCEL", "");
  vi.stubEnv("K_SERVICE", "one-dsd-pac-zone");
  vi.stubEnv("PAC_TRUSTED_PROXY", "google-front-door");
  vi.stubEnv("PAC_FRONT_DOOR_IDENTITIES", FRONT_DOOR);
});
afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });

describe("request limits are never refused silently", () => {
  it("logs one structured line when Cloud Run has no trusted proxy setting, then refuses as before", () => {
    vi.stubEnv("PAC_TRUSTED_PROXY", "");
    expect(() => requestLimitSubjectHash(request({ "x-forwarded-for": "203.0.113.9" }), "resource-learning-availability")).toThrow(/explicit trusted proxy configuration/);
    expect(logged).toHaveBeenCalledTimes(1);
    expect(logged).toHaveBeenCalledWith("request_limit_unavailable", {
      event: "request_limit_unavailable",
      scope: "resource-learning-availability",
      error: "Error: Cloud Run request limits require explicit trusted proxy configuration.",
    });
  });

  it("logs once, with the scope, when a stored limit cannot be applied", async () => {
    vi.stubEnv("PAC_TRUSTED_PROXY", "");
    await expect(consumeRequestLimit(request(), { scope: "staff-ask", limit: 120, windowSeconds: 600 })).rejects.toThrow();
    expect(logged).toHaveBeenCalledTimes(1);
    expect(logged.mock.calls[0][1]).toMatchObject({ event: "request_limit_unavailable", scope: "staff-ask" });
  });

  it("never writes a network address to the log", () => {
    vi.stubEnv("PAC_TRUSTED_PROXY", "");
    expect(() => requestLimitSubjectHash(request({ "x-forwarded-for": "203.0.113.9", [READER_ADDRESS_HEADER]: "198.51.100.7" }), "ask")).toThrow();
    logRequestLimitFailure("staff-ask", new Error("connect ECONNREFUSED 10.20.30.40:5432"));
    logRequestLimitFailure("staff-ask", new Error("connect ECONNREFUSED 2001:db8::7:5432"));
    const text = JSON.stringify(logged.mock.calls);
    for (const address of ["203.0.113.9", "198.51.100.7", "10.20.30.40", "2001:db8"]) expect(text).not.toContain(address);
    expect(text).toContain("ECONNREFUSED [address]");
  });
});

describe("PAC_TRUSTED_PROXY=google-front-door", () => {
  it("gives each reader a separate subject from the address the front door states", () => {
    const first = requestLimitSubjectHash(fromFrontDoor("203.0.113.9"), "ask");
    expect(first).toMatch(/^[a-f0-9]{64}$/);
    expect(requestLimitSubjectHash(fromFrontDoor("203.0.113.9"), "ask")).toBe(first);
    expect(requestLimitSubjectHash(fromFrontDoor("203.0.113.10"), "ask")).not.toBe(first);
    expect(logged).not.toHaveBeenCalled();
  });

  it("treats alternate spellings of one IPv6 address as one reader", () => {
    expect(requestLimitSubjectHash(fromFrontDoor("2001:DB8:0:0:0:0:0:1"), "ask")).toBe(requestLimitSubjectHash(fromFrontDoor("2001:db8::1"), "ask"));
  });

  it("ignores X-Forwarded-For entirely", () => {
    const plain = requestLimitSubjectHash(fromFrontDoor("203.0.113.9"), "ask");
    expect(requestLimitSubjectHash(fromFrontDoor("203.0.113.9", { "x-forwarded-for": "198.51.100.1, 198.51.100.2" }), "ask")).toBe(plain);
  });

  it("accepts the front door's numeric account ID when the token carries no email", () => {
    vi.stubEnv("PAC_FRONT_DOOR_IDENTITIES", "other@example.com, 1234567890");
    const noEmail = request({ "x-serverless-authorization": identityToken({ sub: "1234567890" }), [READER_ADDRESS_HEADER]: "203.0.113.9" });
    expect(requestLimitSubjectHash(noEmail, "ask")).toMatch(/^[a-f0-9]{64}$/);
  });

  it("refuses the reader-address header without the front door's identity", () => {
    const cases: Record<string, string>[] = [
      { [READER_ADDRESS_HEADER]: "203.0.113.9" },
      { [READER_ADDRESS_HEADER]: "203.0.113.9", "x-serverless-authorization": "Bearer not-a-token" },
      { [READER_ADDRESS_HEADER]: "203.0.113.9", "x-serverless-authorization": identityToken({ email: "someone@example.com", email_verified: true, sub: "999" }) },
      { [READER_ADDRESS_HEADER]: "203.0.113.9", "x-serverless-authorization": identityToken({ email: FRONT_DOOR, email_verified: false, sub: "999" }) },
      { [READER_ADDRESS_HEADER]: "203.0.113.9", "x-serverless-authorization": identityToken({ iss: "https://issuer.example", email: FRONT_DOOR, email_verified: true }) },
      // The ordinary Authorization header belongs to the application and is not the service identity.
      { [READER_ADDRESS_HEADER]: "203.0.113.9", authorization: identityToken({ email: FRONT_DOOR, email_verified: true }) },
    ];
    for (const headers of cases) expect(() => requestLimitSubjectHash(request(headers), "ask")).toThrow(/listed front-door service/);
    expect(logged).toHaveBeenCalledTimes(cases.length);
  });

  it("refuses a missing or malformed reader address", () => {
    for (const address of ["", "not-an-address", "203.0.113.9, 198.51.100.1", "203.0.113.999", "a".repeat(60)]) {
      expect(() => requestLimitSubjectHash(fromFrontDoor(address), "ask")).toThrow(/valid reader address/);
    }
  });

  it("refuses when no front-door identity is configured, or away from Cloud Run", () => {
    vi.stubEnv("PAC_FRONT_DOOR_IDENTITIES", " , ");
    expect(() => requestLimitSubjectHash(fromFrontDoor("203.0.113.9"), "ask")).toThrow(/PAC_FRONT_DOOR_IDENTITIES/);
    vi.stubEnv("PAC_FRONT_DOOR_IDENTITIES", FRONT_DOOR);
    vi.stubEnv("K_SERVICE", "");
    expect(() => requestLimitSubjectHash(fromFrontDoor("203.0.113.9"), "ask")).toThrow(/Cloud Run service/);
  });
});
