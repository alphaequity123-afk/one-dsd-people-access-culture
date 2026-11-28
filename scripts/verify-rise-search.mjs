/**
 * A Rise course that can be opened can be found. This check fails the build when that stops being true.
 *
 * Rise courses are data in the repository, not publications in the content database, so they reach
 * search and Ask only because lib/intelligence/retrieval/staff-search.ts adds them. Before that was
 * written, every Rise lesson was invisible to both, and nothing reported it. So this checks two things:
 * that each lesson yields a real search document, and that the line which adds them is still there.
 *
 * It reads the course folder and lib/content/courses/rise/indexable.ts directly, the same text the
 * application indexes. The saved vector file is a startup cache, not a requirement: a lesson without a
 * saved vector is embedded locally the first time it is searched for.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadRiseCourses } from "./media/rise-courses.mjs";

const rise = new URL("../lib/content/courses/rise/", import.meta.url);
const { lessonSummary, lessonText } = await import(new URL("indexable.ts", rise).href);
const { riseLessons } = await import(new URL("types.ts", rise).href);

const problems = [];
let lessons = 0;
const seen = new Set();
for (const course of await loadRiseCourses()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(course.reviewed ?? "")) problems.push(`${course.id}: no review date`);
  if (!Array.isArray(course.intents) || !course.intents.length) problems.push(`${course.id}: no intents, so Ask cannot prefer it for any kind of question`);
  for (const lesson of riseLessons(course)) {
    lessons += 1;
    if (seen.has(lesson.id)) problems.push(`${lesson.id}: used by more than one lesson`);
    seen.add(lesson.id);
    if (lessonSummary(lesson).length <= 40) problems.push(`${lesson.id}: nothing to summarize it by`);
    if (lessonText(course, lesson).length <= 400) problems.push(`${lesson.id}: too little text to be found`);
  }
}

const hook = readFileSync(fileURLToPath(new URL("../lib/intelligence/retrieval/staff-search.ts", import.meta.url)), "utf8");
if (!/\.\.\.riseLessonDocs\(\)/.test(hook)) problems.push("staff-search.ts no longer adds Rise lessons to search and Ask");

if (problems.length) throw new Error("Rise lessons are not all findable:\n  " + problems.join("\n  "));
console.log(`All ${lessons} Rise lessons are in search and Ask, each with a review date, intents and its own text.`);
