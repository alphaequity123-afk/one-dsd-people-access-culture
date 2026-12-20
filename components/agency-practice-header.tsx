"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { agencyOrigin, agencyZoneEnabled } from "@/lib/program/agency-zone";
import { onDsdFrontDoor, toFrontDoor } from "@/lib/program/front-door";
import { readerHref, useReaderSite } from "@/components/reader-site";
import paths from "@/lib/program/agency-learning-paths.json";
import "./agency-practice-header.css";
import { useLearningTrail, trailHref } from "./use-learning-trail";

// Owner decision 2026-11-22: these pages now reach people only through the One DSD site, so they carry its menu
// (same items and order as the front door's components/site-header.tsx for One DSD; Ask and Search sit in the banner).
const sections = [["Home", "/"], ["Your work", "/work"], ["Across DHS", "/areas", "pac-unit-dhs"], ["Begin with equity", "/start", "pac-unit-dsd"], ["Learn", "/learn"], ["Workplace", "/one-dsd/workplace"], ["Leadership", "/learn/leadership"], ["Library", "/library"], ["Topics A–Z", "/topics"], ["Communities", "/minnesota-communities"]];

/** Agency branding spans the connected program; the learning trail survives related-page visits. */
export function AgencyPracticeHeader({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const trail = useLearningTrail(paths);
  const site = useReaderSite();
  // Links written with the full agency address lead to the same page on the address the reader is using, so
  // people stay on the front door they came through. Links made by this application are already site-relative
  // for those readers (components/reader-site.tsx); this covers any full address left in page content.
  useEffect(() => {
    if (!agencyZoneEnabled || !(site.throughFrontDoor || onDsdFrontDoor())) return;
    const retarget = () => document.querySelectorAll<HTMLAnchorElement>("a[href^='http']").forEach(a => {
      const next = toFrontDoor(a.href, agencyOrigin, window.location.origin);
      if (next !== a.href) a.href = next;
    });
    retarget();
    const observer = new MutationObserver(retarget);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [site.throughFrontDoor]);
  if (!agencyZoneEnabled) return children;
  const title = trail ? paths[trail.path as keyof typeof paths] : undefined;
  const returnHref = readerHref(site, trail ? trailHref(trail) : "/learn");

  return <>
    <header className="agency-practice-header">
      <div className="agency-practice-shell agency-practice-brand-row">
        <a className="agency-practice-brand" href="/">
          {/* The existing DHS logo is kept at its original aspect ratio. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/dhs-logo.png" width={319} height={68} alt="Minnesota Department of Human Services" />
          <span className="agency-practice-name"><strong className="pac-unit-dhs">One DHS</strong><strong className="pac-unit-dsd">One DSD</strong><span>People, Access and Culture</span></span>
        </a>
        <div className="agency-practice-tools"><a href="/ask">Ask</a><a href="/library">Search</a><button type="button" className="agency-practice-menu" aria-expanded={open} aria-controls="agency-practice-nav" onClick={() => setOpenOn(open ? null : pathname)}>Menu</button></div>
      </div>
      <nav id="agency-practice-nav" className={open ? "is-open" : undefined} aria-label="Program"><ul className="agency-practice-shell">{sections.map(([label, href, unit]) => <li key={label} className={unit}><a href={href} aria-current={pathname === href ? "page" : label === "Learn" && trail ? "location" : undefined}>{label}</a></li>)}</ul></nav>
    </header>
    {title ? <aside className="agency-practice-return" aria-label="Learning pathway">
      <a href={returnHref}>Back to learning pathway: {title}</a>
      <p>Return to your pathway when you are ready. Copy or download any practice notes you want to keep before leaving.</p>
    </aside> : null}
  </>;
}
