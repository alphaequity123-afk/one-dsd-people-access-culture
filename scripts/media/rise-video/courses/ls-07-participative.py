course(
 slug='participative', short='Participative leadership', title='Participative leadership and equity',
 cover='cn-building-a-navigator-role', cover_alt='Three colleagues standing together, ready to talk.',
 summary='Why inviting input makes decisions better, why an open floor is not an equal floor, and how to make participation real.',
 place="On the curriculum's scale, this style is double-edged. Asking people is a foundation for inclusion, and it does not guarantee a fair result.",
 outcomes=['Describe participative leadership and what it adds to a decision.', 'Explain why open discussion can still favor some voices.',
           'Tell which matters are open for input and which are fixed standards.', 'Design or ask for ways to take part that work for more people.'],
 lessons=[
  dict(title='Before we decide', minutes=4, actors=((1, 'Team lead'), (2, 'Program specialist')),
   scenes=[
    ('Asking first', ['Input comes before the decision', 'The leader still decides', 'People hear the reasons'], [
      'j0: I like being asked. I will admit I also like when the meeting ends.',
      'k0: Both are fair. Participative leadership gathers real input before a decision, shares what was heard, and then the leader makes the call.',
      'j1: So it is not a vote.',
      'k2: Not usually. The leader keeps the decision and owes people the reasoning.']),
    ('The new intake form', ['A draft is shared early', 'The team is asked what it misses', 'A problem surfaces in time'], [
      'a0: This is a draft of the new intake form. I decide on Friday. Before then, tell me what it gets wrong.',
      'b1: Question six asks for a home address. Some of the people I see do not have one.',
      'a1: What happens to them at question six now?',
      'b2: The form will not let them continue.']),
    ('What asking bought', ['Better information', 'A fix before launch', 'People who own the result'], [
      'k0: That one answer may have saved hundreds of people from a dead end.',
      'j1: And the team lead could not have known it from behind a desk.',
      'k1: That is the strength. The people closest to the work see what the designer cannot.',
      'j2: And when they are asked, they tend to stand behind the result.',
      'k2: The cost is time and care. Input has to be gathered well, and people need to hear what became of it.']),
   ],
   activities=[('flashcards', 'What makes input real', [('Asked early', 'Before the decision is settled, not after.'), ('A clear question', 'People know what is open and what is not.'),
       ('A named decider', 'Everyone knows who makes the final call and when.'), ('A report back', 'People hear what was decided and why, including what was not taken up.')])],
   checks=[('check', 'In participative leadership, who makes the final decision?', ['The leader, after real input, with reasons shared.', 'Always a majority vote.', 'Nobody.'], 0,
       'Input shapes the decision, and the leader remains answerable for it.', 'Think about who stays accountable.')],
   remember=['Ask before the decision is settled.', 'Say who decides and when.', 'The scale describes styles and choices, never people.'],
   use=('What it looks like', 'Read the patterns on the style page and recall a decision that was better because someone was asked.')),
  dict(title='An open floor is not an equal floor', minutes=5, actors=((5, 'Supervisor'), (6, 'Case manager')),
   scenes=[
    ('Who speaks when the floor opens', ['Senior voices go first', 'Quick talkers fill the time', 'Others are still thinking'], [
      'k0: Picture the moment a leader says, any thoughts?',
      'j1: The same three people answer. I may be one of them.',
      'k2: An open floor rewards speed, rank and confidence. None of those is the same as having the best information.']),
    ('Any thoughts?', ['A question to the whole room', 'Silence is taken as agreement', 'One person had something'], [
      'a0: That is the plan for the new phone schedule. Any thoughts? No? Good, we will go ahead.',
      'b1: I had a concern, but I needed a minute to put it into words.',
      'a1: You should have said something in the meeting.',
      'b2: I would have, with the question a day ahead.']),
    ('What the silence held', ['Some people need time', 'Some will not contradict a senior colleague', 'Some need another format'], [
      'j0: The supervisor asked. What more can they do?',
      'k0: They asked in one way, at one speed.',
      'j1: And treated quiet as yes.',
      'k1: People process differently. Some need the question in advance. Some will not disagree in front of a manager. Some communicate better in writing.',
      'k2: If the only door is speaking up fast, you hear from the people who do that well.']),
    ('The same few people', ['Asked again and again', 'On top of their regular work', 'Without recognition'], [
      'k0: There is another cost that falls unevenly. When leaders want diverse input, they often go to the same few colleagues.',
      'j1: Review this policy. Join this panel. Explain this to the team.',
      'k2: All of it on top of a full workload. Participation that is never recognized becomes a tax.']),
   ],
   activities=[('accordion', 'Ways to widen the door', [('Send the question ahead', 'Give people time to think before the meeting.'), ('Take input in writing', 'Offer a way to respond that does not require speaking up in the room.'),
       ('Go around the table', 'Invite each person in turn, with freedom to pass.'), ('Ask the quiet question', 'Ask, "What might we be missing?" and wait.')]),
       ('sorting', 'Open, or actually equal?', 'Sort each practice.', ['Open in name', 'Built for more voices'], [
       ('"Any thoughts?" at the end of a meeting.', 0), ('Questions sent two days ahead.', 1), ('A suggestion box nobody answers.', 0),
       ('Written and spoken ways to respond.', 1), ('Asking the same two colleagues every time.', 0), ('A round where each person may speak or pass.', 1)],
       'Being allowed to speak is not the same as being able to take part.')],
   remember=['Silence is not agreement.', 'Offer more than one way to take part.', 'Recognize the people you keep asking.'],
   use=('What you might notice', 'In your next meeting, notice who speaks first and who has not spoken at all.')),
  dict(title='Two edges for equity', minutes=5, actors=((7, 'Community liaison'), (8, 'Management analyst')),
   scenes=[
    ('Where asking helps', ['Barriers surface before launch', 'Plans fit daily reality', 'People own what they shaped'], [
      'j0: This feels like the obviously fair style.',
      'k0: It has real strengths for equity. People who live with a barrier can name it before a policy locks it in.',
      'k2: And a plan people helped build is one they will carry out.']),
    ('Put to a vote', ['An access need is raised', 'The group is asked to vote', 'The majority is not affected'], [
      'a0: A member of the advisory group asked for live captions at every session.',
      'b1: The chair suggested a vote on whether the group wants to spend the budget on it.',
      'a1: Most of the group does not need captions.',
      'b2: Then the vote would decide whether one person can take part. That is not a question for a vote.']),
    ('Where asking harms', ['A majority can outvote the affected', 'Rights are not preferences', 'Floors come before debate'], [
      'k0: That is the sharpest risk. Majority rule can override the very people a decision affects most.',
      'j1: Because, by definition, there are fewer of them.',
      'k1: So some things are settled before discussion starts. Accessibility, civil rights and non-discrimination are floors.',
      'k2: The group can discuss how to provide captions. Not whether a member gets to participate.']),
   ],
   activities=[('tabs', 'Helps or harms', [('Surfaces barriers', 'People affected can name problems before a policy is fixed.'), ('Builds ownership', 'People carry out what they helped shape.'),
       ('Majority override', 'A vote can set aside the needs of the few people most affected.'), ('The input tax', 'The same colleagues are asked repeatedly, without time or recognition.')])],
   checks=[('check', 'A group wants to vote on whether to provide an access accommodation. What is the sound response?', ['Access is a floor. The group may discuss how, not whether.', 'Let the majority decide.', 'Cancel the meeting.'], 0,
       'Rights and access are not put to a vote. Method can be discussed.', 'Separate what is a standard from what is open for input.')],
   remember=['Floors first, then discussion.', 'The people most affected are often outnumbered.', 'Asking has a cost for those who are asked most.'],
   use=('What it means for equity', 'Use the style page to name one thing near you that should never be put to a vote.')),
  dict(title='Making participation real', minutes=5, actors=((5, 'Supervisor'), (6, 'Case manager')),
   scenes=[
    ('Three moves', ['Say what is open', 'Open more than one door', 'Close the loop'], [
      'j0: Give me the short version of doing this well.',
      'k0: Say at the start what is open for input and what is already fixed.',
      'k1: Offer more than one way to respond.',
      'k2: And afterward, tell people what you decided and why. Including the ideas you did not take.']),
    ('Any thoughts, revisited', ['The question went out early', 'Written replies were welcome', 'The decision came with reasons'], [
      'a0: I sent the phone schedule on Monday and asked for concerns in writing or in person by Thursday.',
      'b1: I wrote that the late shift leaves no one who can take relay calls.',
      'a1: You were right. I moved one trained person to the late shift. I kept the start time, because coverage at eight is required.',
      'b2: I can accept the part that did not change. I know why.']),
    ('Wherever you sit', ['Ask what is open', 'Ask for time or another format', 'Protect the people asked most'], [
      'k0: If you are asked for input, it is fair to ask what is actually open.',
      'j1: And to ask for the question in advance, or to reply in writing.',
      'k2: If you lead, look at who you keep asking. Give them time for it, credit for it, and the freedom to say no.']),
   ],
   activities=[('process', 'Plan the asking', 'Before you ask for input, settle these.', [
       ('What is open', 'Name what can change and what is fixed, and why.'), ('Who is affected', 'List who will live with the result, and how you will reach them.'),
       ('How they can respond', 'Offer at least two ways, with enough time.'), ('How you will report back', 'Say when people will hear the decision and the reasons.')])],
   checks=[('check', 'A leader keeps part of a plan unchanged after input. What makes that acceptable?', ['Explaining what was heard, what changed, and why the rest stays.', 'Not mentioning it.', 'Promising to change it later without meaning to.'], 0,
       'People can accept a no when they see their input was weighed and hear the reason.', 'Think about what closing the loop requires.')],
   remember=['Be honest about what is open.', 'Two ways to respond, with time.', 'Always report back.'],
   use=('What to try', 'Use the four steps for the next decision you ask others about.')),
  dict(title='Your next step and knowledge check', minutes=4,
   scenes=[
    ('What we have seen', ['A form fixed before launch', 'A silence that held a concern', 'A vote that should not happen'], [
      'k0: We began with a question that caught a dead end before anyone hit it.',
      'j1: Then a meeting where quiet was mistaken for agreement.',
      'k2: Asking is only as good as the way it is done.']),
    ('One small step', ['Send one question ahead', 'Or ask for one in advance', 'Keep it yours'], [
      'j0: I am going to send my next question a day early and welcome written answers.',
      'k1: Or, if you are the one asked, request the time you need.',
      'k2: Your next step can stay private.']),
    ('Check your understanding', ['Five questions follow', 'Each one explains its answer', 'There is no score'], [
      'j0: Five questions are under this video.',
      'k1: Each one explains why an answer fits.',
      'k2: There is no score. Use them to test your own thinking.']),
   ],
   checks=[
    ('check', 'What defines participative leadership?', ['Structured input before a decision the leader still makes.', 'Every decision by vote.', 'No decisions at all.'], 0, 'Input first, then an accountable decision.', 'Look for input plus accountability.'),
    ('check', 'Why is an open floor not an equal floor?', ['It favors rank, speed and confidence.', 'Nobody speaks.', 'Everyone has the same information.'], 0, 'Open discussion rewards those who speak fast and feel safe.', 'Think about who answers first.'),
    ('check', 'What should never be decided by majority vote?', ['Whether someone gets access or their rights.', 'Where to hold the team lunch.', 'Which font to use.'], 0, 'Access and rights are floors.', 'Separate standards from preferences.'),
    ('check', 'What is the "input tax"?', ['Repeatedly asking the same colleagues without time or recognition.', 'A fee for meetings.', 'A type of survey.'], 0, 'Unrecognized advisory work is an extra load on a few people.', 'Think about who is asked again and again.'),
    ('check', 'What closes the loop after asking for input?', ['Reporting what was decided and why.', 'Thanking people and moving on.', 'Asking again.'], 0, 'People need to hear what became of their input.', 'Look for the report back.'),
   ],
   note=('You have finished this course.', 'Keep one question close: who has not been heard yet, and what would make it possible?'),
   use=('What next', 'Return to the style page for the guardrails, and choose the one step that fits your role.')),
 ])
