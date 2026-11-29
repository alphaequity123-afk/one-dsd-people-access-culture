course(
 slug='procedural', short='Procedural leadership', title='Procedural leadership and equity',
 cover='cw-sustainable-pace', cover_alt='Three colleagues standing together, ready to talk.',
 summary='How written rules protect people from favoritism, how the same rules can shut someone out, and where judgment belongs.',
 place="On the curriculum's scale, this style is double-edged. Consistent rules can guard fairness, and rigid rules can turn a person into a case number.",
 outcomes=['Describe procedural leadership and what it protects.', 'Explain how a rule that looks neutral can have unequal effects.',
           'Tell a requirement that must hold from a step that can flex.', 'Raise a concern about a rule in a way that leads to a fix.'],
 lessons=[
  dict(title='The rule is the boss', minutes=4, actors=((5, 'Supervisor'), (6, 'Case manager')),
   scenes=[
    ('Authority in writing', ['The rule decides, not the person', 'The same steps for everyone', 'A record of what was done'], [
      'j0: I have complained about paperwork my whole career. Tell me why I am wrong.',
      'k0: You are not entirely wrong. But think about what a written rule replaces.',
      'j1: Somebody deciding however they feel that day.',
      'k2: Right. In procedural leadership the authority sits in the rule, not in the leader. That is its whole promise.']),
    ('A favor refused', ['A request to skip the line', 'The rule applies to everyone', 'Nobody had to know anybody'], [
      'b0: A commissioner\'s office called. They would like this application moved to the front.',
      'a1: What does the procedure say about order?',
      'b1: Date received, unless there is a documented emergency.',
      'a2: Then it keeps its place. If there is an emergency, we document it the same way we would for anyone.']),
    ('What that protected', ['No favoritism', 'No depending on connections', 'Rights that hold'], [
      'k0: Somebody further back in that line just got treated fairly, and will never know it.',
      'j1: Because the rule did not care who was calling.',
      'k1: Rules like that are also how civil rights and accessibility duties get carried out every day, not just when someone remembers.',
      'j2: So where does it go wrong?',
      'k2: When following the rule becomes the goal, and the person it was written for drops out of view.']),
   ],
   activities=[('flashcards', 'What procedure protects', [('Consistency', 'People in the same situation get the same treatment.'), ('Protection from favoritism', 'Connections and charm do not move the line.'),
       ('A record', 'Decisions can be explained and reviewed later.'), ('Rights in practice', 'Legal duties are built into the steps instead of left to memory.')])],
   checks=[('check', 'In procedural leadership, where does authority sit?', ['In written rules and procedures.', 'In the leader\'s personality.', 'In whoever speaks first.'], 0,
       'The rule, not the person, decides. That is what guards against favoritism.', 'Think about what replaces personal preference.')],
   remember=['Rules protect people who have no connections.', 'A record makes decisions reviewable.', 'The scale describes styles and choices, never people.'],
   use=('What it looks like', 'Read the patterns on the style page and name one rule in your work that protects someone.')),
  dict(title='When the rule misses the person', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   scenes=[
    ('Lives do not fit boxes', ['Rules are written for the usual case', 'People arrive with unusual ones', 'Rigid steps cannot bend'], [
      'k0: Every procedure is written by someone imagining a typical person.',
      'j1: And then an untypical person walks in.',
      'k2: Which is most people, sooner or later.']),
    ('In person only', ['A signature must be given in person', 'The person cannot travel', 'The answer is the rule'], [
      'b0: This applicant uses a ventilator and cannot come in. The form says the signature must be witnessed in person.',
      'a1: Then it has to be in person. That is the procedure.',
      'b1: The purpose is to confirm it is really them. There may be another way to confirm that.',
      'a2: I do not have authority to change the form.']),
    ('Requirement or route?', ['What does the rule exist to do?', 'Is this step the only way?', 'Who can approve another way?'], [
      'j0: The team lead is not being unkind. They truly cannot rewrite the form.',
      'k0: I agree. And the specialist asked the right question. What is this step for?',
      'j1: To confirm identity.',
      'k1: So the requirement is confirming identity. Coming in person is one route to it.',
      'k2: The next step is to find who can approve another route, and to treat it as an accommodation question, which has its own process.']),
    ('Neutral rule, unequal effect', ['Written long ago, for other conditions', 'The same step weighs differently', 'Nobody intended it'], [
      'k0: This is the deeper problem with procedure. A rule can treat everyone the same and still fall harder on some.',
      'j1: Office hours only during the workday. Notices only in English. A form that needs a printer.',
      'k2: None of those names anyone. Each of them sorts people.']),
   ],
   activities=[('accordion', 'Rules worth a second look', [('In person only', 'Who cannot travel, and what is the step really confirming?'),
       ('Business hours only', 'Who cannot leave work, school or care duties during those hours?'),
       ('Online only', 'Who lacks a device, a connection or a form that works with assistive technology?'),
       ('English only', 'Who needs an interpreter or a translated notice to understand their rights?')]),
       ('sorting', 'Requirement or route?', 'Sort each one. A requirement is what the program truly needs. A route is one way of getting it.', ['Requirement', 'Route'], [
       ('Confirm the applicant\'s identity.', 0), ('Sign in the office on a weekday.', 1), ('Provide proof of income.', 0),
       ('Upload a scanned copy.', 1), ('Give notice of a decision in a way the person can understand.', 0), ('Mail one English letter.', 1)],
       'Requirements often must hold. Routes can often change, with the right approval.')],
   remember=['Ask what the step is for.', 'A requirement and its route are different things.', 'The same rule can weigh differently on different people.'],
   use=('What you might notice', 'Pick one step in a process you know and write down what it is for.')),
  dict(title='Two edges for equity', minutes=5, actors=((7, 'Community liaison'), (8, 'Management analyst')),
   scenes=[
    ('Where rules protect', ['Rubrics limit impressions', 'Rights are built into steps', 'Everyone gets the floor'], [
      'j0: Make the case for the rulebook as an equity tool.',
      'k0: Gladly. Where there is wide discretion, unexamined assumptions have room to work.',
      'k1: A scoring rubric for hiring, used the same way for every candidate, narrows that room.',
      'k2: And accessibility and language access hold best when they are steps in the process, not acts of goodwill.']),
    ('The slow repair', ['A barrier is reported', 'The fix needs many approvals', 'People keep hitting it meanwhile'], [
      'a0: I reported in March that the online application will not work with a screen reader.',
      'b1: The change request is in review. It needs three sign-offs and the next meeting is in six weeks.',
      'a1: People are being turned away by it now.',
      'b2: Then we ask for an interim way to apply today, and keep the permanent fix moving.']),
    ('Where rules harm', ['Old assumptions get locked in', 'Rigid steps deny what people need', 'Fixes move slowly'], [
      'k0: Three things to watch. First, a rule carries the assumptions of whoever wrote it, sometimes decades ago.',
      'k1: Second, strict sameness can deny someone exactly the adjustment that would let them take part.',
      'j2: And third, the process for changing a rule can be so slow that the barrier outlives the complaint.',
      'k2: The analyst had a good answer. An interim route today, and the permanent fix on a date.']),
   ],
   activities=[('tabs', 'Helps or harms', [('Limits bias', 'Standard rubrics and steps leave less room for impressions.'), ('Carries out rights', 'Accessibility and language access become routine when they are written into the process.'),
       ('Locks in the past', 'A rule can preserve assumptions that no longer fit the people served.'), ('Slows repair', 'Layers of approval can keep a known barrier in place for months.')])],
   checks=[('check', 'A known barrier is waiting on a slow approval process. What is a sound response?', ['Ask for an interim way to serve people now while the fix proceeds.', 'Wait quietly for the approvals.', 'Ignore the procedure entirely.'], 0,
       'An interim route keeps people served while the permanent change follows its process.', 'Look for the answer that serves people now and still fixes the rule.')],
   remember=['Write fairness into the steps.', 'Review old rules for who they shut out.', 'Ask for an interim route while a fix is pending.'],
   use=('What it means for equity', 'Use the style page to find one rule near you that deserves a review.')),
  dict(title='Rules with room', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   scenes=[
    ('Floors and room', ['Some rules are floors', 'Some steps can flex', 'Say which is which'], [
      'j0: How do I keep the protection without the rigidity?',
      'k0: Mark the floors. The things required by law or rights that do not bend.',
      'k1: Then say where staff have room to adjust, and how to record it.',
      'k2: People are far more willing to use judgment when they know it is permitted.']),
    ('In person, revisited', ['The purpose is stated', 'Another route is approved', 'The form gets fixed'], [
      'a0: I checked on the signature. The requirement is confirming identity. A witnessed video call is permitted as an accommodation.',
      'b1: I will set it up and note how we confirmed it.',
      'a1: I have also asked for the form to say that, so the next person does not have to ask.',
      'b2: That is the part I was hoping for.']),
    ('Wherever you sit', ['Ask what the rule is for', 'Record the barrier', 'Send it to who can change it'], [
      'k0: You do not need to own the rule to improve it.',
      'j1: Ask what it is for. Write down who it stopped and how.',
      'k2: Then send that to the person or area that can change it. And where a disability is involved, the accommodation process exists so the person does not have to wait for a rule change.']),
   ],
   activities=[('process', 'When a rule blocks someone', 'Step through these.', [
       ('Find the purpose', 'What is this step meant to make sure of?'), ('Check the floor', 'Is this required by law or rights, or is it one way of doing it?'),
       ('Find the authority', 'Who can approve another route, and is this an accommodation?'), ('Fix it for the next person', 'Report the barrier so the rule itself can be reviewed.')])],
   checks=[('check', 'A step blocks someone with a disability. What should happen first?', ['Find what the step is for and whether another route can meet it.', 'Tell the person the rule cannot change.', 'Skip the requirement without approval.'], 0,
       'Purpose first. The requirement may hold while the route changes, through the proper process.', 'Look for the answer that keeps the requirement and questions the route.')],
   remember=['Mark what must hold and what can flex.', 'Fix the rule for the next person.', 'Accommodation has its own process.'],
   use=('What to try', 'Take one rule through the four steps.')),
  dict(title='Your next step and knowledge check', minutes=4,
   scenes=[
    ('What we have seen', ['Rules that protect', 'Rules that miss the person', 'Rules with room'], [
      'k0: We started with a rule that refused a favor, and protected a stranger.',
      'j1: Then a rule that could not see a person on a ventilator.',
      'k2: The same kind of rule, doing opposite things.']),
    ('One small step', ['Pick one step', 'Ask what it is for', 'Keep it yours'], [
      'j0: I am going to pick one step I enforce and ask what it is for.',
      'k1: If it is a route and not a requirement, find out who could approve another one.',
      'k2: Your next step can stay private.']),
    ('Check your understanding', ['Five questions follow', 'Each one explains its answer', 'There is no score'], [
      'j0: Five questions are under this video.',
      'k1: Each one explains why an answer fits.',
      'k2: There is no score. Use them to test your own thinking.']),
   ],
   checks=[
    ('check', 'What does procedural leadership protect against?', ['Favoritism and inconsistent treatment.', 'All mistakes.', 'The need for judgment.'], 0, 'Shared written rules guard against favoritism.', 'Think about what a shared rule replaces.'),
    ('check', 'A rule treats everyone the same. Is it therefore fair?', ['Not necessarily. The same step can weigh differently on different people.', 'Yes, always.', 'Only if it is old.'], 0, 'Neutral wording can still have unequal effects.', 'Consider who cannot meet the step.'),
    ('check', 'What is the difference between a requirement and a route?', ['The requirement is what is needed. The route is one way to provide it.', 'They are the same.', 'The route is the law.'], 0, 'Requirements often hold while routes can change.', 'Separate what is needed from how it is collected.'),
    ('check', 'How can procedure support equity?', ['By writing access and fair criteria into routine steps.', 'By removing all discretion everywhere.', 'By slowing change.'], 0, 'Fairness written into steps does not depend on goodwill.', 'Look for fairness made routine.'),
    ('check', 'You see a rule shutting someone out. What is a good step?', ['Record what happened and send it to who can change the rule.', 'Change the rule yourself.', 'Say nothing.'], 0, 'A clear record sent to the right place is how rules improve.', 'Look for a step within your role that leads to a fix.'),
   ],
   note=('You have finished this course.', 'Keep one question close: what is this rule for, and is it doing that for this person?'),
   use=('What next', 'Return to the style page for the guardrails, and choose the one step that fits your role.')),
 ])
