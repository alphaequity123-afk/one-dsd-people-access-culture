// Written from scripts/media/rise-video/courses/ls-12-servant.py; edit that file and rebuild.
import type { RiseCourse } from "./types";

export const lsServant: RiseCourse = {
 "id": "ls-12-servant",
 "title": "Servant leadership and equity",
 "eyebrow": "Leadership styles and equity",
 "presentation": "video",
 "reviewed": "2026-11-28",
 "intents": [
  "workplace_culture",
  "access_barriers",
  "next_actions"
 ],
 "summary": "How a leader who clears the way for others builds fairness, and why kindness alone does not change an unfair system.",
 "description": [
  "On the curriculum's scale, this style is a strong foundation, used with care. Its care for people is real, and it needs accountability beside it.",
  "It is written for people who lead and for people who are led. It describes a style and the situations it creates. It does not ask you to label or diagnose anyone, and nothing here asks you to describe a personal experience."
 ],
 "cover": {
  "src": "/images/covers/cn-what-a-navigator-does.webp",
  "alt": "Three colleagues standing together, ready to talk."
 },
 "outcomes": [
  "Describe servant leadership in plain terms.",
  "Explain how removing barriers supports access and belonging.",
  "Notice when kindness is standing in for a needed change or a hard conversation.",
  "Turn one person's fix into a fix for everyone who follows."
 ],
 "sections": [
  {
   "title": "The style",
   "lessons": [
    {
     "id": "ls-12-servant-1",
     "title": "The leader who clears the way",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "The pyramid, turned over. The leader works for the team. The first job is removing barriers. Success is other people growing.",
        "What is in your way?. A simple question. A real answer. The leader takes it on.",
        "What the question found. A barrier the leader could not see. A cost to rural families. Trust that someone will act."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "A team member tells you a form they use daily keeps crashing their screen reader.",
       "question": "What is the servant leader's first move?",
       "options": [
        {
         "text": "\"Thanks for letting me know. Hang in there.\"",
         "feedback": "Kind, and nothing has changed for them tomorrow morning."
        },
        {
         "text": "\"That is mine to chase. I will find who can fix it and tell you by Friday where it stands.\"",
         "feedback": "Yes. Taking the barrier off their desk and onto yours is the heart of this style.",
         "best": true
        },
        {
         "text": "\"Have you tried asking the help desk?\"",
         "feedback": "It may be the right office. It also hands the work back to the person already blocked."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "flashcards",
       "heading": "What a servant leader does",
       "intro": "Select a card to turn it over.",
       "cards": [
        {
         "front": "Listens first",
         "back": "Asks what people need before saying what is expected."
        },
        {
         "front": "Removes barriers",
         "back": "Takes obstacles off other people's desks."
        },
        {
         "front": "Grows people",
         "back": "Measures success by others' development."
        },
        {
         "front": "Shares credit",
         "back": "Makes other people's work visible."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "What question sits at the center of servant leadership?",
       "options": [
        {
         "text": "\"What is in my team's way, and how do I remove it?\"",
         "correct": true
        },
        {
         "text": "\"Who is behind on their numbers?\""
        },
        {
         "text": "\"How do I look to my own manager?\""
        }
       ],
       "right": "The leader's first job is clearing obstacles for others.",
       "wrong": "Think about whose needs come first."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Ask what is in the way.",
        "Take the barrier onto your own desk.",
        "The scale describes styles and choices, never people."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Servant leadership",
       "step": "What it looks like",
       "href": "/learn/leadership/styles/servant",
       "text": "Read the patterns on the style page and name one obstacle someone removed for you."
      }
     ]
    },
    {
     "id": "ls-12-servant-2",
     "title": "When kindness is not enough",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "The limit of being kind. Care can avoid friction. Avoided friction protects the status quo. Someone still pays.",
        "Keeping the peace. A pattern of interruptions. The leader soothes. Nothing is addressed.",
        "Who was served?. The specialist got sympathy. The interrupter got protection. The pattern continues."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "A well-liked colleague keeps making dismissive remarks about a coworker's accent. You lead the team and dislike conflict.",
       "question": "What does caring for the team require?",
       "options": [
        {
         "text": "Check in privately with the coworker and offer support.",
         "feedback": "Good, and incomplete. The remarks continue, and the person harmed is the only one doing anything about them."
        },
        {
         "text": "Speak to the colleague directly: the remarks stop, and here is the standard.",
         "feedback": "Yes. Setting a clear limit is an act of care for the whole team. Avoiding it protects the wrong person.",
         "best": true
        },
        {
         "text": "Hope it settles down.",
         "feedback": "It usually does not. What settles is the coworker's belief that anyone will act."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "sorting",
       "heading": "Comfort or change?",
       "intro": "Sort each response to a problem.",
       "categories": [
        "Offers comfort",
        "Changes something"
       ],
       "items": [
        {
         "text": "\"I am sorry that happened to you.\"",
         "category": 0
        },
        {
         "text": "\"I spoke with him. It stops now.\"",
         "category": 1
        },
        {
         "text": "\"You are so valued here.\"",
         "category": 0
        },
        {
         "text": "\"I have asked for the form to be fixed by the 15th.\"",
         "category": 1
        },
        {
         "text": "\"Let me know if it happens again.\"",
         "category": 0
        },
        {
         "text": "\"From today, the meeting uses a speaking order.\"",
         "category": 1
        }
       ],
       "done": "Comfort matters. On its own it leaves the cause in place."
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "A leader comforts a harmed employee but will not address the behavior. What is the result?",
       "options": [
        {
         "text": "The behavior is protected and the harm continues.",
         "correct": true
        },
        {
         "text": "The problem is solved."
        },
        {
         "text": "The team grows closer."
        }
       ],
       "right": "Sympathy without accountability leaves the cause untouched.",
       "wrong": "Ask who was asked to change."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Comfort is not a fix.",
        "A clear limit is a form of care.",
        "Ask who was asked to change."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Servant leadership",
       "step": "What you might notice",
       "href": "/learn/leadership/styles/servant",
       "text": "Recall a problem that got sympathy but no change, and what the missing step was."
      }
     ]
    }
   ]
  },
  {
   "title": "Equity",
   "lessons": [
    {
     "id": "ls-12-servant-3",
     "title": "From one person to the system",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Why it helps. Barrier removal is access work. People feel safe to speak. Leaders sponsor others.",
        "The favor. One family was helped. By one person's effort. The rule did not change.",
        "Kindness and structure. Personal help reaches a few. Unequal systems stay in place. Each fix should become a repair."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You personally helped an employee get an accommodation after months of delay. It worked.",
       "question": "What is the next step?",
       "options": [
        {
         "text": "Nothing. Problem solved.",
         "feedback": "For one person, yes. The next request will meet the same months of delay."
        },
        {
         "text": "Find out why it took months and get that fixed for everyone.",
         "feedback": "Yes. Each personal rescue shows you where the system is broken.",
         "best": true
        },
        {
         "text": "Offer to do the same for anyone who asks.",
         "feedback": "Generous, and it makes access depend on knowing you."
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
         "label": "Removes barriers",
         "body": "Obstacles to access are treated as the leader's job."
        },
        {
         "label": "Builds safety",
         "body": "People can raise hard things."
        },
        {
         "label": "Kindness as a substitute",
         "body": "Personal care can stand in for changing an unfair system."
        },
        {
         "label": "Avoided friction",
         "body": "Reluctance to confront can leave bias unaddressed."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "What turns a personal favor into equity work?",
       "options": [
        {
         "text": "Fixing the cause so everyone benefits.",
         "correct": true
        },
        {
         "text": "Doing more favors."
        },
        {
         "text": "Keeping it quiet."
        }
       ],
       "right": "A repair to the system reaches people the leader never meets.",
       "wrong": "Think about the people you did not see."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Who did the favor not reach?",
        "Rescue shows where the system is broken.",
        "Fix it for the next person."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Servant leadership",
       "step": "What it means for equity",
       "href": "/learn/leadership/styles/servant",
       "text": "Use the style page to pick one recurring rescue that should become a repair."
      }
     ]
    }
   ]
  },
  {
   "title": "Choosing well",
   "lessons": [
    {
     "id": "ls-12-servant-4",
     "title": "Serving with accountability",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Three habits. Pair care with clear standards. Turn fixes into repairs. Protect your own limits.",
        "Keeping the peace, revisited. The leader acts. A standard is set. The specialist is not left alone.",
        "Wherever you sit. Ask what is in someone's way. Report the cause, not only the case. Say what you need."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You are a caring leader who has absorbed every team problem for a year. You are exhausted.",
       "question": "What is the honest step?",
       "options": [
        {
         "text": "Keep going. They need you.",
         "feedback": "They need you well. A leader who burns out removes the very support the team relied on."
        },
        {
         "text": "Name your limits, ask for backing from above, and share what can be shared.",
         "feedback": "Yes. Serving others is not the same as carrying everything alone.",
         "best": true
        },
        {
         "text": "Pull back from everyone without explanation.",
         "feedback": "It protects you and leaves the team confused about what changed."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "process",
       "title": "From rescue to repair",
       "intro": "When you solve a problem for one person, continue through these.",
       "steps": [
        {
         "title": "Solve it",
         "body": "Help the person in front of you."
        },
        {
         "title": "Find the cause",
         "body": "Ask why it happened and who else it affects."
        },
        {
         "title": "Send it on",
         "body": "Tell the person or area that can change the cause."
        },
        {
         "title": "Check back",
         "body": "Look later to see whether it still happens."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "Which statement pairs care with accountability?",
       "options": [
        {
         "text": "\"I value you both, and the interrupting stops today.\"",
         "correct": true
        },
        {
         "text": "\"I am sure he did not mean it.\""
        },
        {
         "text": "\"Let us all try to get along.\""
        }
       ],
       "right": "It affirms people and sets a clear standard.",
       "wrong": "Look for care and a limit together."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Care plus a clear standard.",
        "Every rescue points to a repair.",
        "A servant leader needs support too."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Servant leadership",
       "step": "What to try",
       "href": "/learn/leadership/styles/servant",
       "text": "Take one thing you keep fixing for people through the four steps."
      }
     ]
    },
    {
     "id": "ls-12-servant-5",
     "title": "Your next step and knowledge check",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "What we have seen. A leader who cleared the way. Kindness that avoided the issue. A favor that became a repair.",
        "One small step. Ask one person what is in their way. Or turn one rescue into a repair. Keep it yours.",
        "Check your understanding. Five questions follow. Each one explains its answer. There is no score."
       ]
      },
      {
       "kind": "check",
       "question": "What defines servant leadership?",
       "options": [
        {
         "text": "The leader's first job is removing barriers and helping people grow.",
         "correct": true
        },
        {
         "text": "The leader does whatever staff ask."
        },
        {
         "text": "There is no leader."
        }
       ],
       "right": "Service to the team's needs and growth.",
       "wrong": "Think about the leader's first job."
      },
      {
       "kind": "check",
       "question": "Why does it suit human services work?",
       "options": [
        {
         "text": "Staff carrying heavy loads need obstacles cleared and support.",
         "correct": true
        },
        {
         "text": "It needs no skills."
        },
        {
         "text": "It avoids all decisions."
        }
       ],
       "right": "It supports people doing demanding work.",
       "wrong": "Think about who carries the emotional load."
      },
      {
       "kind": "check",
       "question": "What is its main equity blind spot?",
       "options": [
        {
         "text": "Mistaking personal kindness for fixing an unfair system.",
         "correct": true
        },
        {
         "text": "Being too strict."
        },
        {
         "text": "Ignoring individuals."
        }
       ],
       "right": "Kindness can leave structures unchanged.",
       "wrong": "Consider who the kindness does not reach."
      },
      {
       "kind": "check",
       "question": "Why is avoiding a hard conversation a problem?",
       "options": [
        {
         "text": "It protects the behavior and leaves the harmed person alone with it.",
         "correct": true
        },
        {
         "text": "It saves time."
        },
        {
         "text": "It keeps everyone equal."
        }
       ],
       "right": "Avoidance has a cost, and it falls on the person harmed.",
       "wrong": "Ask who pays for the silence."
      },
      {
       "kind": "check",
       "question": "What should follow helping one person past a barrier?",
       "options": [
        {
         "text": "Fixing the cause for everyone.",
         "correct": true
        },
        {
         "text": "Nothing."
        },
        {
         "text": "A celebration."
        }
       ],
       "right": "A rescue should become a repair.",
       "wrong": "Think about the next person."
      },
      {
       "kind": "note",
       "lead": "You have finished this course.",
       "text": "Keep one question close: I helped this person. What would help everyone who comes after?"
      },
      {
       "kind": "useAtWork",
       "tool": "Servant leadership",
       "step": "What next",
       "href": "/learn/leadership/styles/servant",
       "text": "Return to the style page for the guardrails, and choose the one step that fits your role."
      }
     ]
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "Leadership styles guide: servant leadership",
   "href": "/learn/leadership/styles/servant",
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
