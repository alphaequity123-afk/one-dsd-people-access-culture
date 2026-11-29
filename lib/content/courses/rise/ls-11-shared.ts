// Written from scripts/media/rise-video/courses/ls-11-shared.py; edit that file and rebuild.
import type { RiseCourse } from "./types";

export const lsShared: RiseCourse = {
 "id": "ls-11-shared",
 "title": "Shared leadership and equity",
 "eyebrow": "Leadership styles and equity",
 "presentation": "video",
 "reviewed": "2026-11-28",
 "intents": [
  "workplace_culture",
  "access_barriers",
  "next_actions"
 ],
 "summary": "How leadership that moves to whoever knows most opens doors for more people, and how to keep it from becoming unpaid work or nobody's job.",
 "description": [
  "On the curriculum's scale, this style is a strong foundation, used with care. It spreads power, and it needs clear ownership to work.",
  "It is written for people who lead and for people who are led. It describes a style and the situations it creates. It does not ask you to label or diagnose anyone, and nothing here asks you to describe a personal experience."
 ],
 "cover": {
  "src": "/images/covers/cn-sustaining-the-navigator.webp",
  "alt": "Three colleagues standing together, ready to talk."
 },
 "outcomes": [
  "Describe shared leadership and how it differs from asking for input.",
  "Explain why lived experience counts as expertise.",
  "Notice leadership work that is unrecognized, and responsibility that has no owner.",
  "Set up or ask for clear, rotating ownership with time and credit attached."
 ],
 "sections": [
  {
   "title": "The style",
   "lessons": [
    {
     "id": "ls-11-shared-1",
     "title": "Whoever knows most, leads",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Leadership as something people do. Not one box on a chart. It moves with the work. Each leads where they know most.",
        "You take this one. A project with several parts. Each part has a lead. The supervisor steps into a supporting role.",
        "What changed. Knowledge is in charge. More people gain experience. One person still approves."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "Your team is planning outreach to Deaf residents. The most senior person has never worked with the community. A newer colleague has, for years.",
       "question": "Who should lead the planning?",
       "options": [
        {
         "text": "The most senior person. Rank is rank.",
         "feedback": "That respects the chart and sets aside the knowledge the plan most needs."
        },
        {
         "text": "The colleague with the experience, with the senior person supporting and a clear approver.",
         "feedback": "Yes. Leadership follows expertise for this piece of work, and accountability stays clear.",
         "best": true
        },
        {
         "text": "Nobody in particular. Let it be a group effort.",
         "feedback": "It sounds inclusive. Without a named lead, the work tends to drift."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "flashcards",
       "heading": "Shared leadership in four parts",
       "intro": "Select a card to turn it over.",
       "cards": [
        {
         "front": "Leads by knowledge",
         "back": "The person who knows the most about a piece of work leads it."
        },
        {
         "front": "Rotates",
         "back": "Leadership moves as the work moves."
        },
        {
         "front": "Named roles",
         "back": "Everyone knows who leads, who approves and who contributes."
        },
        {
         "front": "Visible credit",
         "back": "Leading is acknowledged where others can see it."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "How does shared leadership differ from participative leadership?",
       "options": [
        {
         "text": "Leadership itself moves to whoever knows most, not only the input.",
         "correct": true
        },
        {
         "text": "Nobody is accountable."
        },
        {
         "text": "There is no difference."
        }
       ],
       "right": "In shared leadership, different people lead different parts.",
       "wrong": "Think about who is actually leading."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Leadership can move with the work.",
        "Name who leads what.",
        "The scale describes styles and choices, never people."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Shared leadership",
       "step": "What it looks like",
       "href": "/learn/leadership/styles/shared",
       "text": "Read the patterns on the style page and name one area where you know more than anyone on your team."
      }
     ]
    },
    {
     "id": "ls-11-shared-2",
     "title": "Everyone's job, no one's job",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "When sharing gets vague. Many leaders, unclear owners. More meetings, fewer decisions. Important work slips.",
        "The accessibility check. A step everyone values. No one was named. It was missed.",
        "The quiet pattern. Equity tasks are \"everyone's\". So they have no owner. One name fixes it."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "In a shared project, a task everyone agreed was important has not been done. Nobody was named.",
       "question": "What fixes it?",
       "options": [
        {
         "text": "Remind the whole group that it matters.",
         "feedback": "Everyone will agree again, and it will still belong to no one."
        },
        {
         "text": "Ask the group to name one person who leads it, with a date.",
         "feedback": "Yes. Shared does not mean ownerless. One name and one date.",
         "best": true
        },
        {
         "text": "Do it yourself quietly.",
         "feedback": "It gets done this once. The gap that caused it is still there."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "accordion",
       "heading": "Three roles for every piece of work",
       "intro": "Select each heading.",
       "items": [
        {
         "title": "Lead",
         "body": "One person who drives it and is answerable for it."
        },
        {
         "title": "Approver",
         "body": "One person who signs off."
        },
        {
         "title": "Contributors",
         "body": "People who give input and help, without owning the outcome."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "sorting",
       "heading": "Owned or ownerless?",
       "intro": "Sort each statement.",
       "categories": [
        "Has an owner",
        "Ownerless"
       ],
       "items": [
        {
         "text": "\"Dana leads the accessibility check and reports Friday.\"",
         "category": 0
        },
        {
         "text": "\"We all care about accessibility.\"",
         "category": 1
        },
        {
         "text": "\"The analyst approves the final data table.\"",
         "category": 0
        },
        {
         "text": "\"Someone should look at the translations.\"",
         "category": 1
        },
        {
         "text": "\"I lead outreach this quarter. Sam leads it next.\"",
         "category": 0
        },
        {
         "text": "\"The team will handle it.\"",
         "category": 1
        }
       ],
       "done": "Shared leadership still needs one name on each piece."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Shared is not ownerless.",
        "One lead, one approver.",
        "Name who owns equity tasks."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Shared leadership",
       "step": "What you might notice",
       "href": "/learn/leadership/styles/shared",
       "text": "Find one task on your team that \"everyone\" owns and ask who leads it."
      }
     ]
    }
   ]
  },
  {
   "title": "Equity",
   "lessons": [
    {
     "id": "ls-11-shared-3",
     "title": "Leadership nobody counts",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Why it helps. Power moves beyond the top. Lived experience counts as expertise. More people are seen leading.",
        "Leading without the title. Real leadership work. No time set aside. No mention in the review.",
        "The hidden cost. Extra leadership, same workload. Often the same people. Recognition makes it fair."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "A colleague has informally led your team's language access work for a year, on top of their job. It is not in their role or their review.",
       "question": "What is the right thing to do?",
       "options": [
        {
         "text": "Thank them warmly.",
         "feedback": "They deserve thanks. Thanks does not reduce their workload or appear in their review."
        },
        {
         "text": "Raise it: this is leadership work and should come with time, recognition and a place in their review.",
         "feedback": "Yes. Naming it as leadership is the first step to it being treated as leadership.",
         "best": true
        },
        {
         "text": "Say nothing. They seem happy to do it.",
         "feedback": "People often seem fine until they are not. Unrecognized leadership is a common road to burnout."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "tabs",
       "heading": "Helps, and what to watch",
       "intro": "Select each tab.",
       "items": [
        {
         "label": "Spreads power",
         "body": "Influence moves beyond a small senior group."
        },
        {
         "label": "Values lived experience",
         "body": "Knowledge from experience is treated as expertise."
        },
        {
         "label": "Invisible leadership",
         "body": "People lead without time, authority or recognition."
        },
        {
         "label": "No clear owner",
         "body": "Equity work that belongs to everyone can belong to no one."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "Someone leads important work that is not in their role or review. What makes it fair?",
       "options": [
        {
         "text": "Adjusting their workload and recognizing it formally.",
         "correct": true
        },
        {
         "text": "A thank-you note."
        },
        {
         "text": "Asking them to do less of their own job quietly."
        }
       ],
       "right": "Leadership work should come with time and formal recognition.",
       "wrong": "Look for what changes their load and their record."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Call leadership work what it is.",
        "Time and credit go with leading.",
        "Watch who is asked to lead for free."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Shared leadership",
       "step": "What it means for equity",
       "href": "/learn/leadership/styles/shared",
       "text": "Use the style page to notice one piece of unrecognized leadership near you."
      }
     ]
    }
   ]
  },
  {
   "title": "Choosing well",
   "lessons": [
    {
     "id": "ls-11-shared-4",
     "title": "Sharing it well",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Three habits. Name the roles. Match leading with time and credit. Check who gets to lead.",
        "The accessibility check, revisited. A named lead. A date. Time to do it.",
        "Wherever you sit. Offer to lead where you know most. Ask what comes with it. Ask who owns it."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You rotate project leads. Looking back, the same three people have led every visible project.",
       "question": "What do you do?",
       "options": [
        {
         "text": "Keep going. They are good at it.",
         "feedback": "They are, partly because they keep getting the practice."
        },
        {
         "text": "Track who has led, and offer the next lead role to someone who has not, with support.",
         "feedback": "Yes. Rotation only spreads opportunity if you check that it rotates.",
         "best": true
        },
        {
         "text": "Stop rotating and lead everything yourself.",
         "feedback": "It removes the unevenness by removing the opportunity."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "process",
       "title": "Setting up a shared piece of work",
       "intro": "Settle these at the start.",
       "steps": [
        {
         "title": "Who leads",
         "body": "One name, chosen for knowledge of this piece."
        },
        {
         "title": "Who approves",
         "body": "One name for sign-off."
        },
        {
         "title": "What comes off their plate",
         "body": "The time that leading will take, and what is reduced to make room."
        },
        {
         "title": "How it is recorded",
         "body": "Where the leadership will be acknowledged."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "What keeps rotation fair?",
       "options": [
        {
         "text": "Tracking who has led and widening the circle on purpose.",
         "correct": true
        },
        {
         "text": "Letting volunteers decide."
        },
        {
         "text": "Always choosing the most experienced."
        }
       ],
       "right": "Without tracking, the same people tend to lead.",
       "wrong": "Think about who gets the practice."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Name it, resource it, record it.",
        "Check the rotation.",
        "Ask \"who leads this?\""
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Shared leadership",
       "step": "What to try",
       "href": "/learn/leadership/styles/shared",
       "text": "Set up one piece of work with the four points."
      }
     ]
    },
    {
     "id": "ls-11-shared-5",
     "title": "Your next step and knowledge check",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "What we have seen. Leading by knowledge. A task nobody owned. Leadership nobody counted.",
        "One small step. Put a name on one task. Or name leadership you see. Keep it yours.",
        "Check your understanding. Five questions follow. Each one explains its answer. There is no score."
       ]
      },
      {
       "kind": "check",
       "question": "In shared leadership, who leads a piece of work?",
       "options": [
        {
         "text": "Whoever knows most about that piece.",
         "correct": true
        },
        {
         "text": "Always the most senior person."
        },
        {
         "text": "No one."
        }
       ],
       "right": "Leadership follows knowledge.",
       "wrong": "Think about expertise."
      },
      {
       "kind": "check",
       "question": "What is its main structural risk?",
       "options": [
        {
         "text": "Responsibility becomes unclear.",
         "correct": true
        },
        {
         "text": "Too few meetings."
        },
        {
         "text": "Too much authority at the top."
        }
       ],
       "right": "Without named roles, work slips.",
       "wrong": "Consider what happens when everyone owns something."
      },
      {
       "kind": "check",
       "question": "Why does shared leadership support equity?",
       "options": [
        {
         "text": "It spreads influence and visible experience to more people.",
         "correct": true
        },
        {
         "text": "It removes accountability."
        },
        {
         "text": "It keeps decisions at the top."
        }
       ],
       "right": "More people lead and are seen leading.",
       "wrong": "Look at who gains experience."
      },
      {
       "kind": "check",
       "question": "What is \"invisible leadership\"?",
       "options": [
        {
         "text": "Leading without time, authority or recognition.",
         "correct": true
        },
        {
         "text": "Leading remotely."
        },
        {
         "text": "A leader who is absent."
        }
       ],
       "right": "It is real work that is not counted.",
       "wrong": "Think about what is missing."
      },
      {
       "kind": "check",
       "question": "What three roles keep shared work clear?",
       "options": [
        {
         "text": "Lead, approver and contributors.",
         "correct": true
        },
        {
         "text": "Chair, secretary and guest."
        },
        {
         "text": "Manager, deputy and observer."
        }
       ],
       "right": "One lead, one approver, and contributors.",
       "wrong": "Recall the three roles."
      },
      {
       "kind": "note",
       "lead": "You have finished this course.",
       "text": "Keep one question close: who leads this, and is their leading being counted?"
      },
      {
       "kind": "useAtWork",
       "tool": "Shared leadership",
       "step": "What next",
       "href": "/learn/leadership/styles/shared",
       "text": "Return to the style page for the guardrails, and choose the one step that fits your role."
      }
     ]
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "Leadership styles guide: shared leadership",
   "href": "/learn/leadership/styles/shared",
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
