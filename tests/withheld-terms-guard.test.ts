import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { OWNER_GIVEN_NAME_SOURCE, OWNER_NAME_SOURCE, WITHHELD_PHRASE_SOURCE } from "@/lib/program/withheld-terms";

/**
 * Owner decisions, December 20, 2026: the program owner's name does not appear anywhere in the
 * application, and neither does the withheld phrase (lib/program/withheld-terms.ts).
 *
 * This reads every text file the application serves, bundles, or hands to a model: pages and
 * components, the library of content and instructions, public files, the data the pages import,
 * and the reviewed copies that the build writes over public files. It fails on either term.
 *
 * Recordings cannot be read here. The ones known to say the owner's name are listed in the
 * pull request that added this test; they are media to re-record or retire, not text to edit.
 */
const root = path.resolve(__dirname, "..");
const SERVED = ["app", "components", "lib", "public", "data", "config/standalone-public-overrides/files"];
const TEXT = /\.(?:tsx?|jsx?|mjs|cjs|json|jsonl|html?|css|svg|txt|vtt|srt|md|mdx|xml|csv|ya?ml)$/i;

/** Files left out, each with the reason it cannot show either term to a reader or a model. */
const NOT_SERVED: Array<[RegExp, string]> = [
  [/^lib\/program\/withheld-terms\.ts$/, "The one module that spells the terms, to remove them. Server only; never sent to a browser or a model."],
  [/\.test\.(?:tsx?|mjs|cjs)$/, "Tests are not part of the running application."],
  [/^data\/source-snapshots\//, "Captured source records for the corpus scripts, with recorded hashes. No page or route imports them."],
  [/^data\/program-documents\/source-text\.json$/, "The supplied report text. No page or route imports it; lib/program/program-documents.ts publishes no document."],
];

/** Other people and places that share the given name. Subject matter, kept exactly as sourced. */
const OTHER_BEARERS = String.raw`Locke|Faye|Yia\s+Lee|Fisher|Klein`;
const OTHER_USES: RegExp[] = [
  // Also as written in the addresses of their cited sources ("…/locke-gary").
  new RegExp(String.raw`\b${OWNER_GIVEN_NAME_SOURCE}[\s-]+(?:${OTHER_BEARERS})\b`, "gi"),
  new RegExp(String.raw`\bLocke[,\s-]+${OWNER_GIVEN_NAME_SOURCE}\b`, "gi"),
  // The city in Indiana, in the essay on Minnesota's history and in its recording's transcript and captions.
  new RegExp(String.raw`\bChicago,\s+Detroit\s+and\s+${OWNER_GIVEN_NAME_SOURCE}\b`, "g"),
];

/**
 * Exact lines that keep an original for the record. The reviewed-language overlay
 * (lib/content/courses/historical-course-editorial.ts) replaces each before a course is published,
 * and `npm run verify:language` fails if the original changes, so these cannot be reworded here.
 */
const KEPT_ORIGINALS: Array<[RegExp, RegExp, string]> = [
  [/^lib\/content\/courses\/(?:recovered|historical-course-editorial)\.json$/, /"(?:introAudio|retiredAudio|before)": "\/media\/course-rec-intro-[a-z]+\.mp3\?v=5"/, "Address of a retired recording; the overlay publishes the course without it."],
  [/^lib\/content\/courses\/(?:recovered|historical-course-editorial)\.json$/, /"(?:treatment|before)": "Original instructional build · evidence spine of the program · \w+ on Listen and reflect"/, "Original course note; the overlay publishes its reviewed wording instead."],
  [/^lib\/program\/legacy-media-manifest\.json$/, /"(?:identity|href)": "\/?media\/course-rec-intro-[a-z]+\.mp3"/, "File name of a preserved recording. Nothing imports this list for display."],
];

const OWNER = new RegExp(String.raw`${OWNER_NAME_SOURCE}|(?<![A-Za-z])${OWNER_GIVEN_NAME_SOURCE}(?![A-Za-z])`, "gi");
const PHRASE = new RegExp(WITHHELD_PHRASE_SOURCE, "gi");

function servedTextFiles(): string[] {
  const listed = execFileSync("git", ["ls-files", "-z", "--", ...SERVED], { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return listed.split("\0").filter(file => file && TEXT.test(file) && !NOT_SERVED.some(([pattern]) => pattern.test(file)));
}

function findings(file: string, text: string): string[] {
  const found: string[] = [];
  text.split("\n").forEach((line, index) => {
    if (KEPT_ORIGINALS.some(([where, exact]) => where.test(file) && exact.test(line))) return;
    // JSON writes a line break as \n, which would otherwise hide a name that starts a line of text.
    const readable = OTHER_USES.reduce((value, pattern) => value.replace(pattern, " "), line.replace(/\\[nrt]/g, " "));
    for (const pattern of [OWNER, PHRASE]) {
      pattern.lastIndex = 0;
      const match = pattern.exec(readable);
      if (match) found.push(`${file}:${index + 1}: …${readable.slice(Math.max(0, match.index - 30), match.index + match[0].length + 30).trim()}…`);
    }
  });
  return found;
}

describe("the owner's name and the withheld phrase", () => {
  const files = servedTextFiles();

  it("reads the application's served text", () => {
    expect(files.length).toBeGreaterThan(1500);
    for (const required of ["components/pac-footer.tsx", "app/page.tsx", "lib/program/work.ts", "public/learning/self-directed/index.html", "public/audio/transcripts/dhs-equity-policy-and-toolkit.json", "data/organization/minnesota-dhs.json"]) {
      expect(files).toContain(required);
    }
  });

  it("appear nowhere in what the application serves or sends to a model", () => {
    const found: string[] = [];
    for (const file of files) {
      const text = readFileSync(path.join(root, file), "utf8");
      // A large-file placeholder holds no text of its own.
      if (text.startsWith("version https://git-lfs.github.com/spec/v1")) continue;
      found.push(...findings(file, text));
    }
    expect(found.slice(0, 40), `${found.length} occurrence(s). Write the owner by role ("the program owner") and reword the phrase; see lib/program/withheld-terms.ts.`).toEqual([]);
  }, 120_000);

  it("would catch each term, including behind a JSON line break, and allows the other bearers of the name", () => {
    const name = `${OWNER_GIVEN_NAME_SOURCE} ${"Bank"}s`;
    expect(findings("app/x.tsx", `<p>Property of ${name}</p>`)).toHaveLength(1);
    expect(findings("lib/x.json", `"text": "Prepared by\\r\\n${name}\\r\\nConsultant"`)).toHaveLength(1);
    expect(findings("lib/x.ts", `// ${OWNER_GIVEN_NAME_SOURCE} approved this`)).toHaveLength(1);
    expect(findings("public/x.html", `a digital ${"twin"}, a Digital-${"Twin"}s plan`)).toHaveLength(1);
    expect(findings("lib/x.json", `"${OWNER_GIVEN_NAME_SOURCE} Locke was governor"; Chicago, Detroit and ${OWNER_GIVEN_NAME_SOURCE}.`)).toEqual([]);
    expect(findings("lib/x.json", "Hungary and Calgary; Black banks; food banks")).toEqual([]);
  });
});
