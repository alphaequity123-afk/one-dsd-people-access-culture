import { Suspense } from "react";
import Link from "next/link";
import { WorkPacketBuilder } from "@/components/work-packet-builder";

export const metadata = {
  title: "Work packets · One DSD People, Access and Culture",
  description:
    "Voluntary preparation drafts for accessible meetings, plain-language notices, hard conversations, policy walk-throughs, community listening, and 15-minute team learning labs.",
};

export default function OneDsdWorkPacketsPage() {
  return (
    <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "2rem 1.25rem 3.5rem" }}>
      <p style={{ marginBottom: "0.75rem" }}>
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
        <h1 style={{ margin: "0 0 0.5rem", fontSize: "2rem" }}>Work packets</h1>
        <p style={{ margin: 0, maxWidth: "68ch", lineHeight: 1.55 }}>
          Turn One DSD courses and disability equity principles into a working draft you can edit,
          download, and use today. Participation is voluntary and non-credit; saved drafts stay
          strictly in your own browser.
        </p>
      </header>

      <Suspense fallback={<p style={{ marginTop: "1.5rem" }}>Loading work packets...</p>}>
        <WorkPacketBuilder unitShort="One DSD" />
      </Suspense>
    </div>
  );
}
