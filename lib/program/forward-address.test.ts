import { describe, expect, it } from "vitest";
import { forwardDestination, forwardOrigin, type ForwardRequest } from "./forward-address";

const NEW = "https://dsd.peopleaccessculture.com";
const visit = (over: Partial<ForwardRequest> & { headers?: Record<string, string>; cookies?: string[] } = {}): ForwardRequest => {
  const headers: Record<string, string> = { "sec-fetch-dest": "document", "sec-fetch-mode": "navigate", ...(over.headers ?? {}) };
  return {
    method: over.method ?? "GET",
    host: over.host ?? "one-people-access-culture.up.railway.app",
    pathname: over.pathname ?? "/courses/lgbtq-inclusion-in-disability-services",
    search: over.search ?? "",
    header: name => headers[name] ?? null,
    hasCookie: name => (over.cookies ?? []).includes(name),
  };
};

describe("forwarding to the One DSD address", () => {
  it("is off unless a canonical HTTPS origin is configured", () => {
    expect(forwardOrigin("")).toBe("");
    expect(forwardOrigin(undefined)).toBe("");
    expect(forwardOrigin("http://dsd.peopleaccessculture.com")).toBe("");
    expect(forwardOrigin("https://dsd.peopleaccessculture.com/learn")).toBe(NEW);
    expect(forwardDestination(visit(), "")).toBeUndefined();
  });

  it("sends a page visit to the same page and query on the new address", () => {
    expect(forwardDestination(visit({ search: "?a=1" }), NEW)).toBe(`${NEW}/courses/lgbtq-inclusion-in-disability-services?a=1`);
    expect(forwardDestination(visit({ pathname: "/" }), NEW)).toBe(`${NEW}/`);
  });

  it("answers visits already on the new address", () => {
    expect(forwardDestination(visit({ host: "dsd.peopleaccessculture.com" }), NEW)).toBeUndefined();
  });

  it("answers every page a front door asks for, so its readers stay on the site they opened", () => {
    const frontDoor = { "x-one-dsd-front-door": "1" };
    for (const host of ["one-dsd-2027-production.up.railway.app", "one-dhs-2027-production.up.railway.app", "dhs.peopleaccessculture.com"]) {
      for (const pathname of ["/home", "/community-outreach", "/courses", "/courses/lgbtq-inclusion-in-disability-services", "/learn/water-we-swim-in"]) {
        expect(forwardDestination(visit({ host, pathname, headers: frontDoor }), NEW), `${host}${pathname}`).toBeUndefined();
      }
    }
    // Opened directly on this application's own address, the same pages still move to the One DSD address.
    expect(forwardDestination(visit({ pathname: "/home" }), NEW)).toBe(`${NEW}/home`);
  });

  it("leaves files, APIs, assets, prefetches, server requests and form posts alone", () => {
    for (const pathname of ["/api/ask", "/_next/static/x.js", "/media/a.mp4", "/images/a.webp", "/documents/a.pdf"]) {
      expect(forwardDestination(visit({ pathname }), NEW)).toBeUndefined();
    }
    expect(forwardDestination(visit({ headers: { "sec-purpose": "prefetch" } }), NEW)).toBeUndefined();
    expect(forwardDestination(visit({ headers: { "sec-fetch-dest": "empty" } }), NEW)).toBeUndefined();
    expect(forwardDestination({ ...visit(), header: () => null }, NEW)).toBeUndefined();
    expect(forwardDestination(visit({ method: "POST" }), NEW)).toBeUndefined();
  });

  it("keeps signed-in owner, editing, team and program work here", () => {
    for (const cookie of ["pac_dsd_owner", "pac_program_session", "pac_editing", "pac_team", "pac_leaders"]) {
      expect(forwardDestination(visit({ cookies: [cookie] }), NEW)).toBeUndefined();
    }
  });
});
