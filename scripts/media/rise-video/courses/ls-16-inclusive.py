course(
 slug='inclusive', short='Inclusive leadership', title='Inclusive leadership and equity',
 cover='/images/covers/generated/ls-16-inclusive.jpg', cover_alt='Five people talk around a table in a wood-paneled room whose window looks out on a grain elevator and snowy fields.',
 summary='How everyday habits decide who belongs and who has influence, why warmth alone is not enough, and what anyone can do in the next meeting.',
 place="On the curriculum's scale, this style most directly advances equity. It is how fairness is experienced day to day, and it needs fair structures beside it.",
 outcomes=['Describe inclusive leadership as daily practice.', 'Tell being invited apart from being able to take part and to influence the result.',
           'Notice small exclusions before they add up.', 'Use one concrete habit that widens who is heard.'],
 lessons=[
  dict(title='Invited, able, heard', minutes=4, actors=((5, 'Supervisor'), (6, 'Case manager')),
   decide=('You invited a colleague who uses a wheelchair to the planning retreat. The venue\'s meeting room is up a flight of stairs.', 'Was your colleague included?', [
     ('Yes. They were invited like everyone else.', 'Invited, yes. Included means they can get in the room.'),
     ('No. Being included means being able to take part. I need to change the venue.', 'Yes. Honest, and fixable. Inclusion is measured at the door, not on the invitation.', True),
     ('Partly. They could join by phone.', 'That gives one person a lesser version of the meeting everyone else attends.')]),
   scenes=[
    ('Three tests', ['Were you invited?', 'Could you take part fully?', 'Did it change anything?'], [
      'j0: Inclusive leadership. It sounds like being nice to everyone.',
      'k0: It is more exact than that. I think of three tests.',
      'k1: Were you invited? Could you take part fully? And did what you said have any effect?',
      'j2: Most places stop at the first one.',
      'k2: Yes. The second and third are where inclusion actually happens.']),
    ('The meeting notes', ['A contribution is made', 'It is credited to someone else', 'The leader corrects it'], [
      'b0: The summary says the new intake idea came from the planning group. It was mine. I raised it in March.',
      'a0: You are right, and I should have caught that. I am sending a correction today with your name on it.',
      'b1: Thank you. It matters for my review.',
      'a1: It matters beyond that. I would like you to present it to the directors yourself.',
      'b2: I would like that.']),
    ('Small things, all day', ['Who is credited', 'Who is interrupted', 'Who is asked'], [
      'k0: Nothing dramatic happened there. A name was left off a summary.',
      'j1: And a year of those is a career.',
      'k1: That is the point. Exclusion rarely arrives as one big act. It is hundreds of small moments.',
      'k2: Inclusive leadership is noticing them and correcting them as they happen.']),
   ],
   activities=[('flashcards', 'Three tests of inclusion', [('Invited', 'Were you asked to be there?'), ('Able to take part', 'Could you get in, follow, and contribute in a way that works for you?'),
       ('Influential', 'Did your contribution affect the outcome?'), ('Credited', 'Is your contribution recorded as yours?')])],
   checks=[('check', 'What separates inclusion from invitation?', ['Being able to take part fully and affect the outcome.', 'Receiving the calendar notice.', 'Sitting in the room.'], 0,
       'Inclusion is about participation and influence, not attendance.', 'Think past the invitation.')],
   remember=['Invited is the first test, not the last.', 'Credit the person.', 'The scale describes styles and choices, never people.'],
   use=('What it looks like', 'Read the patterns on the style page and apply the three tests to your last meeting.')),
  dict(title='Everyday habits', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('In a meeting, a colleague is interrupted for the second time. You are not the chair.', 'What can you do, right then?', [
     ('Nothing. It is not your meeting.', 'It is your meeting too. Silence tells everyone the interrupting is acceptable.'),
     ('Say, "I would like to hear the rest of what she was saying."', 'Yes. Calm, brief, and it needs no title. It also does not shame anyone.', True),
     ('Raise it with the interrupter afterward.', 'Worth doing as well. In the moment, your colleague still lost the floor.')]),
   scenes=[
    ('Access as a habit', ['Captions on by default', 'Materials ahead of time', 'More than one way to contribute'], [
      'k0: The strongest inclusive leaders I know are not charismatic about it. They have habits.',
      'j1: Such as?',
      'k1: Captions on, every time. Documents sent ahead in a readable format. A way to contribute that is not only speaking.',
      'k2: When it is routine, nobody has to ask, and nobody is marked out for asking.']),
    ('Before anyone asks', ['A meeting is set up', 'Access is built in', 'A colleague notices'], [
      'a0: For Thursday: captions are on, the slides went out yesterday, and you can add comments in the document if you would rather not speak.',
      'b1: I did not have to request any of that.',
      'a1: You should not have to. I would rather set it up for everyone than have people identify themselves to get it.',
      'b2: It changes whether I come prepared or come worried.']),
    ('Interrupting small exclusions', ['Notice who is cut off', 'Bring the idea back to its owner', 'Go around the table'], [
      'j0: What about the moments in the meeting itself?',
      'k0: A few moves, all small. I would like to hear the rest of that.',
      'k1: That builds on what Sam said earlier, so the idea returns to the person who had it.',
      'k2: Then each person gets a turn to speak or pass. None of them requires being in charge.']),
   ],
   activities=[('accordion', 'Habits that include', [('Send materials ahead', 'People can prepare, translate or use assistive technology.'), ('Captions and readable formats by default', 'No one has to ask or identify themselves.'),
       ('Offer more than one way to contribute', 'Speaking, writing, before or after.'), ('Return ideas to their owner', 'Name who said it first.')]),
       ('sorting', 'Habit or exception?', 'Sort each practice.', ['Built in for everyone', 'Only on request'], [
       ('Captions on at every meeting.', 0), ('An interpreter if someone remembers to ask.', 1), ('Slides sent the day before.', 0),
       ('Large print "available on request."', 1), ('A written way to give input.', 0), ('Accessible venue checked only when someone complains.', 1)],
       'What is built in includes people. What is on request makes them ask.')],
   remember=['Build access in.', 'One calm sentence can return the floor.', 'Habits beat good intentions.'],
   use=('What you might notice', 'Count how many access arrangements in your meetings are routine and how many must be requested.')),
  dict(title='Warmth is not enough', minutes=5, actors=((7, 'Community liaison'), (8, 'Management analyst')),
   decide=('Your team is warm and welcoming. Promotions over five years have gone almost entirely to one group.', 'What does that tell you?', [
     ('Nothing. Everyone feels included.', 'Feeling welcome and getting ahead are different things. The second is not happening evenly.'),
     ('That belonging is real and the structure is not fair yet. We need to look at how promotions are decided.', 'Yes. Both can be true. Warmth is the start, and the process is what decides careers.', True),
     ('That some people are not applying.', 'Possibly. Ask why before concluding it is their choice.')]),
   scenes=[
    ('Why it ranks highest', ['People stay where they belong', 'Access becomes normal', 'Small exclusions are stopped early'], [
      'j0: Why is this at the top of the scale with transformative leadership?',
      'k0: Because this is where people feel equity, or its absence, every single day.',
      'k1: Organizations work hard to recruit and then lose people because the daily experience pushes them out.',
      'k2: Inclusive leadership is what makes people stay and contribute.']),
    ('Could you speak for the community?', ['A well-meant request', 'Made again and again', 'To the same person'], [
      'a0: In today\'s meeting I was asked, again, what the Native community thinks about the new policy.',
      'b1: As if you could answer for everyone.',
      'a1: I can tell them what I think, and who to ask. I cannot be eleven nations.',
      'b2: And it is the fourth time this month. I would say so, and ask that they consult the people responsible for Tribal relations.']),
    ('Two limits', ['Warmth can leave structures alone', 'A few people are asked to explain everything', 'Both have a remedy'], [
      'k0: Two cautions, even for the best style on the scale.',
      'j1: The first is the one we just saw in the decision. A friendly team with unequal results.',
      'k1: Yes. Belonging does not fix a promotion process.',
      'k2: The second is leaning on the same colleagues to educate everyone. Ask for a view, never for a whole community. And use the proper channels, especially with Tribal Nations.']),
   ],
   activities=[('tabs', 'Helps, and what to watch', [('Belonging', 'People stay and contribute where they are valued.'), ('Everyday access', 'Accessibility becomes part of how the team works.'),
       ('Warmth without structure', 'A friendly culture can sit on top of unfair processes.'), ('The burden of explaining', 'The same people are asked to represent and educate.')])],
   checks=[('check', 'A colleague is repeatedly asked to speak for their whole community. What is the better practice?', ['Ask for their own view, and consult the proper sources for the community.', 'Keep asking. They know best.', 'Stop asking them anything.'], 0,
       'One person is not a community. Ask individuals for their view and use the right channels.', 'Separate a person from a population.')],
   remember=['Belonging and fairness are both needed.', 'One person is not a community.', 'Pair warmth with fair process.'],
   use=('What it means for equity', 'Use the style page to check whether your team\'s warmth is matched by its results.')),
  dict(title='Belonging and structure together', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('You want your meetings to be more inclusive, starting next week.', 'Which change will do the most?', [
     ('Telling everyone their voice matters.', 'A good sentiment. People believe what the meeting does, not what it says.'),
     ('Sending the agenda and questions ahead, with a written way to respond.', 'Yes. A change in how the meeting works reaches people a statement never will.', True),
     ('Making the meeting longer.', 'More time for the same voices.')]),
   scenes=[
    ('Three habits', ['Make inclusive practice routine', 'Pair it with fair process', 'Measure belonging and results'], [
      'j0: Bring it home for me.',
      'k0: Put the habits into how things run, so they do not rely on anyone remembering.',
      'k1: Match them with fair processes for hiring, assignments and promotion.',
      'k2: And look at both: do people feel they belong, and do results bear it out?']),
    ('The retreat, replanned', ['The venue changes', 'Access is routine', 'The agenda is shared'], [
      'a0: I moved the retreat. The new room is on the ground floor, with captions on the screen.',
      'b1: I did not want to be the reason for a change.',
      'a1: You are not. The first room did not work, and I should have checked. From now on, access is on the booking list.',
      'b2: Then I will stop scanning every invitation for stairs.',
      'a2: That is exactly what I want.']),
    ('Wherever you sit', ['Return the floor', 'Credit the idea', 'Ask the three tests'], [
      'k0: This is the style anyone can practice most directly.',
      'j1: Give someone back the floor. Name whose idea it was.',
      'k2: And after any meeting, ask the three tests. Who was invited, who could take part, and whose words changed something?']),
   ],
   activities=[('process', 'Before your next meeting', 'Run through these.', [
       ('Who needs to be there?', 'Include the people affected by the decision.'), ('Can everyone take part?', 'Check the room, format, timing and materials.'),
       ('How will people contribute?', 'Offer more than one way.'), ('How will you close the loop?', 'Record who said what, and what was decided.')])],
   checks=[('check', 'What makes inclusion dependable?', ['Building it into how meetings and processes run.', 'Reminding people to be kind.', 'Relying on one thoughtful leader.'], 0,
       'Routines include people even on a bad day.', 'Think about what does not depend on memory.')],
   remember=['Change how it works, not only what is said.', 'Access on the booking list.', 'Three tests after every meeting.'],
   use=('What to try', 'Use the four checks for your next meeting.')),
  dict(title='Your next step and knowledge check', minutes=4,
   scenes=[
    ('What we have seen', ['A name left off a summary', 'Access set up before anyone asked', 'A warm team with unequal results'], [
      'k0: We started with a small thing, credit for an idea, and what it is worth over a career.',
      'j1: Then a team lead who set up access before anyone had to ask.',
      'k2: Across sixteen styles, this is where equity is felt, in what happens on an ordinary Tuesday.']),
    ('One small step', ['Return the floor once', 'Or add one access habit', 'Keep it yours'], [
      'j0: I am going to give one person back the floor this week.',
      'k1: Or make one access arrangement routine, so nobody has to ask.',
      'k2: Your next step can stay private.']),
    ('Check your understanding', ['Five questions follow', 'Each one explains its answer', 'There is no score'], [
      'j0: Five questions are under this video.',
      'k1: Each one explains why an answer fits.',
      'k2: There is no score. Use them to test your own thinking.']),
   ],
   checks=[
    ('check', 'What are the three tests of inclusion?', ['Invited, able to take part, and able to influence the outcome.', 'Hired, trained and reviewed.', 'Present, polite and punctual.'], 0, 'Invitation, participation and influence.', 'Recall the three tests.'),
    ('check', 'Why build access in instead of offering it on request?', ['No one has to ask or identify themselves.', 'It costs nothing.', 'Requests are not allowed.'], 0, 'Built-in access includes people without marking them out.', 'Think about what asking costs a person.'),
    ('check', 'How does most workplace exclusion happen?', ['Through many small daily moments.', 'Through rare dramatic acts.', 'Through written policy only.'], 0, 'Small moments add up.', 'Think about interruptions and credit.'),
    ('check', 'What is the limit of warmth alone?', ['Unfair structures can remain under a friendly culture.', 'It makes people uncomfortable.', 'It slows work.'], 0, 'Belonging does not fix an unfair process.', 'Compare how people feel with how results fall.'),
    ('check', 'What can anyone do in a meeting?', ['Say, "I would like to hear the rest of what they were saying."', 'Wait for the chair.', 'Nothing without authority.'], 0, 'Returning the floor needs no title.', 'Look for the action open to everyone.'),
   ],
   note=('You have finished this course, and the series.', 'Keep three questions close: who was invited, who could take part, and whose voice changed the outcome?'),
   use=('What next', 'Return to the leadership styles page to see all sixteen styles along the scale.')),
 ])
