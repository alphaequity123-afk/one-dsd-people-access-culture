/**
 * Which site the reader is on when a request reaches this application through a front door.
 *
 * The two front doors (One DHS and One DSD) forward pages they do not own to this application
 * and name the host the request arrived on in X-Forwarded-Host. That header is only ever compared
 * with a fixed list of known front-door hosts. It is never copied into a link, so a made-up value
 * cannot send a reader anywhere: the most it can do is fail to match.
 *
 * Known hosts: the two public addresses below, the configured front-door origins
 * (NEXT_PUBLIC_DSD_FRONT_DOOR_ORIGIN, NEXT_PUBLIC_DHS_AGENCY_ORIGIN) and any extra hosts listed in
 * NEXT_PUBLIC_DSD_FRONT_DOOR_HOSTS or NEXT_PUBLIC_DHS_FRONT_DOOR_HOSTS (comma separated).
 */
import { dsdFrontDoorHosts } from "./front-door";

export type ReaderUnit = "dhs" | "dsd";
export type ReaderSite = {
  /** The unit whose wording the page carries, or null when the host is not a known front door. */
  unit: ReaderUnit | null;
  /** True when the request came through a front door, so links to its pages stay site-relative. */
  throughFrontDoor: boolean;
};

export const PUBLIC_DSD_HOST = "dsd.peopleaccessculture.com";
export const PUBLIC_DHS_HOST = "dhs.peopleaccessculture.com";
export const DIRECT_READER: ReaderSite = { unit: null, throughFrontDoor: false };

const BRAND_SUFFIX = "People, Access and Culture";

function hostOf(origin: string): string {
  try { return new URL(origin).host.toLowerCase(); } catch { return ""; }
}

function listed(value: string): string[] {
  return value.split(",").map(host => host.trim().toLowerCase()).filter(Boolean);
}

/** Every known front-door host and the unit it presents. One DSD wins if a host is listed twice. */
export function frontDoorHostUnits(settings: {
  dsdOrigin?: string; dsdHosts?: string; dhsOrigin?: string; dhsHosts?: string;
} = {
  dsdOrigin: process.env.NEXT_PUBLIC_DSD_FRONT_DOOR_ORIGIN, dsdHosts: process.env.NEXT_PUBLIC_DSD_FRONT_DOOR_HOSTS,
  dhsOrigin: process.env.NEXT_PUBLIC_DHS_AGENCY_ORIGIN, dhsHosts: process.env.NEXT_PUBLIC_DHS_FRONT_DOOR_HOSTS,
}): Map<string, ReaderUnit> {
  const hosts = new Map<string, ReaderUnit>();
  for (const host of [PUBLIC_DHS_HOST, hostOf(settings.dhsOrigin ?? ""), ...listed(settings.dhsHosts ?? "")]) if (host) hosts.set(host, "dhs");
  for (const host of [PUBLIC_DSD_HOST, ...dsdFrontDoorHosts(settings.dsdOrigin ?? "", settings.dsdHosts ?? "")]) if (host) hosts.set(host, "dsd");
  return hosts;
}

/** A forwarded host as one lower-case host name, or "" when it is missing or not a plain host. */
function forwardedHost(value: string | null): string {
  const first = (value ?? "").split(",", 1)[0].trim().toLowerCase();
  return first.length <= 253 && /^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::\d{1,5})?$/.test(first) ? first : "";
}

/** Reads the request headers. `header` returns one header's value, or null. */
export function readerSite(header: (name: string) => string | null, hosts = frontDoorHostUnits()): ReaderSite {
  const unit = hosts.get(forwardedHost(header("x-forwarded-host"))) ?? null;
  // The front doors mark every request they pass on (their proxy.ts). The mark alone never chooses a unit.
  const marked = header("x-one-dsd-front-door") === "1";
  return { unit, throughFrontDoor: Boolean(unit) || marked };
}

/** "One DHS People, Access and Culture" on One DHS; the given brand everywhere else. */
export function brandFor(site: ReaderSite, brand: string): string {
  return site.unit === "dhs" ? `One DHS ${BRAND_SUFFIX}` : site.unit === "dsd" ? `One DSD ${BRAND_SUFFIX}` : brand;
}
