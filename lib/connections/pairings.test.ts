import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { riseCourses } from "@/lib/content/courses/rise/courses";
import { lessonsForTool, pairings, toolkitStep, toolkitStepLessons, toolsForLesson, TOOLKIT_HREF, TOOLKIT_STEPS } from "./pairings";

/** Pages a lesson may send people to that the One DSD front door serves, not this application. */
const FRONT_DOOR = [/^\/learn\/leadership(\/|$)/];

/** True when the application has a page for the path: an exact folder, or a dynamic segment in its place. */
function hasPage(href: string): boolean {
  let dirs = [path.join(process.cwd(), "app")];
  for (const part of href.split("/").filter(Boolean)) {
    dirs = dirs.flatMap(dir => [path.join(dir, part), ...["[id]", "[slug]", "[tool]", "[stage]", "[style]", "[card]", "[course]", "[lesson]", "[community]", "[name]"].map(d => path.join(dir, d))]).filter(existsSync);
    if (!dirs.length) return false;
  }
  return dirs.some(dir => existsSync(path.join(dir, "page.tsx")));
}

describe("course and tool pairings", () => {
  it("gives every Rise course at least one place to use its skill", () => {
    const paired = new Set(pairings().map(item => item.courseId));
    expect(riseCourses.filter(course => !paired.has(course.id)).map(course => course.id)).toEqual([]);
  });

  it("sends people only to pages that exist", () => {
    const internal = [...new Set(pairings().map(item => item.toolHref).filter(href => href.startsWith("/")))];
    const missing = internal.filter(href => !FRONT_DOOR.some(rule => rule.test(href)) && !hasPage(href));
    expect(missing).toEqual([]);
    for (const item of pairings()) expect(item.toolHref, item.lessonHref).toMatch(/^(\/|https:\/\/)/);
  });

  it("reads a lesson's wording as the tool's own step", () => {
    expect(toolkitStep("Step 3: Engaging communities")).toBe("Engaging communities");
    expect(toolkitStep("Preparation: the team and what it can't see")).toBe("Preparation");
    expect(toolkitStep("Step 6: Accountability, communication and evaluation")).toBe("Accountability, communication and evaluation");
    expect(toolkitStep("The full analysis")).toBeUndefined();
  });

  it("names a step of the tool wherever a lesson's wording looks like one", () => {
    const loose = pairings().filter(item => item.toolHref === TOOLKIT_HREF && /^Step \d/.test(item.step ?? "") && !item.toolStep);
    expect(loose.map(item => `${item.lessonHref}: ${item.step}`)).toEqual([]);
  });

  it("teaches every step of the Toolkit, starting with the Toolkit course's own lesson", () => {
    const steps = toolkitStepLessons();
    expect(steps.map(item => item.step)).toEqual([...TOOLKIT_STEPS]);
    expect(steps.map(item => item.lessons[0]?.lessonId)).toEqual([3, 4, 5, 6, 7, 9, 12].map(n => `dhs-equity-analysis-toolkit-${n}`));
  });

  it("brings lessons from other courses to the step they apply", () => {
    const engaging = toolkitStepLessons().find(item => item.step === "Engaging communities")!;
    expect(new Set(engaging.lessons.map(item => item.courseId)).size).toBeGreaterThan(1);
  });

  it("finds the same pair from either side", () => {
    for (const item of pairings().filter(pair => pair.toolHref.startsWith("/"))) {
      expect(lessonsForTool(item.toolHref).some(lesson => lesson.lessonHref === item.lessonHref), item.lessonHref).toBe(true);
      expect(toolsForLesson(item.lessonHref).some(tool => tool.toolHref === item.toolHref), item.lessonHref).toBe(true);
    }
  });

  it("lists each tool once for a course's opening page", () => {
    const tools = toolsForLesson("/courses/dc-s3-equity-vs-equality");
    expect(tools.map(item => item.toolHref)).toEqual([TOOLKIT_HREF]);
  });
});
