course(
 slug='empowering', short='Empowering leadership', title='Empowering leadership and equity',
 cover='cn-navigators-and-system-change', cover_alt='Three colleagues standing together, ready to talk.',
 summary='How handing over real authority grows people and improves service, and why it matters who gets trusted and what backing comes with it.',
 place="On the curriculum's scale, this style is a strong foundation, used with care. It advances equity when trust and backing are shared fairly.",
 outcomes=['Describe empowering leadership and how it differs from leaving people alone.', 'Explain how real authority opens paths to advancement.',
           'Notice uneven trust and assignments that set people up to fail.', 'Hand over, or accept, authority with the goals, limits and backing it needs.'],
 lessons=[
  dict(title='Real authority', minutes=4, actors=((5, 'Supervisor'), (6, 'Case manager')),
   decide=('You want to hand a project to a capable colleague.', 'What must come with it?', [
     ('Just the project. They are capable.', 'Capable people still need to know the goal, the limits and where to turn. Without those, this is drift, not trust.'),
     ('The goal, the limits, the resources, and your availability.', 'Yes. Authority with support is what makes it empowering.', True),
     ('A detailed plan for how to do it.', 'That keeps the method with you. You have delegated the labor, not the authority.')]),
   scenes=[
    ('Handing over the decision', ['Authority, not just tasks', 'Clear goals and limits', 'The leader stays available'], [
      'j0: We covered hands-off leadership early on. Is this the polite version?',
      'k0: It is the opposite. Laissez-faire steps away. Empowering leadership hands over real authority on purpose, with goals, limits, resources and a leader who stays reachable.',
      'j1: So the person can actually decide things.',
      'k2: Yes. Not carry out someone else\'s decisions with a nicer title.']),
    ('Yours to run', ['A real project', 'Stated limits', 'An open door'], [
      'a0: I would like you to own the redesign of the home visit checklist. The content must still meet the rule. How it is laid out and tested is yours.',
      'b1: Can I involve two families in testing it?',
      'a1: Yes. You have six hours a week for this and a small budget for their time. Bring me anything that touches the rule.',
      'b2: Then I know where the edges are.']),
    ('Why that is not abandonment', ['The goal was clear', 'The limits were stated', 'Support was named'], [
      'k0: Listen to how much structure was in that handover.',
      'j1: What must hold, what is theirs, how much time, and when to come back.',
      'k1: That is why the case manager can move with confidence.',
      'k2: And the people closest to the work are now shaping it. That usually makes it better.']),
   ],
   activities=[('flashcards', 'What a real handover includes', [('The goal', 'What success looks like.'), ('The limits', 'What must not change, and what is yours to decide.'),
       ('The resources', 'Time, budget, access and information.'), ('The backing', 'A leader who is available and will stand behind your decisions.')])],
   checks=[('check', 'What separates empowering from laissez-faire leadership?', ['Authority comes with goals, limits, resources and support.', 'The leader is friendlier.', 'There are no limits at all.'], 0,
       'Structure and support are what make handed-over authority usable.', 'Think about what comes with the authority.')],
   remember=['Hand over the decision, not only the work.', 'State the limits.', 'The scale describes styles and choices, never people.'],
   use=('What it looks like', 'Read the patterns on the style page and name one decision you could hand over, or would like to hold.')),
  dict(title='Set up to succeed, or to fail', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('You are offered leadership of an important effort with no budget, no time and unclear authority.', 'What is the honest response?', [
     ('Accept gratefully. Opportunities are rare.', 'They are. This one, as offered, is likely to fail with your name on it.'),
     ('"I want to do this. To succeed I need these three things. Can we agree on them?"', 'Yes. Naming conditions is not ingratitude. It is how the work gets done.', True),
     ('Decline without explaining.', 'It protects you and teaches nobody what the assignment was missing.')]),
   scenes=[
    ('Delegation that is not a gift', ['Authority without resources', 'High risk, little backing', 'Blame waiting at the end'], [
      'k0: Not every handover is empowering. Some are a problem being passed along.',
      'j1: Here, you fix it. No time, no money, no authority.',
      'k2: And when it fails, the failure has an owner.']),
    ('The committee', ['An equity effort needs a lead', 'No time is set aside', 'No authority is given'], [
      'a0: I would like you to lead the accessibility working group. You are the natural choice.',
      'b1: Thank you. How many hours do I have for it?',
      'a1: It would be alongside your current work. And the group cannot direct other units, only recommend.',
      'b2: Then I would be answerable for results I have no means to produce.']),
    ('What was missing', ['Time', 'Authority', 'Someone standing behind it'], [
      'j0: The team lead meant it as a compliment.',
      'k0: I think so. But look at the terms. Extra work, no relief, and no power to make anything happen.',
      'j1: And it is an equity task handed to the person assumed to care most about it.',
      'k1: That pattern is common enough to have a name. People from underrepresented groups are handed difficult, under-resourced efforts and then judged on the outcome.',
      'k2: An honest handover asks, would I accept this on these terms?']),
   ],
   activities=[('accordion', 'Checks before you hand something over', [('Is the person resourced?', 'Time removed from other work, a budget if needed, and access to information.'),
       ('Is the authority real?', 'Can they decide, or only recommend?'), ('Is there backing?', 'Will you say publicly that they speak for this work?'),
       ('Would you take it?', 'If you would refuse these terms, change the terms.')]),
       ('sorting', 'Empowering or exposed?', 'Sort each handover.', ['Empowering', 'Exposed'], [
       ('A project with protected hours and a clear decision right.', 0), ('"Lead this on top of everything else."', 1),
       ('A public announcement that you speak for the effort.', 0), ('Responsibility for results other units control.', 1),
       ('A regular check-in you can use or skip.', 0), ('No one to call when it gets difficult.', 1)],
       'Authority without resources or backing leaves a person exposed.')],
   remember=['Ask what comes with the assignment.', 'Naming conditions is professional.', 'Would you accept these terms?'],
   use=('What you might notice', 'Look at one assignment near you and check it for time, authority and backing.')),
  dict(title='Who gets trusted', minutes=5, actors=((7, 'Community liaison'), (8, 'Management analyst')),
   decide=('You notice you check one colleague\'s work closely and wave another\'s through. Their records are similar.', 'What do you do with that?', [
     ('Nothing. It is probably coincidence.', 'It might be. You will not know unless you look, and the closely checked colleague is paying for your uncertainty.'),
     ('Ask yourself what the difference is based on, and even it out if you cannot name a reason.', 'Yes. This takes honesty, not guilt. Finding the pattern is the hard part, and you have done it.', True),
     ('Start checking both closely.', 'Even-handed, and now two capable people are under scrutiny neither needs.')]),
   scenes=[
    ('Why it helps', ['Autonomy is how people advance', 'Frontline staff can adapt service', 'Different ways of working are respected'], [
      'j0: Make the case for equity.',
      'k0: Advancement runs through experience. If you are never given a real decision, you never get the record that leads to the next role.',
      'k1: Staff close to a community can adjust a process when they see it failing someone.',
      'k2: And judging by results, not by method, leaves room for people who work differently, including disabled and neurodivergent colleagues.']),
    ('Checked twice', ['Two colleagues, similar records', 'One is trusted', 'One is reviewed line by line'], [
      'a0: My reports go through two reviews before they are sent. A colleague who started the same month sends theirs directly.',
      'b1: Is there a difference in error rates?',
      'a1: Not that anyone has shown me.',
      'b2: Then it is worth asking what the extra review is based on. I can pull the figures so the conversation starts from facts.']),
    ('The trust gap', ['Trust goes faster to the familiar', 'Scrutiny goes to others', 'It compounds over time'], [
      'k0: Leaders tend to extend trust more quickly to people who seem like them.',
      'j1: Without meaning to.',
      'k1: And closer checking for others. Each instance is small.',
      'j2: Over years, one person has a record of independent work and the other has a record of being supervised.',
      'k2: Which is why it is worth counting who gets autonomy, not just trusting your sense of it.']),
   ],
   activities=[('tabs', 'Helps, and what to watch', [('Opens advancement', 'Real decisions build the record that leads to leadership roles.'), ('Fits the community', 'People close to the work can adjust it when it fails someone.'),
       ('Uneven trust', 'Autonomy can go faster to people the leader finds familiar.'), ('Set up to fail', 'Hard, under-resourced efforts can be handed to people with the least backing.')])],
   checks=[('check', 'Two colleagues have similar records. One is closely reviewed and one is not. What should a leader do?', ['Ask what the difference rests on, and even it out without a reason.', 'Assume there must be a reason.', 'Review both more.'], 0,
       'Unexplained differences in trust deserve a second look.', 'Look for the answer that tests the pattern.')],
   remember=['Count who gets autonomy.', 'Trust should follow the record.', 'Small differences compound.'],
   use=('What it means for equity', 'Use the style page to list who has made an independent decision on your team lately.')),
  dict(title='Trust with backing', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('Someone you empowered makes a reasonable decision that a senior person dislikes.', 'What do you do?', [
     ('Reverse it quietly to keep the peace.', 'The peace is kept and your colleague learns the authority was never real.'),
     ('Stand behind the decision publicly, and discuss any concerns with them privately.', 'Yes. Backing is the test of whether you meant it.', True),
     ('Say it was their call and step aside.', 'True, and it leaves them alone at the moment they most need you.')]),
   scenes=[
    ('Three habits', ['Look at who gets trusted', 'Give backing in public', 'Ask what support they want'], [
      'j0: How do I do this well?',
      'k0: Look at your own pattern. Who decides things on your team, and who only carries them out?',
      'k1: When you hand over authority, say so where others can hear it.',
      'k2: And ask the person what check-ins they want. Do not assume someone needs more supervision, or less.']),
    ('The committee, revisited', ['Hours are protected', 'Authority is stated', 'Backing is public'], [
      'a0: I thought about what you said. Four hours a week come off your caseload for the working group.',
      'b1: And the authority?',
      'a1: I will tell the unit heads that the group\'s standards for documents are requirements, and that you speak for them.',
      'b2: On those terms, yes. I would be glad to lead it.']),
    ('Wherever you sit', ['Ask for the terms', 'Ask for more room with evidence', 'Use the authority you have'], [
      'k0: If you are offered something, ask about time, authority and backing before you say yes.',
      'j1: If you want more room, point to your record and ask what would earn it.',
      'k2: And when you are given authority, use it. That is how it becomes normal.']),
   ],
   activities=[('process', 'A handover conversation', 'Cover these, whichever side you are on.', [
       ('The goal', 'What does success look like, and by when?'), ('The decision rights', 'What is mine to decide, and what must come back?'),
       ('The resources', 'What time, budget and access come with this?'), ('The backing', 'Who will be told, and what happens if someone objects?')])],
   checks=[('check', 'What is the real test of empowering leadership?', ['Standing behind the person when their decision is challenged.', 'How generous the offer sounded.', 'How rarely you check in.'], 0,
       'Backing under pressure shows the authority was real.', 'Think about the moment it is tested.')],
   remember=['Make the authority public.', 'Back the decision under pressure.', 'Ask what support the person wants.'],
   use=('What to try', 'Use the four points in your next handover conversation.')),
  dict(title='Your next step and knowledge check', minutes=4,
   scenes=[
    ('What we have seen', ['A real handover', 'An assignment with nothing behind it', 'Trust that was uneven'], [
      'k0: We started with a checklist handed over with clear edges.',
      'j1: Then a committee offered with no hours and no authority.',
      'k2: The difference was not the size of the task. It was what came with it.']),
    ('One small step', ['Hand over one real decision', 'Or ask for the terms', 'Keep it yours'], [
      'j0: I am going to hand over one decision this month, with the limits spelled out.',
      'k1: Or, before accepting something, ask what time and authority come with it.',
      'k2: Your next step can stay private.']),
    ('Check your understanding', ['Five questions follow', 'Each one explains its answer', 'There is no score'], [
      'j0: Five questions are under this video.',
      'k1: Each one explains why an answer fits.',
      'k2: There is no score. Use them to test your own thinking.']),
   ],
   checks=[
    ('check', 'What does empowering leadership hand over?', ['Real decision-making authority, with support.', 'Only extra tasks.', 'All responsibility, with no contact.'], 0, 'Authority plus structure.', 'Look for authority and support together.'),
    ('check', 'Why does autonomy matter for advancement?', ['Independent decisions build the record that leads to bigger roles.', 'It reduces workload.', 'It does not matter.'], 0, 'Experience is the path upward.', 'Think about what a promotion panel looks for.'),
    ('check', 'What is a sign of being set up to fail?', ['Responsibility without time, authority or backing.', 'A clear goal.', 'A regular check-in.'], 0, 'Accountability without means is exposure.', 'Look at what comes with the task.'),
    ('check', 'How can trust become unequal?', ['It is extended faster to people the leader finds familiar.', 'It is always equal.', 'It depends only on skill.'], 0, 'Counting who gets autonomy reveals the pattern.', 'Consider who gets waved through.'),
    ('check', 'What should you ask before accepting a leadership assignment?', ['What time, authority and backing come with it.', 'Nothing.', 'Who else declined.'], 0, 'The terms decide whether success is possible.', 'Look for the question about conditions.'),
   ],
   note=('You have finished this course.', 'Keep one question close: does this person have what they need to succeed, and would I accept these terms?'),
   use=('What next', 'Return to the style page for the guardrails, and choose the one step that fits your role.')),
 ])
