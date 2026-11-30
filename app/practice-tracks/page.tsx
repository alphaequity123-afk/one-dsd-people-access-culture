import { Suspense } from "react";
import Link from "@/components/app-link";
import { LivingProgramHub } from "@/components/living-program-hub";

export const metadata = {
  title: "Guided practice tracks · One DSD People, Access and Culture",
  description:
    "Voluntary four-level developmental practice tracks, 12 Minnesota intercultural scenarios, 15-minute facilitation guides for the DSD Equity Team and ADSA Equity Committee, and One DSD Consult handoffs.",
};

export default function OneDsdPracticeTracksPage() {
  return (
    <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "2rem 1.25rem 3.5rem" }}>
      <p style={{ marginBottom: "0.75rem" }}>
        <Link href="/home">Home</Link> · <Link href="/work-packets">Work packets</Link> ·{" "}
        <Link href="/learn">Learn</Link>
      </p>
      <header
        style={{
          background: "#003865",
          color: "#ffffff",
          padding: "1.75rem 2rem",
          borderBottom: "4px solid #78be21",
          borderRadius: "6px",
        }}
      >
        <h1 style={{ margin: "0 0 0.5rem", fontSize: "2rem" }}>Guided practice tracks</h1>
        <p style={{ margin: 0, maxWidth: "68ch", lineHeight: 1.55 }}>
          Start where you are and build practical intercultural and disability-equity judgment one
          step at a time—rooted in Disability Services Division work and plugged into the shared One
          DHS backbone. Voluntary, private to your browser, and free of scores or credit tracking.
        </p>
      </header>

      <Suspense fallback={<p style={{ marginTop: "1.5rem" }}>Loading guided practice tracks...</p>}>
        <LivingProgramHub unitShort="One DSD" />
      </Suspense>
    </div>
  );
}
