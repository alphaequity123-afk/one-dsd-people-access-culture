/**
 * Lists everything a Rise course needs recorded: each lesson's narration (read by Kelly, C3) and each
 * spoken scenario line (read by its own cast member). Writes one job file the local recorder reads, so
 * the recorder never parses the course source itself.
 *
 *   node scripts/media/rise-recording-jobs.mjs --course dhs-equity-analysis-toolkit --out output/rise-jobs.json
 *
 * With no --course it lists every Rise course. Narration text comes from narrationScript, the same
 * function the player shows beside the audio as its transcript.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { britishSpellings } from "./american-spelling.mjs";

const root = resolve(import.meta.dirname, "../..");
const { loadRiseCourses } = await import(`file://${root}/scripts/media/rise-courses.mjs`);
const { narrationScript, riseLessons } = await import(`file://${root}/lib/content/courses/rise/types.ts`);

const argument = name => {
  const i = process.argv.indexOf(name);
  return i === -1 ? undefined : process.argv[i + 1];
};

const courses = await loadRiseCourses();
const wanted = argument("--course");
const chosen = wanted ? courses.filter(course => course.id === wanted) : courses;
if (!chosen.length) throw new Error(`No Rise course with id ${wanted}`);

const jobs = [];
for (const course of chosen) {
  for (const lesson of riseLessons(course)) {
    const lines = [];
    lesson.blocks.forEach((block, blockIndex) => {
      if (block.kind !== "scenario" || !block.lines) return;
      block.lines.forEach((line, lineIndex) => {
        lines.push({ key: `${blockIndex}.${lineIndex}`, cast: line.cast, role: line.role, text: line.text });
      });
    });
    jobs.push({
      course: course.id,
      lesson: lesson.id,
      title: lesson.title,
      narration: { cast: 3, text: narrationScript(lesson.title, lesson.blocks) },
      lines,
    });
  }
}

// American spelling, checked before a run rather than during one (see american-spelling.mjs).
const spellings = [];
for (const job of jobs) {
  const text = [job.narration.text, ...job.lines.map(line => line.text)].join(" ");
  for (const hit of britishSpellings(text)) spellings.push(`${job.lesson}: "${hit.found}" should be "${hit.expected}"`);
}
if (spellings.length) throw new Error("These courses use American spelling:\n  " + spellings.join("\n  "));

const out = resolve(root, argument("--out") ?? "output/rise-recording-jobs.json");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify({ generated: new Date().toISOString().slice(0, 10), jobs }, null, 1) + "\n", "utf8");
const words = jobs.reduce((n, job) => n + job.narration.text.split(/\s+/).length + job.lines.reduce((m, l) => m + l.text.split(/\s+/).length, 0), 0);
console.log(`${jobs.length} lessons, ${jobs.reduce((n, j) => n + j.lines.length, 0)} spoken lines, about ${words} words. Wrote ${out}`);
