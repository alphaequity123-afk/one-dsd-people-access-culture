/**
 * These courses are Minnesota state content, so they use American spelling. The recorder depends on it
 * too: Whisper transcribes American forms, so a British spelling fails sentence verification after five
 * attempts and stops a recording run that may already be an hour in. Catching it before the run costs
 * nothing; catching it during one costs the run.
 */

/** Words that legitimately end in -ise or -yse in American English, so the -ise rule must skip them. */
const ALLOWED = new Set(["wise", "rise", "arise", "promise", "otherwise", "precise", "surprise", "raise",
  "praise", "advise", "revise", "supervise", "exercise", "concise", "expertise", "comprise", "devise",
  "likewise", "franchise", "merchandise", "compromise", "paradise", "disguise", "improvise", "despise",
  "chastise", "excise", "incise", "demise", "treatise", "noise", "poise", "cruise", "bruise", "guise"]);

const RULES = [
  { pattern: /\b\w+is(e|es|ed|ing)\b/gi, fix: word => word.replace(/is(e|es|ed|ing)\b/i, "iz$1") },
  { pattern: /\b\w+isation(s)?\b/gi, fix: word => word.replace(/isation/i, "ization") },
  { pattern: /\bpractis(e|es|ed|ing)\b/gi, fix: word => word.replace(/practis/i, "practic") },
  { pattern: /\banalys(e|es|ed|ing)\b/gi, fix: word => word.replace(/analys/i, "analyz") },
  { pattern: /\b\w*(our)(s|ed|ing|able)?\b/gi, fix: word => word.replace(/our/i, "or") },
  { pattern: /\b(centre|defence|offence|programme|judgement|acknowledgement|counselling|modelling|labelling|fulfil|whilst|amongst|learnt|travelling|metre|theatre|licence)\b/gi,
    fix: word => ({ centre: "center", defence: "defense", offence: "offense", programme: "program",
      judgement: "judgment", acknowledgement: "acknowledgment", counselling: "counseling",
      modelling: "modeling", labelling: "labeling", fulfil: "fulfill", whilst: "while",
      amongst: "among", learnt: "learned", travelling: "traveling", metre: "meter",
      theatre: "theater", licence: "license" }[word.toLowerCase()] ?? word) },
];

/** Words containing "our" that are already American. */
const OUR_OK = /^(our|ours|hour|hours|four|fourth|flour|tour|tours|pour|pours|poured|your|yours|sour|court|courts|source|sources|resource|resources|journal|journey|course|courses|outsource|discourse|nourish|flourish|flourishing|favorite)$/i;

/**
 * Every British spelling in the text, as { found, expected }, first sighting of each word only.
 */
export function britishSpellings(text) {
  const hits = new Map();
  for (const { pattern, fix } of RULES) {
    for (const [word] of text.matchAll(pattern)) {
      const lower = word.toLowerCase();
      // "raises" and "raising" are inflections of an allowed word, so compare the base form too.
      const bases = [lower, lower.replace(/s$/, ""), lower.replace(/d$/, ""), lower.replace(/ing$/, "e")];
      if (bases.some(base => ALLOWED.has(base)) || OUR_OK.test(lower) || hits.has(lower)) continue;
      const expected = fix(word);
      if (expected && expected.toLowerCase() !== lower) hits.set(lower, { found: word, expected });
    }
  }
  return [...hits.values()];
}
