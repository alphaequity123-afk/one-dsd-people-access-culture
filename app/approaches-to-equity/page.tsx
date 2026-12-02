import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/app-link";
import matrix from "@/lib/content/community-release/approaches-to-equity.json";
import { communityDesignEnabled } from "@/lib/content/community-design";
import "@/components/community-editorial.css";
import styles from "@/components/community-release.module.css";

// The companion matrix: fourteen approaches to equity work, carried word for word from the owner's
// planning package (Deliverable 4), with the legal floor that sits under all of them.

export const metadata: Metadata = { title: "Approaches to equity" };

type Row = { label: string; text: string };
const data = matrix as { purpose: string; anchorTitle: string; anchorLead: string; anchor: Row[]; approaches: Array<{ n: number; title: string; rows: Row[] }> };

function inline(text: string) {
  return text.split(/(\*[^*\s][^*]*\*)/g).map((piece, i) => /^\*[^*]+\*$/.test(piece) ? <em key={i}>{piece.slice(1, -1)}</em> : piece);
}

export default function ApproachesToEquityPage() {
  if (!communityDesignEnabled()) notFound();
  return <div className="community-editorial">
    <div className="community-reading-layout">
      <aside><Link href="/minnesota-communities">Minnesota Communities</Link><p><Link href="/minnesota-communities/african-american">African American Minnesota</Link></p></aside>
      <article>
        <p className="community-eyebrow">Companion reference</p>
        <h1>Approaches to equity</h1>
        <p className="community-opening">{data.purpose}</p>
        <section aria-labelledby="legal-floor">
          <h2 id="legal-floor">{data.anchorTitle}</h2>
          <p>{data.anchorLead}</p>
          <ul>{data.anchor.map(row => <li key={row.label}><strong>{row.label}:</strong> {inline(row.text)}</li>)}</ul>
        </section>
        <section aria-labelledby="approaches">
          <h2 id="approaches">The fourteen approaches</h2>
          {data.approaches.map(approach => <details key={approach.n} id={`approach-${approach.n}`} className={styles.section}>
            <summary>{approach.n}. {approach.title}</summary>
            <div><dl className="approach-rows">{approach.rows.map(row => <div key={row.label}>
              <dt><strong>{row.label}</strong></dt>
              <dd style={{ margin: "4px 0 18px" }}>{inline(row.text)}</dd>
            </div>)}</dl></div>
          </details>)}
        </section>
      </article>
    </div>
  </div>;
}
