import { lessonsForTool, toolkitStepLessons, toolsForLesson, TOOLKIT_HREF } from "./pairings";

/**
 * Connection map (owner-accepted 2026-11-27): when Ask is used from a page that is part of a connected pair,
 * Ask is told the other half, so its answer can point to the matching tool step or lesson.
 * The pairs come from the lessons' own "Use this at work" blocks (see pairings.ts), so every Rise course
 * and every tool it names is covered without a list kept here.
 */
export type ScreenConnection = { label: string; href: string };

/** Enough for Ask to name the right page without crowding the question. */
const LIMIT = 12;

export function screenConnections(path: string): ScreenConnection[] {
  const clean = path.replace(/[?#].*$/, "").replace(/\/$/, "");

  if (clean.startsWith("/courses/")) {
    const seen = new Set<string>();
    return toolsForLesson(clean)
      .map(item => ({ label: item.step ? `The "${item.step}" step in ${item.tool}` : item.tool, href: item.toolHref }))
      .filter(link => !seen.has(link.label) && seen.add(link.label)).slice(0, LIMIT);
  }

  if (clean === TOOLKIT_HREF || clean === "/learn/equity-toolkit") {
    // One lesson per step first, so all seven are named; then other courses that apply a step.
    const steps = toolkitStepLessons();
    const first = steps.flatMap(({ step, lessons }) => lessons.slice(0, 1).map(item => ({ label: `Lesson on ${step}`, href: item.lessonHref })));
    const more = steps.flatMap(({ step, lessons }) => lessons.slice(1).filter(item => item.courseId !== lessons[0].courseId)
      .map(item => ({ label: `${item.courseTitle}: ${item.lessonTitle} (applies ${step})`, href: item.lessonHref })));
    return [...first, ...more].slice(0, LIMIT);
  }

  if (clean.startsWith("/minnesota-communities")) {
    return toolkitStepLessons().filter(({ step }) => /results|Engaging/.test(step))
      .flatMap(({ step, lessons }) => lessons.slice(0, 1).map(item => ({ label: `Lesson on ${step} (using community briefs)`, href: item.lessonHref })));
  }

  // Any other page a lesson names as the place its skill is used.
  return lessonsForTool(clean).slice(0, LIMIT).map(item => ({ label: `${item.courseTitle}: ${item.lessonTitle}`, href: item.lessonHref }));
}
