import type { RiseCourse } from "./types";
import { equityVsEquality } from "./equity-vs-equality";
import { equityAnalysisToolkit } from "./equity-analysis-toolkit";
import { wscWhatThisFrameworkIs } from "./wsc-01-what-this-framework-is";

/**
 * Every Rise course, in one place. The course player, the recorder's job list and the build's
 * recordings check all read this array, so a new course is registered once and cannot be missed by one
 * of them. This file holds no JSON import on purpose: the build scripts load it directly with node.
 */
export const riseCourses: RiseCourse[] = [equityVsEquality, equityAnalysisToolkit, wscWhatThisFrameworkIs];
