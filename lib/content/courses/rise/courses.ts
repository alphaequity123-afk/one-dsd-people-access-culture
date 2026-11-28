import type { RiseCourse } from "./types";
import { equityVsEquality } from "./equity-vs-equality";
import { equityAnalysisToolkit } from "./equity-analysis-toolkit";
import { wscWhatThisFrameworkIs } from "./wsc-01-what-this-framework-is";
import { bfMostThingsCanBeWorkedOut } from "./bf-01-most-things-can-be-worked-out";
import { bfTheFirstConversation } from "./bf-02-the-first-conversation";
import { bfSayWhatHappened } from "./bf-03-say-what-happened";
import { bfNameTheConflict } from "./bf-04-name-the-conflict-not-the-person";
import { bfConflictAcrossDifference } from "./bf-05-conflict-across-difference";
import { bfAskingForHelp } from "./bf-06-asking-for-help";
import { bfWhenToStopAndRouteIt } from "./bf-07-when-to-stop-and-route-it";

/**
 * Every Rise course, in one place. The course player, the recorder's job list and the build's
 * recordings check all read this array, so a new course is registered once and cannot be missed by one
 * of them. This file holds no JSON import on purpose: the build scripts load it directly with node.
 */
export const riseCourses: RiseCourse[] = [
  equityVsEquality, equityAnalysisToolkit, wscWhatThisFrameworkIs,
  bfMostThingsCanBeWorkedOut, bfTheFirstConversation, bfSayWhatHappened, bfNameTheConflict,
  bfConflictAcrossDifference, bfAskingForHelp, bfWhenToStopAndRouteIt,
];
