course(
 slug='shared', short='Shared leadership', title='Shared leadership and equity',
 cover='cn-sustaining-the-navigator', cover_alt='Three colleagues standing together, ready to talk.',
 summary='How leadership that moves to whoever knows most opens doors for more people, and how to keep it from becoming unpaid work or nobody\'s job.',
 place="On the curriculum's scale, this style is a strong foundation, used with care. It spreads power, and it needs clear ownership to work.",
 outcomes=['Describe shared leadership and how it differs from asking for input.', 'Explain why lived experience counts as expertise.',
           'Notice leadership work that is unrecognized, and responsibility that has no owner.', 'Set up or ask for clear, rotating ownership with time and credit attached.'],
 lessons=[
  dict(title='Whoever knows most, leads', minutes=4, actors=((5, 'Supervisor'), (6, 'Case manager')),
   decide=('Your team is planning outreach to Deaf residents. The most senior person has never worked with the community. A newer colleague has, for years.', 'Who should lead the planning?', [
     ('The most senior person. Rank is rank.', 'That respects the chart and sets aside the knowledge the plan most needs.'),
     ('The colleague with the experience, with the senior person supporting and a clear approver.', 'Yes. Leadership follows expertise for this piece of work, and accountability stays clear.', True),
     ('Nobody in particular. Let it be a group effort.', 'It sounds inclusive. Without a named lead, the work tends to drift.')]),
   scenes=[
    ('Leadership as something people do', ['Not one box on a chart', 'It moves with the work', 'Each leads where they know most'], [
      'j0: Is this the same as participative leadership? Everybody gets a say?',
      'k0: Close, but different. There, one leader gathers input and decides. Here, the leading itself moves.',
      'j1: To whoever knows the most about that piece.',
      'k2: Yes. One person leads the data work, another leads community contact, a third leads the budget. Leadership becomes something people do, not a seat someone holds.']),
    ('You take this one', ['A project with several parts', 'Each part has a lead', 'The supervisor steps into a supporting role'], [
      'a0: For the transition project, I would like you to lead the family communication piece. You know those conversations better than I do.',
      'b1: And you?',
      'a1: I will lead the budget section and follow your lead on communication. The analyst leads the data.',
      'b2: So when families are involved, the call is mine.',
      'a2: Yes. I approve the final plan, and I will say publicly who led what.']),
    ('What changed', ['Knowledge is in charge', 'More people gain experience', 'One person still approves'], [
      'k0: Notice what did not happen. Nobody gave up accountability.',
      'j1: The supervisor still approves the plan.',
      'k1: But the case manager is leading, visibly, on something that matters.',
      'k2: That is real experience, and it goes on the record.']),
   ],
   activities=[('flashcards', 'Shared leadership in four parts', [('Leads by knowledge', 'The person who knows the most about a piece of work leads it.'), ('Rotates', 'Leadership moves as the work moves.'),
       ('Named roles', 'Everyone knows who leads, who approves and who contributes.'), ('Visible credit', 'Leading is acknowledged where others can see it.')])],
   checks=[('check', 'How does shared leadership differ from participative leadership?', ['Leadership itself moves to whoever knows most, not only the input.', 'Nobody is accountable.', 'There is no difference.'], 0,
       'In shared leadership, different people lead different parts.', 'Think about who is actually leading.')],
   remember=['Leadership can move with the work.', 'Name who leads what.', 'The scale describes styles and choices, never people.'],
   use=('What it looks like', 'Read the patterns on the style page and name one area where you know more than anyone on your team.')),
  dict(title='Everyone\'s job, no one\'s job', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('In a shared project, a task everyone agreed was important has not been done. Nobody was named.', 'What fixes it?', [
     ('Remind the whole group that it matters.', 'Everyone will agree again, and it will still belong to no one.'),
     ('Ask the group to name one person who leads it, with a date.', 'Yes. Shared does not mean ownerless. One name and one date.', True),
     ('Do it yourself quietly.', 'It gets done this once. The gap that caused it is still there.')]),
   scenes=[
    ('When sharing gets vague', ['Many leaders, unclear owners', 'More meetings, fewer decisions', 'Important work slips'], [
      'k0: Shared leadership has a failure that looks like politeness.',
      'j1: Everybody assumes somebody else has it.',
      'k2: And the thing nobody dropped still ends up on the floor.']),
    ('The accessibility check', ['A step everyone values', 'No one was named', 'It was missed'], [
      'a0: The guide went out yesterday without the accessibility check.',
      'b1: I thought communications was doing it. They thought we were.',
      'a1: We all said it mattered.',
      'b2: We did. We never said whose it was.']),
    ('The quiet pattern', ['Equity tasks are "everyone\'s"', 'So they have no owner', 'One name fixes it'], [
      'j0: That is painfully familiar.',
      'k0: And look at which task it was. Equity and access work is often declared everyone\'s responsibility.',
      'j1: Which sounds like commitment.',
      'k1: And works like abandonment. If no one is named, no one is answerable.',
      'k2: The fix is small. For each piece: one lead, one approver, and the people who contribute.']),
   ],
   activities=[('accordion', 'Three roles for every piece of work', [('Lead', 'One person who drives it and is answerable for it.'), ('Approver', 'One person who signs off.'),
       ('Contributors', 'People who give input and help, without owning the outcome.')]),
       ('sorting', 'Owned or ownerless?', 'Sort each statement.', ['Has an owner', 'Ownerless'], [
       ('"Dana leads the accessibility check and reports Friday."', 0), ('"We all care about accessibility."', 1),
       ('"The analyst approves the final data table."', 0), ('"Someone should look at the translations."', 1),
       ('"I lead outreach this quarter. Sam leads it next."', 0), ('"The team will handle it."', 1)],
       'Shared leadership still needs one name on each piece.')],
   remember=['Shared is not ownerless.', 'One lead, one approver.', 'Name who owns equity tasks.'],
   use=('What you might notice', 'Find one task on your team that "everyone" owns and ask who leads it.')),
  dict(title='Leadership nobody counts', minutes=5, actors=((7, 'Community liaison'), (8, 'Management analyst')),
   decide=('A colleague has informally led your team\'s language access work for a year, on top of their job. It is not in their role or their review.', 'What is the right thing to do?', [
     ('Thank them warmly.', 'They deserve thanks. Thanks does not reduce their workload or appear in their review.'),
     ('Raise it: this is leadership work and should come with time, recognition and a place in their review.', 'Yes. Naming it as leadership is the first step to it being treated as leadership.', True),
     ('Say nothing. They seem happy to do it.', 'People often seem fine until they are not. Unrecognized leadership is a common road to burnout.')]),
   scenes=[
    ('Why it helps', ['Power moves beyond the top', 'Lived experience counts as expertise', 'More people are seen leading'], [
      'j0: Why does this help equity?',
      'k0: In many organizations the top is less varied than the front line. Sharing leadership moves real influence outward.',
      'k1: It treats lived experience, of disability, of a community, of using the services, as knowledge worth leading from.',
      'k2: And people gain visible leadership experience without waiting for a vacancy.']),
    ('Leading without the title', ['Real leadership work', 'No time set aside', 'No mention in the review'], [
      'a0: I have coordinated the community partners table for two years. Agendas, follow-up, the difficult calls.',
      'b1: Is that in your position description?',
      'a1: No. My review covers my caseload. This is described as helping out.',
      'b2: It is leadership. I would write down what it involves and how many hours, and ask for it to be recognized as that.']),
    ('The hidden cost', ['Extra leadership, same workload', 'Often the same people', 'Recognition makes it fair'], [
      'k0: This is the risk that hides inside a good idea.',
      'j1: People are trusted to lead and never given time or credit.',
      'k1: And it falls again and again on colleagues from underrepresented groups, because their knowledge is needed.',
      'k2: So the rule is simple. If someone leads, adjust their load and say so in their review.']),
   ],
   activities=[('tabs', 'Helps, and what to watch', [('Spreads power', 'Influence moves beyond a small senior group.'), ('Values lived experience', 'Knowledge from experience is treated as expertise.'),
       ('Invisible leadership', 'People lead without time, authority or recognition.'), ('No clear owner', 'Equity work that belongs to everyone can belong to no one.')])],
   checks=[('check', 'Someone leads important work that is not in their role or review. What makes it fair?', ['Adjusting their workload and recognizing it formally.', 'A thank-you note.', 'Asking them to do less of their own job quietly.'], 0,
       'Leadership work should come with time and formal recognition.', 'Look for what changes their load and their record.')],
   remember=['Call leadership work what it is.', 'Time and credit go with leading.', 'Watch who is asked to lead for free.'],
   use=('What it means for equity', 'Use the style page to notice one piece of unrecognized leadership near you.')),
  dict(title='Sharing it well', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('You rotate project leads. Looking back, the same three people have led every visible project.', 'What do you do?', [
     ('Keep going. They are good at it.', 'They are, partly because they keep getting the practice.'),
     ('Track who has led, and offer the next lead role to someone who has not, with support.', 'Yes. Rotation only spreads opportunity if you check that it rotates.', True),
     ('Stop rotating and lead everything yourself.', 'It removes the unevenness by removing the opportunity.')]),
   scenes=[
    ('Three habits', ['Name the roles', 'Match leading with time and credit', 'Check who gets to lead'], [
      'j0: Make it practical.',
      'k0: For each piece of work, name the lead, the approver and the contributors.',
      'k1: When someone leads, take something off their plate and record it.',
      'k2: And look back now and then at who has led. Rotation does not happen by accident.']),
    ('The accessibility check, revisited', ['A named lead', 'A date', 'Time to do it'], [
      'a0: For the next guide, who leads the accessibility check?',
      'b1: I will. I need half a day, and I would like it noted as my responsibility.',
      'a1: Done. I approve the release, and it does not go out until you say the check is complete.',
      'b2: Then it will not be missed.']),
    ('Wherever you sit', ['Offer to lead where you know most', 'Ask what comes with it', 'Ask who owns it'], [
      'k0: You can invite shared leadership from any seat.',
      'j1: Offer to lead the piece you know best, and ask what time comes with it.',
      'k2: And when something important has no name beside it, ask the plain question. Who leads this?']),
   ],
   activities=[('process', 'Setting up a shared piece of work', 'Settle these at the start.', [
       ('Who leads', 'One name, chosen for knowledge of this piece.'), ('Who approves', 'One name for sign-off.'),
       ('What comes off their plate', 'The time that leading will take, and what is reduced to make room.'), ('How it is recorded', 'Where the leadership will be acknowledged.')])],
   checks=[('check', 'What keeps rotation fair?', ['Tracking who has led and widening the circle on purpose.', 'Letting volunteers decide.', 'Always choosing the most experienced.'], 0,
       'Without tracking, the same people tend to lead.', 'Think about who gets the practice.')],
   remember=['Name it, resource it, record it.', 'Check the rotation.', 'Ask "who leads this?"'],
   use=('What to try', 'Set up one piece of work with the four points.')),
  dict(title='Your next step and knowledge check', minutes=4,
   scenes=[
    ('What we have seen', ['Leading by knowledge', 'A task nobody owned', 'Leadership nobody counted'], [
      'k0: We began with a supervisor following a case manager\'s lead.',
      'j1: Then an accessibility check that belonged to everyone and got done by no one.',
      'k2: Shared leadership works when it is clear and when it is counted.']),
    ('One small step', ['Put a name on one task', 'Or name leadership you see', 'Keep it yours'], [
      'j0: I am going to find one ownerless task and ask who leads it.',
      'k1: Or point out leadership work a colleague is doing, and call it that.',
      'k2: Your next step can stay private.']),
    ('Check your understanding', ['Five questions follow', 'Each one explains its answer', 'There is no score'], [
      'j0: Five questions are under this video.',
      'k1: Each one explains why an answer fits.',
      'k2: There is no score. Use them to test your own thinking.']),
   ],
   checks=[
    ('check', 'In shared leadership, who leads a piece of work?', ['Whoever knows most about that piece.', 'Always the most senior person.', 'No one.'], 0, 'Leadership follows knowledge.', 'Think about expertise.'),
    ('check', 'What is its main structural risk?', ['Responsibility becomes unclear.', 'Too few meetings.', 'Too much authority at the top.'], 0, 'Without named roles, work slips.', 'Consider what happens when everyone owns something.'),
    ('check', 'Why does shared leadership support equity?', ['It spreads influence and visible experience to more people.', 'It removes accountability.', 'It keeps decisions at the top.'], 0, 'More people lead and are seen leading.', 'Look at who gains experience.'),
    ('check', 'What is "invisible leadership"?', ['Leading without time, authority or recognition.', 'Leading remotely.', 'A leader who is absent.'], 0, 'It is real work that is not counted.', 'Think about what is missing.'),
    ('check', 'What three roles keep shared work clear?', ['Lead, approver and contributors.', 'Chair, secretary and guest.', 'Manager, deputy and observer.'], 0, 'One lead, one approver, and contributors.', 'Recall the three roles.'),
   ],
   note=('You have finished this course.', 'Keep one question close: who leads this, and is their leading being counted?'),
   use=('What next', 'Return to the style page for the guardrails, and choose the one step that fits your role.')),
 ])
