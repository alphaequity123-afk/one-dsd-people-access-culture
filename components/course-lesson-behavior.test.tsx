import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { CourseLesson } from "./course-lesson";
import type { Lesson } from "@/lib/content/courses/source-types";

vi.mock("./geffen-course-read-aloud", () => ({ GeffenLessonReadAloud: () => null }));
vi.mock("./course-media-for-page", () => ({ CourseMediaSlot: () => null }));
vi.mock("./course-audio-discussion", () => ({ CourseAudioDiscussion: () => null, CourseAudioGuidance: () => null }));
afterEach(() => { cleanup(); localStorage.clear(); window.history.replaceState(null, "", "/"); vi.restoreAllMocks(); });

const EXPLANATION = "Learning exercises support practice. They do not diagnose, rank, or certify people.";
const lesson: Lesson = { id: "example", number: 1, title: "Notice what is happening", summary: "Practice a response.", minutes: 10, blocks: [
  { type: "text", heading: "Read the situation", body: "<p>Opening.</p>" },
  // One explanation for every choice, as 407 of the 3,391 published checks are written.
  { type: "knowledgeCheck", id: "same", question: "What can this course establish?", options: [
    { text: "A validated emotional-intelligence score.", correct: false },
    { text: "Practice in examining emotional information and choosing responses.", correct: true },
    { text: "Whether another person is fit for public service.", correct: false },
  ], feedbackCorrect: EXPLANATION, feedbackIncorrect: EXPLANATION },
  { type: "text", heading: "Plan the handoff", body: "<p>Middle.</p>" },
  { type: "knowledgeCheck", id: "distinct", question: "What helps the person move forward?", options: [
    { text: "Name the next contact", correct: true }, { text: "Repeat the policy", correct: false },
  ], feedbackCorrect: "Yes. A named contact helps.", feedbackIncorrect: "Look again at what happens next." },
] };
const open = async () => { const view = render(<CourseLesson courseId="test" lesson={lesson} objectives={["Describe a next step."]} />); await act(async () => {}); return view; };

describe("check your understanding", () => {
  it("tells the learner whether their choice was the supported one when the course wrote one explanation for all", async () => {
    const view = await open();
    fireEvent.click(view.getByRole("button", { name: "Next" }));
    const check = view.getByRole("group", { name: "What can this course establish?" });
    const status = () => check.querySelector("[role=status]");

    fireEvent.click(view.getByRole("radio", { name: "A validated emotional-intelligence score." }));
    fireEvent.click(check.querySelector("button")!);
    expect(status()?.getAttribute("data-answer")).toBe("incorrect");
    expect(status()?.textContent).toContain("Not quite. Read the explanation, then choose Try again to answer once more.");
    expect(status()?.textContent).toContain(EXPLANATION);

    fireEvent.click(check.querySelectorAll("button")[1]);
    expect(status()).toBeNull();
    fireEvent.click(view.getByRole("radio", { name: "Practice in examining emotional information and choosing responses." }));
    fireEvent.click(check.querySelector("button")!);
    expect(status()?.getAttribute("data-answer")).toBe("correct");
    expect(status()?.textContent).toBe(`Correct.${EXPLANATION}`);
  });

  it("leaves checks that already answer in their own words as written", async () => {
    const view = await open();
    for (let step = 0; step < 3; step += 1) fireEvent.click(view.getByRole("button", { name: "Next" }));
    const check = view.getByRole("group", { name: "What helps the person move forward?" });
    const submit = () => fireEvent.click(check.querySelector("button")!);
    fireEvent.click(view.getByRole("radio", { name: "Repeat the policy" }));
    submit();
    expect(check.querySelector("[role=status]")?.textContent).toBe("Look again at what happens next.");
    fireEvent.click(view.getByRole("radio", { name: "Name the next contact" }));
    submit();
    expect(check.querySelector("[role=status]")?.textContent).toBe("Yes. A named contact helps.");
  });
});

describe("lesson position", () => {
  it("resumes at the saved step when the lesson is reopened without a step in its address", async () => {
    const first = await open();
    fireEvent.click(first.getByRole("button", { name: "Next" }));
    fireEvent.click(first.getByRole("button", { name: "Next" }));
    expect(first.getByText("3 of 4")).toBeTruthy();
    expect(localStorage.getItem("pac-course-step:test:example")).toBe("lesson-topic-3");
    first.unmount();
    // The course overview links to the lesson's plain address.
    window.history.replaceState(null, "", "/courses/test/example");
    const again = await open();
    await waitFor(() => expect(again.getByText("3 of 4")).toBeTruthy());
    expect(window.location.search).toBe("?section=lesson-topic-3");
  });

  it("opens the step an address names, whatever was saved", async () => {
    localStorage.setItem("pac-course-step:test:example", "lesson-topic-3");
    window.history.replaceState(null, "", "/courses/test/example?section=lesson-topic-2");
    const view = await open();
    await waitFor(() => expect(view.getByText("2 of 4")).toBeTruthy());
  });

  it("says the lesson was reset, clears it, and returns to the first step", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    const view = await open();
    fireEvent.click(view.getByRole("button", { name: "Next" }));
    fireEvent.click(view.getByRole("radio", { name: "A validated emotional-intelligence score." }));
    fireEvent.click(view.getByRole("checkbox", { name: "Mark this lesson complete" }));
    expect(view.getByText("2 of 4")).toBeTruthy();

    fireEvent.click(view.getByRole("button", { name: "Reset this lesson" }));
    await waitFor(() => expect(view.getByText("1 of 4")).toBeTruthy());
    expect(view.getByText("Lesson reset. Your answers and progress for this lesson were cleared.")).toBeTruthy();
    expect(view.queryByText("Saved.")).toBeNull();
    expect((view.getByRole("checkbox", { name: "Mark this lesson complete" }) as HTMLInputElement).checked).toBe(false);
    expect((view.getByRole("radio", { name: "A validated emotional-intelligence score.", hidden: true }) as HTMLInputElement).checked).toBe(false);
    expect(localStorage.getItem("pac-course-step:test:example")).toBeNull();
    expect(window.location.search).toBe("");
  });

  it("keeps the lesson as it is when the reset is not confirmed", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(false);
    const view = await open();
    fireEvent.click(view.getByRole("button", { name: "Next" }));
    fireEvent.click(view.getByRole("button", { name: "Reset this lesson" }));
    expect(view.getByText("2 of 4")).toBeTruthy();
  });
});
