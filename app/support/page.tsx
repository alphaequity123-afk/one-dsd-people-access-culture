import { HubConsultativeStrip } from "@/components/hub-consultative-strip";
import type { Metadata } from "next";
import styles from "@/components/workspace-presentation.module.css";
import Link from "@/components/app-link";
import { ProgramContextNote } from "@/components/program-context";
import { SupportContextOptions } from "@/components/support-context-options";
import { PageIntro } from "@/components/ui";
import { ROUTES } from "@/lib/constants";
import { EditableSurfaceRegion, prepareEditableSurface } from "@/components/editable-surface";
import { stringValue } from "@/lib/content/staff-surface-registry";
import { ExplainerVideo } from "@/components/explainer-video";

export const metadata: Metadata = { title: ROUTES.support.label };

export default async function SupportPage({ searchParams }: { searchParams?: Promise<{ view?: string }> }) {
  const surface = await prepareEditableSurface("support.page");
  const copy = surface.values;
  const doors = [ROUTES.ask.href, ROUTES.library.href, ROUTES.rightPerson.href, ROUTES.areas.href].map((href, index) => ({
    href,
    title: stringValue(copy, `door${index}Title`),
    description: stringValue(copy, `door${index}Description`),
  })).filter(door => door.href !== ROUTES.ask.href);
  if ((await searchParams)?.view !== "guidance") return (
    <>
    <EditableSurfaceRegion surface={surface} className="pilot-topic">
      <header>
        <h1>{stringValue(copy, "introTitle")}</h1>
        <p>{stringValue(copy, "introLede")}</p>
      </header>
      <section aria-label="Support resources">
        <ul className="pilot-topic-rows">
          {doors.map(door => <li key={door.href}><Link href={door.href}><strong>{door.title}</strong><span>{door.description}</span></Link></li>)}
          <li><Link href="/support/directory"><strong>DHS offices and guidance</strong></Link></li>
          <li><Link href="/support?view=guidance"><strong>When another team can help</strong><span>Find guidance for referrals, access barriers and questions about support.</span></Link></li>
        </ul>
      </section>
    </EditableSurfaceRegion>
  );
  return (
    <EditableSurfaceRegion surface={surface}>
      <PageIntro title="When another team can help" />
      <div className="wrap space-y-8 py-8">
        <Link href="/support">Back to Support</Link>
        <ProgramContextNote />
        <ExplainerVideo id="right-person" />
        <ul className={styles.supportDirectory}>
          {doors.map((door) => <li key={door.href}><Link href={door.href} className={styles.directoryLink}><strong>{door.title}</strong><span>{door.description}</span></Link></li>)}
        </ul>
        <p><Link href="/support/directory">DHS offices and guidance</Link></p>
        <div className={styles.supportLower}>
        <SupportContextOptions copy={copy} />
        <aside className={styles.supportNotes}>
        <div>
          <p className="kicker">{stringValue(copy, "boundaryKicker")}</p>
          <p className="m-0">{stringValue(copy, "boundaryBody")}</p>
          <p className="mt-2">
            <Link href="/support/right-person">{stringValue(copy, "boundaryLink")}</Link>
          </p>
        </div>
        <div>
          <p className="kicker">{stringValue(copy, "accessKicker")}</p>
          <p className="m-0 text-sm">{stringValue(copy, "accessBody")}</p>
        </div>
        </aside>
        </div>
        <details className={styles.resultInvitation}>
          <summary className="cursor-pointer font-semibold">About support</summary>
          <p>Use the Library, common questions, or Find the right person for guidance with your work.</p>
        </details>
      </div>
    </EditableSurfaceRegion>
      <HubConsultativeStrip
        eyebrow="80/20 Human-Centered Consultation"
        title="Arrive at human consultation ten steps ahead"
        guidance="Use the digital preparation tools for the patient first 80%—sorting assumptions, testing scenarios, and drafting options—then bring a clean, de-identified handoff summary into live conversation with One DSD Consult, the DSD Equity Team, or the ADSA Equity Committee."
        actions={[
          { label: "Build a Human Consultation Handoff", href: "/practice-tracks#handoff", note: "Generate a non-PII summary with built-in privacy checks and automatic Tribal sovereignty routing." },
          { label: "Open Work Packets", href: "/work-packets", note: "Bring a working draft rather than a blank page to your next consultation or review." },
          { label: "Four-Level Practice Tracks", href: "/practice-tracks", note: "Explore voluntary guidance before deciding whether formal routing or human coaching is needed." },
        ]}
        guardrailNote="Mandatory Tribal route: Any Tribal Nation consultation or sovereignty context routes directly to the ADSA Tribal Collective and DHS Office of Indian Policy."
      />
    </>
  );
}
