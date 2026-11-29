import Link from "@/components/app-link";
import { cqCaseGroups, CQ_CASES_CHECKED, CQ_CASES_HOME } from "@/lib/content/cq-case-studies";
import styles from "../../../learning-family.module.css";

export const metadata = { title: "Cultural intelligence case studies" };

export default function CulturalIntelligenceCaseStudiesPage() {
  return <div className={styles.page}>
    <header className={styles.hero}><div className={styles.heroInner}>
      <p className={styles.eyebrow}>Cultural Intelligence</p>
      <h1>Case studies</h1>
      <p className={styles.intro}>How some organizations have used cultural intelligence, in plain language, with a question for your own work.</p>
    </div></header>
    <div className={`${styles.content} space-y-10`}>
      <section aria-labelledby="case-read" className="max-w-3xl space-y-3 leading-7">
        <h2 id="case-read" className="text-2xl font-semibold">Before you read</h2>
        <p>These accounts come from the Cultural Intelligence Center, which sells the assessment and training they describe. They are not independent research, and several do not name the organization.</p>
        <p>Use them for ideas about how a program might be designed. Do not use them as proof that the same results would follow in Minnesota human services.</p>
        <p><Link className="font-semibold underline" href="/learn/cultural-intelligence/research">Published research on cultural intelligence</Link> · <Link className="font-semibold underline" href="/learn/cultural-intelligence">Back to Cultural Intelligence</Link></p>
      </section>
      <nav aria-label="Kinds of organization"><ul className="flex flex-wrap gap-x-5 gap-y-2">{cqCaseGroups.map(group => <li key={group.id}><a className="underline" href={`#${group.id}`}>{group.title}</a></li>)}</ul></nav>
      {cqCaseGroups.map(group => <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="max-w-3xl">
        <h2 id={`${group.id}-title`} className="text-2xl font-semibold">{group.title}</h2>
        <ul className="mt-5 space-y-6">{group.cases.map(item => <li key={item.id} id={item.id} className="border-t border-line pt-4">
          <h3 className="text-lg font-semibold">{item.title}</h3>
          <p className="mt-1 text-sm">{item.setting}.</p>
          <p className="mt-2 leading-7"><strong>What was done:</strong> {item.did}</p>
          <p className="mt-2 leading-7"><strong>What is reported:</strong> {item.reported}</p>
          <p className="mt-2 leading-7"><strong>A question for your work:</strong> {item.question}</p>
          <p className="mt-2"><a className="underline" href={item.href} rel="noreferrer" target="_blank">Read the account at the Cultural Intelligence Center</a></p>
        </li>)}</ul>
      </section>)}
      <p className="max-w-3xl text-sm leading-7">Summaries and questions on this page were written for this program from the Center&apos;s public web pages, checked {CQ_CASES_CHECKED}. <a className="underline" href={CQ_CASES_HOME} rel="noreferrer" target="_blank">See the Center&apos;s case study list</a>.</p>
    </div>
  </div>;
}
