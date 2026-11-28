import type { RiseBlock, RiseCourse, RiseLesson } from "./types";

/**
 * What a Rise lesson says, as plain text for search and for Ask.
 *
 * This file imports nothing but types on purpose: the application reads it to build search documents,
 * and a build script can read it directly with node, so both describe a lesson with the same words.
 *
 * Order matters. The embedding model reads only the start of a document, so the teaching text comes
 * first and the practice material after it. Everything is included for word search: a good deal of a
 * lesson's substance sits in its accordions, tabs and scenarios, which the narration does not read.
 */
const plain = (text: string) => text.replace(/[“”]/g, "\"").replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim();

function teaching(block: RiseBlock): string[] {
  switch (block.kind) {
    case "text": return [block.heading ?? "", ...block.paragraphs];
    case "statement": return [block.text];
    case "twoColumn": return block.columns.map(column => `${column.heading}: ${column.text}`);
    case "numbered": return [block.heading, ...block.items];
    case "note": return [`${block.lead} ${block.text}`];
    case "quote": return [block.text];
    default: return [];
  }
}

function practice(block: RiseBlock): string[] {
  switch (block.kind) {
    case "accordion": case "tabs":
      return [block.heading, ...block.items.map(item => `${"title" in item ? item.title : item.label}: ${item.body}`)];
    case "flashcards": return [block.heading, ...block.cards.map(card => `${card.front}: ${card.back}`)];
    case "process": return [block.title, block.intro, ...block.steps.map(step => `${step.title}: ${step.body}`)];
    case "sorting": return [block.heading, block.intro, ...block.items.map(item => item.text), block.done];
    case "scenario": {
      const best = block.options.find(option => option.best);
      return [block.title, block.setup, ...(block.lines ?? []).map(line => `${line.role}: ${line.text}`),
        block.question, best ? `${best.text} ${best.feedback}` : ""];
    }
    case "check": {
      const correct = block.options.find(option => option.correct);
      return [block.question, correct?.text ?? "", block.right];
    }
    case "useAtWork": return [`Use this at work: ${block.tool}${block.step ? `, ${block.step}` : ""}. ${block.text}`];
    default: return [];
  }
}

/** A short description of the lesson: its opening paragraph. */
export function lessonSummary(lesson: RiseLesson): string {
  for (const block of lesson.blocks) if (block.kind === "text" && block.paragraphs[0]) return plain(block.paragraphs[0]);
  return plain(lesson.title);
}

/** Everything the lesson says, teaching text first. */
export function lessonText(course: RiseCourse, lesson: RiseLesson): string {
  const parts = [lesson.title, course.title, ...lesson.blocks.flatMap(teaching), ...lesson.blocks.flatMap(practice)];
  return plain(parts.filter(Boolean).join(" "));
}

/** Pages inside the application that the lesson sends people to: the tool step, the briefs. */
export function lessonLinks(lesson: RiseLesson): string[] {
  const links = lesson.blocks.flatMap(block => block.kind === "useAtWork"
    ? [block.href, ...(block.also ?? []).map(link => link.href)] : []);
  return [...new Set(links.filter(href => href.startsWith("/")))];
}

/** The tool steps a lesson teaches, as search tags. */
export function lessonSteps(lesson: RiseLesson): string[] {
  return [...new Set(lesson.blocks.flatMap(block => block.kind === "useAtWork" && block.step ? [block.step] : []))];
}
