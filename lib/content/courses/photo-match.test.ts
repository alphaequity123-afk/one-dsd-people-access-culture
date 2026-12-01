import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PHOTO_MATCH_CORRECTIONS, correctedCourseCover } from "./cover-overrides";
import { DEIA_CATALOG_COURSE_PACKS } from "./authored/deia-catalog";
import { riseCourse } from "./rise";
import { AVAILABLE_CATALOG_COURSE_IDS } from "./authored/deia-catalog/available-courses";

const publicFile = (src: string) => path.join(process.cwd(), "public", src.split("?")[0]);

describe("owner rule: photos match the course and are not repeated (December 1, 2026)", () => {
  const corrections = Object.entries(PHOTO_MATCH_CORRECTIONS);

  it("every corrected cover exists and has a description", () => {
    for (const [id, cover] of corrections) {
      expect(existsSync(publicFile(cover.src)), `${id}: ${cover.src}`).toBe(true);
      expect(cover.alt.trim().length, id).toBeGreaterThan(0);
    }
  });

  it("no two corrected courses share a cover", () => {
    const seen = new Map<string, string>();
    for (const [id, cover] of corrections) {
      expect(seen.get(cover.src), `${id} repeats ${cover.src}`).toBeUndefined();
      seen.set(cover.src, id);
    }
  });

  it("corrections take precedence over the earlier cover replacements", () => {
    for (const [id, cover] of corrections) expect(correctedCourseCover(id)).toEqual(cover);
  });

  it("the replaced African American community course keeps its own cover, and the replaced covers are not reused", () => {
    expect(PHOTO_MATCH_CORRECTIONS["somali-minnesota-brief"]?.src).toBe("/images/covers/somali-minnesota-brief.jpg");
    const corrected = new Set(corrections.map(([, cover]) => cover.src));
    for (const retired of ["/images/home/communities.jpg", "/images/covers/catalog/other-P801.webp", "/images/covers/catalog/other-P946.webp"]) {
      expect(corrected.has(retired)).toBe(false);
    }
  });

  it("leadership style courses that shared a photo now show their own cover", () => {
    for (const id of ["ls-14-ethical", "ls-15-transformative", "ls-16-inclusive", "wsc-01-what-this-framework-is"]) {
      const course = riseCourse(id);
      expect([`/images/covers/title-cards/${id}.png`, `/images/covers/generated/${id}.jpg`], id).toContain(course?.cover.src);
      expect(existsSync(publicFile(course!.cover.src))).toBe(true);
    }
  });

  it("a lesson photo in the course catalog appears in only one course, and lessons follow their course's corrected cover", () => {
    const owner = new Map<string, string>();
    for (const pack of DEIA_CATALOG_COURSE_PACKS.filter(pack => (AVAILABLE_CATALOG_COURSE_IDS as readonly string[]).includes(pack.course.id))) {
      const corrected = correctedCourseCover(pack.course.id);
      for (const lesson of pack.course.lessons) {
        for (const block of lesson.blocks) {
          if (block.type !== "image" || block.withheld) continue;
          expect(block.src.startsWith("/images/course-"), `${pack.course.id} keeps a recovered course photo`).toBe(false);
          expect(block.src.startsWith("/images/covers/title-cards/"), `${pack.course.id} shows a title card in a lesson`).toBe(false);
          if (corrected && block.src === pack.course.coverImage) expect(block.src).toBe(corrected.src);
          const first = owner.get(block.src);
          expect(first === undefined || first === pack.course.id ? undefined : first, `${pack.course.id} repeats ${block.src}`).toBeUndefined();
          owner.set(block.src, pack.course.id);
        }
      }
    }
  });
});
