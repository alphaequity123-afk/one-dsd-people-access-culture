// Written from scripts/media/rise-video/courses/ls-05-procedural.py; edit that file and rebuild.
import type { RiseCourse } from "./types";

export const lsProcedural: RiseCourse = {
 "id": "ls-05-procedural",
 "title": "Procedural leadership and equity",
 "eyebrow": "Leadership styles and equity",
 "presentation": "video",
 "reviewed": "2026-11-28",
 "intents": [
  "workplace_culture",
  "access_barriers",
  "next_actions"
 ],
 "summary": "How written rules protect people from favoritism, how the same rules can shut someone out, and where judgment belongs.",
 "description": [
  "On the curriculum's scale, this style is double-edged. Consistent rules can guard fairness, and rigid rules can turn a person into a case number.",
  "It is written for people who lead and for people who are led. It describes a style and the situations it creates. It does not ask you to label or diagnose anyone, and nothing here asks you to describe a personal experience."
 ],
 "cover": {
  "src": "/images/covers/cw-sustainable-pace.webp",
  "alt": "Three colleagues standing together, ready to talk."
 },
 "outcomes": [
  "Describe procedural leadership and what it protects.",
  "Explain how a rule that looks neutral can have unequal effects.",
  "Tell a requirement that must hold from a step that can flex.",
  "Raise a concern about a rule in a way that leads to a fix."
 ],
 "sections": [
  {
   "title": "The style",
   "lessons": [
    {
     "id": "ls-05-procedural-1",
     "title": "The rule is the boss",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Authority in writing. The rule decides, not the person. The same steps for everyone. A record of what was done.",
        "A favor refused. A request to skip the line. The rule applies to everyone. Nobody had to know anybody.",
        "What that protected. No favoritism. No depending on connections. Rights that hold."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "A well-connected person asks you to move their relative's application ahead of others.",
       "question": "What do you do?",
       "options": [
        {
         "text": "Move it. It is one small favor.",
         "feedback": "It feels small. Someone else in that line, with no one to call, just got pushed back."
        },
        {
         "text": "Follow the stated order, and explain that documented emergencies are handled the same way for everyone.",
         "feedback": "Yes. The rule is doing its job: protecting people who have no connections.",
         "best": true
        },
        {
         "text": "Refuse and say nothing more.",
         "feedback": "Correct on the rule. Explaining the emergency route is more helpful and just as fair."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "flashcards",
       "heading": "What procedure protects",
       "intro": "Select a card to turn it over.",
       "cards": [
        {
         "front": "Consistency",
         "back": "People in the same situation get the same treatment."
        },
        {
         "front": "Protection from favoritism",
         "back": "Connections and charm do not move the line."
        },
        {
         "front": "A record",
         "back": "Decisions can be explained and reviewed later."
        },
        {
         "front": "Rights in practice",
         "back": "Legal duties are built into the steps instead of left to memory."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "In procedural leadership, where does authority sit?",
       "options": [
        {
         "text": "In written rules and procedures.",
         "correct": true
        },
        {
         "text": "In the leader's personality."
        },
        {
         "text": "In whoever speaks first."
        }
       ],
       "right": "The rule, not the person, decides. That is what guards against favoritism.",
       "wrong": "Think about what replaces personal preference."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Rules protect people who have no connections.",
        "A record makes decisions reviewable.",
        "The scale describes styles and choices, never people."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Procedural leadership",
       "step": "What it looks like",
       "href": "/learn/leadership/styles/procedural",
       "text": "Read the patterns on the style page and name one rule in your work that protects someone."
      }
     ]
    },
    {
     "id": "ls-05-procedural-2",
     "title": "When the rule misses the person",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Lives do not fit boxes. Rules are written for the usual case. People arrive with unusual ones. Rigid steps cannot bend.",
        "In person only. A signature must be given in person. The person cannot travel. The answer is the rule.",
        "Requirement or route?. What does the rule exist to do. Is this step the only way. Who can approve another way.",
        "Neutral rule, unequal effect. Written long ago, for other conditions. The same step weighs differently. Nobody intended it."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "A form requires a signature in person. An applicant cannot travel because of a disability.",
       "question": "What is the right first question?",
       "options": [
        {
         "text": "\"Can someone bring them in anyway?\"",
         "feedback": "It keeps the rule intact by moving the burden onto the applicant."
        },
        {
         "text": "\"What is this step meant to confirm, and is there an approved way to confirm it otherwise?\"",
         "feedback": "Yes. The requirement may hold while the route changes. That is an accommodation question, with its own process.",
         "best": true
        },
        {
         "text": "\"Can we just skip it?\"",
         "feedback": "Well meant, but skipping a requirement without approval can put the application itself at risk."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "accordion",
       "heading": "Rules worth a second look",
       "intro": "Select each heading.",
       "items": [
        {
         "title": "In person only",
         "body": "Who cannot travel, and what is the step really confirming?"
        },
        {
         "title": "Business hours only",
         "body": "Who cannot leave work, school or care duties during those hours?"
        },
        {
         "title": "Online only",
         "body": "Who lacks a device, a connection or a form that works with assistive technology?"
        },
        {
         "title": "English only",
         "body": "Who needs an interpreter or a translated notice to understand their rights?"
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "sorting",
       "heading": "Requirement or route?",
       "intro": "Sort each one. A requirement is what the program truly needs. A route is one way of getting it.",
       "categories": [
        "Requirement",
        "Route"
       ],
       "items": [
        {
         "text": "Confirm the applicant's identity.",
         "category": 0
        },
        {
         "text": "Sign in the office on a weekday.",
         "category": 1
        },
        {
         "text": "Provide proof of income.",
         "category": 0
        },
        {
         "text": "Upload a scanned copy.",
         "category": 1
        },
        {
         "text": "Give notice of a decision in a way the person can understand.",
         "category": 0
        },
        {
         "text": "Mail one English letter.",
         "category": 1
        }
       ],
       "done": "Requirements often must hold. Routes can often change, with the right approval."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Ask what the step is for.",
        "A requirement and its route are different things.",
        "The same rule can weigh differently on different people."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Procedural leadership",
       "step": "What you might notice",
       "href": "/learn/leadership/styles/procedural",
       "text": "Pick one step in a process you know and write down what it is for."
      }
     ]
    }
   ]
  },
  {
   "title": "Equity",
   "lessons": [
    {
     "id": "ls-05-procedural-3",
     "title": "Two edges for equity",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Where rules protect. Rubrics limit impressions. Rights are built into steps. Everyone gets the floor.",
        "The slow repair. A barrier is reported. The fix needs many approvals. People keep hitting it meanwhile.",
        "Where rules harm. Old assumptions get locked in. Rigid steps deny what people need. Fixes move slowly."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You reported an inaccessible online form three months ago. The fix is \"in review.\"",
       "question": "What do you ask for now?",
       "options": [
        {
         "text": "Nothing more. It is in the process.",
         "feedback": "The process is running, and people are still being turned away every week it runs."
        },
        {
         "text": "An interim way for people to apply today, and a date for the permanent fix.",
         "feedback": "Yes. Both. Serving people now does not have to wait for the rule change.",
         "best": true
        },
        {
         "text": "Permission to bypass the form for everyone.",
         "feedback": "It overshoots. An approved interim route solves the access problem without discarding what the form protects."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "tabs",
       "heading": "Helps or harms",
       "intro": "Select each tab.",
       "items": [
        {
         "label": "Limits bias",
         "body": "Standard rubrics and steps leave less room for impressions."
        },
        {
         "label": "Carries out rights",
         "body": "Accessibility and language access become routine when they are written into the process."
        },
        {
         "label": "Locks in the past",
         "body": "A rule can preserve assumptions that no longer fit the people served."
        },
        {
         "label": "Slows repair",
         "body": "Layers of approval can keep a known barrier in place for months."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "A known barrier is waiting on a slow approval process. What is a sound response?",
       "options": [
        {
         "text": "Ask for an interim way to serve people now while the fix proceeds.",
         "correct": true
        },
        {
         "text": "Wait quietly for the approvals."
        },
        {
         "text": "Ignore the procedure entirely."
        }
       ],
       "right": "An interim route keeps people served while the permanent change follows its process.",
       "wrong": "Look for the answer that serves people now and still fixes the rule."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Write fairness into the steps.",
        "Review old rules for who they shut out.",
        "Ask for an interim route while a fix is pending."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Procedural leadership",
       "step": "What it means for equity",
       "href": "/learn/leadership/styles/procedural",
       "text": "Use the style page to find one rule near you that deserves a review."
      }
     ]
    }
   ]
  },
  {
   "title": "Choosing well",
   "lessons": [
    {
     "id": "ls-05-procedural-4",
     "title": "Rules with room",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Floors and room. Some rules are floors. Some steps can flex. Say which is which.",
        "In person, revisited. The purpose is stated. Another route is approved. The form gets fixed.",
        "Wherever you sit. Ask what the rule is for. Record the barrier. Send it to who can change it."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You own a procedure that staff say is too rigid.",
       "question": "What is the most useful change?",
       "options": [
        {
         "text": "Remove the procedure.",
         "feedback": "It ends the complaints and removes the protection against favoritism along with them."
        },
        {
         "text": "State which parts are required and where staff may adjust, and how to record it.",
         "feedback": "Yes. People use judgment well when they know where it is permitted.",
         "best": true
        },
        {
         "text": "Tell staff to use common sense.",
         "feedback": "Without limits, common sense varies by person, and that is how unequal treatment returns."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "process",
       "title": "When a rule blocks someone",
       "intro": "Step through these.",
       "steps": [
        {
         "title": "Find the purpose",
         "body": "What is this step meant to make sure of?"
        },
        {
         "title": "Check the floor",
         "body": "Is this required by law or rights, or is it one way of doing it?"
        },
        {
         "title": "Find the authority",
         "body": "Who can approve another route, and is this an accommodation?"
        },
        {
         "title": "Fix it for the next person",
         "body": "Report the barrier so the rule itself can be reviewed."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "A step blocks someone with a disability. What should happen first?",
       "options": [
        {
         "text": "Find what the step is for and whether another route can meet it.",
         "correct": true
        },
        {
         "text": "Tell the person the rule cannot change."
        },
        {
         "text": "Skip the requirement without approval."
        }
       ],
       "right": "Purpose first. The requirement may hold while the route changes, through the proper process.",
       "wrong": "Look for the answer that keeps the requirement and questions the route."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Mark what must hold and what can flex.",
        "Fix the rule for the next person.",
        "Accommodation has its own process."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Procedural leadership",
       "step": "What to try",
       "href": "/learn/leadership/styles/procedural",
       "text": "Take one rule through the four steps."
      }
     ]
    },
    {
     "id": "ls-05-procedural-5",
     "title": "Your next step and knowledge check",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "What we have seen. Rules that protect. Rules that miss the person. Rules with room.",
        "One small step. Pick one step. Ask what it is for. Keep it yours.",
        "Check your understanding. Five questions follow. Each one explains its answer. There is no score."
       ]
      },
      {
       "kind": "check",
       "question": "What does procedural leadership protect against?",
       "options": [
        {
         "text": "Favoritism and inconsistent treatment.",
         "correct": true
        },
        {
         "text": "All mistakes."
        },
        {
         "text": "The need for judgment."
        }
       ],
       "right": "Shared written rules guard against favoritism.",
       "wrong": "Think about what a shared rule replaces."
      },
      {
       "kind": "check",
       "question": "A rule treats everyone the same. Is it therefore fair?",
       "options": [
        {
         "text": "Not necessarily. The same step can weigh differently on different people.",
         "correct": true
        },
        {
         "text": "Yes, always."
        },
        {
         "text": "Only if it is old."
        }
       ],
       "right": "Neutral wording can still have unequal effects.",
       "wrong": "Consider who cannot meet the step."
      },
      {
       "kind": "check",
       "question": "What is the difference between a requirement and a route?",
       "options": [
        {
         "text": "The requirement is what is needed. The route is one way to provide it.",
         "correct": true
        },
        {
         "text": "They are the same."
        },
        {
         "text": "The route is the law."
        }
       ],
       "right": "Requirements often hold while routes can change.",
       "wrong": "Separate what is needed from how it is collected."
      },
      {
       "kind": "check",
       "question": "How can procedure support equity?",
       "options": [
        {
         "text": "By writing access and fair criteria into routine steps.",
         "correct": true
        },
        {
         "text": "By removing all discretion everywhere."
        },
        {
         "text": "By slowing change."
        }
       ],
       "right": "Fairness written into steps does not depend on goodwill.",
       "wrong": "Look for fairness made routine."
      },
      {
       "kind": "check",
       "question": "You see a rule shutting someone out. What is a good step?",
       "options": [
        {
         "text": "Record what happened and send it to who can change the rule.",
         "correct": true
        },
        {
         "text": "Change the rule yourself."
        },
        {
         "text": "Say nothing."
        }
       ],
       "right": "A clear record sent to the right place is how rules improve.",
       "wrong": "Look for a step within your role that leads to a fix."
      },
      {
       "kind": "note",
       "lead": "You have finished this course.",
       "text": "Keep one question close: what is this rule for, and is it doing that for this person?"
      },
      {
       "kind": "useAtWork",
       "tool": "Procedural leadership",
       "step": "What next",
       "href": "/learn/leadership/styles/procedural",
       "text": "Return to the style page for the guardrails, and choose the one step that fits your role."
      }
     ]
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "Leadership styles guide: procedural leadership",
   "href": "/learn/leadership/styles/procedural",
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
