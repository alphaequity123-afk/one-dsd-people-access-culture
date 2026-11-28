# Workplace Norms and Power — canonical e-learning series

Owner direction, 2026-11-28: rebuild the White Supremacy Culture resource
(`div-a11-white-supremacy-culture`) as a Rise-style **series of courses**, matching the Equity vs.
Equality course, with the recurring cast, their voices and course images. It is canonical for One DHS
and One DSD, and it sets the table for the department, the Aging and Disability Services
Administration and the Disability Services Division.

This file is the build specification. It is written before the lessons so the shape is settled once.

## What the series has to get right

The framework is Tema Okun's, and she is explicit about its limits. Those limits are not a
disclaimer bolted on; they are the spine of the teaching, and every course carries them:

1. **Process, not person.** The framework examines institutional habits. It never diagnoses a
   colleague, and no lesson, scenario or character ever identifies another person's identity,
   beliefs or motive. Where a draft does that, it is cut, not softened.
2. **A lens, not an instrument.** Okun says the original list came from practice and reflection, not
   from an empirical study. Courses teach it as a source of testable questions about a decision,
   never as proof about an outcome.
3. **The standard that serves a purpose stays.** High standards, deadlines, written records, quality
   review and program integrity have legitimate public-service purposes, and statutory, records,
   privacy, accessibility and language-access obligations are never presented as optional. The
   question is always whether a *particular* barrier is necessary to the purpose.
4. **Evidence over intention.** Intervention research on voice and psychological safety is mixed. A
   listening session proves nothing by itself; the course asks what happened after a concern.
5. **Voluntary, no disclosure.** Practice cases let people practise without telling a personal
   story.

## The eight courses

Each is a Rise course: cover, outcomes, sections of lessons, lesson narration, voiced scenarios, a
knowledge check, a "Use this at work" card into the analysis tool, and checked sources.

Course 0 is the department's existing entry point, `/start` ("Introduction to equity in practice"),
rebuilt in the same structure on owner direction of 2026-11-28. Its four movements — an opportunity
needs to be usable, the five values, the same invitation with different opportunities to
participate, and choosing one change — already form a course; they become lessons with the cast,
narration and voiced scenarios. `/start` keeps its address and remains the front door, since it is
linked from the navigation and from both applications: it becomes the course's cover, and the
lessons live under `/courses/start-equity-in-practice`. It is the one course every member of staff
meets first, so it carries the series' guardrails in their plainest form.

| # | Id | Title | Characteristics examined | For |
| --- | --- | --- | --- | --- |
| 0 | `start-equity-in-practice` | Introduction to equity in practice | the five values; usable opportunity | Everyone, first |
| 1 | `wsc-01-what-this-framework-is` | What this framework is, and what it is not | the whole list as a lens; its limits | All staff |
| 2 | `wsc-02-high-standards-without-perfectionism` | High standards without perfectionism | perfectionism; quantity over quality; right to comfort | All staff |
| 3 | `wsc-03-real-deadlines-and-manufactured-urgency` | Real deadlines and manufactured urgency | sense of urgency | All staff |
| 4 | `wsc-04-records-without-a-memo-only-gate` | Records without a memo-only gate | worship of the written word | All staff |
| 5 | `wsc-05-who-decides-and-where-disagreement-goes` | Who decides, and where disagreement goes | power hoarding; paternalism; fear of open conflict; defensiveness | Supervisors and managers, open to all |
| 6 | `wsc-06-one-right-way-and-claims-of-objectivity` | One right way, either/or, and claims of objectivity | one right way; either/or thinking; objectivity | All staff |
| 7 | `wsc-07-individualism-and-defining-progress-as-more` | Individualism, and defining progress as more | individualism; progress is bigger; right to profit | Leaders, budget, procurement |
| 8 | `wsc-08-change-one-process-and-check-what-happened` | Change one process, and check what happened | capstone; the review aid | All staff |

Six to eight lessons each, 45–70 minutes a course. Courses 2, 3, 4, 6 and 7 each end by returning to
the same running example, so the series reads as one body of work rather than eight separate takes.

### The running example

One ADSA/DSD change, carried through all eight courses: **county visit requests moving from the
phone to an online form** — the same case the Equity Analysis Toolkit course uses. A learner who has
done the Toolkit course meets a process they already know, now examined for whose knowledge counts.
Course 8 completes it with the review and what the team found afterwards.

### The cast

Roles only, never character names in the lesson text; each role keeps one cast member and that
member's own approved voice (`docs/media-scripts/CAST.md`, `config/character-voices.json`).
Authority stays spread across the cast, and no voice is chosen from a character's appearance.

| Role | Cast | Voice |
| --- | --- | --- |
| Narrator (every lesson) | C3 | Kelly |
| Community engagement specialist | C1 | Brian |
| Program manager | C2 | LaToya |
| Division director | C4 | John |
| Equity director | C5 | Susan |
| County services supervisor | C6 | Robert |
| Records and accessibility lead | C7 | Takoda |
| Management analyst | C8 | Noor |

## Integration

- **Addresses.** Rise courses render at `/courses/<id>` (`app/courses/[courseId]`). The existing
  `/r/div-a11-white-supremacy-culture` keeps working and leads to the series front door, so every
  link already in the catalogs, `collections-data.json`, `skill-courses.json`,
  `development-membership.json` and `reading-links.json` still resolves.
- **Front door.** A series page listing the eight courses in order, in the shape of
  `/learn/equity-toolkit`, with the review aid downloadable from it.
- **The analysis tool.** Each course's capstone lesson carries a `useAtWork` card into its step of
  the DHS Equity Analysis Toolkit, and the tool lists the lesson for that step, the pattern
  `TOOLKIT_STEP_LESSONS` already uses.
- **Ask.** `lib/connections/screen-connections.ts` gains an entry per course, so Ask knows which
  lesson and tool step belong to the page a person is reading.
- **Community briefs.** Courses 1 and 4 connect to `/minnesota-communities` where language access
  and whose-knowledge-counts questions meet real community information.
- **Both applications.** The lessons are data (`lib/content/courses/rise/*.ts`), not page code, so
  One DHS can consume the same files. How One DHS imports DSD course data needs checking in that
  repository before course 1 is wired; it is a step in the build order below, not an assumption.

## What this costs, stated before any of it starts

- **Writing:** eight courses, roughly 56 lessons. This is the bulk of the work and it is mine.
- **Audio:** about 56 narrations and 130 character lines, near 1,000 sentences each verified twice.
  At the measured rate of the Toolkit recording that is **six to nine hours of local GPU time**, run
  in stages, course by course. No service and no cost; the machine is busy while it runs.
- **Images:** about 90 to 100, a cover and eight to ten lesson images per course. **This repository
  cannot make them.** `scripts/content/build-community-images.mjs` only resizes photographs that
  already exist and refuses anything marked generated; `scripts/media/render-scenarios.py` composes
  the approved cast portraits and generates nothing new. The earlier course images came from outside
  this repository. So the images need either approved files from the owner, or his explicit
  authorization naming an image service and its cost. Until then the courses are built and recorded
  with the approved cover and the cast portraits, and the lesson images are added afterwards without
  touching the lesson text.
- **Disk:** about 60 MB of audio for the full series.

## Build order

1. Confirm how One DHS consumes course data from this repository.
2. Course 1 end to end — text, scenarios, connections, recording — as the pattern the rest follow.
3. Owner reads course 1 before courses 2 to 8 are written.
4. Courses 2 to 8 in order, recording after each.
5. Series front door, tool and Ask connections, `/r/` redirect.
6. Images applied when they exist.
7. `scripts/verify-rise-recordings.mjs` already fails the build if any lesson loses its audio; it
   covers these courses automatically.

## Sources

The five already checked for `div-a11` carry over: Okun's characteristics (updated 2025) and racial
equity principles, the DHS Equity Policy, the State of Minnesota Equity Analysis Tool, and the
O'Donovan and McAuliffe systematic review of speaking-up and psychological-safety interventions.
Courses 5 to 7 need additional checked sources on decision authority, procurement and budget equity
before they are written; no course ships with an unchecked citation.
