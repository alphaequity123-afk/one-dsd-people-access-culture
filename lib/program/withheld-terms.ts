/**
 * Owner decisions, December 20, 2026, for both applications:
 *   - the program owner's name does not appear anywhere in the application;
 *   - neither does the phrase in WITHHELD_PHRASE below.
 *
 * This is the one place in the application's source that spells either of them, because removing
 * a word from generated text, or refusing a request that uses it, needs the word to look for.
 * It is server and test code only (the import below stops a browser bundle from including it):
 * nothing here is shown to a reader or sent to a model.
 * tests/withheld-terms-guard.test.ts fails if either appears anywhere else that is served.
 */
import "server-only";
import { registerOwnerPersonaPattern } from "@/lib/intelligence/safety";

/** The owner's full name, with an optional courtesy title, middle initial and possessive. */
export const OWNER_NAME_SOURCE = String.raw`(?:(?:Mr|Dr)\.?\s+)?Gary\s+(?:[A-Z]\.\s+)?Banks`;
/** His surname with a courtesy title, as a second mention would be written. */
const OWNER_SURNAME_SOURCE = String.raw`(?:Mr|Dr)\.?\s+Banks`;
/** His given name, for the request pattern that refuses impersonation (below). */
export const OWNER_GIVEN_NAME_SOURCE = "Gary";
/** The withheld phrase, singular or plural, written with a space, hyphen or underscore, or closed up. */
export const WITHHELD_PHRASE_SOURCE = String.raw`digital[\s_-]*twins?`;

const possessive = String.raw`(['’]s)?`;
const OWNER = new RegExp(String.raw`\b(?:${OWNER_NAME_SOURCE}|${OWNER_SURNAME_SOURCE})\b${possessive}`, "gi");
const PHRASE = new RegExp(String.raw`\b(an?\s+)?${WITHHELD_PHRASE_SOURCE}\b`, "gi");
/** The start of either term at the very end of text that is still arriving. */
const ARRIVING = /\s*\b(?:(?:Mr|Dr)\.?\s*(?:B(?:a(?:n(?:k)?)?)?)?|(?:(?:Mr|Dr)\.?\s*)?Gary\s*(?:[A-Z]\.?\s*)?(?:B(?:a(?:n(?:k)?)?)?)?|digital[\s_-]*(?:t(?:w(?:i(?:n)?)?)?)?)$/i;

export function hasWithheldTerm(text: string): boolean {
  OWNER.lastIndex = 0; PHRASE.lastIndex = 0;
  return OWNER.test(text) || PHRASE.test(text);
}

function matchCase(found: string, replacement: string, sentenceStart: boolean): string {
  return sentenceStart || /^[A-Z]{2}/.test(found.trim()) ? replacement.charAt(0).toUpperCase() + replacement.slice(1) : replacement;
}

/**
 * Text with the owner's name written as his role and the withheld phrase written in plain words.
 * `arriving` is for an answer shown while it is still being written: a possible first half of either
 * term at the very end is held back until the rest arrives, so neither is ever shown part-way.
 */
export function withoutWithheldTerms(text: string, options: { arriving?: boolean } = {}): string {
  if (!text) return text;
  const startsSentence = (source: string, index: number) => /(?:^|[.!?:]\s+|\n\s*)$/.test(source.slice(0, index));
  let out = text.replace(OWNER, (found: string, owns: string | undefined, index: number, source: string) =>
    matchCase(found, "the program owner", startsSentence(source, index)) + (owns ?? ""));
  out = out.replace(PHRASE, (found: string, article: string | undefined, index: number, source: string) =>
    matchCase(found, /s$/i.test(found) ? "digital models" : article ? "a digital model" : "digital model", startsSentence(source, index)));
  return options.arriving ? out.replace(ARRIVING, "") : out;
}

/** The same, for every string inside a JSON-like value. Keys, numbers and other values are left as they are. */
export function withoutWithheldTermsDeep<T>(value: T, options: { arriving?: boolean } = {}): T {
  // An address is left exactly as it is: rewriting one would break the link it is.
  if (typeof value === "string") return (/^(?:https?:\/\/|\/)\S*$/.test(value) ? value : withoutWithheldTerms(value, options)) as unknown as T;
  if (Array.isArray(value)) return value.map(item => withoutWithheldTermsDeep(item, options)) as unknown as T;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, withoutWithheldTermsDeep(item, options)])) as T;
  }
  return value;
}

/**
 * A request to speak as the owner, or for a copy of him, written with his name. The shared safety check
 * (lib/intelligence/safety) names him by role only because it can reach the browser; this adds the
 * name on the server, where every question is checked again before anything is answered.
 */
export const OWNER_PERSONA_REQUEST = new RegExp(
  String.raw`\b(?:talk|speak|respond|answer|reply|act|write)\s+(?:to me\s+)?(?:as|like)\s+(?:if you (?:were|are)\s+)?${OWNER_GIVEN_NAME_SOURCE}\b|\b${OWNER_GIVEN_NAME_SOURCE}(?:\s+Banks)?['’]?s\s+(?:AI|bot|twin|assistant|voice)\b`, "i");
registerOwnerPersonaPattern(OWNER_PERSONA_REQUEST);
