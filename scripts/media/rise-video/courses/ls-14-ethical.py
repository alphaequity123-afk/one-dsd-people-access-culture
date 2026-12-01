course(
 slug='ethical', short='Ethical leadership', title='Ethical leadership and equity',
 cover='/images/covers/generated/ls-14-ethical.jpg', cover_alt='A man in a blazer listens as an older woman in the seated audience speaks into a microphone at a community meeting in a library.',
 summary='How clear values applied to everyone build trust, why treating everyone identically is not always fair, and how to hear hard feedback without taking it as an accusation.',
 place="On the curriculum's scale, this style is a strong foundation, used with care. It gives fairness a backbone, and it needs to look at results as well as intentions.",
 outcomes=['Describe ethical leadership in plain terms.', 'Explain why consistent accountability protects people with the least power.',
           'Tell identical treatment apart from fair treatment.', 'Respond to feedback about impact without defending your intent.'],
 lessons=[
  dict(title='The same rules for everyone', minutes=4, actors=((5, 'Supervisor'), (6, 'Case manager')),
   decide=('Your top performer makes a belittling remark about a colleague in a meeting. You lead the team.', 'What does integrity require?', [
     ('Let it pass. They carry the team.', 'The team just learned that the rules depend on how valuable you are.'),
     ('Address it as you would with anyone, promptly and privately, and make the standard clear.', 'Yes. Applying the standard to your strongest person is what makes it a standard.', True),
     ('Mention respect to the whole team in general terms.', 'Everyone knows who it was about. The general reminder tells them you would not say it directly.')]),
   scenes=[
    ('Values you can see', ['Decisions follow stated principles', 'Especially when it costs something', 'The same for everyone'], [
      'j0: Every leader thinks they are ethical. What makes this a style?',
      'k0: That the principles are stated, and they decide things, including when it is inconvenient.',
      'j1: Honesty, fairness, accountability.',
      'k2: And applied the same way to the favorite and to the newcomer. That last part is the hard part.']),
    ('The exception', ['A strong performer crosses a line', 'A colleague wonders what will happen', 'The standard holds'], [
      'b0: I heard what happened in the unit meeting. Is anything going to be done? He is your best closer.',
      'a0: Yes. I spoke with him yesterday. The comment was not acceptable, and I told him so.',
      'b1: I honestly did not expect that.',
      'a1: If the standard only applies to people we can afford to lose, it is not a standard.',
      'b2: Then I believe it applies to me too.']),
    ('What the team learned', ['The rule is real', 'Reporting is worth it', 'Trust has a basis'], [
      'k0: Listen to the case manager\'s last line. Then I believe it applies to me too.',
      'j1: Meaning it protects them too.',
      'k1: That is what consistent accountability buys. People will report a problem if they have seen that it leads somewhere.',
      'k2: And that matters most to people with the least standing, who have the most to lose by speaking.']),
   ],
   activities=[('flashcards', 'Four working principles', [('Honesty', 'Say what is true, including what is unwelcome.'), ('Fairness', 'Apply standards to everyone, including the valued.'),
       ('Accountability', 'Own decisions and their results.'), ('Stewardship', 'Treat public trust and resources as held for others.')])],
   checks=[('check', 'What makes a standard real?', ['It is applied to everyone, including high performers.', 'It is written down.', 'It is announced often.'], 0,
       'Consistency is what turns a statement into a standard.', 'Think about the hardest person to apply it to.')],
   remember=['A standard applies to the valued too.', 'Consistency protects people with less power.', 'The scale describes styles and choices, never people.'],
   use=('What it looks like', 'Read the patterns on the style page and recall a time a rule was applied to someone powerful.')),
  dict(title='Same is not always fair', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('A colleague who is blind asks for documents a day early so their screen reader can process them. Someone says, "That is not fair to everyone else."', 'How do you answer?', [
     ('"You are right. Everyone gets them at the same time."', 'Identical, and it leaves one person unable to take part. That is sameness, not fairness.'),
     ('"Fair means everyone can take part. This is what makes that possible. In fact, let us send them early to all."', 'Yes. The aim is equal ability to participate. Often the adjustment helps everyone.', True),
     ('"Let us not make an issue of it."', 'It avoids the principle. The question deserves a clear answer.')]),
   scenes=[
    ('"I treat everyone the same"', ['It sounds like fairness', 'People do not start from the same place', 'Identical can exclude'], [
      'k0: Here is a sentence good people say with pride. I treat everyone exactly the same.',
      'j1: I have said it. I meant it as a promise.',
      'k2: I know. The difficulty is that identical treatment only produces fair results when people face identical conditions.']),
    ('One rule for all', ['A strict equal rule', 'A real difference in need', 'Fairness is questioned'], [
      'a0: I give everyone the same deadline and the same format. No exceptions. That is how I stay fair.',
      'b1: One of our team reads with a screen reader. The scanned packet takes them three times as long.',
      'a1: If I change it for one person, others will ask why.',
      'b2: Then we can tell them why. Or send a readable version to everyone.']),
    ('Where the principle points', ['The aim is equal chance to do the work', 'Sameness is one tool', 'Sometimes it is the wrong one'], [
      'j0: The team lead is trying to be principled.',
      'k0: They are. I would ask what the principle is for.',
      'j1: So that nobody gets an unfair advantage.',
      'k1: Right. And the scanned packet gives everyone else an advantage they did not earn.',
      'k2: Fairness is about whether people can do the work on equal terms. Sameness is a method. It serves the principle most days, and sometimes it defeats it.']),
   ],
   activities=[('sorting', 'Identical or fair?', 'Sort each practice.', ['Identical treatment', 'Fair access'], [
       ('The same printed handout for all.', 0), ('Materials in a format each person can read.', 1), ('One meeting time, no alternatives.', 0),
       ('The same deadline, with adjustments through the accommodation process.', 1), ('"No exceptions, ever."', 0), ('The same standard of work, reached by a workable route.', 1)],
       'The standard can be the same for all while the route to it differs.')],
   checks=[('check', 'When does identical treatment produce a fair result?', ['Only when people face the same conditions.', 'Always.', 'Never.'], 0,
       'Sameness is fair when circumstances are the same. Otherwise it can exclude.', 'Think about who cannot use the identical thing.')],
   remember=['Ask what the principle is for.', 'Same standard, workable route.', 'An adjustment often helps everyone.'],
   use=('What you might notice', 'Find one "same for everyone" practice and ask who cannot use it.')),
  dict(title='Intent and impact', minutes=5, actors=((7, 'Community liaison'), (8, 'Management analyst')),
   decide=('Someone tells you a policy you championed is shutting out families who do not read English. You designed it carefully and meant well.', 'What is the most useful first response?', [
     ('"That was never my intention."', 'True, and beside the point. They are describing what happened, not what you meant.'),
     ('"Thank you. Show me what you are seeing."', 'Yes. Treat it as information about the policy. Your character is not what is being reviewed.', True),
     ('"We followed every rule in designing it."', 'Probably so. A rule-following process can still produce an unfair result.')]),
   scenes=[
    ('Why it helps', ['Equity as an obligation', 'No protected favorites', 'Safe reporting'], [
      'j0: Why does this help equity?',
      'k0: When budgets tighten, a team that treats fairness as a duty keeps it. One that treats it as an image drops it.',
      'k1: Nobody is too valuable to be held to the standard.',
      'k2: And people who report a problem are protected, which is the only way problems get reported.']),
    ('That was not my intent', ['A fair-minded leader', 'A result they did not see', 'A defensive first reaction'], [
      'a0: I told the manager the new sign-in rule is turning away people without a photo ID. Mostly elders from our community.',
      'b1: How did that go?',
      'a1: They said, I would never discriminate against anyone. Then the meeting ended.',
      'b2: So the conversation became about the manager, not about the elders.']),
    ('Why good people get defensive', ['Caring about fairness raises the stakes', 'Impact feels like accusation', 'It is information'], [
      'k0: This is the blind spot of people who care most about being fair.',
      'j1: Being told your decision harmed someone feels like being called a bad person.',
      'k1: So the response defends the person, and the harm goes unexamined.',
      'k2: The discipline is to separate the two. I can be a decent person and my policy can still have an unfair effect. Both are true, and only one of them needs fixing.']),
   ],
   activities=[('tabs', 'Helps, and what to watch', [('A duty, not an image', 'Fairness holds when it is inconvenient.'), ('No favorites', 'Accountability applies to everyone.'),
       ('Sameness as fairness', 'Identical treatment can be mistaken for equity.'), ('Defensiveness', 'Feedback about impact can be heard as an attack on character.')])],
   checks=[('check', 'A leader responds to impact feedback with "I would never discriminate." What happens?', ['The conversation moves to the leader, and the effect goes unexamined.', 'The problem is solved.', 'Trust increases.'], 0,
       'Defending intent ends the inquiry into impact.', 'Notice who the conversation is now about.')],
   remember=['Intent and impact are separate.', 'Feedback about impact is information.', '"Show me what you are seeing."'],
   use=('What it means for equity', 'Use the style page to think of one decision whose effects you have not checked.')),
  dict(title='Ethics that looks at results', minutes=5, actors=((1, 'Team lead'), (2, 'Program specialist')),
   decide=('Two good values collide: treating everyone consistently, and meeting one person\'s real need.', 'What question helps most?', [
     ('"What does the rule say?"', 'Start there. If the rule is the problem, it will not settle it.'),
     ('"Who bears the heaviest burden of each option, and can we lighten it within what is required?"', 'Yes. Looking at who carries the cost brings the principle back to people.', True),
     ('"What would cause the least complaint?"', 'That measures noise, not fairness. The people most affected are often the quietest.')]),
   scenes=[
    ('Three habits', ['Check the result, not only the rule', 'Hear impact as information', 'Ask who bears the burden'], [
      'j0: What does this look like done well?',
      'k0: Check what your fair-looking decisions actually produce.',
      'k1: When someone tells you about an unfair effect, thank them and look.',
      'k2: And when values collide, ask who carries the heaviest burden.']),
    ('One rule for all, revisited', ['The principle is restated', 'The format changes for everyone', 'The standard stays'], [
      'a0: I have been thinking about what fair means. I want everyone able to do the work on equal terms.',
      'b1: So the scanned packets?',
      'a1: Gone. Everything goes out as readable text, to everyone, two days ahead. The deadline and the standard do not change.',
      'b2: That is the same rule for everyone. It just works for everyone now.']),
    ('Wherever you sit', ['Describe the effect, not the person', 'Ask what the rule is for', 'Use formal routes when needed'], [
      'k0: If you need to raise an unfair effect, describe what is happening to people. Leave motives out.',
      'j1: It is easier to hear, and it is what you actually know.',
      'k2: And where it may involve discrimination or retaliation, the formal route is there. You do not have to persuade anyone first.']),
   ],
   activities=[('process', 'When values collide', 'Walk through these.', [
       ('Name the values', 'Which principles are in tension?'), ('Find who bears the burden', 'Who pays most under each option?'),
       ('Look for the route', 'Can the standard hold while the method changes?'), ('Explain the decision', 'Say what you chose and why.')])],
   checks=[('check', 'What is the best way to raise an unfair effect with a fair-minded leader?', ['Describe the effect on people, without assigning motives.', 'Question their character.', 'Say nothing.'], 0,
       'Effects are what you know, and they are easier to hear.', 'Think about what you can actually show.')],
   remember=['Check results, not only rules.', 'Describe effects, not motives.', 'Who bears the burden?'],
   use=('What to try', 'Use the four steps on one decision where two values pull apart.')),
  dict(title='Your next step and knowledge check', minutes=4,
   scenes=[
    ('What we have seen', ['A standard applied to a top performer', 'A "same for all" rule that excluded', 'Intent defended while impact waited'], [
      'k0: We started with a supervisor who held their best closer to the standard.',
      'j1: Then a leader so committed to sameness that one person could not do the work.',
      'k2: Integrity is the foundation. It is complete when it also looks at results.']),
    ('One small step', ['Check one result', 'Or practice one sentence', 'Keep it yours'], [
      'j0: I am going to practice saying, show me what you are seeing, before I explain myself.',
      'k1: Or pick one even-handed rule and check who it works for.',
      'k2: Your next step can stay private.']),
    ('Check your understanding', ['Five questions follow', 'Each one explains its answer', 'There is no score'], [
      'j0: Five questions are under this video.',
      'k1: Each one explains why an answer fits.',
      'k2: There is no score. Use them to test your own thinking.']),
   ],
   checks=[
    ('check', 'What defines ethical leadership?', ['Clear principles applied consistently, even when costly.', 'Being liked.', 'Avoiding decisions.'], 0, 'Stated values that actually decide things.', 'Think about what guides the hard calls.'),
    ('check', 'Why does consistent accountability matter for equity?', ['It shows people with less power that reporting leads somewhere.', 'It speeds meetings.', 'It reduces paperwork.'], 0, 'People report when they have seen it matter.', 'Consider who has most to lose by speaking.'),
    ('check', 'What is the limit of "I treat everyone the same"?', ['Identical treatment can exclude people in different circumstances.', 'It is always unfair.', 'It is illegal.'], 0, 'Sameness is fair only when conditions are the same.', 'Think about who cannot use the identical thing.'),
    ('check', 'What is the difference between intent and impact?', ['Intent is what you meant. Impact is what happened to people.', 'They are the same.', 'Impact does not matter if intent was good.'], 0, 'Good intent does not undo an unfair effect.', 'Separate meaning from result.'),
    ('check', 'What is a strong first response to impact feedback?', ['"Thank you. Show me what you are seeing."', '"I meant well."', '"That is not possible."'], 0, 'It treats the feedback as information.', 'Look for curiosity over defense.'),
   ],
   note=('You have finished this course.', 'Keep one question close: this is fair in principle. Is it fair in its results?'),
   use=('What next', 'Return to the style page for the guardrails, and choose the one step that fits your role.')),
 ])
