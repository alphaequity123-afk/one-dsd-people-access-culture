course(
 slug='adaptive-situational', short='Adaptive and situational leadership', title='Adaptive and situational leadership and equity',
 cover='cn-navigating-disability-services-with-a-family', cover_alt='Three colleagues standing together, ready to talk.',
 summary='How matching your approach to the problem and the person supports fairness, and how a wrong read of "readiness" can hold someone back.',
 place="On the curriculum's scale, this style is a strong foundation, used with care. It fits support to the person, provided the reading of the person is sound.",
 outcomes=['Describe adaptive and situational leadership in plain terms.', 'Tell a problem with a known fix from one that needs people to learn and change.',
           'Notice when a judgment about readiness rests on assumption.', 'Ask for, or offer, the level of direction and support that fits.'],
 lessons=[
  dict(title='No single way', minutes=4, actors=((5, 'Supervisor'), (6, 'Case manager')),
   decide=('Two people on your team start the same new task. One has done it for years elsewhere. One has never seen it.', 'How do you support them?', [
     ('Exactly the same, to be fair.', 'It feels fair. One will be bored and the other lost. Equal treatment is not the same as fitting support.'),
     ('Ask each what they know and what they need, then fit the support.', 'Yes. Asking replaces guessing, and each gets what helps.', True),
     ('Closely direct both, to be safe.', 'Safe for you. It tells the experienced person their experience does not count.')]),
   scenes=[
    ('Fit, not formula', ['Different tasks need different leading', 'So do different people', 'The skill is reading the moment'], [
      'j0: After nine styles, I am ready for someone to tell me which one is right.',
      'k0: This style says none of them is, all the time. The work is choosing what fits this problem and this person, today.',
      'j1: So the same leader might direct on Monday and step back on Tuesday.',
      'k2: With the same person, even. Someone can be expert in one task and brand new at another.']),
    ('Two tasks, one person', ['Expert at assessments', 'New to the budget tool', 'Support changes with the task'], [
      'a0: Your assessments need nothing from me. Run them your way.',
      'b0: Thank you. The new budget tool is another story. I have never used it.',
      'a1: Then for that, I will sit with you the first two times and we will go step by step.',
      'b2: That is exactly the split I need.']),
    ('What made that work', ['The supervisor asked and listened', 'Support followed the task', 'Nobody was labeled'], [
      'k0: The case manager was not sorted into strong or weak.',
      'j1: They were trusted where they were skilled and guided where they were new.',
      'k1: And the supervisor did not guess. The case manager said what they needed.',
      'k2: That is the heart of it. It also takes real judgment, which is where it can go wrong.']),
   ],
   activities=[('flashcards', 'Matching support', [('New to the task', 'Clear steps and close guidance, with a plan to ease off.'), ('Learning it', 'Explanation, practice and encouragement.'),
       ('Capable but unsure', 'A sounding board and confidence, not instructions.'), ('Skilled and confident', 'Room to run, and a leader who stays available.')])],
   checks=[('check', 'What is the core idea of situational leadership?', ['Fit the approach to the task and the person\'s readiness for it.', 'Always direct closely.', 'Always step back.'], 0,
       'Readiness varies by task, so support should too.', 'Think about fit, not formula.')],
   remember=['Readiness belongs to a task, not a person.', 'Ask before you assume.', 'The scale describes styles and choices, never people.'],
   use=('What it looks like', 'Read the patterns on the style page and think of one task where you want more guidance and one where you want less.')),
  dict(title='Two kinds of problems', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('Staff keep skipping the interpreter step. A manager proposes a one-hour training to fix it.', 'What is the better first question?', [
     ('"When can we schedule it?"', 'Quick, and it assumes people do not know the step. They may know it and skip it for another reason.'),
     ('"Why is it being skipped? Is it knowledge, time, tools or belief?"', 'Yes. If the cause is workload or doubt, a training will not touch it.', True),
     ('"Who is skipping it?"', 'It heads toward blame before you understand the cause.')]),
   scenes=[
    ('Known fix, or new learning', ['Some problems have a known answer', 'Others need people to change', 'Mixing them up wastes effort'], [
      'k0: There is a second idea in this style that I use constantly. Some problems are technical. Someone knows the fix.',
      'j1: A broken link. A form that will not print.',
      'k1: Others are adaptive. No expert can hand you the answer, because people have to learn or change how they work.',
      'j2: And equity problems are usually which kind?',
      'k2: Usually both, tangled together.']),
    ('The training that changed nothing', ['A webinar was assigned', 'The practice stayed the same', 'The cause was elsewhere'], [
      'a0: Everyone took the interpreter training in May. The step is still being skipped.',
      'b1: People know the step. Booking an interpreter adds two days, and the review deadline did not move.',
      'a1: So it is not a knowledge problem.',
      'b2: It is a choice between the deadline and the interpreter. We set people up to choose the deadline.']),
    ('Sorting it out', ['Fix what can be fixed now', 'Work through what needs change', 'Do not confuse patience with delay'], [
      'j0: So what is technical there?',
      'k0: The deadline rule. Someone can change that this week.',
      'j1: And adaptive?',
      'k1: The habit of treating interpretation as optional. That takes conversation and time.',
      'k2: Here is the caution. Fix the technical part at once. Slow, patient learning is not an excuse to leave a barrier standing.']),
   ],
   activities=[('sorting', 'Technical or adaptive?', 'Sort each one.', ['Technical: a known fix', 'Adaptive: people need to change'], [
       ('The online form will not work with a screen reader.', 0), ('Staff assume families prefer a relative to interpret.', 1),
       ('A notice has the wrong phone number.', 0), ('A team avoids discussing a pattern in who gets denied.', 1),
       ('The deadline leaves no time to book an interpreter.', 0), ('Supervisors are uneasy giving direct feedback across difference.', 1)],
       'Fix technical barriers quickly. Give adaptive work time, honesty and support.')],
   checks=[('check', 'An accommodation is delayed while a team "works through culture change." What is wrong?', ['A technical fix is being held up by adaptive patience.', 'Nothing. Change takes time.', 'The person asked too soon.'], 0,
       'Access fixes that can be made now should not wait for attitudes to shift.', 'Separate what can be fixed today from what needs time.')],
   remember=['Ask why before choosing a fix.', 'Technical barriers: fix now.', 'Patience is for learning, not for access.'],
   use=('What you might notice', 'Take one stubborn problem and split it into its technical and adaptive parts.')),
  dict(title='Reading readiness fairly', minutes=5, actors=((7, 'Community liaison'), (8, 'Management analyst')),
   decide=('You feel a colleague "is not ready" to present to leadership. You cannot point to an example.', 'What does that tell you?', [
     ('Trust the feeling. Experience builds instinct.', 'Sometimes. A feeling with no example is also exactly what an unexamined assumption looks like from the inside.'),
     ('That I need evidence. I should look at what they have done and ask what support they would want.', 'Yes. If you cannot name the evidence, you do not yet have a judgment.', True),
     ('Give it to someone else and avoid the question.', 'It avoids discomfort and costs your colleague an opportunity for a reason nobody can state.')]),
   scenes=[
    ('Why it helps', ['Support fits the person', 'Equity is treated as real learning', 'Discomfort is paced'], [
      'j0: Why does this sit on the strong side of the scale?',
      'k0: Because giving each person what they need to succeed is close to what equity means.',
      'k2: And it treats change as learning that has to be led, not a memo to be sent.']),
    ('Not quite ready', ['An opportunity comes up', 'A colleague is passed over', 'The reason is vague'], [
      'a0: I asked to lead the community session. I was told I am not quite ready.',
      'b1: Did anyone say what ready would look like?',
      'a1: No. I have led eleven of these with partner groups.',
      'b2: Then the judgment is not about your record. I would ask, in writing, what it is based on.']),
    ('The risk in "readiness"', ['It is a judgment call', 'Assumptions can shape it', 'Evidence and asking correct it'], [
      'k0: Readiness is the hinge of this whole style, and it is a judgment.',
      'j1: So it can carry whatever the judge carries.',
      'k1: An accent, a communication style, a disability, a different path into the work. Any of these can be misread as not ready.',
      'k2: The correction is simple and demanding. Base it on what the person has done, and ask them what they need.']),
   ],
   activities=[('tabs', 'Helps, and what to watch', [('Fitted support', 'People get the direction and room that suits them.'), ('Real learning', 'Hard change is led with attention to pace.'),
       ('Biased readiness', 'A vague sense that someone is "not ready" can rest on assumption.'), ('Patience as delay', 'Urgent access fixes can be postponed in the name of gradual change.')])],
   checks=[('check', 'What makes a readiness judgment fair?', ['It rests on evidence of what the person has done, and on asking them.', 'It rests on first impressions.', 'It is never explained.'], 0,
       'Evidence and conversation keep the judgment honest.', 'Look for what can be shown and checked.')],
   remember=['"Not ready" needs a reason.', 'Say what ready looks like.', 'Ask people what they need.'],
   use=('What it means for equity', 'Use the style page to check one judgment about readiness against the evidence.')),
  dict(title='Adapting well', minutes=5, actors=((5, 'Supervisor'), (8, 'Management analyst')),
   decide=('You are about to switch from collaborative to directive because a deadline has moved up.', 'What keeps trust intact?', [
     ('Just start directing. People will understand.', 'Some will. Others will wonder what they did wrong.'),
     ('Say what changed, why you are being more direct, and when it will ease.', 'Yes. Naming the shift keeps it from feeling arbitrary or personal.', True),
     ('Keep collaborating and miss the deadline.', 'Consistent, and it fails the people waiting on the deadline.')]),
   scenes=[
    ('Three habits', ['Fix technical barriers now', 'Use evidence for readiness', 'Say why you are shifting'], [
      'j0: Give me the working rules.',
      'k0: Fix what can be fixed today.',
      'k1: Judge readiness on evidence, and ask.',
      'k2: And when you change your approach, say so. Otherwise people guess at the reason.']),
    ('Not quite ready, revisited', ['The standard is stated', 'The record is reviewed', 'The opportunity is given with support'], [
      'a0: I looked again at the community session. I could not name what you were missing.',
      'b1: I have led eleven sessions with partner groups.',
      'a1: I had not seen that list. You should lead it. What would help?',
      'b2: A run-through of the budget questions, since those are new to me.',
      'a2: Done. Thursday.']),
    ('Wherever you sit', ['Say what you need', 'Ask what ready means', 'Name the kind of problem'], [
      'k0: If you are the one being led, you can help your leader read you correctly.',
      'j1: Say where you want guidance and where you want room.',
      'k2: And if you are told you are not ready, ask what ready looks like and what would show it.']),
   ],
   activities=[('process', 'Before you choose an approach', 'Ask these in order.', [
       ('What kind of problem?', 'Is there a known fix, or do people need to learn and change?'), ('What does this person need for this task?', 'Ask them. Check their record.'),
       ('What can be fixed now?', 'Do not hold a technical fix for a slow conversation.'), ('Have I said why?', 'Explain your approach, especially when it changes.')])],
   checks=[('check', 'Why narrate a shift in approach?', ['So people know the reason and do not read it as personal.', 'To fill time.', 'It is not needed.'], 0,
       'Unexplained shifts invite the worst guess.', 'Think about how an unexplained change feels.')],
   remember=['Fix now what can be fixed now.', 'Evidence, then judgment.', 'Explain your shifts.'],
   use=('What to try', 'Tell one person what you need more of, or less of, on one task.')),
  dict(title='Your next step and knowledge check', minutes=4,
   scenes=[
    ('What we have seen', ['Support fitted to the task', 'A training that missed the cause', 'A readiness call with no evidence'], [
      'k0: We began with one person, expert at one task and new at another.',
      'j1: Then a training that could never have fixed a deadline problem.',
      'k2: And a colleague called not ready by someone who had not looked.']),
    ('One small step', ['Split one problem in two', 'Or ask what ready means', 'Keep it yours'], [
      'j0: I am going to take my most stubborn problem and ask which part I could fix this week.',
      'k1: Or ask, about yourself or someone else, what ready actually looks like.',
      'k2: Your next step can stay private.']),
    ('Check your understanding', ['Five questions follow', 'Each one explains its answer', 'There is no score'], [
      'j0: Five questions are under this video.',
      'k1: Each one explains why an answer fits.',
      'k2: There is no score. Use them to test your own thinking.']),
   ],
   checks=[
    ('check', 'What does this style reject?', ['A single leadership formula for every situation.', 'Any use of direction.', 'Any use of delegation.'], 0, 'It fits the approach to the moment.', 'Think fit, not formula.'),
    ('check', 'What is a technical problem?', ['One with a known fix someone can apply.', 'One that needs people to change beliefs.', 'Any hard problem.'], 0, 'Known fix, known owner.', 'Ask whether someone already knows the answer.'),
    ('check', 'What is the main equity risk in judging readiness?', ['Assumptions can pass as judgment.', 'It takes too long.', 'It is always wrong.'], 0, 'Evidence and asking are the correction.', 'Think about what a vague feeling may carry.'),
    ('check', 'When should an access barrier with a known fix be addressed?', ['Now, without waiting for culture change.', 'After a year of dialogue.', 'Only if someone complains twice.'], 0, 'Technical floors come first.', 'Separate fixing from learning.'),
    ('check', 'You are told you are "not ready." What is a fair question?', ['"What does ready look like, and what would show it?"', '"Who decided that?"', 'None.'], 0, 'It asks for a standard you can meet.', 'Look for the question that makes the path clear.'),
   ],
   note=('You have finished this course.', 'Keep one question close: what does this situation, and this person, actually need?'),
   use=('What next', 'Return to the style page for the guardrails, and choose the one step that fits your role.')),
 ])
