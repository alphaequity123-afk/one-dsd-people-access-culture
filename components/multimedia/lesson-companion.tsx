import type { ReactNode } from "react";
import { CriticalIncidentScene } from "./critical-incident-scene";
import { LearningCompanion } from "./learning-companion";
import { getLearningCompanion } from "./learning-companion-data";
import { LEARNING_DIALOGUES } from "./learning-dialogue-data";
import { LEARNING_CHART_ROUTES } from "./learning-evidence-chart";
import { LEARNING_HISTORY_ROUTES } from "./learning-history";
import { PlainLanguageComparison } from "./plain-language-comparison";

const sameLesson = (courseId: string, lessonId: string) => (item: { courseId: string; lessonId: string }) =>
  item.courseId === courseId && item.lessonId === lessonId;

/** True when a worked example, chart, conversation or history exists for this lesson. */
export function hasLearningCompanion(courseId: string, lessonId: string): boolean {
  const here = sameLesson(courseId, lessonId);
  return Boolean(getLearningCompanion(courseId, lessonId))
    || LEARNING_CHART_ROUTES.some(here) || LEARNING_DIALOGUES.some(here) || LEARNING_HISTORY_ROUTES.some(here);
}

/**
 * The "Explore further" material for a lesson, or undefined when the lesson has none.
 * Most lessons have none. Returning undefined keeps the lesson from gaining an empty step:
 * a fragment whose parts all render nothing still counts as content to the lesson player.
 */
export function lessonCompanion(courseId: string, lessonId: string): ReactNode | undefined {
  const extra = courseId === "plain-language-in-human-services" && lessonId === "pl-how" ? <PlainLanguageComparison />
    : courseId === "critical-incidents-in-the-work" && lessonId === "ci-write" ? <CriticalIncidentScene /> : null;
  const learning = hasLearningCompanion(courseId, lessonId) ? <LearningCompanion courseId={courseId} lessonId={lessonId} /> : null;
  return learning || extra ? <>{learning}{extra}</> : undefined;
}
