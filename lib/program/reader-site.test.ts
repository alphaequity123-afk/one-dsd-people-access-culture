import { describe, expect, it } from "vitest";
import { brandFor, frontDoorHostUnits, readerSite } from "./reader-site";

const hosts = frontDoorHostUnits({
  dsdOrigin: "https://one-dsd-web.example", dsdHosts: "old-dsd.example",
  dhsOrigin: "https://one-dhs-web.example", dhsHosts: " Old-DHS.example ",
});
const from = (headers: Record<string, string>) => readerSite(name => headers[name] ?? null, hosts);

describe("the reader's site", () => {
  it("knows the two public addresses without any setting", () => {
    const plain = frontDoorHostUnits({});
    expect(plain.get("dsd.peopleaccessculture.com")).toBe("dsd");
    expect(plain.get("dhs.peopleaccessculture.com")).toBe("dhs");
    expect(plain.size).toBe(2);
  });

  it("adds the configured front-door origins and extra hosts", () => {
    expect(hosts.get("one-dsd-web.example")).toBe("dsd");
    expect(hosts.get("old-dsd.example")).toBe("dsd");
    expect(hosts.get("one-dhs-web.example")).toBe("dhs");
    expect(hosts.get("old-dhs.example")).toBe("dhs");
  });

  it("takes the unit from a known forwarded host", () => {
    expect(from({ "x-forwarded-host": "dsd.peopleaccessculture.com" })).toEqual({ unit: "dsd", throughFrontDoor: true });
    expect(from({ "x-forwarded-host": "DHS.PeopleAccessCulture.com" })).toEqual({ unit: "dhs", throughFrontDoor: true });
    expect(from({ "x-forwarded-host": "one-dhs-web.example, internal.example" })).toEqual({ unit: "dhs", throughFrontDoor: true });
  });

  it("never takes a unit from a host it does not know", () => {
    for (const host of ["evil.example", "dsd.peopleaccessculture.com.evil.example", "dsd.peopleaccessculture.com@evil.example", "evil.example/dsd.peopleaccessculture.com", "", "a b"]) {
      expect(from({ "x-forwarded-host": host })).toEqual({ unit: null, throughFrontDoor: false });
    }
  });

  it("does not read the Host header: only a front door sets the forwarded host", () => {
    expect(from({ host: "dsd.peopleaccessculture.com" })).toEqual({ unit: null, throughFrontDoor: false });
  });

  it("keeps links site-relative for a marked front-door request even when the host is unknown", () => {
    expect(from({ "x-one-dsd-front-door": "1", "x-forwarded-host": "evil.example" })).toEqual({ unit: null, throughFrontDoor: true });
    expect(from({ "x-one-dsd-front-door": "yes" })).toEqual({ unit: null, throughFrontDoor: false });
  });

  it("names the reader's own site in the page title", () => {
    expect(brandFor({ unit: "dhs", throughFrontDoor: true }, "One DSD People, Access and Culture")).toBe("One DHS People, Access and Culture");
    expect(brandFor({ unit: "dsd", throughFrontDoor: true }, "One DSD People, Access and Culture")).toBe("One DSD People, Access and Culture");
    expect(brandFor({ unit: null, throughFrontDoor: false }, "One DSD People, Access and Culture")).toBe("One DSD People, Access and Culture");
  });
});
