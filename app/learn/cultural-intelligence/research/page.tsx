import Link from "@/components/app-link";
import { cqResearchThemes, CQ_LIBRARY } from "@/lib/content/cq-research";
import styles from "../../learning-family.module.css";
import { sentenceGroups } from "@/lib/text/paragraphs";

export const metadata = { title: "Cultural intelligence research and articles" };

/**
 * A short, plain-language guide to published research on cultural intelligence (owner request, 2026-11-28).
 * Citations are facts checked against publication records; every summary is written for this program.
 * Nothing from the source library's own write-ups is reproduced.
 */
export default function CulturalIntelligenceResearchPage() {
  return <div className={styles.page}>
    <header className={styles.hero}><div className={styles.heroInner}>
      <p className={styles.eyebrow}>Cultural Intelligence</p>
      <h1>Research and articles</h1>
      <p className={styles.intro}>What studies say about cultural intelligence, in plain language, with what each one may mean for your work.</p>
    </div></header>
    <div className={`${styles.content} space-y-10`}>
      <section aria-labelledby="cq-read" className="max-w-3xl space-y-3 leading-7">
        <h2 id="cq-read" className="text-2xl font-semibold">Before you read</h2>
        <p>Cultural intelligence, often called CQ, is the ability to work well with people from different cultures. Researchers usually describe four parts: drive (wanting to learn), knowledge, strategy (planning and checking your thinking) and action.</p>
        <p>Most of these studies come from businesses, schools and other countries, not from Minnesota human services. Treat them as background that raises good questions, not as proof of what will happen in your team. None of them describes any one person or community.</p>
        <p><Link className="font-semibold underline" href="/learn/cultural-intelligence/research/case-studies">Case studies: how organizations have used it</Link> · <Link className="font-semibold underline" href="/learn/cultural-intelligence">Back to Cultural Intelligence</Link></p>
      </section>
      <nav aria-label="Research topics"><ul className="flex flex-wrap gap-x-5 gap-y-2">{cqResearchThemes.map(theme => <li key={theme.id}><a className="underline" href={`#${theme.id}`}>{theme.title}</a></li>)}</ul></nav>
      {cqResearchThemes.map(theme => <section key={theme.id} id={theme.id} aria-labelledby={`${theme.id}-title`} className="max-w-3xl">
        <h2 id={`${theme.id}-title`} className="text-2xl font-semibold">{theme.title}</h2>
        <>{sentenceGroups(theme.intro).map((part, n) => <p key={n} className="mt-2 leading-7">{part}</p>)}</>
        <ul className="mt-5 space-y-6">{theme.studies.map(study => <li key={study.title} className="border-t border-line pt-4">
          <h3 className="text-lg font-semibold">{study.title}</h3>
          <p className="mt-1 text-sm">{study.authors} ({study.year}). <em>{study.venue}</em>{study.details ? `, ${study.details}` : ""}.</p>
          <>{sentenceGroups(study.about).map((part, n) => <p key={n} className="mt-2 leading-7">{part}</p>)}</>
          <p className="mt-2 leading-7"><strong>A question for your work:</strong> {study.question}</p>
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {study.doi ? <a className="font-semibold underline" href={`https://doi.org/${study.doi}`} rel="noreferrer" target="_blank">Read at the publisher</a> : null}
            <a className="underline" href={study.listing} rel="noreferrer" target="_blank">Listing at the Cultural Intelligence Center</a>
          </p>
        </li>)}</ul>
      </section>)}
      <section aria-labelledby="cq-more" className="max-w-3xl space-y-3 leading-7">
        <h2 id="cq-more" className="text-2xl font-semibold">Find more research</h2>
        <p>The Cultural Intelligence Center keeps a much larger library of about {CQ_LIBRARY.approximateCount} studies. The selection here was chosen for questions that come up in public service.</p>
        <p><a className="font-semibold underline" href={CQ_LIBRARY.href} rel="noreferrer" target="_blank">Open the full research library at culturalq.com</a></p>
        <p className="text-sm">Summaries and questions on this page were written for this program. Study details were checked {CQ_LIBRARY.checked}. Some articles may require a subscription.</p>
      </section>
    </div>
  </div>;
}
