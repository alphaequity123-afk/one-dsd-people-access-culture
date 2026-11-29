// Written from scripts/media/rise-video/courses/ls-07-participative.py; edit that file and rebuild.
import type { RiseCourse } from "./types";

export const lsParticipative: RiseCourse = {
 "id": "ls-07-participative",
 "title": "Participative leadership and equity",
 "eyebrow": "Leadership styles and equity",
 "presentation": "video",
 "reviewed": "2026-11-28",
 "intents": [
  "workplace_culture",
  "access_barriers",
  "next_actions"
 ],
 "summary": "Why inviting input makes decisions better, why an open floor is not an equal floor, and how to make participation real.",
 "description": [
  "On the curriculum's scale, this style is double-edged. Asking people is a foundation for inclusion, and it does not guarantee a fair result.",
  "It is written for people who lead and for people who are led. It describes a style and the situations it creates. It does not ask you to label or diagnose anyone, and nothing here asks you to describe a personal experience."
 ],
 "cover": {
  "src": "/images/covers/cn-building-a-navigator-role.webp",
  "alt": "Three colleagues standing together, ready to talk."
 },
 "outcomes": [
  "Describe participative leadership and what it adds to a decision.",
  "Explain why open discussion can still favor some voices.",
  "Tell which matters are open for input and which are fixed standards.",
  "Design or ask for ways to take part that work for more people."
 ],
 "sections": [
  {
   "title": "The style",
   "lessons": [
    {
     "id": "ls-07-participative-1",
     "title": "Before we decide",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Asking first. Input comes before the decision. The leader still decides. People hear the reasons.",
        "The new intake form. A draft is shared early. The team is asked what it misses. A problem surfaces in time.",
        "What asking bought. Better information. A fix before launch. People who own the result."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You have drafted a new process and must decide by Friday.",
       "question": "When do you ask your team?",
       "options": [
        {
         "text": "After it is final, to explain it.",
         "feedback": "That is informing, not asking. Any problem they see arrives too late to fix cheaply."
        },
        {
         "text": "Now, with a clear question about what the draft gets wrong.",
         "feedback": "Yes. Early, specific and honest about the deadline. That is input that can still change something.",
         "best": true
        },
        {
         "text": "Not at all. It will only slow things down.",
         "feedback": "It will be faster this week. The problems your team could have named will surface after launch, at a higher cost."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "flashcards",
       "heading": "What makes input real",
       "intro": "Select a card to turn it over.",
       "cards": [
        {
         "front": "Asked early",
         "back": "Before the decision is settled, not after."
        },
        {
         "front": "A clear question",
         "back": "People know what is open and what is not."
        },
        {
         "front": "A named decider",
         "back": "Everyone knows who makes the final call and when."
        },
        {
         "front": "A report back",
         "back": "People hear what was decided and why, including what was not taken up."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "In participative leadership, who makes the final decision?",
       "options": [
        {
         "text": "The leader, after real input, with reasons shared.",
         "correct": true
        },
        {
         "text": "Always a majority vote."
        },
        {
         "text": "Nobody."
        }
       ],
       "right": "Input shapes the decision, and the leader remains answerable for it.",
       "wrong": "Think about who stays accountable."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Ask before the decision is settled.",
        "Say who decides and when.",
        "The scale describes styles and choices, never people."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Participative leadership",
       "step": "What it looks like",
       "href": "/learn/leadership/styles/participative",
       "text": "Read the patterns on the style page and recall a decision that was better because someone was asked."
      }
     ]
    },
    {
     "id": "ls-07-participative-2",
     "title": "An open floor is not an equal floor",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Who speaks when the floor opens. Senior voices go first. Quick talkers fill the time. Others are still thinking.",
        "Any thoughts?. A question to the whole room. Silence is taken as agreement. One person had something.",
        "What the silence held. Some people need time. Some will not contradict a senior colleague. Some need another format.",
        "The same few people. Asked again and again. On top of their regular work. Without recognition."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You ask, \"Any concerns?\" and the room is silent.",
       "question": "What does the silence tell you?",
       "options": [
        {
         "text": "Everyone agrees.",
         "feedback": "It may. It may also mean people need time, or will not disagree in front of you. You cannot tell from silence."
        },
        {
         "text": "Very little. I should offer another way to respond.",
         "feedback": "Yes. Follow up in writing or one to one. Quiet is not consent.",
         "best": true
        },
        {
         "text": "People are not engaged.",
         "feedback": "That reads a format problem as an attitude problem. Change the format before judging the people."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "accordion",
       "heading": "Ways to widen the door",
       "intro": "Select each heading.",
       "items": [
        {
         "title": "Send the question ahead",
         "body": "Give people time to think before the meeting."
        },
        {
         "title": "Take input in writing",
         "body": "Offer a way to respond that does not require speaking up in the room."
        },
        {
         "title": "Go around the table",
         "body": "Invite each person in turn, with freedom to pass."
        },
        {
         "title": "Ask the quiet question",
         "body": "Ask, \"What might we be missing?\" and wait."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "sorting",
       "heading": "Open, or actually equal?",
       "intro": "Sort each practice.",
       "categories": [
        "Open in name",
        "Built for more voices"
       ],
       "items": [
        {
         "text": "\"Any thoughts?\" at the end of a meeting.",
         "category": 0
        },
        {
         "text": "Questions sent two days ahead.",
         "category": 1
        },
        {
         "text": "A suggestion box nobody answers.",
         "category": 0
        },
        {
         "text": "Written and spoken ways to respond.",
         "category": 1
        },
        {
         "text": "Asking the same two colleagues every time.",
         "category": 0
        },
        {
         "text": "A round where each person may speak or pass.",
         "category": 1
        }
       ],
       "done": "Being allowed to speak is not the same as being able to take part."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Silence is not agreement.",
        "Offer more than one way to take part.",
        "Recognize the people you keep asking."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Participative leadership",
       "step": "What you might notice",
       "href": "/learn/leadership/styles/participative",
       "text": "In your next meeting, notice who speaks first and who has not spoken at all."
      }
     ]
    }
   ]
  },
  {
   "title": "Equity",
   "lessons": [
    {
     "id": "ls-07-participative-3",
     "title": "Two edges for equity",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Where asking helps. Barriers surface before launch. Plans fit daily reality. People own what they shaped.",
        "Put to a vote. An access need is raised. The group is asked to vote. The majority is not affected.",
        "Where asking harms. A majority can outvote the affected. Rights are not preferences. Floors come before debate."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "Your group is about to vote on whether to pay for an interpreter a member has requested.",
       "question": "What do you say?",
       "options": [
        {
         "text": "\"Let us see what the group wants.\"",
         "feedback": "It sounds democratic. It lets people who do not need the interpreter decide whether a colleague can take part."
        },
        {
         "text": "\"Access is not up for a vote. We can discuss how to provide it.\"",
         "feedback": "Yes. Direct, and correct. The floor comes first.",
         "best": true
        },
        {
         "text": "\"Maybe ask them to manage without, this once.\"",
         "feedback": "That puts the cost on the one person with the least power in the room."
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
         "label": "Surfaces barriers",
         "body": "People affected can name problems before a policy is fixed."
        },
        {
         "label": "Builds ownership",
         "body": "People carry out what they helped shape."
        },
        {
         "label": "Majority override",
         "body": "A vote can set aside the needs of the few people most affected."
        },
        {
         "label": "The input tax",
         "body": "The same colleagues are asked repeatedly, without time or recognition."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "A group wants to vote on whether to provide an access accommodation. What is the sound response?",
       "options": [
        {
         "text": "Access is a floor. The group may discuss how, not whether.",
         "correct": true
        },
        {
         "text": "Let the majority decide."
        },
        {
         "text": "Cancel the meeting."
        }
       ],
       "right": "Rights and access are not put to a vote. Method can be discussed.",
       "wrong": "Separate what is a standard from what is open for input."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Floors first, then discussion.",
        "The people most affected are often outnumbered.",
        "Asking has a cost for those who are asked most."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Participative leadership",
       "step": "What it means for equity",
       "href": "/learn/leadership/styles/participative",
       "text": "Use the style page to name one thing near you that should never be put to a vote."
      }
     ]
    }
   ]
  },
  {
   "title": "Choosing well",
   "lessons": [
    {
     "id": "ls-07-participative-4",
     "title": "Making participation real",
     "minutes": 5,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "Three moves. Say what is open. Open more than one door. Close the loop.",
        "Any thoughts, revisited. The question went out early. Written replies were welcome. The decision came with reasons.",
        "Wherever you sit. Ask what is open. Ask for time or another format. Protect the people asked most."
       ]
      },
      {
       "kind": "scenario",
       "title": "What would you do?",
       "setup": "You asked for input, received ten suggestions and can use three.",
       "question": "What do you owe the people who replied?",
       "options": [
        {
         "text": "Nothing. The decision speaks for itself.",
         "feedback": "It does not. People who hear nothing conclude the asking was for show, and answer less next time."
        },
        {
         "text": "What you decided, which ideas you used, and why the others did not fit.",
         "feedback": "Yes. An honest no, with a reason, keeps people willing to contribute.",
         "best": true
        },
        {
         "text": "A general thank-you.",
         "feedback": "Polite, and it leaves seven people wondering whether anyone read what they wrote."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "process",
       "title": "Plan the asking",
       "intro": "Before you ask for input, settle these.",
       "steps": [
        {
         "title": "What is open",
         "body": "Name what can change and what is fixed, and why."
        },
        {
         "title": "Who is affected",
         "body": "List who will live with the result, and how you will reach them."
        },
        {
         "title": "How they can respond",
         "body": "Offer at least two ways, with enough time."
        },
        {
         "title": "How you will report back",
         "body": "Say when people will hear the decision and the reasons."
        }
       ]
      },
      {
       "kind": "continue"
      },
      {
       "kind": "check",
       "question": "A leader keeps part of a plan unchanged after input. What makes that acceptable?",
       "options": [
        {
         "text": "Explaining what was heard, what changed, and why the rest stays.",
         "correct": true
        },
        {
         "text": "Not mentioning it."
        },
        {
         "text": "Promising to change it later without meaning to."
        }
       ],
       "right": "People can accept a no when they see their input was weighed and hear the reason.",
       "wrong": "Think about what closing the loop requires."
      },
      {
       "kind": "numbered",
       "heading": "Keep these in mind",
       "items": [
        "Be honest about what is open.",
        "Two ways to respond, with time.",
        "Always report back."
       ]
      },
      {
       "kind": "useAtWork",
       "tool": "Participative leadership",
       "step": "What to try",
       "href": "/learn/leadership/styles/participative",
       "text": "Use the four steps for the next decision you ask others about."
      }
     ]
    },
    {
     "id": "ls-07-participative-5",
     "title": "Your next step and knowledge check",
     "minutes": 4,
     "blocks": [
      {
       "kind": "text",
       "paragraphs": [
        "What we have seen. A form fixed before launch. A silence that held a concern. A vote that should not happen.",
        "One small step. Send one question ahead. Or ask for one in advance. Keep it yours.",
        "Check your understanding. Five questions follow. Each one explains its answer. There is no score."
       ]
      },
      {
       "kind": "check",
       "question": "What defines participative leadership?",
       "options": [
        {
         "text": "Structured input before a decision the leader still makes.",
         "correct": true
        },
        {
         "text": "Every decision by vote."
        },
        {
         "text": "No decisions at all."
        }
       ],
       "right": "Input first, then an accountable decision.",
       "wrong": "Look for input plus accountability."
      },
      {
       "kind": "check",
       "question": "Why is an open floor not an equal floor?",
       "options": [
        {
         "text": "It favors rank, speed and confidence.",
         "correct": true
        },
        {
         "text": "Nobody speaks."
        },
        {
         "text": "Everyone has the same information."
        }
       ],
       "right": "Open discussion rewards those who speak fast and feel safe.",
       "wrong": "Think about who answers first."
      },
      {
       "kind": "check",
       "question": "What should never be decided by majority vote?",
       "options": [
        {
         "text": "Whether someone gets access or their rights.",
         "correct": true
        },
        {
         "text": "Where to hold the team lunch."
        },
        {
         "text": "Which font to use."
        }
       ],
       "right": "Access and rights are floors.",
       "wrong": "Separate standards from preferences."
      },
      {
       "kind": "check",
       "question": "What is the \"input tax\"?",
       "options": [
        {
         "text": "Repeatedly asking the same colleagues without time or recognition.",
         "correct": true
        },
        {
         "text": "A fee for meetings."
        },
        {
         "text": "A type of survey."
        }
       ],
       "right": "Unrecognized advisory work is an extra load on a few people.",
       "wrong": "Think about who is asked again and again."
      },
      {
       "kind": "check",
       "question": "What closes the loop after asking for input?",
       "options": [
        {
         "text": "Reporting what was decided and why.",
         "correct": true
        },
        {
         "text": "Thanking people and moving on."
        },
        {
         "text": "Asking again."
        }
       ],
       "right": "People need to hear what became of their input.",
       "wrong": "Look for the report back."
      },
      {
       "kind": "note",
       "lead": "You have finished this course.",
       "text": "Keep one question close: who has not been heard yet, and what would make it possible?"
      },
      {
       "kind": "useAtWork",
       "tool": "Participative leadership",
       "step": "What next",
       "href": "/learn/leadership/styles/participative",
       "text": "Return to the style page for the guardrails, and choose the one step that fits your role."
      }
     ]
    }
   ]
  }
 ],
 "sources": [
  {
   "title": "Leadership styles guide: participative leadership",
   "href": "/learn/leadership/styles/participative",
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
