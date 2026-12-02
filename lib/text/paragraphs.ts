/**
 * Owner rule (2026-12-01): no wall of text on any page. A paragraph of more than about 110 words is
 * set as paragraphs of whole sentences. Only the layout of the words changes; every word stays.
 */
const ABBREVIATIONS = /(?:\b(?:St|Dr|Mr|Mrs|Ms|Mt|No|vs|etc|Inc|Co|Jr|Sr|Ave|Rev|Gov|Sen|Rep|Jan|Feb|Mar|Apr|Aug|Sept?|Oct|Nov|Dec|Fig|al|approx|e\.g|i\.e)|\b[A-Z]|\bU\.S|\bD\.C)\.$/;
const TARGET = 650;
const LIMIT = 700;

/** Splits plain text into paragraphs of whole sentences of about 650 characters; short text is returned whole. */
export function sentenceGroups(text: string, target = TARGET, size: (value: string) => number = value => value.length): string[] {
  if (size(text) <= LIMIT) return [text];
  const sentences: string[] = [];
  let start = 0;
  const boundary = /([.!?][”"’)\]]?)\s+(?=[“"‘(]?[A-Z0-9])/g;
  for (let m = boundary.exec(text); m; m = boundary.exec(text)) {
    const end = m.index + m[1].length;
    if (ABBREVIATIONS.test(text.slice(Math.max(start, end - 12), end))) continue;
    sentences.push(text.slice(start, end).trim());
    start = boundary.lastIndex;
  }
  sentences.push(text.slice(start).trim());
  const groups: string[] = [];
  let current = "";
  for (const sentence of sentences.filter(Boolean)) {
    if (current && size(current) + size(sentence) + 1 > target) { groups.push(current); current = sentence; }
    else current = current ? `${current} ${sentence}` : sentence;
  }
  if (current) groups.push(current);
  return groups;
}

const INLINE = /^(?:a|strong|em|b|i|span|abbr|sup|sub|cite|code|q|small|mark|time)$/i;

/** In an HTML fragment, splits long <p> paragraphs (with only inline markup inside) at sentence ends outside any tag. */
export function splitLongParagraphsHtml(html: string): string {
  return html.replace(/<p(\s[^>]*)?>([\s\S]*?)<\/p>/gi, (whole, attrs: string | undefined, inner: string) => {
    const plain = inner.replace(/<[^>]+>/g, "");
    if (plain.length <= LIMIT) return whole;
    const tags = inner.match(/<\/?([a-z0-9]+)/gi) ?? [];
    if (tags.some(tag => !INLINE.test(tag.replace(/^<\/?/, "")))) return whole;
    // Sentence ends at tag depth zero only, so a link or emphasis is never cut in two.
    const pieces: string[] = [];
    let depth = 0, last = 0;
    const token = /<\/?[a-z0-9]+[^>]*>|([.!?][”"’)\]]?)(\s+)(?=[“"‘(]?(?:<[^>]+>)*[A-Z0-9])/gi;
    for (let m = token.exec(inner); m; m = token.exec(inner)) {
      if (m[0].startsWith("<")) { if (!m[0].endsWith("/>")) depth += m[0].startsWith("</") ? -1 : 1; continue; }
      if (depth !== 0) continue;
      const end = m.index + m[1].length;
      if (ABBREVIATIONS.test(inner.slice(Math.max(last, end - 12), end).replace(/<[^>]+>/g, ""))) continue;
      pieces.push(inner.slice(last, end).trim());
      last = end + m[2].length;
    }
    pieces.push(inner.slice(last).trim());
    const groups: string[] = [];
    let current = "";
    for (const piece of pieces.filter(Boolean)) {
      const length = (current + piece).replace(/<[^>]+>/g, "").length;
      if (current && length > TARGET) { groups.push(current); current = piece; }
      else current = current ? `${current} ${piece}` : piece;
    }
    if (current) groups.push(current);
    return groups.map(group => `<p${attrs ?? ""}>${group}</p>`).join("");
  });
}

/** Plain text that may hold blank-line paragraphs: each paragraph, with long ones split. */
export function readableParagraphs(text: string): string[] {
  return text.replace(/\r\n?/g, "\n").split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).flatMap(p => sentenceGroups(p));
}

/** Like sentenceGroups, but never splits inside a Markdown link such as [label](https://…). */
export function sentenceGroupsKeepingLinks(text: string, target = TARGET): string[] {
  const links: string[] = [];
  const masked = text.replace(/\[[^\]]+\]\([^\s)]+\)/g, (link) => `\u0000${links.push(link) - 1}\u0000`);
  if (!links.length) return sentenceGroups(text, target);
  const restore = (value: string) => value.replace(/\u0000(\d+)\u0000/g, (_, n) => links[Number(n)]);
  return sentenceGroups(masked, target, value => restore(value).length).map(restore);
}
