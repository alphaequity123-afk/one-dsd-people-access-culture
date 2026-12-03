import { Fragment, type ReactNode } from "react";
import Link from "@/components/app-link";
import release from "@/lib/content/community-release/african-american-release.json";
import { ReleaseTabs, StepReveal } from "./community-release-controls";
import styles from "./community-release.module.css";

// The owner's African American Minnesotans unit (Part one · The brief, Part two · The reference) and his
// recording of both, carried word for word from lib/content/community-release/african-american-release.json.

type Block = { t: "p"; text: string } | { t: "ul"; items: string[] };
type Sub = { title: string; kind: "text" | "practice" | "steps"; blocks: Block[]; steps?: Array<{ label: string; text: string }> };
type Section = { title: string; blocks: Block[]; subsections: Sub[] };
type Part = { heading: string; title: string; blocks: Block[]; sections: Section[] };
type Release = { title: string; intro: Block[]; parts: Part[]; transcript: Array<{ speaker?: string; text: string }>; audio: string; lastReviewed: string };

const data = release as Release;

/** Bold and italic as written in the source; everything else is plain text. */
function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g).map((piece, i) => {
    if (/^\*\*[^*]+\*\*$/.test(piece)) return <strong key={i}>{piece.slice(2, -2)}</strong>;
    if (/^\*[^*]+\*$/.test(piece)) return <em key={i}>{piece.slice(1, -1)}</em>;
    return <Fragment key={i}>{piece}</Fragment>;
  });
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((block, i) => block.t === "p"
    ? <p key={i}>{inline(block.text)}</p>
    : <ul key={i}>{block.items.map((item, n) => <li key={n}>{inline(item)}</li>)}</ul>)}</>;
}

function Subsection({ sub, section }: { sub: Sub; section: string }) {
  // Accessibility (Minnesota Accessible Document Reference Guide; WCAG 2.4.6): several sections each end in a
  // subsection called "For practice". The words on the page are the owner's and do not change; the section name is
  // added for screen readers only, so a heading list never shows seven identical entries.
  const heading = <h3>{sub.title}<span className={styles.hidden}>{`: ${section}`}</span></h3>;
  if (sub.kind === "practice") return <div className={styles.practice}>{heading}<Blocks blocks={sub.blocks} /></div>;
  if (sub.kind === "steps" && sub.steps) return <div className={styles.person}>
    {heading}
    <Blocks blocks={sub.blocks} />
    <StepReveal steps={sub.steps.map(step => ({ label: step.label, body: inline(step.text) }))} />
  </div>;
  return <>{heading}<Blocks blocks={sub.blocks} /></>;
}

function slug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function PartBody({ part, prefix }: { part: Part; prefix: string }) {
  return <>
    <Blocks blocks={part.blocks} />
    {part.sections.map((section, i) => <details key={section.title} id={`${prefix}-${slug(section.title)}`} className={styles.section} open={i === 0}>
      <summary>{section.title}</summary>
      <div>
        <Blocks blocks={section.blocks} />
        {section.subsections.map(sub => <Subsection key={sub.title} sub={sub} section={section.title} />)}
      </div>
    </details>)}
  </>;
}

export function CommunityRelease() {
  const [brief, reference] = data.parts;
  return <section className={styles.release} aria-labelledby="release-title">
    <h2 id="release-title" className={styles.hidden}>{data.title}</h2>
    <nav className={styles.jump} aria-label="Ways in">
      <a href="#release-listen">Listen</a>
      <a href="#the-brief">The brief</a>
      <a href="#the-reference">The reference</a>
    </nav>
    <Blocks blocks={data.intro} />
    <div id="release-listen" className={styles.listen}>
      <p className={styles.listenLabel}>Listen to both parts · 14 minutes</p>
      <audio controls preload="none" src={data.audio} className={styles.audio}>
        <a href={data.audio}>Download the recording</a>
      </audio>
      <details className={styles.transcript}>
        <summary>Transcript</summary>
        <div>{data.transcript.map((line, i) => <p key={i}>{line.speaker ? <><strong>{line.speaker}:</strong> </> : null}{line.text}</p>)}</div>
      </details>
    </div>
    <ReleaseTabs panels={[
      { id: "the-brief", label: brief.title, body: <PartBody part={brief} prefix="brief" /> },
      { id: "the-reference", label: reference.title, body: <PartBody part={reference} prefix="reference" /> },
    ]} />
    <p className={styles.companion}><Link href="/approaches-to-equity">Approaches to equity</Link>: fourteen ways people approach equity work, side by side, with what each is good for and where it stops.</p>
  </section>;
}
