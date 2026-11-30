/**
 * Owner rule (2026-11-15, restated 2026-11-30): no system language anywhere — no notices about participation being
 * voluntary or optional, scores, credit, completion requirements or where progress is saved. Resources should feel like
 * help, never a burden. Only whole, exact boilerplate sentences are removed or shortened here, so real course subject
 * matter (a program that is "free, voluntary and confidential", "voluntary turnover") is never touched. Spoken material
 * (transcripts, captions) is skipped by the caller so it keeps matching its recording.
 */
const REMOVE = [
  "Participation in this learning is voluntary.",
  "Participation in this program is voluntary and does not replace required training.",
  "Participation in this program is voluntary.",
  "Participation is voluntary and does not count toward DHS-required training credits unless management, a director or DHS leadership expressly approves an exception.",
  "Participation is voluntary.",
  "Participation is optional.",
  "Learning is voluntary.",
  "Learning and reflection are voluntary.",
  "Voluntary, self-directed, no scores and no completion requirement.",
  "Voluntary and self-directed: no score, no ranking, no completion requirement, and you can keep personal reflections in your own notes.",
  "Voluntary and self-directed: no score, no ranking, no completion requirement.",
  "Voluntary and self-directed: no score, no completion requirement, and you can keep personal reflections in your own notes.",
  "There is no score.",
  "This optional course does not replace required training, the toolkit or authorized agency responsibilities.",
  "This course is voluntary and does not count as the training Minn. Stat. 43A.21 requires; the state's own training does that.",
  "Activity choices and lesson progress can be saved in this browser.",
  "Voluntary and educational; see bf-01 for the series rules.",
  "Category: Optional learning",
];

const REPLACE: Array<[string, string]> = [
  ["Participation is voluntary and lessons can be opened in any order.", "Lessons can be opened in any order."],
  ["Participation is voluntary, and every lesson is open without prerequisites.", "Every lesson is open without prerequisites."],
  ["This optional learning is one perspective within", "This is one perspective within"],
  ["For optional practice, choose", "For practice, choose"],
  [", plus optional practice", ""],
  [" · Voluntary learning", ""],
];


/** Whole sentences that are system language or name a consultant (owner rules 2026-11-30). Matched per sentence. */
const SENTENCE_PATTERNS: RegExp[] = [
  /(?:^|(?<=[.!?]\s))[^.!?]*\b(?:Equity and Inclusion Operations Consultant|consultant (?:program leadership|guidance|reply|response|approval)|seek consultant|The consultant leads)\b[^.!?]*[.!?](?=\s|$)/g,
  /(?:^|(?<=[.!?]\s))(?:Optional (?:intercultural )?(?:learning|practice)(?: routines)?|Learning (?:is|remains) voluntary|Required-training credit needs|Taking part is voluntary)[^.!?]*[.!?](?=\s|$)/g,
  /(?:^|(?<=[.!?]\s))[^.!?]*\b(?:voluntary-credit boundaries|this voluntary learning exercise|the voluntary course does not complete)\b[^.!?]*[.!?](?=\s|$)/g,
  /(?:^|(?<=\s))(?:Voluntary\.|No score\.|No team to join\.)(?=\s|$)/g,
];
/** Clauses removed from sentences that also carry a real duty. */
const CLAUSES: Array<[RegExp, string]> = [
  [/;\s*optional learning cannot delay reporting/gi, ""],
  [/,?\s*(?:optional learning|consultant reply|consultant response|consultant approval|course completion)(?=[, ]+(?:and |or )?[a-z ,]*(?:cannot|does not) (?:gate|delay))/gi, ""],
  [/\b(?:voluntary|practice voluntary) staff-development discussion\b/gi, "staff-development discussion"],
  [/\bA separate voluntary learning-circle\b/g, "A separate learning-circle"],
];

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const REMOVERS = REMOVE.map(sentence => new RegExp(`(^|[\\s>"])${escape(sentence)}(?=[\\s<"]|$)[ \\t]*`, "g"));
const TRIGGER = /oluntar|ptional|no score|There is no score|saved in this browser|onsultant|No team to join/i;

export function withoutSystemNotices(text: string): string {
  // Removing one sentence can expose another; repeat until nothing changes, so the result is stable.
  let current = text;
  for (let i = 0; i < 4; i++) {
    const next = cleanOnce(current);
    if (next === current) return current;
    current = next;
  }
  return current;
}

function cleanOnce(text: string): string {
  if (!text || !TRIGGER.test(text)) return text;
  let out = text;
  for (const [before, after] of REPLACE) out = out.split(before).join(after);
  for (const remover of REMOVERS) out = out.replace(remover, "$1");
  for (const [pattern, after] of CLAUSES) out = out.replace(pattern, after);
  for (const pattern of SENTENCE_PATTERNS) out = out.replace(pattern, "");
  if (out === text) return text;
  // Tidy what removed sentences leave behind: doubled spaces, empty paragraphs and bullets, extra blank lines.
  return out
    .replace(/[ \t]{2,}/g, " ")
    .replace(/<p>\s*<\/p>/g, "")
    .replace(/^[ \t]*[•\-][ \t]*$/gm, "")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^\s+/, "")
    .trimEnd() + (text.endsWith("\n") ? "\n" : "");
}
