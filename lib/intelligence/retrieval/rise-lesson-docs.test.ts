import { describe, expect, it } from "vitest";
import { riseCourses } from "@/lib/content/courses/rise/courses";
import { riseLessons } from "@/lib/content/courses/rise/types";
import { publicRetrievalDocumentEligible } from "./public-course-boundary";
import { riseLessonDocs } from "./rise-lesson-docs";
import { searchDocs } from "./search";

/**
 * A course that can be opened can be found. These checks are what turn that from an intention into
 * something the test run enforces: before them, every Rise course was absent from search and from Ask.
 */
describe("Rise lessons in search and Ask", () => {
  const docs = riseLessonDocs();
  const lessons = riseCourses.flatMap(course => riseLessons(course).map(lesson => ({ course, lesson })));

  it("has one document for every lesson of every Rise course", () => {
    expect(lessons.length).toBeGreaterThan(50);
    expect(docs).toHaveLength(lessons.length);
    for (const { course, lesson } of lessons) {
      expect(docs.find(doc => doc.href === `/courses/${course.id}/${lesson.id}`), `${lesson.id} is missing from search`).toBeTruthy();
    }
  });

  it("gives every document a distinct identity", () => {
    expect(new Set(docs.map(doc => doc.id)).size).toBe(docs.length);
    expect(new Set(docs.map(doc => doc.href)).size).toBe(docs.length);
  });

  it("carries enough of each lesson to be found by what it teaches", () => {
    for (const doc of docs) {
      expect(doc.summary.length, `${doc.id} has no summary`).toBeGreaterThan(40);
      expect(doc.text.length, `${doc.id} has too little text`).toBeGreaterThan(400);
      expect(doc.reviewDate, `${doc.id} has no review date`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(doc.intents.length, `${doc.id} has no intents`).toBeGreaterThan(0);
      expect(doc.type).toBe("course_lesson");
    }
  });

  it("includes what the narration does not read: accordions, scenarios and the right answers", () => {
    const boundary = docs.find(doc => doc.href.endsWith("/bf-07-1"))!;
    expect(boundary.text).toContain("Retaliation");
    expect(boundary.text).toContain("not intended to harass");
    const toolkit = docs.find(doc => doc.href.endsWith("/dhs-equity-analysis-toolkit-8"))!;
    expect(toolkit.text).toContain("Equity director");
  });

  it("passes the same eligibility check as every other search document", () => {
    for (const doc of docs) expect(publicRetrievalDocumentEligible(doc), `${doc.id} is not eligible`).toBe(true);
  });

  it("links each lesson to the tool step it teaches and to its course", () => {
    const step = docs.find(doc => doc.href.endsWith("/dhs-equity-analysis-toolkit-7"))!;
    expect(step.graphLinks).toContain("/equity-review/toolkit");
    expect(step.graphRelated).toEqual(["/courses/dhs-equity-analysis-toolkit"]);
    expect(step.tags.some(tag => /benefits and burdens/i.test(tag))).toBe(true);
  });

  it("is found by a plain question about what a lesson teaches", () => {
    const hits = searchDocs("someone asked me to keep an allegation confidential", docs, { limit: 5 });
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.some(hit => /^\/courses\/bf-0[17]/.test(hit.href))).toBe(true);
  });
});
