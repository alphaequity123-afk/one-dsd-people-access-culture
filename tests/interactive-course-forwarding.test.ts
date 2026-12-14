import { describe, expect, it } from "vitest";
import { forwardDestination, type ForwardRequest } from "../lib/program/forward-address";
import { equityVsEquality } from "../lib/content/courses/rise/equity-vs-equality";

const origin = "https://dsd.peopleaccessculture.com";
const course = "/courses/" + equityVsEquality.id;
const lessons = equityVsEquality.sections.flatMap(s => s.lessons);
function route(pathname: string, viaApp: boolean) {
  const headers: Record<string, string> = { "sec-fetch-mode": "navigate", "sec-fetch-dest": "document" };
  if (viaApp) headers["x-one-dsd-front-door"] = "1";
  const request: ForwardRequest = { method: "GET", host: "lesson-service.example", pathname, search: "?path=practice",
    header: key => headers[key] ?? null, hasCookie: () => false };
  return forwardDestination(request, origin);
}

describe("Equity vs. equality in the interactive player", () => {
  it("retains all seven lessons, the form example and practical choices", () => {
    expect(equityVsEquality.presentation).toBeUndefined();
    expect(lessons).toHaveLength(7);
    const first = lessons[0].blocks;
    expect(first.some(b => b.kind === "text" && b.paragraphs.join(" ").includes("screen reader"))).toBe(true);
    expect(first.some(b => b.kind === "scenario" && b.options.some(o => o.best && o.feedback))).toBe(true);
    expect(first.some(b => b.kind === "sorting")).toBe(true);
  });
  it.each([course, ...lessons.map(l => course + "/" + l.id)])("serves %s directly for the main app", path => {
    expect(route(path, true)).toBeUndefined();
    expect(route(path, false)).toBe(origin + path + "?path=practice");
  });
  it("leaves other page forwarding alone", () => {
    expect(route("/library", true)).toBe(origin + "/library?path=practice");
  });
});
