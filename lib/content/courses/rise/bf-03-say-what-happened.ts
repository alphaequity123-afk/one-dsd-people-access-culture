import type { RiseBlock, RiseCourse, RiseLine } from "./types";

/** Course 3 of "Before it becomes formal". Voluntary and educational; see bf-01 for the series rules. */
const cast = (n: number, role: string, alt: string) => ({ src: `/images/cast/C${n}.webp`, alt, role });
const POLICY = "https://mn.gov/mmb-stat/policies/1432-respectfulworkplace.pdf";

const COLLEAGUE = { cast: 2, role: "A program specialist" };
const TEAMMATE = { cast: 6, role: "A case manager" };
const LEAD = { cast: 1, role: "A team lead" };
const SUPERVISOR = { cast: 5, role: "A supervisor" };
const MANAGER = { cast: 4, role: "A unit manager" };
const say = (who: { cast: number; role: string }, text: string): RiseLine => ({ ...who, text });
const person = (who: { cast: number; role: string }) => cast(who.cast, who.role, `${who.role}, in this course.`);
const aid = (text: string): RiseBlock =>
  ({ kind: "useAtWork", tool: "Respectful Workplace Policy", step: "What it asks of everyone", href: POLICY, text });

export const bfSayWhatHappened: RiseCourse = {
  id: "bf-03-say-what-happened",
  title: "Say what happened",
  eyebrow: "Before it becomes formal · Course 3 of 7",
  reviewed: "2026-11-28",
  intents: ["workplace_culture", "next_actions"],
  summary: "The step that is skipped more than any other, and the one that decides whether someone raises the next thing or files it instead.",
  description: [
    "Someone told you something. You looked into it. Then the work moved on, and they never heard the outcome. From where they stand, nothing happened — and the next time, they will choose a route that has to produce an answer.",
    "This course is about closing that loop: what a real answer contains, how to give one when the answer is no, and what to do when you cannot say much. It applies whether you are a supervisor or a colleague who said you would look into something.",
  ],
  cover: { src: "/images/covers/cw-everyday-norms.webp", alt: "Two colleagues talking at a table in a shared workspace." },
  outcomes: [
    "Explain why an unanswered concern escalates even when it was handled.",
    "Give an answer that contains what changed, what did not, and why.",
    "Say no in a way that does not invite escalation.",
    "Close the loop when confidentiality limits what you can say.",
    "Tell the difference between informing someone and reassuring them.",
  ],
  sections: [
    {
      title: "The missing step",
      lessons: [
        {
          id: "bf-03-1",
          title: "Silence is read as a decision",
          minutes: 7,
          blocks: [
            { kind: "text", paragraphs: [
              "People do not read silence as nothing. They read it as an answer, and almost always as the least generous one available: it was not important, or I was not, or raising it was a mistake.",
              "That reading is usually wrong. The common reality is that it went somewhere, something did change, and nobody thought to say so because the people who knew had moved on to the next thing. The loop stayed open on one side only.",
            ] },
            { kind: "statement", text: "Handling something and telling someone you handled it are two separate pieces of work. Only one of them is usually done." },
            { kind: "text", heading: "Why this is the highest-value habit in the series", paragraphs: [
              "It costs a two-minute message. It requires no authority, no process and no agreement. And it addresses the mechanism that research on dispute resolution in public employment keeps pointing at: matters are far more likely to resolve early, and positions harden once something becomes formal.",
              "What hardens a position is rarely the original problem. It is the conclusion a person reaches while waiting.",
            ] },
            { kind: "scenario", character: person(COLLEAGUE), title: "What she concluded", setup: "A program specialist raised a scheduling problem six weeks ago. The schedule was changed four weeks ago, partly because of what she said. Nobody told her.", lines: [
              say(COLLEAGUE, "I assumed it was dropped. I noticed the schedule changed, but I thought that was coincidence."),
              say(SUPERVISOR, "It was not coincidence, it was you. I should have told you that, and I am sorry I did not."),
            ], question: "What was lost in the six weeks?", options: [
              { text: "Nothing — the problem was fixed, which is what mattered.", feedback: "The problem was fixed and the person learned that raising something here produces nothing. The second lesson will outlast the first." },
              { text: "The person's reason to raise the next thing, which is harder to rebuild than the schedule was to change.", feedback: "Yes. The outcome was good and the experience taught the opposite. That gap is what fills the formal complaint queue.", best: true },
              { text: "Only the supervisor's reputation.", feedback: "The cost lands mostly on the work: what she notices next, she may keep to herself." },
            ] },
            { kind: "continue" },
            { kind: "check", question: "Why does an unanswered concern escalate even when it was handled well?", options: [
              { text: "Because people are impatient." },
              { text: "Because the person has no information except silence, and silence reads as refusal.", correct: true },
              { text: "Because the handling was probably not as good as it looked." },
            ], right: "The experience, not the outcome, is what shapes what they do next time. Both matter, and only one is usually managed.", wrong: "This is not about patience or hidden failure. It is about what a person reasonably concludes from nothing." },
            { kind: "numbered", heading: "Keep these in mind", items: [
              "Silence is information, and it is the wrong information.",
              "Handling it and saying you handled it are two tasks.",
              "The waiting, not the problem, is what hardens positions.",
            ] },
            aid("Find one open loop from the last month and close it today."),
          ],
        },
        {
          id: "bf-03-2",
          title: "What a real answer contains",
          minutes: 8,
          blocks: [
            { kind: "text", paragraphs: [
              "An answer is not a status update and it is not reassurance. It has four parts, and leaving any one out is what produces the follow-up conversation you were hoping to avoid.",
              "What you heard. What changed. What did not change, and why. What happens next, if anything does.",
            ] },
            { kind: "process", title: "The four parts", intro: "In this order.", steps: [
              { title: "What you heard", body: "Say it back briefly, in their terms. This is the part that proves you understood the thing they actually raised rather than a nearby thing that was easier to act on." },
              { title: "What changed", body: "Be specific and claim no more than is true. \"The list now goes to you first\" is an answer. \"We are being more mindful about communication\" is not." },
              { title: "What did not change, and why", body: "The part people skip, and the part that earns trust. A reason that is honest and disappointing is far better received than an outcome with no account attached." },
              { title: "What happens next", body: "Including \"nothing further, this is where it rests.\" An ending is also an answer, and not giving one leaves the loop open forever." },
            ] },
            { kind: "twoColumn", columns: [
              { heading: "Reassurance", text: "\"I have taken it on board and we are keeping an eye on it.\" Contains no information. The person cannot tell whether anything happened, so they must assume not." },
              { heading: "An answer", text: "\"You said the review order left you finding out late. We changed the order so you are notified first. We did not add a second reviewer, because the unit does not have the hours. Nothing further unless it recurs.\"" },
            ] },
            { kind: "scenario", character: person(MANAGER), title: "The honest no", setup: "A case manager asked for a second reviewer on complex files. There is no capacity for it. The unit manager has to say so.", lines: [
              say(MANAGER, "I am not adding a second reviewer. We do not have the hours, and pretending otherwise would waste your time."),
              say(TEAMMATE, "I would rather know that than wonder. Can we look at which files actually need it?"),
            ], question: "Why did the refusal land well?", options: [
              { text: "Because the manager was firm.", feedback: "Firmness is not the active ingredient. A firm answer with no reason produces the same resentment as silence." },
              { text: "It gave a real reason, closed the question, and left room for a smaller version of the request.", feedback: "Yes. People accept no far better than they accept nothing, as long as the reason is true and the door is not slammed.", best: true },
              { text: "Because the case manager was agreeable.", feedback: "They were agreeable because they were told something real. That order matters." },
            ] },
            { kind: "continue" },
            { kind: "check", question: "Which part of an answer is most often left out?", options: [
              { text: "What you heard." },
              { text: "What did not change, and why.", correct: true },
              { text: "What happens next." },
            ], right: "It feels like the part that will cause trouble, and it is the part that prevents it. An unexplained omission is read as an evasion.", wrong: "All four get dropped sometimes, but the honest account of what you did not do is the one people notice missing." },
            { kind: "numbered", heading: "Keep these in mind", items: [
              "Say back what you heard, then what changed.",
              "Name what did not change and give the real reason.",
              "\"This is where it rests\" is a legitimate ending.",
            ] },
            aid("Write the four parts for something you owe an answer on. It is usually four sentences."),
          ],
        },
      ],
    },
    {
      title: "Harder cases",
      lessons: [
        {
          id: "bf-03-3",
          title: "When you cannot say much",
          minutes: 8,
          blocks: [
            { kind: "text", paragraphs: [
              "Sometimes you genuinely cannot say what happened. The matter involved someone else's employment, or it went to a process with its own confidentiality, or the outcome is not yours to disclose. This is real, and it is also the most abused reason for silence in any workplace.",
              "The test is simple. You cannot share the content. You can almost always share the shape: that it was received, that it went somewhere, that it has concluded or has not, and what the person can do if the thing recurs.",
            ] },
            { kind: "statement", text: "Confidentiality limits what you can say about the content. It rarely prevents you saying anything at all." },
            { kind: "tabs", heading: "Three honest limits", intro: "Select each tab.", items: [
              { label: "Another person's matter", body: "If the outcome concerns someone else's conduct or employment, you cannot describe it. You can say that the matter was taken seriously, that it has been dealt with through the proper route, and that you are not able to share the details. Then say what the person should do if it happens again, which is the part that actually helps them." },
              { label: "A process with its own rules", body: "Once something is in a formal process, that process owns the communication and its timelines. Say which process it is in, who will contact them, and that you are no longer the person with the answer. Guessing on behalf of a process you do not control is how people end up misled." },
              { label: "You do not know", body: "The commonest case, and the easiest to admit. \"I passed it on and I have not been told the outcome\" is honest and useful. It also tells the person where to ask, which a vague reassurance does not." },
            ] },
            { kind: "scenario", character: person(LEAD), title: "\"I cannot tell you what happened\"", setup: "A team lead reported a colleague's conduct weeks ago. The person who raised it with them asks what came of it.", lines: [
              say(COLLEAGUE, "Did anything happen? Nobody has said a word to me."),
              say(LEAD, "I cannot tell you what came of it, and I am not dodging you. It went to the right place, it was taken seriously, it is finished. If anything like it happens again, come straight back to me."),
            ], question: "What made this adequate despite telling them nothing about the outcome?", options: [
              { text: "The apology.", feedback: "There was not really an apology, and it would not have been the useful part." },
              { text: "It confirmed it was received, routed and concluded, and said what to do if it recurs.", feedback: "Yes. Shape without content. The person now knows they were not ignored and knows their next step.", best: true },
              { text: "It implied the colleague had been disciplined.", feedback: "It implied nothing of the kind, and should not. Hinting at an outcome is worse than declining to give one." },
            ] },
            { kind: "continue" },
            { kind: "accordion", heading: "Two things not to do", intro: "Select each heading.", items: [
              { title: "Do not hint", body: "A knowing look, \"let us say it was dealt with,\" or an implication about consequences is a disclosure with deniability. It is unfair to the person it concerns and it will be repeated inaccurately. Either you can say it or you cannot." },
              { title: "Do not use confidentiality as cover", body: "If the real reason you have not come back to someone is that nothing happened, say that instead. Borrowing confidentiality to hide inaction is the single fastest way to lose the standing to handle anything informally again." },
            ] },
            { kind: "check", question: "You cannot share the outcome of a matter. What can you almost always still say?", options: [
              { text: "Nothing, until the process is complete." },
              { text: "That it was received, where it went, whether it has concluded, and what to do if it recurs.", correct: true },
              { text: "A general reassurance that it was handled.", correct: false },
            ], right: "Shape rather than content. That is enough for the person to know they were not ignored and to know their next step.", wrong: "Total silence and vague reassurance both leave the person where they started, and both are usually avoidable." },
            { kind: "note", lead: "If you are the one waiting.", text: "Asking what happened to something you raised is reasonable, and asking again is reasonable. If you get nothing, the formal and external routes remain open, and representation is a right where you have it." },
            aid("Decide in advance what you will say when you cannot say much. It is easier than improvising it."),
          ],
        },
        {
          id: "bf-03-4",
          title: "Knowledge check",
          minutes: 5,
          blocks: [
            { kind: "text", paragraphs: ["Four questions. Each explains why the answer fits. There is no score."] },
            { kind: "check", question: "Why does silence after a concern cause escalation?", options: [
              { text: "People are impatient." },
              { text: "Silence is read as a decision, usually the least generous one.", correct: true },
              { text: "It suggests the handling was poor." },
            ], right: "The person must act on something, and nothing is what they have. The conclusion they reach is what hardens.", wrong: "This is not about temperament, and good handling does not protect you from it." },
            { kind: "check", question: "What are the four parts of a real answer?", options: [
              { text: "Apology, explanation, promise, thanks." },
              { text: "What you heard, what changed, what did not change and why, what happens next.", correct: true },
              { text: "Status, timeline, owner, risk." },
            ], right: "The third part is the one that earns trust, and the fourth can legitimately be \"this is where it rests.\"", wrong: "An answer is not an apology or a project update. It tells the person what became of the specific thing they raised." },
            { kind: "check", question: "A refusal lands better when it…", options: [
              { text: "Is delivered firmly and briefly." },
              { text: "Gives the real reason and leaves room for a smaller version of the request.", correct: true },
              { text: "Is softened until it sounds like a maybe." },
            ], right: "People accept no far better than they accept nothing. A softened no that sounds like a maybe produces the follow-up you were avoiding.", wrong: "Firmness without a reason reads like silence with extra steps, and a vague maybe is worse than either." },
            { kind: "check", question: "When confidentiality limits you, what can you still offer?", options: [
              { text: "A hint about the outcome." },
              { text: "The shape: received, routed, concluded or not, and what to do if it recurs.", correct: true },
              { text: "Nothing at all." },
            ], right: "Shape without content, plus the person's next step. Hinting is a disclosure with deniability and should be avoided entirely.", wrong: "Hints are unfair to everyone involved, and total silence is rarely actually required." },
            { kind: "note", lead: "You have finished course 3.", text: "The next course is about describing a conflict in a way that can be worked on: the thing, not the person." },
            aid("Close one open loop before you start the next course."),
          ],
        },
      ],
    },
  ],
  sources: [
    { title: "Statewide HR/LR Policy #1432, Respectful Workplace", href: POLICY, note: "The standard of conduct this series is built on." },
    { title: "Statewide HR/LR Policy #1436, Harassment and Discrimination Prohibited", href: "https://mn.gov/mmb-stat/policies/1436-harassmentdiscrimination.pdf", note: "Governs matters involving a protected class, including what a supervisor must report and what they cannot keep confidential." },
    { title: "U.S. Equal Employment Opportunity Commission, effectiveness of alternative dispute resolution in the federal sector", href: "https://www.eeoc.gov/federal-sector/reports/effectiveness-alternative-dispute-resolution-federal-sector", note: "Finds early resolution markedly more effective, and recommends keeping participants informed of steps and timelines — the mechanism this course is built on." },
  ],
};
