import { riseCourses } from "@/lib/content/courses/rise/courses";
import { lessonLinks, lessonSteps, lessonSummary, lessonText } from "@/lib/content/courses/rise/indexable";
import { riseLessons } from "@/lib/content/courses/rise/types";
import type { Doc } from "./search";

/**
 * Every Rise lesson as a search document, so search and Ask can find it and cite the lesson itself.
 *
 * Rise courses are written as data in the repository, not published through the content database, so
 * nothing else puts them in front of retrieval. This builds the documents from the same course registry
 * the player uses: a course that can be opened can be found, with no second list to keep in step.
 *
 * One document per lesson, not per course. The embedding model reads only the start of a document, and
 * an answer that points to "step 4, benefits and burdens" is one a person can act on, where one that
 * points to a fourteen-lesson course is not. Lessons use the existing "course_lesson" type, so the
 * ranking rule that keeps lesson introductions from crowding out working resources applies to them too.
 */
export function riseLessonDocs(): Doc[] {
  return riseCourses.flatMap(course => {
    const sections = new Map(course.sections.flatMap(section => section.lessons.map(lesson => [lesson.id, section.title] as const)));
    return riseLessons(course).map(lesson => ({
      kind: "content" as const,
      // "curriculum-" is one of the identifiers the audit trail already accepts. Ask records which
      // documents it touched, and that record takes a closed set of identifier shapes for privacy
      // reasons; a lesson uses an existing shape rather than widening the set.
      id: `curriculum-rise-${lesson.id}`,
      title: `${lesson.title} · ${course.title}`,
      href: `/courses/${course.id}/${lesson.id}`,
      authority: "learning" as const,
      type: "course_lesson",
      status: "current",
      reviewDate: course.reviewed,
      scope: "agencywide",
      summary: lessonSummary(lesson),
      text: lessonText(course, lesson),
      tags: ["course", "lesson", course.title, sections.get(lesson.id) ?? "", ...lessonSteps(lesson)].filter(Boolean),
      intents: course.intents,
      graphLinks: lessonLinks(lesson),
      graphRelated: [`/courses/${course.id}`],
    }));
  });
}
