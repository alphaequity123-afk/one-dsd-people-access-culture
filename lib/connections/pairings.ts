import { riseCourses } from "@/lib/content/courses/rise/courses";
import { riseLessons } from "@/lib/content/courses/rise/types";

/**
 * Course-to-tool pairings (connection map, owner-accepted 2026-11-27; applied throughout 2026-11-29).
 *
 * The pairings are written once, in each lesson's "Use this at work" block. This file reads them in both
 * directions, so a tool page can list the lessons that teach it without a second list to keep in step:
 * a lesson says where its skill is used, and the tool finds every lesson that named it.
 */
export type Pairing = {
  courseId: string; courseTitle: string;
  lessonId: string; lessonTitle: string; lessonHref: string;
  tool: string; toolHref: string;
  /** The step as the lesson wrote it. */
  step?: string;
  /** The tool's own name for that step, when the tool has named steps. */
  toolStep?: string;
};

/** The DHS Equity Analysis Toolkit's steps, in order, as the tool names them. */
export const TOOLKIT_HREF = "/equity-review/toolkit";
export const TOOLKIT_STEPS = [
  "Preparation",
  "Set desired results and outcomes",
  "Data",
  "Engaging communities",
  "Benefits and burdens",
  "Implementation",
  "Accountability, communication and evaluation",
] as const;
export type ToolkitStep = typeof TOOLKIT_STEPS[number];

/** Matches a lesson's wording ("Step 3: Engaging communities") to the tool's step. Whole-analysis labels match none. */
export function toolkitStep(label: string | undefined): ToolkitStep | undefined {
  if (!label) return undefined;
  const text = label.replace(/^Step \d+:\s*/i, "").toLowerCase();
  return TOOLKIT_STEPS.find(step => text.startsWith(step.toLowerCase()));
}

const clean = (href: string) => href.replace(/[?#].*$/, "").replace(/\/$/, "");

let cache: Pairing[] | undefined;
/** Every pairing in every Rise course, in course and lesson order. */
export function pairings(): Pairing[] {
  cache ??= riseCourses.flatMap(course => riseLessons(course).flatMap(lesson => lesson.blocks.flatMap(block => block.kind !== "useAtWork" ? [] : [{
    courseId: course.id, courseTitle: course.title,
    lessonId: lesson.id, lessonTitle: lesson.title, lessonHref: `/courses/${course.id}/${lesson.id}`,
    tool: block.tool, toolHref: clean(block.href), step: block.step,
    toolStep: clean(block.href) === TOOLKIT_HREF ? toolkitStep(block.step) : undefined,
  }, ...(block.also ?? []).filter(link => link.href.startsWith("/")).map(link => ({
    // A lesson's further links ("also") pair it with those pages too, e.g. the requirements page.
    courseId: course.id, courseTitle: course.title,
    lessonId: lesson.id, lessonTitle: lesson.title, lessonHref: `/courses/${course.id}/${lesson.id}`,
    tool: link.label, toolHref: clean(link.href), step: undefined, toolStep: undefined,
  }))])));
  return cache;
}

/** The tools a lesson (or, given a course page, any lesson of the course) sends people to. */
export function toolsForLesson(path: string): Pairing[] {
  const page = clean(path);
  const exact = pairings().filter(item => item.lessonHref === page);
  if (exact.length) return exact;
  const seen = new Set<string>();
  return pairings().filter(item => page === `/courses/${item.courseId}` && !seen.has(item.toolHref) && seen.add(item.toolHref));
}

/** The lessons that teach a tool page, one entry per lesson. */
export function lessonsForTool(path: string): Pairing[] {
  const page = clean(path);
  const seen = new Set<string>();
  return pairings().filter(item => item.toolHref === page && !seen.has(item.lessonHref) && seen.add(item.lessonHref));
}

export type StepLessons = { step: ToolkitStep; lessons: Pairing[] };
/**
 * For each step of the Toolkit, the lessons that teach it. The Toolkit course's own lesson comes first,
 * then lessons from other courses that apply the step.
 */
export function toolkitStepLessons(): StepLessons[] {
  const own = (item: Pairing) => item.courseId === "dhs-equity-analysis-toolkit" ? 0 : 1;
  return TOOLKIT_STEPS.map(step => {
    const seen = new Set<string>();
    const lessons = pairings()
      .filter(item => item.toolStep === step && !seen.has(item.lessonHref) && seen.add(item.lessonHref))
      .sort((a, b) => own(a) - own(b));
    return { step, lessons };
  });
}
