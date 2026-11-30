import { describe, expect, it } from "vitest";
import { screenConnections } from "./screen-connections";

describe("connected pages for Ask", () => {
  it("points a Toolkit lesson to its step in the tool", () => {
    const [link] = screenConnections("/courses/dhs-equity-analysis-toolkit/dhs-equity-analysis-toolkit-5");
    expect(link.href).toBe("/equity-review/toolkit");
    expect(link.label).toContain("Data");
  });
  it("points the tool to a lesson for each of the six steps and preparation, then to other courses", () => {
    const links = screenConnections("/equity-review/toolkit");
    expect(links.slice(0, 7).map(link => link.label)).toEqual(["Preparation", "Set desired results and outcomes", "Data", "Engaging communities",
      "Benefits and burdens", "Implementation", "Accountability, communication and evaluation"].map(step => `Lesson on ${step}`));
    expect(links.length).toBeGreaterThan(7);
    expect(links.length).toBeLessThanOrEqual(12);
  });
  it("points community briefs to the results and engagement lessons", () => {
    expect(screenConnections("/minnesota-communities/somali").map(link => link.label).join(" ")).toMatch(/results[\s\S]*Engaging/);
  });
  it("points every Rise lesson with a place to use its skill to that place", () => {
    const [link] = screenConnections("/courses/ls-02-laissez-faire/ls-02-laissez-faire-1");
    expect(link?.href).toBe("/learn/leadership/styles/laissez-faire");
  });
  it("points a page that lessons name to those lessons", () => {
    const links = screenConnections("/learn/leadership/styles/laissez-faire");
    expect(links.length).toBeGreaterThan(0);
    expect(links.every(link => link.href.startsWith("/courses/ls-02-laissez-faire/"))).toBe(true);
  });
  it("ignores a query string or a trailing slash", () => {
    expect(screenConnections("/equity-review/toolkit/?from=course")).toEqual(screenConnections("/equity-review/toolkit"));
  });
  it("adds nothing for unrelated pages", () => {
    expect(screenConnections("/learn/leadership")).toEqual([]);
  });
});
