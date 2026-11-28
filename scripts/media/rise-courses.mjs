/**
 * Loads every Rise course for the build scripts, by reading the course folder rather than a list.
 *
 * The application reads lib/content/courses/rise/courses.ts, whose imports are extensionless the way
 * TypeScript and Next expect; node cannot resolve those, so the scripts discover the course files
 * instead. A new course file is therefore picked up by the recorder and by the recordings check with no
 * list to update, and nothing here can fall behind the application.
 */
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const NOT_A_COURSE = new Set(["types.ts", "index.ts", "courses.ts"]);

export async function loadRiseCourses() {
  const folder = new URL("../../lib/content/courses/rise/", import.meta.url);
  const files = readdirSync(fileURLToPath(folder))
    .filter(name => name.endsWith(".ts") && !name.endsWith(".test.ts") && !NOT_A_COURSE.has(name))
    .sort();
  const courses = [];
  for (const file of files) {
    const module = await import(new URL(file, folder).href);
    for (const value of Object.values(module)) {
      if (value && typeof value === "object" && typeof value.id === "string" && Array.isArray(value.sections)) courses.push(value);
    }
  }
  if (!courses.length) throw new Error("No Rise courses found");
  return courses;
}
