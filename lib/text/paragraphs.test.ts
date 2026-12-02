import { describe, expect, it } from "vitest";
import { readableParagraphs, sentenceGroups, splitLongParagraphsHtml } from "./paragraphs";

const sentence = "Staff in St. Paul check each U.S. form with Dr. Lee before the review starts. ";
describe("no wall of text", () => {
  it("keeps short text whole", () => {
    expect(sentenceGroups("One short paragraph.")).toEqual(["One short paragraph."]);
  });
  it("splits long text at sentence ends, never after an abbreviation, keeping every word", () => {
    const text = sentence.repeat(20).trim();
    const groups = sentenceGroups(text);
    expect(groups.length).toBeGreaterThan(1);
    expect(groups.join(" ")).toBe(text);
    expect(groups.every(g => g.endsWith("starts."))).toBe(true);
  });
  it("splits a long HTML paragraph outside its links", () => {
    const inner = `${sentence.repeat(6)}See <a href="/x">the guide. It helps.</a> ${sentence.repeat(6)}`.trim();
    const out = splitLongParagraphsHtml(`<p class="x">${inner}</p><ul><li>kept</li></ul>`);
    expect(out.match(/<p class="x">/g)!.length).toBeGreaterThan(1);
    expect(out).toContain('<a href="/x">the guide. It helps.</a>');
    expect(out.replace(/<\/p><p class="x">/g, " ")).toBe(`<p class="x">${inner}</p><ul><li>kept</li></ul>`);
  });
  it("leaves a paragraph with block markup alone", () => {
    const html = `<p>${sentence.repeat(12)}<div>x</div></p>`;
    expect(splitLongParagraphsHtml(html)).toBe(html);
  });
  it("reads blank-line paragraphs in transcripts", () => {
    expect(readableParagraphs("Title\r\n\r\nCo-host: Welcome.")).toEqual(["Title", "Co-host: Welcome."]);
  });
});

describe("sentenceGroupsKeepingLinks", () => {
  it("never splits inside a Markdown link and keeps every word", async () => {
    const { sentenceGroupsKeepingLinks } = await import("./paragraphs");
    const sentence = "Families gather at [St. Paul. Events](https://example.org/a) for the festival every summer. ";
    const text = sentence.repeat(12).trim();
    const groups = sentenceGroupsKeepingLinks(text);
    expect(groups.length).toBeGreaterThan(1);
    for (const group of groups) expect((group.match(/\[/g) ?? []).length).toBe((group.match(/\]\(/g) ?? []).length);
    expect(groups.join(" ")).toBe(text);
  });
});
