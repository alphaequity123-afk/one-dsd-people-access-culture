"use client";
import { createContext, useContext, type AnchorHTMLAttributes, type ReactNode } from "react";
import { agencyHref } from "@/lib/program/agency-zone";
import { DIRECT_READER, type ReaderSite } from "@/lib/program/reader-site";

const ReaderSiteContext = createContext<ReaderSite>(DIRECT_READER);

/** The root layout supplies the reader's site, read from the request on the server. */
export function ReaderSiteProvider({ site, children }: { site: ReaderSite; children: ReactNode }) {
  return <ReaderSiteContext.Provider value={site}>{children}</ReaderSiteContext.Provider>;
}

export const useReaderSite = () => useContext(ReaderSiteContext);

/**
 * A link to a page the front door serves. A reader who came through a front door gets a site-relative
 * link, which stays on the address they are using. Anyone else gets the configured agency address.
 */
export function readerHref(site: ReaderSite, href: string): string {
  return site.throughFrontDoor ? href : agencyHref(href);
}

export const useReaderHref = () => {
  const site = useReaderSite();
  return (href: string) => readerHref(site, href);
};

/** An ordinary anchor (a full page load) to a front-door page. */
export function AgencyAnchor({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const site = useReaderSite();
  return <a {...props} href={readerHref(site, href)} />;
}
