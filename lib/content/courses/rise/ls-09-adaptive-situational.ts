// Written from scripts/media/rise-video/courses/ls-09-adaptive-situational.py; edit that file and rebuild.
import type { RiseCourse } from "./types";

export const lsAdaptiveSituational: RiseCourse = {
 "id": "ls-09-adaptive-situational",
 "title": "Adaptive and situational leadership and equity",
 "eyebrow": "Leadership styles and equity",
 "presentation": "video",
 "reviewed": "2026-11-28",
 "intents": [
  "workplace_culture",
  "access_barriers",
  "next_actions"
 ],
 "summary": "How matching your approach to the problem and the person supports fairness, and how a wrong read of \"readiness\" can hold someone back.",
 "description": [
  "On the curriculum's scale, this style is a strong foundation, used with care. It fits support to the person, provided the reading of the person is sound.",
  "It is written for people who lead and for people who are led. It describes a style and the situations it creates. It does not ask you to label or diagnose anyone, and nothing here asks you to describe a personal experience."
 ],
 "cover": {
  "src": "/images/covers/cn-navigating-disability-services-with-a-family.webp",
  "alt": "Three colleagues standing together, ready to talk."
 },
 "outcomes": [
  "Describe adaptive and situational leadership in plain terms.",
  "Tell a problem with a known fix from one that needs people to learn and change.",
  "Notice when a judgment about readiness rests on assumption.",
  "Ask for, or offer, the level of direction and support that fits."
 ],
 "sections": [
  {
   "title": "The style",
   "lessons": [
    {
     "id": "ls-09-adaptive-situational-1",
     "title": "No single way",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Fit, not formula. Different tasks need different leading. So do different people. The skill is reading the moment.",
        "Two tasks, one person. Expert at assessments. New to the budget tool. Support changes with the task.",
        "What made that work. The supervisor asked and listened. Support followed the task. Nobody was labeled."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "Two people on your team start the same new task. One has done it for years elsewhere. One has never seen it.",
       "question": "How do you support them?",
       "options": [
        {
         "text": "Exactly the same, to be fair.",
         "feedback": "It feels fair. One will be bored and the other lost. Equal treatment is not the same as fitting support."
        },
        {
         "text": "Ask each what they know and what they need, then fit the support.",
         "feedback": "Yes. Asking replaces guessing, and each gets what helps.",
         "best": true
        },
        {
         "text": "Closely direct both, to be safe.",
         "feedback": "Safe for you. It tells the experienced person their experience does not count."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "flashcards",
       "heading": "Matching support",
       "intro": "Select a card to turn it over.",
       "cards": [
        {
         "front": "New to the task",
         "back": "Clear steps and close guidance, with a plan to ease off."
        },
        {
         "front": "Learning it",
         "back": "Explanation, practice and encouragement."
        },
        {
         "front": "Capable but unsure",
         "back": "A sounding board and confidence, not instructions."
        },
        {
         "front": "Skilled and confident",
         "back": "Room to run, and a leader who stays available."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "What is the core idea of situational leadership?",
       "options": [
        {
         "text": "Fit the approach to the task and the person's readiness for it.",
         "correct": true
        },
        {
         "text": "Always direct closely."
        },
        {
         "text": "Always step back."
        }
       ],
       "right": "Readiness varies by task, so support should too.",
       "wrong": "Think about fit, not formula."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Readiness belongs to a task, not a person.",
        "Ask before you assume.",
        "The scale describes styles and choices, never people."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Adaptive and situational leadership",
       "step": "What it looks like",
       "href": "/learn/leadership/styles/adaptive-situational",
       "text": "Read the patterns on the style page and think of one task where you want more guidance and one where you want less."
      }
     ]
    },
    {
     "id": "ls-09-adaptive-situational-2",
     "title": "Two kinds of problems",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Known fix, or new learning. Some problems have a known answer. Others need people to change. Mixing them up wastes effort.",
        "The training that changed nothing. A webinar was assigned. The practice stayed the same. The cause was elsewhere.",
        "Sorting it out. Fix what can be fixed now. Work through what needs change. Do not confuse patience with delay."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "Staff keep skipping the interpreter step. A manager proposes a one-hour training to fix it.",
       "question": "What is the better first question?",
       "options": [
        {
         "text": "\"When can we schedule it?\"",
         "feedback": "Quick, and it assumes people do not know the step. They may know it and skip it for another reason."
        },
        {
         "text": "\"Why is it being skipped? Is it knowledge, time, tools or belief?\"",
         "feedback": "Yes. If the cause is workload or doubt, a training will not touch it.",
         "best": true
        },
        {
         "text": "\"Who is skipping it?\"",
         "feedback": "It heads toward blame before you understand the cause."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "sorting",
       "heading": "Technical or adaptive?",
       "intro": "Sort each one.",
       "categories": [
        "Technical: a known fix",
        "Adaptive: people need to change"
       ],
       "items": [
        {
         "text": "The online form will not work with a screen reader.",
         "category": 0
        },
        {
         "text": "Staff assume families prefer a relative to interpret.",
         "category": 1
        },
        {
         "text": "A notice has the wrong phone number.",
         "category": 0
        },
        {
         "text": "A team avoids discussing a pattern in who gets denied.",
         "category": 1
        },
        {
         "text": "The deadline leaves no time to book an interpreter.",
         "category": 0
        },
        {
         "text": "Supervisors are uneasy giving direct feedback across difference.",
         "category": 1
        }
       ],
       "done": "Fix technical barriers quickly. Give adaptive work time, honesty and support."
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "An accommodation is delayed while a team \"works through culture change.\" What is wrong?",
       "options": [
        {
         "text": "A technical fix is being held up by adaptive patience.",
         "correct": true
        },
        {
         "text": "Nothing. Change takes time."
        },
        {
         "text": "The person asked too soon."
        }
       ],
       "right": "Access fixes that can be made now should not wait for attitudes to shift.",
       "wrong": "Separate what can be fixed today from what needs time."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Ask why before choosing a fix.",
        "Technical barriers: fix now.",
        "Patience is for learning, not for access."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Adaptive and situational leadership",
       "step": "What you might notice",
       "href": "/learn/leadership/styles/adaptive-situational",
       "text": "Take one stubborn problem and split it into its technical and adaptive parts."
      }
     ]
    }
   ]
  },
  {
   "title": "Equity",
   "lessons": [
    {
     "id": "ls-09-adaptive-situational-3",
     "title": "Reading readiness fairly",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Why it helps. Support fits the person. Equity is treated as real learning. Discomfort is paced.",
        "Not quite ready. An opportunity comes up. A colleague is passed over. The reason is vague.",
        "The risk in \"readiness\". It is a judgment call. Assumptions can shape it. Evidence and asking correct it."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You feel a colleague \"is not ready\" to present to leadership. You cannot point to an example.",
       "question": "What does that tell you?",
       "options": [
        {
         "text": "Trust the feeling. Experience builds instinct.",
         "feedback": "Sometimes. A feeling with no example is also exactly what an unexamined assumption looks like from the inside."
        },
        {
         "text": "That I need evidence. I should look at what they have done and ask what support they would want.",
         "feedback": "Yes. If you cannot name the evidence, you do not yet have a judgment.",
         "best": true
        },
        {
         "text": "Give it to someone else and avoid the question.",
         "feedback": "It avoids discomfort and costs your colleague an opportunity for a reason nobody can state."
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
         "label": "Fitted support",
         "body": "People get the direction and room that suits them."
        },
        {
         "label": "Real learning",
         "body": "Hard change is led with attention to pace."
        },
        {
         "label": "Biased readiness",
         "body": "A vague sense that someone is \"not ready\" can rest on assumption."
        },
        {
         "label": "Patience as delay",
         "body": "Urgent access fixes can be postponed in the name of gradual change."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "What makes a readiness judgment fair?",
       "options": [
        {
         "text": "It rests on evidence of what the person has done, and on asking them.",
         "correct": true
        },
        {
         "text": "It rests on first impressions."
        },
        {
         "text": "It is never explained."
        }
       ],
       "right": "Evidence and conversation keep the judgment honest.",
       "wrong": "Look for what can be shown and checked."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "\"Not ready\" needs a reason.",
        "Say what ready looks like.",
        "Ask people what they need."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Adaptive and situational leadership",
       "step": "What it means for equity",
       "href": "/learn/leadership/styles/adaptive-situational",
       "text": "Use the style page to check one judgment about readiness against the evidence."
      }
     ]
    }
   ]
  },
  {
   "title": "Choosing well",
   "lessons": [
    {
     "id": "ls-09-adaptive-situational-4",
     "title": "Adapting well",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Three habits. Fix technical barriers now. Use evidence for readiness. Say why you are shifting.",
        "Not quite ready, revisited. The standard is stated. The record is reviewed. The opportunity is given with support.",
        "Wherever you sit. Say what you need. Ask what ready means. Name the kind of problem."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You are about to switch from collaborative to directive because a deadline has moved up.",
       "question": "What keeps trust intact?",
       "options": [
        {
         "text": "Just start directing. People will understand.",
         "feedback": "Some will. Others will wonder what they did wrong."
        },
        {
         "text": "Say what changed, why you are being more direct, and when it will ease.",
         "feedback": "Yes. Naming the shift keeps it from feeling arbitrary or personal.",
         "best": true
        },
        {
         "text": "Keep collaborating and miss the deadline.",
         "feedback": "Consistent, and it fails the people waiting on the deadline."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "process",
       "title": "Before you choose an approach",
       "intro": "Ask these in order.",
       "steps": [
        {
         "title": "What kind of problem?",
         "body": "Is there a known fix, or do people need to learn and change?"
        },
        {
         "title": "What does this person need for this task?",
         "body": "Ask them. Check their record."
        },
        {
         "title": "What can be fixed now?",
         "body": "Do not hold a technical fix for a slow conversation."
        },
        {
         "title": "Have I said why?",
         "body": "Explain your approach, especially when it changes."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "Why narrate a shift in approach?",
       "options": [
        {
         "text": "So people know the reason and do not read it as personal.",
         "correct": true
        },
        {
         "text": "To fill time."
        },
        {
         "text": "It is not needed."
        }
       ],
       "right": "Unexplained shifts invite the worst guess.",
       "wrong": "Think about how an unexplained change feels."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Fix now what can be fixed now.",
        "Evidence, then judgment.",
        "Explain your shifts."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Adaptive and situational leadership",
       "step": "What to try",
       "href": "/learn/leadership/styles/adaptive-situational",
       "text": "Tell one person what you need more of, or less of, on one task."
      }
     ]
    },
    {
     "id": "ls-09-adaptive-situational-5",
     "title": "Your next step and knowledge check",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "What we have seen. Support fitted to the task. A training that missed the cause. A readiness call with no evidence.",
        "One small step. Split one problem in two. Or ask what ready means. Keep it yours.",
        "Check your understanding. Five questions follow. Each one explains its answer. There is no score."
       ]
      },
      {
       "kind": "check",
       "question": "What does this style reject?",
       "options": [
        {
         "text": "A single leadership formula for every situation.",
         "correct": true
        },
        {
         "text": "Any use of direction."
        },
        {
         "text": "Any use of delegation."
        }
       ],
       "right": "It fits the approach to the moment.",
       "wrong": "Think fit, not formula."
      },
      {
       "kind": "check",
       "question": "What is a technical problem?",
       "options": [
        {
         "text": "One with a known fix someone can apply.",
         "correct": true
        },
        {
         "text": "One that needs people to change beliefs."
        },
        {
         "text": "Any hard problem."
        }
       ],
       "right": "Known fix, known owner.",
       "wrong": "Ask whether someone already knows the answer."
      },
      {
       "kind": "check",
       "question": "What is the main equity risk in judging readiness?",
       "options": [
        {
         "text": "Assumptions can pass as judgment.",
         "correct": true
        },
        {
         "text": "It takes too long."
        },
        {
         "text": "It is always wrong."
        }
       ],
       "right": "Evidence and asking are the correction.",
       "wrong": "Think about what a vague feeling may carry."
      },
      {
       "kind": "check",
       "question": "When should an access barrier with a known fix be addressed?",
       "options": [
        {
         "text": "Now, without waiting for culture change.",
         "correct": true
        },
        {
         "text": "After a year of dialogue."
        },
        {
         "text": "Only if someone complains twice."
        }
       ],
       "right": "Technical floors come first.",
       "wrong": "Separate fixing from learning."
      },
      {
       "kind": "check",
       "question": "You are told you are \"not ready.\" What is a fair question?",
       "options": [
        {
         "text": "\"What does ready look like, and what would show it?\"",
         "correct": true
        },
        {
         "text": "\"Who decided that?\""
        },
        {
         "text": "None."
        }
       ],
       "right": "It asks for a standard you can meet.",
       "wrong": "Look for the question that makes the path clear."
      },
      {
       "kind": "note",
       "lead": "You have finished this course.",
       "text": "Keep one question close: what does this situation, and this person, actually need?"
      },
      {
       "kind": "useAtWork",
       "tool": "Adaptive and situational leadership",
       "step": "What next",
       "href": "/learn/leadership/styles/adaptive-situational",
       "text": "Return to the style page for the guardrails, and choose the one step that fits your role."
      }
     ]
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "Leadership styles guide: adaptive and situational leadership",
   "href": "/learn/leadership/styles/adaptive-situational",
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
