import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

const RAW = vi.hoisted(() => "https://one-dhs-web-123.a.run.app");
vi.mock("@/lib/program/agency-zone", async original => ({
  ...(await original<typeof import("@/lib/program/agency-zone")>()),
  agencyZoneEnabled: true,
  agencyOrigin: RAW,
  agencyHref: (href: string) => new URL(href, RAW).href,
}));

import Link from "./app-link";
import { PacFooter } from "./pac-footer";
import { ReaderSiteProvider } from "./reader-site";

afterEach(cleanup);

describe("links for a reader who came through a front door", () => {
  it("stay on the reader's own address: no hosting address in the server HTML", () => {
    const html = renderToStaticMarkup(<ReaderSiteProvider site={{ unit: "dhs", throughFrontDoor: true }}><Link href="/learn">Learn</Link><PacFooter /></ReaderSiteProvider>);
    expect(html).not.toContain("run.app");
    expect(html).toContain('href="/learn"');
    expect(html).toContain('href="/library"');
    expect(html).toContain('href="/calendar"');
    expect(html).toContain('href="/user-guide"');
  });

  it("are ordinary anchors, so the front door answers them with a full page load", () => {
    const view = render(<ReaderSiteProvider site={{ unit: "dsd", throughFrontDoor: true }}><Link href="/library?q=x#top" className="crumb">Library</Link></ReaderSiteProvider>);
    const link = view.getByRole("link", { name: "Library" });
    expect(link.getAttribute("href")).toBe("/library?q=x#top");
    expect(link.className).toBe("crumb");
  });

  it("keep the configured agency address for a reader who did not come through a front door", () => {
    const view = render(<Link href="/learn">Learn</Link>);
    expect(view.getByRole("link", { name: "Learn" }).getAttribute("href")).toBe(`${RAW}/learn`);
  });
});
