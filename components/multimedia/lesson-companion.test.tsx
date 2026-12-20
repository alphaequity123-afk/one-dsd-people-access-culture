import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { CourseLesson } from "../course-lesson";
import { LearningCompanion } from "./learning-companion";
import { hasLearningCompanion, lessonCompanion } from "./lesson-companion";
import { LEARNING_COMPANIONS } from "./learning-companion-data";
import { LEARNING_DIALOGUES } from "./learning-dialogue-data";
import { LEARNING_CHART_ROUTES } from "./learning-evidence-chart";
import { LEARNING_HISTORY_ROUTES } from "./learning-history";
import type { Lesson } from "@/lib/content/courses/source-types";

vi.mock("../geffen-course-read-aloud", () => ({ GeffenLessonReadAloud: () => null }));
vi.mock("../course-media-for-page", () => ({ CourseMediaSlot: () => null }));
vi.mock("../course-audio-discussion", () => ({ CourseAudioDiscussion: () => null, CourseAudioGuidance: () => null }));
vi.mock("@/components/learning-audio", () => ({ LearningAudio: () => null }));
afterEach(() => { cleanup(); localStorage.clear(); window.history.replaceState(null, "", "/"); });

const lesson: Lesson = { id: "example", number: 1, title: "A clear next step", summary: "Practice a useful handoff.", minutes: 10, blocks: [
  { type: "text", heading: "Read the situation", body: "<p>Opening.</p>" },
  { type: "text", heading: "Plan the handoff", body: "<p>Middle.</p>" },
  { type: "text", heading: "Review the result", body: "<p>Closing.</p>" },
] };

describe("lesson companion (Explore further)", () => {
  it("gives a lesson without companion material no companion at all", () => {
    // Lessons named in the 2026-12-20 smoke test as showing an empty "Explore further" step.
    for (const [courseId, lessonId] of [["anti-racism-resource", "ar-whose-work"], ["cultural-humility-vs-checklist", "hu-check"], ["ei-understanding-emotions", "ei-understanding-emotions-1"]]) {
      expect(hasLearningCompanion(courseId, lessonId)).toBe(false);
      expect(lessonCompanion(courseId, lessonId)).toBeUndefined();
    }
  });

  it("agrees with what the companion actually renders for every listed lesson", () => {
    const listed = [...LEARNING_COMPANIONS, ...LEARNING_CHART_ROUTES, ...LEARNING_DIALOGUES, ...LEARNING_HISTORY_ROUTES];
    expect(listed.length).toBeGreaterThan(0);
    for (const { courseId, lessonId } of listed) {
      expect(hasLearningCompanion(courseId, lessonId)).toBe(true);
      expect(renderToStaticMarkup(<LearningCompanion courseId={courseId} lessonId={lessonId} />)).not.toBe("");
    }
    expect(renderToStaticMarkup(<LearningCompanion courseId="anti-racism-resource" lessonId="ar-whose-work" />)).toBe("");
  });

  it("keeps the two lesson-specific activities", () => {
    expect(lessonCompanion("plain-language-in-human-services", "pl-how")).toBeDefined();
    expect(lessonCompanion("critical-incidents-in-the-work", "ci-write")).toBeDefined();
  });

  it("does not create or count an Explore further step when there is no companion", async () => {
    const view = render(<CourseLesson courseId="anti-racism-resource" lesson={lesson} objectives={["Describe a next step."]} companion={lessonCompanion("anti-racism-resource", "ar-whose-work")} />);
    await act(async () => {});
    expect(view.container.querySelector("#lesson-companion")).toBeNull();
    expect(view.queryByRole("button", { name: "Explore further" })).toBeNull();
    expect(view.getByText("1 of 3")).toBeTruthy();
  });

  it("creates and counts the step when the lesson has companion material", async () => {
    const [{ courseId, lessonId }] = LEARNING_COMPANIONS;
    const view = render(<CourseLesson courseId={courseId} lesson={lesson} objectives={["Describe a next step."]} companion={lessonCompanion(courseId, lessonId)} />);
    await act(async () => {});
    expect(view.container.querySelector("#lesson-companion")?.textContent).not.toBe("");
    expect(view.getByText("1 of 4")).toBeTruthy();
  });
});
