course(
 slug='coaching', short='Coaching leadership', title='Coaching leadership and equity',
 cover='cn-working-alongside-a-navigator', cover_alt='Three colleagues standing together, ready to talk.',
 summary='How questions, honest feedback and stretch work grow people, and why it matters who gets that attention and what they are coached toward.',
 place="On the curriculum's scale, this style is a strong foundation, used with care. It is one of the most practical levers for fairness, when it is shared fairly.",
 outcomes=['Describe coaching leadership and when it fits.', 'Explain why specific, honest feedback is an equity issue.',
           'Notice coaching that goes to a few, or that pushes people to fit one mold.', 'Ask for, or give, feedback that is specific and useful.'],
 lessons=[
  dict(title='Questions before answers', minutes=4, actors=((5, 'Supervisor'), (6, 'Case manager')),
   decide=('A colleague brings you a problem you could solve in thirty seconds.', 'When is it better to ask them a question instead?', [
     ('Always. Never give answers.', 'Not when a client is waiting or safety is involved. A question at the wrong time is a delay.'),
     ('When there is time and they would gain from working it out.', 'Yes. Coaching is a choice about growth. In an urgent moment, just help.', True),
     ('Never. Answers are faster.', 'Faster today. They will be back tomorrow with the next one, no better equipped.')]),
   scenes=[
    ('Growing people on purpose', ['Everyday problems become practice', 'The leader asks before telling', 'Skill builds over time'], [
      'j0: I am a fixer. Someone brings me a problem, I solve it. Is that so bad?',
      'k0: It is generous. It also means every problem keeps coming to you.',
      'j1: So what does a coach do?',
      'k2: Asks what you have tried, what you think is going on, and what you would do next. Then helps you test it.']),
    ('What would you try?', ['A hard conversation ahead', 'The supervisor asks, not tells', 'The plan becomes the worker\'s own'], [
      'b0: I have to tell a family their request was denied. I do not know how to start.',
      'a0: What worries you most about it?',
      'b1: That they will hear no and stop listening before I explain the appeal.',
      'a1: So what could you say first?',
      'b2: That there is a next step, and I will walk them through it. Then the decision.']),
    ('What the questions did', ['The worker found the answer', 'It will be used again', 'It took a few minutes more'], [
      'k0: The supervisor never told the case manager what to say.',
      'j1: And the answer was better than what I would have handed over.',
      'k1: Because it came from the person who knows that family.',
      'k2: The cost is time and patience. In a true emergency, you just answer.']),
   ],
   activities=[('flashcards', 'Coaching questions', [('What have you tried?', 'Starts from what the person already knows.'), ('What do you think is going on?', 'Invites their reading of the situation.'),
       ('What would you do next?', 'Lets them propose a step.'), ('What support would help?', 'Offers help without taking over.')])],
   checks=[('check', 'When is coaching the wrong tool?', ['In an urgent moment that needs an immediate answer.', 'When someone wants to grow.', 'When there is time to think.'], 0,
       'Coaching needs time. Urgent situations need direct help.', 'Think about what the moment allows.')],
   remember=['Ask before you tell, when there is time.', 'People keep what they work out.', 'The scale describes styles and choices, never people.'],
   use=('What it looks like', 'Read the patterns on the style page and recall a question that helped you think.')),
  dict(title='The feedback gap', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('You need to give feedback to a colleague from a different background than yours. You worry about saying it wrong.', 'What is the fair choice?', [
     ('Keep it vague and positive, to be safe.', 'Safe for you. They lose the specific information they need to advance, and others are getting it.'),
     ('Give the same specific, honest feedback you would give anyone, with respect.', 'Yes. Withholding honest feedback is not kindness. It is a quiet form of unequal treatment.', True),
     ('Skip it this time.', 'Then a problem they could fix goes unmentioned until it appears in a review.')]),
   scenes=[
    ('"You are doing great"', ['Vague praise feels kind', 'It teaches nothing', 'It is not given evenly'], [
      'k0: I want to talk about a sentence that sounds harmless. You are doing great.',
      'j1: I say that all the time.',
      'k2: It is pleasant, and it tells the person nothing they can use.']),
    ('The review', ['Praise without detail', 'A request for specifics', 'Discomfort in the way'], [
      'a0: Honestly, no concerns. You are doing great. Keep it up.',
      'b1: Thank you. What would I need to do to be ready for the senior role?',
      'a1: Just keep doing what you are doing.',
      'b2: A colleague told me you walked them through three specific things to work on. I would like that too.']),
    ('Why this is an equity issue', ['Some people get detail', 'Others get reassurance', 'Only detail leads to promotion'], [
      'j0: The team lead was being nice.',
      'k0: And the specialist left with nothing. Their colleague left with a plan.',
      'j1: Why would a leader do that?',
      'k1: Often out of discomfort. A supervisor worries about seeming biased, or about a reaction, and softens everything.',
      'k2: The result is that some people are coached toward the next role and others are simply told they are fine. Over years, that decides who advances.']),
   ],
   activities=[('sorting', 'Usable or vague?', 'Sort each piece of feedback.', ['Usable', 'Vague'], [
       ('"Your case notes are clear. Add the next step at the top."', 0), ('"Great job as always."', 1),
       ('"In meetings, state your recommendation first, then the reasons."', 0), ('"You just need more confidence."', 1),
       ('"The budget section needs figures for each quarter."', 0), ('"Keep doing what you are doing."', 1)],
       'Usable feedback names something specific a person can do.')],
   checks=[('check', 'Why is vague, purely positive feedback an equity problem?', ['It withholds what people need to advance, and it is not given evenly.', 'It takes too long.', 'It is always untrue.'], 0,
       'Specific feedback is how people grow, and some receive far less of it.', 'Consider who leaves with a plan.')],
   remember=['Kind is not the same as useful.', 'Give everyone the specifics.', 'Ask for specifics if you are not getting them.'],
   use=('What you might notice', 'Recall the last feedback you gave or got, and whether it named something to do.')),
  dict(title='Who gets coached', minutes=5, actors=((7, 'Community liaison'), (8, 'Management analyst')),
   decide=('A talented colleague is quiet and analytical. Their coach keeps advising them to be louder in meetings.', 'What is the better coaching question?', [
     ('"How can you be more assertive?"', 'It assumes one right style and asks them to perform it.'),
     ('"What does the role need you to deliver, and what way of doing that plays to your strengths?"', 'Yes. Coach toward the result, not toward resembling the coach.', True),
     ('"Have you thought about a different career?"', 'It gives up on a capable person because of style.')]),
   scenes=[
    ('Why it helps', ['Unwritten rules get explained', 'Honest feedback reaches more people', 'Growth fits the person'], [
      'j0: You called this one of the most practical levers. Why?',
      'k0: So much advancement depends on rules nobody writes down. How to prepare for an interview panel, how to write for executives.',
      'k1: A good coach says those things out loud.',
      'k2: And because coaching is individual, it can fit different ways of learning and communicating.']),
    ('The lunch', ['Informal mentoring', 'Offered to a few', 'Never announced'], [
      'a0: I learned today that the director takes two analysts to lunch each month and talks through their careers.',
      'b1: I am one of them. I did not know it was not everyone.',
      'a1: I have been here longer than both of you. I was never asked.',
      'b2: You should be. I will say so, and I will ask how people are chosen.']),
    ('Two risks', ['Coaching time is limited', 'It drifts to the familiar', 'It can push toward one mold'], [
      'k0: Coaching takes time, so leaders ration it, usually without noticing how.',
      'j1: And it goes to the people they find easy to talk to.',
      'k1: That is the first risk. The second is subtler. Coaching someone to look and sound like the people already in charge.',
      'j2: Speak up more. Be less direct. Be more direct.',
      'k2: Useful coaching separates what the job requires from what is only a matter of style.']),
   ],
   activities=[('tabs', 'Helps, and what to watch', [('Explains unwritten rules', 'What insiders know is said out loud.'), ('Closes the feedback gap', 'More people get specifics.'),
       ('Rationed attention', 'Coaching time can flow to people the leader finds familiar.'), ('Coaching to fit in', 'People can be pushed toward one style instead of toward results.')])],
   checks=[('check', 'What keeps coaching from pushing people into one mold?', ['Separating what the job requires from personal style.', 'Using the same advice for everyone.', 'Avoiding feedback.'], 0,
       'Coach toward results, and leave room for different ways of reaching them.', 'Ask whether it is a requirement or a preference.')],
   remember=['Count who gets your coaching time.', 'Requirement or style?', 'Say the unwritten rules out loud.'],
   use=('What it means for equity', 'Use the style page to list who you have had a development conversation with this year.')),
  dict(title='Coaching everyone', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('You want feedback that will help you advance, and your supervisor keeps saying you are doing fine.', 'What do you ask?', [
     ('"Am I doing okay?"', 'You will hear yes again.'),
     ('"What are the two things I should do differently to be ready for the next level?"', 'Yes. A specific question is hard to answer vaguely.', True),
     ('Nothing. Wait for the annual review.', 'A year is a long time to go without the information you need.')]),
   scenes=[
    ('Three habits', ['A development conversation with everyone', 'Specific feedback for everyone', 'Track who gets stretch work'], [
      'j0: How do I make this fair?',
      'k0: Have a real development conversation with every person you supervise. Not only the ones who ask.',
      'k1: Give each of them something specific to work on.',
      'k2: And keep a simple note of who gets the stretch assignments.']),
    ('The review, revisited', ['Specifics are given', 'A requirement is separated from style', 'A next step is agreed'], [
      'a0: I owe you a better answer. For the senior role, two things. Lead one project start to finish, and present results to the directors.',
      'b1: I have not been offered either.',
      'a1: That is on me. The spring review is yours to lead. And you do not need to present the way I do. Your written briefings are the clearest we have.',
      'b2: Then I will brief in writing first and take questions.',
      'a2: Good. That works for the directors too.']),
    ('Wherever you sit', ['Ask a specific question', 'Offer specifics to peers', 'Ask how people are chosen'], [
      'k0: You do not have to wait to be coached.',
      'j1: Ask for two specific things. Offer a colleague one specific thing when they ask you.',
      'k2: And where mentoring is informal, it is fair to ask how people come to be included.']),
   ],
   activities=[('process', 'A development conversation', 'Use these with every person, not only a few.', [
       ('Ask where they want to go', 'Do not assume.'), ('Name two specifics', 'One strength to build on, one thing to change.'),
       ('Offer one opportunity', 'A task that would show the skill.'), ('Set a time to look again', 'Follow up on what you agreed.')])],
   checks=[('check', 'What makes coaching fair across a team?', ['Everyone gets a development conversation and specific feedback.', 'Only top performers are coached.', 'Coaching happens by chance.'], 0,
       'A shared minimum keeps coaching from depending on who the leader clicks with.', 'Think about who is left out when it is informal.')],
   remember=['Everyone gets the conversation.', 'Two specifics.', 'Ask a specific question to get a specific answer.'],
   use=('What to try', 'Use the four steps with one person, or ask for them yourself.')),
  dict(title='Your next step and knowledge check', minutes=4,
   scenes=[
    ('What we have seen', ['Questions that built skill', 'Praise that taught nothing', 'Coaching that reached a few'], [
      'k0: We started with a supervisor who asked, what could you say first.',
      'j1: Then a team lead whose only feedback was, you are doing great.',
      'k2: Coaching changes careers. The question is whose.']),
    ('One small step', ['Give one specific piece of feedback', 'Or ask for two', 'Keep it yours'], [
      'j0: I am going to replace one "great job" with something specific.',
      'k1: Or ask your supervisor for two things to work on.',
      'k2: Your next step can stay private.']),
    ('Check your understanding', ['Five questions follow', 'Each one explains its answer', 'There is no score'], [
      'j0: Five questions are under this video.',
      'k1: Each one explains why an answer fits.',
      'k2: There is no score. Use them to test your own thinking.']),
   ],
   checks=[
    ('check', 'What does a coaching leader do first?', ['Asks questions that help the person think.', 'Gives the answer.', 'Assigns a training.'], 0, 'Questions before answers, when time allows.', 'Think about who does the thinking.'),
    ('check', 'What is the "feedback gap"?', ['Some people receive vague reassurance instead of specifics.', 'A delay in annual reviews.', 'Too much feedback.'], 0, 'Specific feedback is not evenly given.', 'Consider who gets detail.'),
    ('check', 'How can coaching time become unfair?', ['It drifts toward people the leader finds familiar.', 'It is always equal.', 'It is scheduled.'], 0, 'Informal coaching follows comfort.', 'Think about who gets invited.'),
    ('check', 'What is coaching toward "fitting in"?', ['Pushing someone to match the dominant style instead of the job\'s needs.', 'Teaching the job.', 'Explaining the rules.'], 0, 'Requirements and style should be kept apart.', 'Ask whether it is the job or a preference.'),
    ('check', 'What is a strong way to ask for feedback?', ['"What two things should I do differently to be ready for the next level?"', '"Am I okay?"', '"Any thoughts?"'], 0, 'Specific questions get specific answers.', 'Look for the specific question.'),
   ],
   note=('You have finished this course.', 'Keep one question close: who has had my honest, specific feedback, and who has not?'),
   use=('What next', 'Return to the style page for the guardrails, and choose the one step that fits your role.')),
 ])
