// Written from scripts/media/rise-video/courses/ls-02-laissez-faire.py; edit that file and rebuild.
import type { RiseCourse } from "./types";

export const lsLaissezFaire: RiseCourse = {
 "id": "ls-02-laissez-faire",
 "title": "Laissez-faire leadership and equity",
 "eyebrow": "Leadership styles and equity",
 "presentation": "video",
 "reviewed": "2026-11-28",
 "intents": [
  "workplace_culture",
  "access_barriers",
  "next_actions"
 ],
 "summary": "What happens to fairness and access when direction, feedback and decisions are left to drift, and how anyone can help close the gap.",
 "description": [
  "On the curriculum's scale, this style sits where styles work against equity. It rarely looks harsh. The harm comes from what does not happen.",
  "It is written for people who lead and for people who are led. It describes a style and the situations it creates. It does not ask you to label or diagnose anyone, and nothing here asks you to describe a personal experience."
 ],
 "cover": {
  "src": "/images/covers/cw-workload-burnout.webp",
  "alt": "Three colleagues standing together, ready to talk."
 },
 "outcomes": [
  "Tell hands-off drift apart from real, supported delegation.",
  "Notice how informal power fills a gap and who pays for it.",
  "Explain how delayed decisions affect access for staff and the public.",
  "Choose a practical step that brings clarity back, whether you lead or not."
 ],
 "sections": [
  {
   "title": "The style",
   "lessons": [
    {
     "id": "ls-02-laissez-faire-1",
     "title": "The question nobody answers",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "A request left waiting. A question goes to the leader. Nothing comes back. Work stalls or people guess.",
        "Work it out yourselves. A deadline depends on a decision. The leader steps back. The problem is handed down.",
        "That sounded kind. Trust without direction. No one holds the decision. The barrier may ship.",
        "Hands-off, or delegating?. Delegating comes with goals. And limits, resources and availability. Drift comes with silence."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You asked your lead for a decision a week ago and have heard nothing. A deadline depends on it.",
       "question": "What is your next move?",
       "options": [
        {
         "text": "Wait a little longer. They are busy.",
         "feedback": "Understandable, and it leaves you carrying the risk. The deadline will not wait with you."
        },
        {
         "text": "Make the call yourself and say nothing.",
         "feedback": "It keeps work moving, but you now own a decision that was not yours to make, and nobody knows it was made."
        },
        {
         "text": "Ask again in writing: the decision needed, who is affected, and the date.",
         "feedback": "Yes. This makes it easy to answer and creates a record. If it still goes unanswered, you know to take it further.",
         "best": true
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "flashcards",
       "heading": "Delegating or drifting?",
       "intro": "Select a card to turn it over.",
       "cards": [
        {
         "front": "Goals",
         "back": "Delegating states what success looks like. Drift leaves people to guess."
        },
        {
         "front": "Limits",
         "back": "Delegating says what is yours to decide. Drift leaves it unclear until something goes wrong."
        },
        {
         "front": "Support",
         "back": "Delegating offers resources and time. Drift offers good wishes."
        },
        {
         "front": "Follow-up",
         "back": "Delegating sets a point to check in. Drift returns only when there is a crisis."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "What separates supported delegation from laissez-faire leadership?",
       "options": [
        {
         "text": "How friendly the leader sounds."
        },
        {
         "text": "Whether goals, limits and support come with the freedom.",
         "correct": true
        },
        {
         "text": "Whether the leader is in the room."
        }
       ],
       "right": "Freedom with clear goals, limits and a reachable leader is delegation. Freedom with silence is drift.",
       "wrong": "Tone and location do not decide it. Look for goals, limits and support."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "A missing answer is also a decision about who carries the risk.",
        "Trust without direction leaves people exposed.",
        "The scale describes styles and choices, never people."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Laissez-faire leadership",
       "step": "What it looks like",
       "href": "/learn/leadership/styles/laissez-faire",
       "text": "Read the patterns on the style page and notice which ones a heavy workload could push anyone toward."
      }
     ]
    },
    {
     "id": "ls-02-laissez-faire-2",
     "title": "Who fills the gap",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Power does not disappear. It moves somewhere informal. Long tenure and loud voices carry it. Nobody is accountable for it.",
        "The hard cases. Assignments settle informally. The newest person gets what is left. Raising it changes little.",
        "Who learns the unwritten rules. Insiders already know them. Others are left guessing. Reviews then judge the guess.",
        "Feedback that never comes. Good work goes unseen. Harmful behavior goes unaddressed. Strong people may leave."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "Your team has no rule for who takes the hardest cases. A newer colleague keeps getting them.",
       "question": "What would help most?",
       "options": [
        {
         "text": "Stay out of it. It is not your assignment.",
         "feedback": "That is the safe choice, and it is how the pattern continues. Silence here works in favor of whoever has the most informal pull."
        },
        {
         "text": "Suggest the team agree on a simple, visible way to share hard cases.",
         "feedback": "Yes. A stated rule replaces informal influence, and it does not require accusing anyone.",
         "best": true
        },
        {
         "text": "Quietly take a few of the hard cases yourself.",
         "feedback": "Kind, and it helps this week. It also hides the problem, so nothing changes for the next new person."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "accordion",
       "heading": "Five patterns",
       "intro": "Select each heading.",
       "items": [
        {
         "title": "No clear priorities",
         "body": "People cannot tell which of two urgent tasks comes first, so they choose alone."
        },
        {
         "title": "No feedback",
         "body": "Strong work is not named, and harmful behavior is not addressed."
        },
        {
         "title": "Delayed decisions",
         "body": "Requests sit unanswered until people stall or guess."
        },
        {
         "title": "Conflict left alone",
         "body": "People are told to settle it themselves, including when the power between them is unequal."
        },
        {
         "title": "Arriving only in a crisis",
         "body": "The leader appears after a complaint or escalation, which feels sudden to everyone."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "A team has no clear rule for assigning hard cases. What is the likeliest result?",
       "options": [
        {
         "text": "Assignments even out on their own."
        },
        {
         "text": "Informal influence decides, and those with less of it carry more.",
         "correct": true
        },
        {
         "text": "Everyone stops taking cases."
        }
       ],
       "right": "Without a stated rule, informal power usually sets one, and it tends to favor those already inside.",
       "wrong": "Work rarely balances itself. Ask who has the standing to say no."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Informal power fills a formal gap.",
        "Unwritten rules cost outsiders the most.",
        "No feedback is not the same as no consequences."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Laissez-faire leadership",
       "step": "What you might notice",
       "href": "/learn/leadership/styles/laissez-faire",
       "text": "Pick one routine that nobody officially owns and ask who decides it now."
      }
     ]
    }
   ]
  },
  {
   "title": "Equity",
   "lessons": [
    {
     "id": "ls-02-laissez-faire-3",
     "title": "Access that stalls",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Requests that sit. Accommodations need follow-through. So do accessible tools. Delay is not neutral.",
        "Still waiting. A family needs an interpreter process. The request was sent up. No one is following it.",
        "Goals that gather dust. Equity goals need an owner. Systems drift to old habits. Good intentions are not a plan.",
        "Conflict left to the person harmed. A hurtful comment goes unanswered. The target is told to talk it out. The burden lands on one person."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "A colleague's accommodation request has sat for two months. Their supervisor says, \"these things take time.\"",
       "question": "What is the most useful thing to tell your colleague?",
       "options": [
        {
         "text": "\"It will probably come through eventually.\"",
         "feedback": "It might. But waiting has already cost them two months, and nobody is pushing it."
        },
        {
         "text": "\"There is a formal accommodation process. You can use it without waiting for your supervisor to act.\"",
         "feedback": "Yes. Access should not depend on one person getting around to it, and the formal route exists for exactly this.",
         "best": true
        },
        {
         "text": "\"You should confront your supervisor.\"",
         "feedback": "It puts the whole burden on the person already waiting. A formal route is safer and more likely to work."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "tabs",
       "heading": "Who it reaches",
       "intro": "Select each tab.",
       "items": [
        {
         "label": "Disabled staff",
         "body": "Accommodation requests can wait in queues with no one pressing for them."
        },
        {
         "label": "Newer staff",
         "body": "Without explanation or feedback, they learn by error and may be judged for it."
        },
        {
         "label": "Staff from underrepresented groups",
         "body": "Informal cliques can control projects, mentoring and inside knowledge."
        },
        {
         "label": "The public",
         "body": "Missed deadlines and uneven decisions reach the people waiting for service."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "An accommodation request has had no answer for weeks. What does that show?",
       "options": [
        {
         "text": "That the request was probably not urgent."
        },
        {
         "text": "That someone needs to own it and follow it, and the person may use a formal route.",
         "correct": true
        },
        {
         "text": "That nothing can be done."
        }
       ],
       "right": "Silence is not a decision about need. Follow-through belongs to someone, and formal accommodation routes exist.",
       "wrong": "Waiting is not evidence about need. Find who owns it and use the formal route if needed."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Access depends on follow-through.",
        "Delay has a cost even when nobody chose it.",
        "Formal routes do not require a passive leader to act first."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Laissez-faire leadership",
       "step": "What it costs",
       "href": "/learn/leadership/styles/laissez-faire",
       "text": "Choose one access request or goal you know about and find out who owns it today."
      }
     ]
    }
   ]
  },
  {
   "title": "Choosing well",
   "lessons": [
    {
     "id": "ls-02-laissez-faire-4",
     "title": "Bringing clarity back",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Not more control. The fix is not micromanaging. It is a few clear minimums. Then real delegation.",
        "The same question, answered. A decision with an owner. A date for the rest. Support that stays.",
        "If you lead. Say what is decided and what is open. Give a date. Notice the overload.",
        "If you are not the leader. Ask in writing, with a date. Name the effect on people. Know where else to go."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You lead a small team and realize you have been avoiding a decision because you are overloaded.",
       "question": "What is the honest next step?",
       "options": [
        {
         "text": "Tell the team it is their call and move on.",
         "feedback": "That hands them the problem without the authority or information to solve it. It will feel like being left alone."
        },
        {
         "text": "Say what is decided, what is theirs to decide, and when you will review it. Ask for help with your load.",
         "feedback": "Yes. That is delegation with support, and naming your overload is a strength, not a failing.",
         "best": true
        },
        {
         "text": "Keep putting it off until things calm down.",
         "feedback": "Things rarely calm down. Meanwhile people are guessing, and the people with the least inside knowledge guess at the highest cost."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "process",
       "title": "A clear request",
       "intro": "When you need a decision that is not coming, step through these.",
       "steps": [
        {
         "title": "Name the decision",
         "body": "Say exactly what needs to be decided, in one sentence."
        },
        {
         "title": "Name the effect",
         "body": "Say who is affected and what happens if it waits."
        },
        {
         "title": "Offer a date",
         "body": "Say when you need it and why that date."
        },
        {
         "title": "Know the next stop",
         "body": "Know who you will ask if no answer comes."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "sorting",
       "heading": "Delegation or drift?",
       "intro": "Sort each statement.",
       "categories": [
        "Supported delegation",
        "Drift"
       ],
       "items": [
        {
         "text": "\"You own the outreach plan. The budget is fixed. Let us meet Tuesday.\"",
         "category": 0
        },
        {
         "text": "\"Whatever you think is fine.\"",
         "category": 1
        },
        {
         "text": "\"Try your approach. Call me if the interpreter cost goes over.\"",
         "category": 0
        },
        {
         "text": "\"I do not want to get in the middle.\"",
         "category": 1
        },
        {
         "text": "\"Here is what success looks like. The method is yours.\"",
         "category": 0
        },
        {
         "text": "\"We will deal with it if somebody complains.\"",
         "category": 1
        }
       ],
       "done": "Delegation hands over the work and keeps goals, limits and a way back. Drift removes them."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Clarity is a form of support.",
        "Delegation keeps a way back to the leader.",
        "Serious matters go to a formal route."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Laissez-faire leadership",
       "step": "What to try",
       "href": "/learn/leadership/styles/laissez-faire",
       "text": "Use the style page to pick one minimum your team could agree on this month."
      }
     ]
    },
    {
     "id": "ls-02-laissez-faire-5",
     "title": "Your next step and knowledge check",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "What we have seen. A question left unanswered. Informal power filling the gap. Access that stalls.",
        "One small step. If you lead: answer one waiting request. If you are led: write one clear request. Keep it yours.",
        "Check your understanding. Five questions follow. Each one explains its answer. There is no score."
       ]
      },
      {
       "kind": "check",
       "question": "Which best describes laissez-faire leadership?",
       "options": [
        {
         "text": "Giving experts freedom with clear goals and support."
        },
        {
         "text": "Leaving direction, feedback and decisions to drift.",
         "correct": true
        },
        {
         "text": "Making every decision alone."
        }
       ],
       "right": "It is the absence of active leadership, not a planned hand-over.",
       "wrong": "Look for what is missing: direction, feedback and decisions."
      },
      {
       "kind": "check",
       "question": "Where does power go when a leader steps back?",
       "options": [
        {
         "text": "It disappears."
        },
        {
         "text": "It moves to informal influence that no one checks.",
         "correct": true
        },
        {
         "text": "It is shared equally."
        }
       ],
       "right": "Informal influence usually fills the space, without accountability.",
       "wrong": "Power rarely disappears or spreads evenly on its own."
      },
      {
       "kind": "check",
       "question": "Why can newer or neurodivergent staff be especially affected?",
       "options": [
        {
         "text": "Unwritten rules and missing feedback leave them guessing.",
         "correct": true
        },
        {
         "text": "They prefer to be told nothing."
        },
        {
         "text": "The rules do not apply to them."
        }
       ],
       "right": "Vague expectations cost most for those without inside knowledge or who rely on explicit communication.",
       "wrong": "Think about who already knows the unwritten rules."
      },
      {
       "kind": "check",
       "question": "What is a sound way to bring clarity back?",
       "options": [
        {
         "text": "Check every task closely from now on."
        },
        {
         "text": "Agree a few minimums: expectations, feedback, decisions with dates.",
         "correct": true
        },
        {
         "text": "Wait until there is a complaint."
        }
       ],
       "right": "Dependable minimums restore clarity without micromanaging.",
       "wrong": "The aim is clarity, not control or waiting."
      },
      {
       "kind": "check",
       "question": "Your accommodation request has gone unanswered. What can you do?",
       "options": [
        {
         "text": "Use the formal accommodation route.",
         "correct": true
        },
        {
         "text": "Nothing until your leader responds."
        },
        {
         "text": "Assume it was refused and drop it."
        }
       ],
       "right": "Formal routes exist so access does not depend on one person acting.",
       "wrong": "You do not have to wait for a passive leader."
      },
      {
       "kind": "note",
       "lead": "You have finished this course.",
       "text": "Keep one question close: who is waiting on an answer, and what is the wait costing them?"
      },
      {
       "kind": "useAtWork",
       "tool": "Laissez-faire leadership",
       "step": "What next",
       "href": "/learn/leadership/styles/laissez-faire",
       "text": "Return to the style page for the guardrails, and choose the one step that fits your role."
      }
     ]
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "Leadership styles guide: laissez-faire leadership",
   "href": "/learn/leadership/styles/laissez-faire",
   "note": "The program's description of the style, its effects and practical guardrails, on which this course is built."
  },
  {
   "title": "Statewide HR/LR Policy #1432, Respectful Workplace",
   "href": "https://mn.gov/mmb-stat/policies/1432-respectfulworkplace.pdf",
   "note": "The standard of conduct for respectful treatment at work."
  },
  {
   "title": "Statewide HR/LR Policy #1436, Harassment and Discrimination Prohibited",
   "href": "https://mn.gov/mmb-stat/policies/1436-harassmentdiscrimination.pdf",
   "note": "Covers harassment, discrimination and retaliation, and the formal routes for reporting them."
  }
 ]
};
