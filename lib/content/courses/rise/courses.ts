import type { RiseCourse } from "./types";
import { lsInclusive } from "./ls-16-inclusive";
import { lsTransformative } from "./ls-15-transformative";
import { lsEthical } from "./ls-14-ethical";
import { lsCoaching } from "./ls-13-coaching";
import { lsServant } from "./ls-12-servant";
import { lsShared } from "./ls-11-shared";
import { lsEmpowering } from "./ls-10-empowering";
import { lsAdaptiveSituational } from "./ls-09-adaptive-situational";
import { lsTransformational } from "./ls-08-transformational";
import { lsParticipative } from "./ls-07-participative";
import { lsCharismatic } from "./ls-06-charismatic";
import { lsProcedural } from "./ls-05-procedural";
import { lsTransactional } from "./ls-04-transactional";
import { lsDirective } from "./ls-03-directive";
import { lsLaissezFaire } from "./ls-02-laissez-faire";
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
import { lsAuthoritarian } from "./ls-01-authoritarian";

/**
 * Every Rise course, in one place. The course player, the recorder's job list and the build's
 * recordings check all read this array, so a new course is registered once and cannot be missed by one
 * of them. This file holds no JSON import on purpose: the build scripts load it directly with node.
 */
export const riseCourses: RiseCourse[] = [
  equityVsEquality, equityAnalysisToolkit, wscWhatThisFrameworkIs,
  bfMostThingsCanBeWorkedOut, bfTheFirstConversation, bfSayWhatHappened, bfNameTheConflict,
  bfConflictAcrossDifference, bfAskingForHelp, bfWhenToStopAndRouteIt,
  lsAuthoritarian,
  lsLaissezFaire,
  lsDirective,
  lsTransactional,
  lsProcedural,
  lsCharismatic,
  lsParticipative,
  lsTransformational,
  lsAdaptiveSituational,
  lsEmpowering,
  lsShared,
  lsServant,
  lsCoaching,
  lsEthical,
  lsTransformative,
  lsInclusive,
];
