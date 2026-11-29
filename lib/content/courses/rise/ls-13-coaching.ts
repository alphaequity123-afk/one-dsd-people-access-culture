// Written from scripts/media/rise-video/courses/ls-13-coaching.py; edit that file and rebuild.
import type { RiseCourse } from "./types";

export const lsCoaching: RiseCourse = {
 "id": "ls-13-coaching",
 "title": "Coaching leadership and equity",
 "eyebrow": "Leadership styles and equity",
 "presentation": "video",
 "reviewed": "2026-11-28",
 "intents": [
  "workplace_culture",
  "access_barriers",
  "next_actions"
 ],
 "summary": "How questions, honest feedback and stretch work grow people, and why it matters who gets that attention and what they are coached toward.",
 "description": [
  "On the curriculum's scale, this style is a strong foundation, used with care. It is one of the most practical levers for fairness, when it is shared fairly.",
  "It is written for people who lead and for people who are led. It describes a style and the situations it creates. It does not ask you to label or diagnose anyone, and nothing here asks you to describe a personal experience."
 ],
 "cover": {
  "src": "/images/covers/cn-working-alongside-a-navigator.webp",
  "alt": "Three colleagues standing together, ready to talk."
 },
 "outcomes": [
  "Describe coaching leadership and when it fits.",
  "Explain why specific, honest feedback is an equity issue.",
  "Notice coaching that goes to a few, or that pushes people to fit one mold.",
  "Ask for, or give, feedback that is specific and useful."
 ],
 "sections": [
  {
   "title": "The style",
   "lessons": [
    {
     "id": "ls-13-coaching-1",
     "title": "Questions before answers",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Growing people on purpose. Everyday problems become practice. The leader asks before telling. Skill builds over time.",
        "What would you try?. A hard conversation ahead. The supervisor asks, not tells. The plan becomes the worker's own.",
        "What the questions did. The worker found the answer. It will be used again. It took a few minutes more."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "A colleague brings you a problem you could solve in thirty seconds.",
       "question": "When is it better to ask them a question instead?",
       "options": [
        {
         "text": "Always. Never give answers.",
         "feedback": "Not when a client is waiting or safety is involved. A question at the wrong time is a delay."
        },
        {
         "text": "When there is time and they would gain from working it out.",
         "feedback": "Yes. Coaching is a choice about growth. In an urgent moment, just help.",
         "best": true
        },
        {
         "text": "Never. Answers are faster.",
         "feedback": "Faster today. They will be back tomorrow with the next one, no better equipped."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "flashcards",
       "heading": "Coaching questions",
       "intro": "Select a card to turn it over.",
       "cards": [
        {
         "front": "What have you tried?",
         "back": "Starts from what the person already knows."
        },
        {
         "front": "What do you think is going on?",
         "back": "Invites their reading of the situation."
        },
        {
         "front": "What would you do next?",
         "back": "Lets them propose a step."
        },
        {
         "front": "What support would help?",
         "back": "Offers help without taking over."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "When is coaching the wrong tool?",
       "options": [
        {
         "text": "In an urgent moment that needs an immediate answer.",
         "correct": true
        },
        {
         "text": "When someone wants to grow."
        },
        {
         "text": "When there is time to think."
        }
       ],
       "right": "Coaching needs time. Urgent situations need direct help.",
       "wrong": "Think about what the moment allows."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Ask before you tell, when there is time.",
        "People keep what they work out.",
        "The scale describes styles and choices, never people."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Coaching leadership",
       "step": "What it looks like",
       "href": "/learn/leadership/styles/coaching",
       "text": "Read the patterns on the style page and recall a question that helped you think."
      }
     ]
    },
    {
     "id": "ls-13-coaching-2",
     "title": "The feedback gap",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "\"You are doing great\". Vague praise feels kind. It teaches nothing. It is not given evenly.",
        "The review. Praise without detail. A request for specifics. Discomfort in the way.",
        "Why this is an equity issue. Some people get detail. Others get reassurance. Only detail leads to promotion."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You need to give feedback to a colleague from a different background than yours. You worry about saying it wrong.",
       "question": "What is the fair choice?",
       "options": [
        {
         "text": "Keep it vague and positive, to be safe.",
         "feedback": "Safe for you. They lose the specific information they need to advance, and others are getting it."
        },
        {
         "text": "Give the same specific, honest feedback you would give anyone, with respect.",
         "feedback": "Yes. Withholding honest feedback is not kindness. It is a quiet form of unequal treatment.",
         "best": true
        },
        {
         "text": "Skip it this time.",
         "feedback": "Then a problem they could fix goes unmentioned until it appears in a review."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "sorting",
       "heading": "Usable or vague?",
       "intro": "Sort each piece of feedback.",
       "categories": [
        "Usable",
        "Vague"
       ],
       "items": [
        {
         "text": "\"Your case notes are clear. Add the next step at the top.\"",
         "category": 0
        },
        {
         "text": "\"Great job as always.\"",
         "category": 1
        },
        {
         "text": "\"In meetings, state your recommendation first, then the reasons.\"",
         "category": 0
        },
        {
         "text": "\"You just need more confidence.\"",
         "category": 1
        },
        {
         "text": "\"The budget section needs figures for each quarter.\"",
         "category": 0
        },
        {
         "text": "\"Keep doing what you are doing.\"",
         "category": 1
        }
       ],
       "done": "Usable feedback names something specific a person can do."
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "Why is vague, purely positive feedback an equity problem?",
       "options": [
        {
         "text": "It withholds what people need to advance, and it is not given evenly.",
         "correct": true
        },
        {
         "text": "It takes too long."
        },
        {
         "text": "It is always untrue."
        }
       ],
       "right": "Specific feedback is how people grow, and some receive far less of it.",
       "wrong": "Consider who leaves with a plan."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Kind is not the same as useful.",
        "Give everyone the specifics.",
        "Ask for specifics if you are not getting them."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Coaching leadership",
       "step": "What you might notice",
       "href": "/learn/leadership/styles/coaching",
       "text": "Recall the last feedback you gave or got, and whether it named something to do."
      }
     ]
    }
   ]
  },
  {
   "title": "Equity",
   "lessons": [
    {
     "id": "ls-13-coaching-3",
     "title": "Who gets coached",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Why it helps. Unwritten rules get explained. Honest feedback reaches more people. Growth fits the person.",
        "The lunch. Informal mentoring. Offered to a few. Never announced.",
        "Two risks. Coaching time is limited. It drifts to the familiar. It can push toward one mold."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "A talented colleague is quiet and analytical. Their coach keeps advising them to be louder in meetings.",
       "question": "What is the better coaching question?",
       "options": [
        {
         "text": "\"How can you be more assertive?\"",
         "feedback": "It assumes one right style and asks them to perform it."
        },
        {
         "text": "\"What does the role need you to deliver, and what way of doing that plays to your strengths?\"",
         "feedback": "Yes. Coach toward the result, not toward resembling the coach.",
         "best": true
        },
        {
         "text": "\"Have you thought about a different career?\"",
         "feedback": "It gives up on a capable person because of style."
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
         "label": "Explains unwritten rules",
         "body": "What insiders know is said out loud."
        },
        {
         "label": "Closes the feedback gap",
         "body": "More people get specifics."
        },
        {
         "label": "Rationed attention",
         "body": "Coaching time can flow to people the leader finds familiar."
        },
        {
         "label": "Coaching to fit in",
         "body": "People can be pushed toward one style instead of toward results."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "What keeps coaching from pushing people into one mold?",
       "options": [
        {
         "text": "Separating what the job requires from personal style.",
         "correct": true
        },
        {
         "text": "Using the same advice for everyone."
        },
        {
         "text": "Avoiding feedback."
        }
       ],
       "right": "Coach toward results, and leave room for different ways of reaching them.",
       "wrong": "Ask whether it is a requirement or a preference."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Count who gets your coaching time.",
        "Requirement or style?",
        "Say the unwritten rules out loud."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Coaching leadership",
       "step": "What it means for equity",
       "href": "/learn/leadership/styles/coaching",
       "text": "Use the style page to list who you have had a development conversation with this year."
      }
     ]
    }
   ]
  },
  {
   "title": "Choosing well",
   "lessons": [
    {
     "id": "ls-13-coaching-4",
     "title": "Coaching everyone",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Three habits. A development conversation with everyone. Specific feedback for everyone. Track who gets stretch work.",
        "The review, revisited. Specifics are given. A requirement is separated from style. A next step is agreed.",
        "Wherever you sit. Ask a specific question. Offer specifics to peers. Ask how people are chosen."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You want feedback that will help you advance, and your supervisor keeps saying you are doing fine.",
       "question": "What do you ask?",
       "options": [
        {
         "text": "\"Am I doing okay?\"",
         "feedback": "You will hear yes again."
        },
        {
         "text": "\"What are the two things I should do differently to be ready for the next level?\"",
         "feedback": "Yes. A specific question is hard to answer vaguely.",
         "best": true
        },
        {
         "text": "Nothing. Wait for the annual review.",
         "feedback": "A year is a long time to go without the information you need."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "process",
       "title": "A development conversation",
       "intro": "Use these with every person, not only a few.",
       "steps": [
        {
         "title": "Ask where they want to go",
         "body": "Do not assume."
        },
        {
         "title": "Name two specifics",
         "body": "One strength to build on, one thing to change."
        },
        {
         "title": "Offer one opportunity",
         "body": "A task that would show the skill."
        },
        {
         "title": "Set a time to look again",
         "body": "Follow up on what you agreed."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "What makes coaching fair across a team?",
       "options": [
        {
         "text": "Everyone gets a development conversation and specific feedback.",
         "correct": true
        },
        {
         "text": "Only top performers are coached."
        },
        {
         "text": "Coaching happens by chance."
        }
       ],
       "right": "A shared minimum keeps coaching from depending on who the leader clicks with.",
       "wrong": "Think about who is left out when it is informal."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Everyone gets the conversation.",
        "Two specifics.",
        "Ask a specific question to get a specific answer."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Coaching leadership",
       "step": "What to try",
       "href": "/learn/leadership/styles/coaching",
       "text": "Use the four steps with one person, or ask for them yourself."
      }
     ]
    },
    {
     "id": "ls-13-coaching-5",
     "title": "Your next step and knowledge check",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "What we have seen. Questions that built skill. Praise that taught nothing. Coaching that reached a few.",
        "One small step. Give one specific piece of feedback. Or ask for two. Keep it yours.",
        "Check your understanding. Five questions follow. Each one explains its answer. There is no score."
       ]
      },
      {
       "kind": "check",
       "question": "What does a coaching leader do first?",
       "options": [
        {
         "text": "Asks questions that help the person think.",
         "correct": true
        },
        {
         "text": "Gives the answer."
        },
        {
         "text": "Assigns a training."
        }
       ],
       "right": "Questions before answers, when time allows.",
       "wrong": "Think about who does the thinking."
      },
      {
       "kind": "check",
       "question": "What is the \"feedback gap\"?",
       "options": [
        {
         "text": "Some people receive vague reassurance instead of specifics.",
         "correct": true
        },
        {
         "text": "A delay in annual reviews."
        },
        {
         "text": "Too much feedback."
        }
       ],
       "right": "Specific feedback is not evenly given.",
       "wrong": "Consider who gets detail."
      },
      {
       "kind": "check",
       "question": "How can coaching time become unfair?",
       "options": [
        {
         "text": "It drifts toward people the leader finds familiar.",
         "correct": true
        },
        {
         "text": "It is always equal."
        },
        {
         "text": "It is scheduled."
        }
       ],
       "right": "Informal coaching follows comfort.",
       "wrong": "Think about who gets invited."
      },
      {
       "kind": "check",
       "question": "What is coaching toward \"fitting in\"?",
       "options": [
        {
         "text": "Pushing someone to match the dominant style instead of the job's needs.",
         "correct": true
        },
        {
         "text": "Teaching the job."
        },
        {
         "text": "Explaining the rules."
        }
       ],
       "right": "Requirements and style should be kept apart.",
       "wrong": "Ask whether it is the job or a preference."
      },
      {
       "kind": "check",
       "question": "What is a strong way to ask for feedback?",
       "options": [
        {
         "text": "\"What two things should I do differently to be ready for the next level?\"",
         "correct": true
        },
        {
         "text": "\"Am I okay?\""
        },
        {
         "text": "\"Any thoughts?\""
        }
       ],
       "right": "Specific questions get specific answers.",
       "wrong": "Look for the specific question."
      },
      {
       "kind": "note",
       "lead": "You have finished this course.",
       "text": "Keep one question close: who has had my honest, specific feedback, and who has not?"
      },
      {
       "kind": "useAtWork",
       "tool": "Coaching leadership",
       "step": "What next",
       "href": "/learn/leadership/styles/coaching",
       "text": "Return to the style page for the guardrails, and choose the one step that fits your role."
      }
     ]
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "Leadership styles guide: coaching leadership",
   "href": "/learn/leadership/styles/coaching",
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
