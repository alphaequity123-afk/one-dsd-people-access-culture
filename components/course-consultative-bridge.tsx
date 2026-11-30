"use client";

import Link from "next/link";
import { useState } from "react";
import {
  WORK_PACKETS,
  WorkPacketId,
  buildWorkPacketDraft,
  detectPersonalIdentifier,
  downloadDraftFile,
  mentionsTribalContext,
  saveFolioEntry,
} from "@/lib/consultative/work-packets";
import "./consultative-styles.css";

function suggestPacketForCourse(title: string, nextStep?: string): WorkPacketId {
  const text = `${title} ${nextStep ?? ""}`.toLowerCase();
  if (/plain language|notice|letter|translat|interpreter|language/.test(text)) {
    return "plain-language-notice";
  }
  if (/meeting|access|caption|asl|accommodation|assistive/.test(text)) {
    return "meeting-access";
  }
  if (/community|listening|co-design|partner|tribal|engagement/.test(text)) {
    return "community-listening";
  }
  if (/policy|waiver|equity analysis|rule|olmstead|hcbs|rate/.test(text)) {
    return "policy-walkthrough";
  }
  if (/conflict|conversation|feedback|microaggression|repair|trust|emotion|value/.test(text)) {
    return "hard-conversation";
  }
  return "learning-lab-kit";
}

export function CourseConsultativeBridge({
  courseTitle,
  appliedNextStep,
}: {
  courseTitle: string;
  appliedNextStep?: string;
}) {
  const initialId = suggestPacketForCourse(courseTitle, appliedNextStep);
  const [packetId, setPacketId] = useState<WorkPacketId>(initialId);
  const [situation, setSituation] = useState<string>(appliedNextStep ?? "");
  const [draft, setDraft] = useState<string>(() => {
    const pkt = WORK_PACKETS.find((p) => p.id === initialId) ?? WORK_PACKETS[5];
    const firstKey = pkt.fields[0]?.key;
    const secondKey = pkt.fields[1]?.key;
    return buildWorkPacketDraft(initialId, "One DSD", {
      ...(firstKey ? { [firstKey]: courseTitle } : {}),
      ...(secondKey && appliedNextStep ? { [secondKey]: appliedNextStep } : {}),
    });
  });
  const [statusMessage, setStatusMessage] = useState<string>("");

  const packet = WORK_PACKETS.find((p) => p.id === packetId) ?? WORK_PACKETS[5];
  const combined = `${situation} ${draft}`;
  const piiWarning = detectPersonalIdentifier(combined);
  const hasTribal = mentionsTribalContext(combined);

  function handlePacketChange(nextId: WorkPacketId) {
    setPacketId(nextId);
    const pkt = WORK_PACKETS.find((p) => p.id === nextId) ?? WORK_PACKETS[5];
    const firstKey = pkt.fields[0]?.key;
    const secondKey = pkt.fields[1]?.key;
    setDraft(
      buildWorkPacketDraft(nextId, "One DSD", {
        ...(firstKey ? { [firstKey]: courseTitle } : {}),
        ...(secondKey && situation ? { [secondKey]: situation } : {}),
      })
    );
    setStatusMessage("");
  }

  function handleSituationChange(nextText: string) {
    setSituation(nextText);
    const firstKey = packet.fields[0]?.key;
    const secondKey = packet.fields[1]?.key;
    setDraft(
      buildWorkPacketDraft(packetId, "One DSD", {
        ...(firstKey ? { [firstKey]: courseTitle } : {}),
        ...(secondKey && nextText ? { [secondKey]: nextText } : {}),
      })
    );
    setStatusMessage("");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatusMessage("Draft copied to your clipboard.");
    } catch {
      setStatusMessage("Copy is unavailable in this browser. Use Download Word or Download text.");
    }
  }

  function handleSave() {
    saveFolioEntry({
      title: `${packet.title} — ${courseTitle}`,
      packetId: packet.id,
      unit: "One DSD",
      draft,
    });
    setStatusMessage("Saved to My Work Folio in this browser only.");
  }

  return (
    <details className="pac-drawer">
      <summary>Carry this course into your work (build a working draft)</summary>
      <div style={{ marginTop: "0.85rem" }}>
        <p style={{ marginTop: 0 }}>
          The completed course, podcast, and readings above stay untouched. Use this voluntary
          preparation sheet to turn one idea from <strong>{courseTitle}</strong> into a concrete
          draft for your next meeting, notice, or team huddle.
        </p>

        <div className="pac-draft-grid">
          <div className="pac-field">
            <label htmlFor="dsd-course-packet">Choose a work packet</label>
            <select
              id="dsd-course-packet"
              value={packetId}
              onChange={(e) => handlePacketChange(e.target.value as WorkPacketId)}
            >
              {WORK_PACKETS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>
          <div className="pac-field">
            <label htmlFor="dsd-course-situation">
              Your real work moment (leave out client names and private case details)
            </label>
            <input
              id="dsd-course-situation"
              type="text"
              value={situation}
              placeholder="Describe the upcoming decision, conversation, or access barrier..."
              onChange={(e) => handleSituationChange(e.target.value)}
            />
          </div>
        </div>

        <p style={{ fontSize: "0.93rem", color: "#2c4154" }}>{packet.guardrail}</p>

        {piiWarning ? (
          <div className="pac-pii-warning" role="alert">
            <strong>Privacy check:</strong> {piiWarning}. Please remove client names, email
            addresses, or case numbers before saving or sharing.
          </div>
        ) : null}

        {hasTribal ? (
          <div className="pac-pii-warning" role="status">
            <strong>Tribal sovereignty referral:</strong> Any Tribal Nation consultation or
            sovereignty question routes directly to the ADSA Tribal Collective or DHS Office of
            Indian Policy.
          </div>
        ) : null}

        <div className="pac-field">
          <label htmlFor="dsd-course-draft">Editable working draft</label>
          <textarea
            id="dsd-course-draft"
            className="pac-draft-textarea"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
        </div>

        <div className="pac-btn-row">
          <button
            type="button"
            className="pac-btn-primary"
            onClick={() =>
              downloadDraftFile(`${packet.title} — ${courseTitle}`, draft, "One DSD", "doc")
            }
          >
            Download Word (.doc)
          </button>
          <button
            type="button"
            className="pac-btn-secondary"
            onClick={() =>
              downloadDraftFile(`${packet.title} — ${courseTitle}`, draft, "One DSD", "txt")
            }
          >
            Download text (.txt)
          </button>
          <button type="button" className="pac-btn-secondary" onClick={handleCopy}>
            Copy draft
          </button>
          <button type="button" className="pac-btn-secondary" onClick={handleSave}>
            Save to My Work Folio
          </button>
          <Link
            className="pac-btn-secondary"
            href={`/work-packets?packet=${encodeURIComponent(packetId)}&context=${encodeURIComponent(courseTitle)}`}
          >
            Open full Work Packets
          </Link>
        </div>
        {statusMessage ? <p className="pac-status-note">{statusMessage}</p> : null}
      </div>
    </details>
  );
}
