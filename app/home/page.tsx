
import { IntroductionVideo } from "@/components/introduction-video";
import { WaterCollectionFeature } from "@/components/water-collection-feature";
import { Suspense } from "react";
import Image from "next/image";
import Link from "@/components/app-link";
import { HomeTaskFinder } from "@/components/home-task-finder";
import { HeroMotion, type HeroSource } from "./hero-motion";
import { publishedCalendar } from "@/lib/content/cultural-calendar";
import { CALENDAR_PATH, chicagoToday, compactCalendar, shortDateRange, upcomingObservances } from "@/lib/content/culture-calendar-grid";
import "./task-home.css";

const pathways = [
  { image: "learn", alt: "State staff of different ages and backgrounds talk around a table in a sunlit meeting room.", title: "Learn", description: "Courses, readings and collections to build your understanding.", href: "/learn", action: "Open Learn" },
  { image: "apply-a-tool", alt: "Four colleagues planning together around a table and arranging ideas on a board.", title: "Apply a tool", description: "Work through a real decision, meeting, process or review.", href: "/practice", action: "Open Practice" },
  { image: "communities", alt: "Neighbors of different ages share food at a community meal.", title: "Communities", description: "Minnesota communities, their history and how to connect well.", href: "/minnesota-communities", action: "Open Communities" },
] as const;

// The same five-second animation at four sizes (2026-11-27). The smaller files are re-encodings of
// the approved 4K original (SSIM 0.99 at their size); the original still serves the largest screens.
const heroSources: readonly HeroSource[] = [
  { src: "/videos/one-dsd-hero-v2-720.mp4", width: 1280 },
  { src: "/videos/one-dsd-hero-v2-1080.mp4", width: 1920 },
  { src: "/videos/one-dsd-hero-v2-1440.mp4", width: 2560 },
  { src: "/videos/one-dsd-hero-v2.mp4", width: 3840 },
];

export default function HomePage() {
  const heroImage = <Image className="home-hero-image" src="/images/people-access-culture-hero-20261025.webp" width={3840} height={1748} alt="Eight colleagues sharing perspectives around a conference table." preload quality={90} sizes="(max-width: 3840px) 100vw, 3840px" />;
  return <div className="dsd-home od">
    <section className="home-hero" aria-labelledby="home-title">
      <div className="pilot-wrap home-title">
        <h1 id="home-title">People, Access and Culture</h1>
        <p className="home-tagline">A place to learn, plan and act.</p>
        <p>Learning, guidance and tools for equity in the work and workplace of the Disability Services Division.</p>
        <p className="home-guide"><Link className="home-guide-link" href="/user-guide">How to use this site</Link></p>
      </div>
      <HeroMotion sources={heroSources}>{heroImage}</HeroMotion>
    </section>

      <IntroductionVideo />

    <div className="pilot-wrap">
      <HomeTaskFinder />

      <section className="pilot-section" aria-labelledby="pilot-guided-tracks">
        <div style={{ background: "#f4f6f9", border: "1px solid #d5dee8", borderLeft: "4px solid #78be21", borderRadius: "6px", padding: "1.5rem 1.75rem" }}>
          <h2 id="pilot-guided-tracks" style={{ marginTop: 0 }}>Guided practice tracks</h2>
          <p style={{ maxWidth: "68ch", lineHeight: 1.55 }}>
            Start where you are and build practical intercultural and disability-equity judgment one step at a time—from noticing everyday assumptions to navigating waiver and family conversations, redesigning routines, and stewarding culture with the DSD Equity Team and ADSA Equity Committee. Voluntary, private, and non-scored.
          </p>
          <ul className="pilot-list" style={{ marginBottom: "1rem" }}>
            <li><Link href="/practice-tracks"><strong>Four-Level Practice Tracks</strong><span>Grounding, real encounters, operational practice, and culture stewardship at your own pace.</span></Link></li>
            <li><Link href="/practice-tracks#scenarios"><strong>12 Minnesota Intercultural Practice Scenarios</strong><span>Five-minute self-practice or a ready-to-run 15-minute facilitation guide for equity committees and teams.</span></Link></li>
            <li><Link href="/work-packets"><strong>Work Packets &amp; One DSD Consult Handoff</strong><span>Eight downloadable working draft builders—including the Intercultural Encounter Prep Sheet—plus non-PII handoff briefs.</span></Link></li>
          </ul>
          <Link className="pilot-primary" href="/practice-tracks">Open guided practice tracks</Link>
        </div>
      </section>

      <section className="pilot-section" aria-labelledby="pilot-explore">
        <h2 id="pilot-explore"><Link className="pilot-agency-link" href="/understanding-dhs">Explore DHS</Link></h2>
        <p>People, programs and partnerships across the Department of Human Services.</p>
      </section>

      <section className="pilot-section" aria-labelledby="pilot-pathways">
        <h2 id="pilot-pathways">Three ways in</h2>
        <ul className="pilot-pathways">{pathways.map(item => <li key={item.href}>
          <Image src={`/images/pilot-home/${item.image}.jpg`} alt={item.alt} width={900} height={600} sizes="(min-width: 760px) 33vw, 100vw" />
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <Link className="pilot-secondary" href={item.href}>{item.action}</Link>
          </div>
        </li>)}</ul>
      </section>

      <section className="pilot-section" aria-labelledby="pilot-calendar">
        <div className="pilot-section-heading"><h2 id="pilot-calendar">Coming up</h2><Link href={CALENDAR_PATH}>Open the calendar</Link></div>
        <Suspense fallback={<p role="status">Loading upcoming observances…</p>}><UpcomingCalendar /></Suspense>
      </section>

      <div className="pilot-section"><WaterCollectionFeature withPhoto /></div>

      <section className="pilot-section" aria-labelledby="pilot-leadership">
        <h2 id="pilot-leadership">Leadership and the program</h2>
        <ul className="pilot-list">
          <li><Link href="/leading"><strong>Leadership</strong><span>Decisions, paths and tools for leading equity work.</span></Link></li>
          <li><Link href="/one-dsd"><strong>About One DSD</strong><span>The program, the division’s work and the people behind it.</span></Link></li>
          <li><Link href="/team-kits"><strong>Team kits</strong><span>Ready-to-run sessions for a staff meeting.</span></Link></li>
        </ul>
      </section>
    </div>
  </div>;
}

async function UpcomingCalendar() {
  const upcoming = await upcomingFromCalendar();
  return upcoming.length ? <ul className="pilot-list">{upcoming.map(item => <li key={item.id}>
    <Link className="pilot-calendar-row" href={item.href}>
      <span className="pilot-date" aria-hidden="true"><span>{new Date(item.start).toLocaleString("en-US", { month: "short", timeZone: "UTC" })}</span><strong>{Number(item.start.slice(-2))}</strong></span>
      <span><strong>{item.name}</strong><span>{shortDateRange(item.start, item.end)}</span></span>
    </Link>
  </li>)}</ul> : <p>See the full calendar for observances across Minnesota communities.</p>;
}

/** The calendar preview must never break the home page: if the calendar cannot be read, it shows the link only. */
async function upcomingFromCalendar() {
  try {
    return upcomingObservances(compactCalendar(await publishedCalendar()), chicagoToday(), 3);
  } catch (error) {
    console.error("home calendar preview unavailable", error instanceof Error ? `${error.name}: ${error.message}` : error);
    return [];
  }
}
