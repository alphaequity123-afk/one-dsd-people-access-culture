course(
 slug='servant', short='Servant leadership', title='Servant leadership and equity',
 cover='cn-what-a-navigator-does', cover_alt='Three colleagues standing together, ready to talk.',
 summary='How a leader who clears the way for others builds fairness, and why kindness alone does not change an unfair system.',
 place="On the curriculum's scale, this style is a strong foundation, used with care. Its care for people is real, and it needs accountability beside it.",
 outcomes=['Describe servant leadership in plain terms.', 'Explain how removing barriers supports access and belonging.',
           'Notice when kindness is standing in for a needed change or a hard conversation.', 'Turn one person\'s fix into a fix for everyone who follows.'],
 lessons=[
  dict(title='The leader who clears the way', minutes=4, actors=((5, 'Supervisor'), (6, 'Case manager')),
   decide=('A team member tells you a form they use daily keeps crashing their screen reader.', 'What is the servant leader\'s first move?', [
     ('"Thanks for letting me know. Hang in there."', 'Kind, and nothing has changed for them tomorrow morning.'),
     ('"That is mine to chase. I will find who can fix it and tell you by Friday where it stands."', 'Yes. Taking the barrier off their desk and onto yours is the heart of this style.', True),
     ('"Have you tried asking the help desk?"', 'It may be the right office. It also hands the work back to the person already blocked.')]),
   scenes=[
    ('The pyramid, turned over', ['The leader works for the team', 'The first job is removing barriers', 'Success is other people growing'], [
      'j0: Servant leadership sounds like a contradiction. Who is in charge?',
      'k0: The leader still is. What changes is the question they ask. Not, what does my team owe me, but, what is in my team\'s way?',
      'j1: So the job is clearing the road.',
      'k2: And measuring yourself by whether the people around you grow.']),
    ('What is in your way?', ['A simple question', 'A real answer', 'The leader takes it on'], [
      'a0: Before we talk about your caseload, what is getting in your way right now?',
      'b1: Honestly, the mileage approvals. I wait three weeks to be repaid, so I have stopped offering home visits far out.',
      'a1: Families in the far counties are getting fewer visits because of a reimbursement delay?',
      'b2: I had not put it that way, but yes.',
      'a2: Then that is mine to fix. Leave it with me.']),
    ('What the question found', ['A barrier the leader could not see', 'A cost to rural families', 'Trust that someone will act'], [
      'k0: One question, and a pattern nobody had reported came out.',
      'j1: The case manager would never have filed a complaint about mileage.',
      'k1: No. And rural families were quietly getting less.',
      'k2: This is why the style suits work like ours. People who carry a lot need someone carrying things for them.']),
   ],
   activities=[('flashcards', 'What a servant leader does', [('Listens first', 'Asks what people need before saying what is expected.'), ('Removes barriers', 'Takes obstacles off other people\'s desks.'),
       ('Grows people', 'Measures success by others\' development.'), ('Shares credit', 'Makes other people\'s work visible.')])],
   checks=[('check', 'What question sits at the center of servant leadership?', ['"What is in my team\'s way, and how do I remove it?"', '"Who is behind on their numbers?"', '"How do I look to my own manager?"'], 0,
       'The leader\'s first job is clearing obstacles for others.', 'Think about whose needs come first.')],
   remember=['Ask what is in the way.', 'Take the barrier onto your own desk.', 'The scale describes styles and choices, never people.'],
   use=('What it looks like', 'Read the patterns on the style page and name one obstacle someone removed for you.')),
  dict(title='When kindness is not enough', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('A well-liked colleague keeps making dismissive remarks about a coworker\'s accent. You lead the team and dislike conflict.', 'What does caring for the team require?', [
     ('Check in privately with the coworker and offer support.', 'Good, and incomplete. The remarks continue, and the person harmed is the only one doing anything about them.'),
     ('Speak to the colleague directly: the remarks stop, and here is the standard.', 'Yes. Setting a clear limit is an act of care for the whole team. Avoiding it protects the wrong person.', True),
     ('Hope it settles down.', 'It usually does not. What settles is the coworker\'s belief that anyone will act.')]),
   scenes=[
    ('The limit of being kind', ['Care can avoid friction', 'Avoided friction protects the status quo', 'Someone still pays'], [
      'k0: The risk in this style comes from its best quality.',
      'j1: Caring too much?',
      'k2: Caring in a way that avoids discomfort. Some things only change when someone is willing to be uncomfortable.']),
    ('Keeping the peace', ['A pattern of interruptions', 'The leader soothes', 'Nothing is addressed'], [
      'b0: He talked over me again in the planning meeting. Three times.',
      'a1: I am so sorry. That must be frustrating. I really value what you bring.',
      'b1: Thank you. Will you say something to him?',
      'a2: I would rather not make it a thing. He means well.']),
    ('Who was served?', ['The specialist got sympathy', 'The interrupter got protection', 'The pattern continues'], [
      'j0: The team lead was warm about it.',
      'k0: Genuinely. And at the end, who was actually served?',
      'j1: The person doing the interrupting. Nothing was asked of him.',
      'k1: That is the trap. Comfort for the person harmed, and no cost for the behavior.',
      'k2: Serving a team sometimes means a direct conversation that nobody enjoys.']),
   ],
   activities=[('sorting', 'Comfort or change?', 'Sort each response to a problem.', ['Offers comfort', 'Changes something'], [
       ('"I am sorry that happened to you."', 0), ('"I spoke with him. It stops now."', 1), ('"You are so valued here."', 0),
       ('"I have asked for the form to be fixed by the 15th."', 1), ('"Let me know if it happens again."', 0), ('"From today, the meeting uses a speaking order."', 1)],
       'Comfort matters. On its own it leaves the cause in place.')],
   checks=[('check', 'A leader comforts a harmed employee but will not address the behavior. What is the result?', ['The behavior is protected and the harm continues.', 'The problem is solved.', 'The team grows closer.'], 0,
       'Sympathy without accountability leaves the cause untouched.', 'Ask who was asked to change.')],
   remember=['Comfort is not a fix.', 'A clear limit is a form of care.', 'Ask who was asked to change.'],
   use=('What you might notice', 'Recall a problem that got sympathy but no change, and what the missing step was.')),
  dict(title='From one person to the system', minutes=5, actors=((7, 'Community liaison'), (8, 'Management analyst')),
   decide=('You personally helped an employee get an accommodation after months of delay. It worked.', 'What is the next step?', [
     ('Nothing. Problem solved.', 'For one person, yes. The next request will meet the same months of delay.'),
     ('Find out why it took months and get that fixed for everyone.', 'Yes. Each personal rescue shows you where the system is broken.', True),
     ('Offer to do the same for anyone who asks.', 'Generous, and it makes access depend on knowing you.')]),
   scenes=[
    ('Why it helps', ['Barrier removal is access work', 'People feel safe to speak', 'Leaders sponsor others'], [
      'j0: This one seems naturally good for equity.',
      'k0: In many ways. Removing obstacles is what access is.',
      'k1: People tell a leader like this the truth, including uncomfortable truths.',
      'k2: And a leader who wants others to grow tends to open doors for people who are often overlooked.']),
    ('The favor', ['One family was helped', 'By one person\'s effort', 'The rule did not change'], [
      'a0: The supervisor drove the forms to that family herself when the portal failed them. They were so grateful.',
      'b1: That was kind. How many other families did the portal fail that week?',
      'a1: I do not know. Nobody counted.',
      'b2: Then one family got a favor, and the others got the portal.']),
    ('Kindness and structure', ['Personal help reaches a few', 'Unequal systems stay in place', 'Each fix should become a repair'], [
      'k0: That is the quiet blind spot. Personal kindness reaches the people a leader happens to see.',
      'j1: And the system keeps producing the same problem for everyone else.',
      'k1: It can even hide the problem. Things look fine because someone keeps rescuing them.',
      'k2: The habit to build is this. Every time you clear something for one person, ask what would clear it for all of them.']),
   ],
   activities=[('tabs', 'Helps, and what to watch', [('Removes barriers', 'Obstacles to access are treated as the leader\'s job.'), ('Builds safety', 'People can raise hard things.'),
       ('Kindness as a substitute', 'Personal care can stand in for changing an unfair system.'), ('Avoided friction', 'Reluctance to confront can leave bias unaddressed.')])],
   checks=[('check', 'What turns a personal favor into equity work?', ['Fixing the cause so everyone benefits.', 'Doing more favors.', 'Keeping it quiet.'], 0,
       'A repair to the system reaches people the leader never meets.', 'Think about the people you did not see.')],
   remember=['Who did the favor not reach?', 'Rescue shows where the system is broken.', 'Fix it for the next person.'],
   use=('What it means for equity', 'Use the style page to pick one recurring rescue that should become a repair.')),
  dict(title='Serving with accountability', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('You are a caring leader who has absorbed every team problem for a year. You are exhausted.', 'What is the honest step?', [
     ('Keep going. They need you.', 'They need you well. A leader who burns out removes the very support the team relied on.'),
     ('Name your limits, ask for backing from above, and share what can be shared.', 'Yes. Serving others is not the same as carrying everything alone.', True),
     ('Pull back from everyone without explanation.', 'It protects you and leaves the team confused about what changed.')]),
   scenes=[
    ('Three habits', ['Pair care with clear standards', 'Turn fixes into repairs', 'Protect your own limits'], [
      'j0: How do I keep the care and lose the blind spots?',
      'k0: Say plainly what behavior is expected, and act when it is not met. That is care for everyone else.',
      'k1: When you solve something for one person, send the cause to someone who can fix it for all.',
      'k2: And watch your own limits. Leaders in this style tend to carry too much.']),
    ('Keeping the peace, revisited', ['The leader acts', 'A standard is set', 'The specialist is not left alone'], [
      'a0: I spoke with him this morning. I told him the interrupting stops, and why.',
      'b1: How did he take it?',
      'a1: He was surprised. He had not noticed. I also changed the meeting so each person finishes before the next begins.',
      'b2: Thank you. I did not want to be the one to police it.',
      'a2: You should not have to be.']),
    ('Wherever you sit', ['Ask what is in someone\'s way', 'Report the cause, not only the case', 'Say what you need'], [
      'k0: Anyone can practice this.',
      'j1: Ask a colleague what is in their way. If you fix it, tell someone what caused it.',
      'k2: And if your leader is kind but the problem remains, it is fair to ask, what will change?']),
   ],
   activities=[('process', 'From rescue to repair', 'When you solve a problem for one person, continue through these.', [
       ('Solve it', 'Help the person in front of you.'), ('Find the cause', 'Ask why it happened and who else it affects.'),
       ('Send it on', 'Tell the person or area that can change the cause.'), ('Check back', 'Look later to see whether it still happens.')])],
   checks=[('check', 'Which statement pairs care with accountability?', ['"I value you both, and the interrupting stops today."', '"I am sure he did not mean it."', '"Let us all try to get along."'], 0,
       'It affirms people and sets a clear standard.', 'Look for care and a limit together.')],
   remember=['Care plus a clear standard.', 'Every rescue points to a repair.', 'A servant leader needs support too.'],
   use=('What to try', 'Take one thing you keep fixing for people through the four steps.')),
  dict(title='Your next step and knowledge check', minutes=4,
   scenes=[
    ('What we have seen', ['A leader who cleared the way', 'Kindness that avoided the issue', 'A favor that became a repair'], [
      'k0: We started with a question, what is in your way, and a mileage rule that was shortchanging rural families.',
      'j1: Then a kind leader who would not have a hard conversation.',
      'k2: Care is the strength here. It does its best work alongside clear standards.']),
    ('One small step', ['Ask one person what is in their way', 'Or turn one rescue into a repair', 'Keep it yours'], [
      'j0: I am going to ask one colleague what is in their way, and mean it.',
      'k1: Or take something you keep fixing, and report the cause.',
      'k2: Your next step can stay private.']),
    ('Check your understanding', ['Five questions follow', 'Each one explains its answer', 'There is no score'], [
      'j0: Five questions are under this video.',
      'k1: Each one explains why an answer fits.',
      'k2: There is no score. Use them to test your own thinking.']),
   ],
   checks=[
    ('check', 'What defines servant leadership?', ['The leader\'s first job is removing barriers and helping people grow.', 'The leader does whatever staff ask.', 'There is no leader.'], 0, 'Service to the team\'s needs and growth.', 'Think about the leader\'s first job.'),
    ('check', 'Why does it suit human services work?', ['Staff carrying heavy loads need obstacles cleared and support.', 'It needs no skills.', 'It avoids all decisions.'], 0, 'It supports people doing demanding work.', 'Think about who carries the emotional load.'),
    ('check', 'What is its main equity blind spot?', ['Mistaking personal kindness for fixing an unfair system.', 'Being too strict.', 'Ignoring individuals.'], 0, 'Kindness can leave structures unchanged.', 'Consider who the kindness does not reach.'),
    ('check', 'Why is avoiding a hard conversation a problem?', ['It protects the behavior and leaves the harmed person alone with it.', 'It saves time.', 'It keeps everyone equal.'], 0, 'Avoidance has a cost, and it falls on the person harmed.', 'Ask who pays for the silence.'),
    ('check', 'What should follow helping one person past a barrier?', ['Fixing the cause for everyone.', 'Nothing.', 'A celebration.'], 0, 'A rescue should become a repair.', 'Think about the next person.'),
   ],
   note=('You have finished this course.', 'Keep one question close: I helped this person. What would help everyone who comes after?'),
   use=('What next', 'Return to the style page for the guardrails, and choose the one step that fits your role.')),
 ])
