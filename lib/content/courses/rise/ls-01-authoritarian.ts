import type { RiseBlock, RiseCourse, RiseLine } from "./types";

/**
 * The first course in "Leadership styles and equity" (owner, 2026-11-28): one course per style, ordered along
 * the program's equity scale, written for people who lead and people who are led, and tracing effects on staff
 * and on the public. Courses describe styles and situations. They never ask anyone to label or diagnose a
 * colleague. Every course uses all eight approved cast members, in the four approved voice pairs.
 */
const cast = (n: number, role: string, alt: string) => ({ src: `/images/cast/C${n}.webp`, alt, role });

const LEAD = { cast: 1, role: "A team lead" };
const SPECIALIST = { cast: 2, role: "A program specialist" };
const SUPERVISOR = { cast: 5, role: "A supervisor" };
const CASE = { cast: 6, role: "A case manager" };
const LIAISON = { cast: 7, role: "A community liaison" };
const ANALYST = { cast: 8, role: "A management analyst" };
const MANAGER = { cast: 3, role: "A division manager" };
const COORDINATOR = { cast: 4, role: "An accessibility coordinator" };
const say = (who: { cast: number; role: string }, text: string): RiseLine => ({ ...who, text });
const person = (who: { cast: number; role: string }) => cast(who.cast, who.role, `${who.role}, in this course.`);

const STYLE_PAGE = "/learn/leadership/styles/authoritarian";
const atWork = (step: string, text: string, href = STYLE_PAGE): RiseBlock =>
  ({ kind: "useAtWork", tool: "Authoritarian leadership", step, href, text });

export const lsAuthoritarian: RiseCourse = {
  id: "ls-01-authoritarian",
  title: "Authoritarian leadership and equity",
  eyebrow: "Leadership styles and equity",
  presentation: "video",
  reviewed: "2026-11-28",
  intents: ["workplace_culture", "access_barriers", "next_actions"],
  summary: "What happens to fairness and access when one person holds the decisions and disagreement feels unsafe, and what anyone can do about it.",
  description: [
    "Every leadership style changes who gets heard, what problems surface and who carries the cost when something goes wrong. This curriculum looks at sixteen styles along one scale, from approaches that work against equity to those that most directly advance it.",
    "This course sits at the far end of that scale. It is written for people who lead and for people who are led. It describes a style and the situations it creates. It does not ask you to label or diagnose anyone, and nothing here asks you to describe a personal experience.",
  ],
  cover: { src: "/images/covers/cw-everyday-norms.webp", alt: "Two colleagues talking at a table in a shared workspace." },
  outcomes: [
    "Describe authoritarian leadership and tell it apart from giving clear direction.",
    "Explain how it affects equity for staff and for the people a service is meant to reach.",
    "Recognize moments in your own work where control starts to replace listening.",
    "Choose a response that keeps decisions clear and keeps concerns coming in.",
    "Know what you can do if you are on the receiving end, and where a concern goes.",
  ],
  sections: [
    {
      title: "The style",
      lessons: [
        {
          id: "ls-01-1",
          title: "The room goes quiet",
          minutes: 4,
          blocks: [
            { kind: "text", paragraphs: [
              "A team is about to change how waiver requests are reviewed. A newer colleague raises a concern: the new steps could slow responses for people who rely on interpreters. Nobody else speaks. Everyone is watching to see what happens to someone who disagrees.",
              "What happens next tells the team more than any policy statement could. It tells them whether a concern is useful information or a risk to the person who raised it.",
            ] },
            { kind: "scenario", character: person(LEAD), title: "The meeting", setup: "A team lead has announced the change. A program specialist raises the interpreter concern in front of everyone, including the team lead's own manager.", lines: [
              say(SPECIALIST, "Before we move on, I think the new steps could slow things down for people who need an interpreter."),
              say(LEAD, "That has been decided. Let's keep to the agenda."),
            ], question: "What did the team just learn?", options: [
              { text: "That meetings run on time.", feedback: "The meeting may stay on schedule, but the lesson people carry out of the room is about what happens when they speak up." },
              { text: "That raising a concern is not welcome, even when it is about access.", feedback: "Yes. The next person with a concern now has a reason to keep it to themselves, and the delay will surface later from the people it affects.", best: true },
              { text: "That the concern was not important.", feedback: "Nobody examined it. The team cannot know whether it was important, and neither can the team lead." },
            ] },
            { kind: "continue" },
            { kind: "text", heading: "What the style is", paragraphs: [
              "Authoritarian leadership puts decisions, information and control in one person's hands, and treats obedience as a sign of loyalty and competence. The important word is purpose. Following instructions is not only a way to get work done. It becomes the goal.",
              "On the curriculum's scale it sits where styles work against equity. Placement describes a style, never a person. People under pressure can drift into these patterns without setting out to, and they can choose differently.",
            ] },
            { kind: "statement", text: "When disagreement feels unsafe, problems do not disappear. They stop being reported." },
            { kind: "twoColumn", columns: [
              { heading: "Clear direction", text: "Gives firm instructions because speed, safety or accuracy requires it, explains why when possible, stays open to new information and steps back when the urgent moment passes." },
              { heading: "Authoritarian control", text: "Holds the decision to keep control, treats questions as challenges, shares little context and does not step back once the moment has passed." },
            ] },
            { kind: "check", question: "Which one best marks the difference between clear direction and authoritarian control?", options: [
              { text: "Whether the leader speaks firmly." },
              { text: "Whether questions and new information can still change things.", correct: true },
              { text: "Whether the decision is popular." },
            ], right: "Firmness and authoritarian control can sound alike. What separates them is whether information can still reach the decision and whether the leader steps back when they can.", wrong: "Tone and popularity do not settle it. Look at whether concerns can still be raised and still matter." },
            { kind: "numbered", heading: "Keep these in mind", items: [
              "The style is about holding control, not only about being direct.",
              "Everyone watches what happens to the first person who disagrees.",
              "The scale describes styles and choices, never people.",
            ] },
            atWork("What it looks like", "Read the patterns on the style page and notice which ones a busy week could push anyone toward."),
          ],
        },
        {
          id: "ls-01-2",
          title: "What it looks like day to day",
          minutes: 5,
          blocks: [
            { kind: "text", paragraphs: [
              "It is rarely dramatic. More often it shows up in small, repeated moves: a standard that changes without explanation, a meeting someone is no longer invited to, a piece of context that only one person holds.",
              "Each move can have an innocent explanation once. The pattern is what matters, because the pattern is what teaches people how to stay safe.",
            ] },
            { kind: "accordion", heading: "Five patterns", intro: "Select each heading.", items: [
              { title: "Rules that move", body: "Expectations are set without discussion and then change without notice. People spend effort guessing what is wanted instead of doing the work well." },
              { title: "Control through consequences", body: "Mistakes and disagreement are met with public criticism, exclusion from meetings or threats to standing, instead of coaching and problem solving." },
              { title: "Rationed information", body: "Context about budgets, plans and changes is shared narrowly. People depend on the leader to know what is happening and cannot spot problems early." },
              { title: "Loyalty over capability", body: "Good assignments and opportunities go to people who agree, rather than to people whose judgment the work needs." },
              { title: "Everything through the top", body: "Talking across teams without the leader is discouraged, so the people closest to a problem cannot solve it together." },
            ] },
            { kind: "scenario", character: person(SUPERVISOR), title: "The changed standard", setup: "A case manager's completed reviews are sent back under a rule nobody had mentioned before.", lines: [
              say(CASE, "These met the standard last month. Can you tell me what changed, so I can get the next ones right?"),
              say(SUPERVISOR, "You should know what I want by now. Just redo them."),
            ], question: "What is the likeliest effect on the next review that has a real problem in it?", options: [
              { text: "The case manager will raise it right away.", feedback: "Not likely. Asking what changed was treated as a failing, so asking about a real problem now looks risky." },
              { text: "The case manager will avoid raising it and do only what is asked.", feedback: "Yes. This is defensive compliance. The work looks finished while problems go unmentioned.", best: true },
              { text: "The standard will become clearer over time.", feedback: "Without an explanation, people learn to guess, and different people guess differently." },
            ] },
            { kind: "continue" },
            { kind: "sorting", heading: "Direction or control?", intro: "Sort each move. Think about whether people can still learn why and still raise concerns.", categories: ["Clear direction", "Controlling pattern"], items: [
              { text: "\"We have a safety deadline today. Here is the order of work, and I will explain the rest tomorrow.\"", category: 0 },
              { text: "\"Do not discuss this with the other unit. Everything comes through me.\"", category: 1 },
              { text: "\"This step is required by law. If you see a way it blocks access, tell me.\"", category: 0 },
              { text: "\"If you have to ask why, maybe this job is not for you.\"", category: 1 },
              { text: "\"I have decided. Here is my reasoning, and here is when we will review it.\"", category: 0 },
              { text: "Leaving someone off the planning meeting after they disagreed in the last one.", category: 1 },
            ], done: "Direction can be firm and still give reasons, keep a way to raise problems and set a point to review. Control closes those doors." },
            { kind: "numbered", heading: "Keep these in mind", items: [
              "Watch the pattern, not one tense moment.",
              "When asking why is penalized, people stop reporting problems.",
              "A firm decision can still come with a reason and a review date.",
            ] },
            atWork("What you might notice", "Pick one routine on your team and check whether people know why it works the way it does."),
          ],
        },
      ],
    },
    {
      title: "Equity",
      lessons: [
        {
          id: "ls-01-3",
          title: "Who carries the cost",
          minutes: 4,
          blocks: [
            { kind: "text", paragraphs: [
              "Even when a leader who uses this style says equity matters, the way decisions are made can undermine it. Equity depends on people being able to say that something is not working, especially when the something is a barrier that the person making the decision does not experience.",
              "The cost is not shared evenly. People who already face extra scrutiny, including some people of color, disabled staff and LGBTQ+ staff, may reasonably decide that speaking up is not worth the risk. Silence then looks like agreement.",
            ] },
            { kind: "tabs", heading: "Five effects", intro: "Select each tab.", items: [
              { label: "Voice", body: "Concerns about bias, inaccessible work or exclusion go unspoken. The team can look calm while people are cut off from one another." },
              { label: "Ownership", body: "An equity step ordered from the top can become a box to check. If the order changes, the effort can collapse, because few people helped build it." },
              { label: "Whose norms", body: "One person's judgment decides who seems professional or ready. A disabled employee asking for an accommodation, or someone with a different way of communicating, can be wrongly read as difficult." },
              { label: "Who stays", body: "People without sponsors or a safe way to raise problems may leave. Over time the team and its leadership pipeline can narrow." },
              { label: "The public", body: "Staff who are given no discretion may pass the same rigidity on, applying rules without looking at the barriers a person faces. Trust with communities can wear away." },
            ] },
            { kind: "statement", text: "Inside the team and outside it, the same rule applies: people who cannot question a decision cannot correct it." },
            { kind: "scenario", character: person(ANALYST), title: "The listening that did not happen", setup: "A new intake schedule has been set. A community liaison has heard that families who need interpreters are getting appointments later than others. A management analyst holds the numbers.", lines: [
              say(LIAISON, "Families tell me they are waiting longer when they need an interpreter. Is that showing up in our data?"),
              say(ANALYST, "It might be. I was told to report the overall average only, and the average looks fine."),
            ], question: "What does an equity-minded next step look like?", options: [
              { text: "Report the average, since that was the instruction.", feedback: "The average can hide exactly the difference the families are describing." },
              { text: "Look at wait times for people who need interpreters, and bring what you find, with its limits, to the people who can act.", feedback: "Yes. A difference is a question to explore, not proof of cause. Bringing it forward with care protects the families and gives the decision a chance to improve.", best: true },
              { text: "Tell families the delay is not real until it is proven.", feedback: "That moves the burden onto the people facing the barrier and ends the inquiry before it starts." },
            ] },
            { kind: "continue" },
            { kind: "flashcards", heading: "Ask who is affected", intro: "Turn each card.", cards: [
              { front: "Who can safely disagree here?", back: "If the answer is only the people closest to the leader, important information is probably missing." },
              { front: "Who learns about changes last?", back: "Information that reaches some people late can cost them opportunities and cost the public time." },
              { front: "Whose access depends on someone speaking up?", back: "Interpreters, accessible formats and reasonable accommodations often rely on someone being able to say, this will not work." },
              { front: "What does the average hide?", back: "Look for differences between groups before deciding a process works for everyone." },
            ] },
            { kind: "numbered", heading: "Keep these in mind", items: [
              "Silence is not proof that a process is fair.",
              "The costs often fall on people who already have the least room to object.",
              "What happens to staff can reach the public.",
            ] },
            atWork("How it affects staff and fair service", "Choose one current decision and ask who is affected and whether they could safely tell you."),
          ],
        },
      ],
    },
    {
      title: "Choosing differently",
      lessons: [
        {
          id: "ls-01-4",
          title: "When firmness is needed, and what to do instead",
          minutes: 4,
          blocks: [
            { kind: "text", paragraphs: [
              "Sometimes a leader must decide quickly or alone: an immediate safety threat, serious misconduct or a legal requirement with no room to negotiate. In those moments clear authority helps. It still does not require fear, secrecy or punishing questions, and it should end when the urgent need ends.",
              "If you lead, the aim is to keep decisions clear while keeping information coming in. If you are led, the aim is to protect yourself and the people you serve, and to know where a concern can go.",
            ] },
            { kind: "process", title: "If you lead: four steps", intro: "Use these when you feel the pull to shut a concern down.", steps: [
              { title: "Pause and thank", body: "Thank the person before you respond. It tells everyone watching that raising a concern is safe." },
              { title: "Ask what they see", body: "Ask one question to understand the barrier or risk. Listen to the whole answer." },
              { title: "Decide openly", body: "Say what you will do, who you will involve and when. If you keep the decision as it is, say why." },
              { title: "Check the effect", body: "Set a date to look at what happened, especially for people who need interpreters, accessible formats or other support." },
            ] },
            { kind: "scenario", character: person(MANAGER), title: "Under pressure", setup: "A division manager has a deadline from above and an accessibility coordinator says the new notice cannot be read by screen readers.", lines: [
              say(COORDINATOR, "If this goes out as it is, some people who use screen readers will not be able to read their own notice."),
              say(MANAGER, "Thank you for catching that. Show me what has to change, and let us see whether the date or the format can move."),
            ], question: "Why does this response work, even under a firm deadline?", options: [
              { text: "It gives up the decision to the coordinator.", feedback: "The manager still decides. What changed is that the decision now has the information it was missing." },
              { text: "It keeps authority and brings the barrier into the decision before harm is done.", feedback: "Yes. Deadlines can be real. So is the right of people to read their own notices. Asking early keeps both in view.", best: true },
              { text: "It delays everything until everyone agrees.", feedback: "No consensus was required. One question and a quick look were enough to change the outcome." },
            ] },
            { kind: "accordion", heading: "If you are on the receiving end", intro: "Select each heading.", items: [
              { title: "Keep a factual record", body: "Write down what was said or changed, when, and its effect on the work or on people you serve. Keep it brief and factual." },
              { title: "Find another channel", body: "A different supervisor, a union representative, human resources or an accessibility or equal opportunity office may be able to help. Accommodation requests do not have to depend on one person's goodwill." },
              { title: "Know when it is not informal", body: "If what happened may involve harassment, discrimination, retaliation or a denied accommodation, use the formal route. You do not have to try talking it out first." },
              { title: "Look after yourself", body: "Working in a fear-based setting is tiring. Employee assistance services and trusted colleagues are reasonable places to turn." },
            ] },
            { kind: "note", lead: "Guardrails help more than goodwill.", text: "Separate ways to report concerns, feedback from several directions about how leaders treat people, and written reasons for decisions on hiring, promotion and service rules make fairness less dependent on one person." },
            { kind: "continue" },
            { kind: "numbered", heading: "Keep these in mind", items: [
              "Urgent authority should be clear, explained when possible and temporary.",
              "Thank, ask, decide openly and check the effect.",
              "Some concerns belong in a formal channel from the start.",
            ] },
            atWork("What to do", "Try one guardrail: write down the reason for your next decision that affects staff or service and share it."),
          ],
        },
        {
          id: "ls-01-5",
          title: "Your next step and knowledge check",
          minutes: 4,
          blocks: [
            { kind: "text", paragraphs: [
              "Think about the next two weeks. Where might a concern be easier to ignore than to hear? Choose one small action you can take. If you lead, it might be thanking the next person who disagrees. If you are led, it might be writing down a barrier while it is fresh and choosing where to take it.",
              "Five questions follow. Each explains why the answer fits. There is no score.",
            ] },
            { kind: "check", question: "What sets authoritarian leadership apart from giving clear direction?", options: [
              { text: "It uses a firm tone." },
              { text: "It holds control as the goal and treats questions as challenges.", correct: true },
              { text: "It makes decisions quickly." },
            ], right: "Quick, firm direction can be right. The style is defined by holding control and closing the way back for information.", wrong: "Tone and speed can appear in many styles. Look at what happens to questions." },
            { kind: "check", question: "A team is silent after a change is announced. What can you conclude?", options: [
              { text: "Everyone agrees." },
              { text: "Not much yet. People may not feel able to raise concerns.", correct: true },
              { text: "The change is accessible." },
            ], right: "Silence can mean fear as easily as agreement. Ask in ways that let people answer safely.", wrong: "Without a safe way to object, silence tells you very little about fairness or access." },
            { kind: "check", question: "How can this style affect the public?", options: [
              { text: "It cannot; it is only about staff." },
              { text: "Rigid treatment of staff can turn into rigid treatment of the people they serve.", correct: true },
              { text: "It always speeds up service." },
            ], right: "Staff with no room to raise barriers or use judgment may apply rules without seeing the person in front of them.", wrong: "What happens inside a team often reaches the people the team serves." },
            { kind: "check", question: "When is firm, one-person authority reasonable?", options: [
              { text: "Whenever a leader prefers it." },
              { text: "In an urgent safety, misconduct or legal situation, explained when possible and only as long as needed.", correct: true },
              { text: "Whenever a team disagrees." },
            ], right: "Urgent situations can need a clear decision. They do not require secrecy or punishing questions, and the authority should end with the need.", wrong: "Preference and disagreement are not emergencies." },
            { kind: "check", question: "You believe an accommodation was refused because you questioned a decision. What now?", options: [
              { text: "Wait until the relationship improves." },
              { text: "Record the facts and use a formal route; you do not have to try informal resolution first.", correct: true },
              { text: "Raise it only with the person involved." },
            ], right: "Possible retaliation or a denied accommodation belongs with the people whose role is to address it. A factual record helps them act.", wrong: "These concerns should not depend on the goodwill of the person involved." },
            { kind: "note", lead: "You have finished this course.", text: "The next course looks at the other style that works against equity: hands-off, laissez-faire leadership, where the problem is not too much control but too little care." },
            atWork("Practice it", "Practice the meeting moment on the style page and compare the choices."),
          ],
        },
      ],
    },
  ],
  sources: [
    { title: "Leadership styles guide: authoritarian leadership", href: STYLE_PAGE, note: "The program's description of the style, its effects and practical guardrails, on which this course is built." },
    { title: "Edmondson, A. (1999). Psychological safety and learning behavior in work teams. Administrative Science Quarterly, 44(2)", href: "https://doi.org/10.2307/2666999", note: "Found that teams where people feel safe to speak up engage more in learning behavior. It studied work teams generally, not this style alone." },
    { title: "Statewide HR/LR Policy #1432, Respectful Workplace", href: "https://mn.gov/mmb-stat/policies/1432-respectfulworkplace.pdf", note: "The standard of conduct for respectful treatment at work." },
    { title: "Statewide HR/LR Policy #1436, Harassment and Discrimination Prohibited", href: "https://mn.gov/mmb-stat/policies/1436-harassmentdiscrimination.pdf", note: "Covers harassment, discrimination and retaliation, and the formal routes for reporting them." },
  ],
};
