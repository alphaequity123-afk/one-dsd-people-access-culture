import { existsSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COVERS_4K, cover4k } from "./covers-4k";

describe("4K course covers", () => {
  it("has a real 4K copy beside each listed cover", () => {
    expect(COVERS_4K.size).toBeGreaterThan(250);
    for (const name of COVERS_4K) {
      expect(existsSync(`public/images/covers/generated/${name}.jpg`), name).toBe(true);
      const file = `public/images/covers/generated/4k/${name}.avif`;
      expect(existsSync(file), name).toBe(true);
      // A blank or cut-off picture compresses to a few hundred bytes.
      expect(statSync(file).size, name).toBeGreaterThan(20_000);
    }
  });
  it("only maps listed generated covers", () => {
    const [name] = COVERS_4K;
    expect(cover4k(`/images/covers/generated/${name}.jpg`)).toBe(`/images/covers/generated/4k/${name}.avif`);
    expect(cover4k("/images/covers/generated/ls-15-transformative.jpg")).toBeNull();
    expect(cover4k("/images/covers/accent-bias.webp")).toBeNull();
    expect(cover4k(`/images/covers/generated/../${name}.jpg`)).toBeNull();
  });
});
