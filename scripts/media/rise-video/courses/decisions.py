"""The "What would you do?" decision for each lesson (lessons 1 to 4 of each course).

Tone rule (owner, 2026-11-28): calm, guiding and non-accusatory, and always direct and honest.
Each choice gets the real consequence in plain words, then the better move. Third item True marks the strongest choice.
"""
DECISIONS = {
 'ls-02-laissez-faire': [
  ('You asked your lead for a decision a week ago and have heard nothing. A deadline depends on it.', 'What is your next move?', [
   ('Wait a little longer. They are busy.', 'Understandable, and it leaves you carrying the risk. The deadline will not wait with you.'),
   ('Make the call yourself and say nothing.', 'It keeps work moving, but you now own a decision that was not yours to make, and nobody knows it was made.'),
   ('Ask again in writing: the decision needed, who is affected, and the date.', 'Yes. This makes it easy to answer and creates a record. If it still goes unanswered, you know to take it further.', True)]),
  ('Your team has no rule for who takes the hardest cases. A newer colleague keeps getting them.', 'What would help most?', [
   ('Stay out of it. It is not your assignment.', 'That is the safe choice, and it is how the pattern continues. Silence here works in favor of whoever has the most informal pull.'),
   ('Suggest the team agree on a simple, visible way to share hard cases.', 'Yes. A stated rule replaces informal influence, and it does not require accusing anyone.', True),
   ('Quietly take a few of the hard cases yourself.', 'Kind, and it helps this week. It also hides the problem, so nothing changes for the next new person.')]),
  ('A colleague\'s accommodation request has sat for two months. Their supervisor says, "these things take time."', 'What is the most useful thing to tell your colleague?', [
   ('"It will probably come through eventually."', 'It might. But waiting has already cost them two months, and nobody is pushing it.'),
   ('"There is a formal accommodation process. You can use it without waiting for your supervisor to act."', 'Yes. Access should not depend on one person getting around to it, and the formal route exists for exactly this.', True),
   ('"You should confront your supervisor."', 'It puts the whole burden on the person already waiting. A formal route is safer and more likely to work.')]),
  ('You lead a small team and realize you have been avoiding a decision because you are overloaded.', 'What is the honest next step?', [
   ('Tell the team it is their call and move on.', 'That hands them the problem without the authority or information to solve it. It will feel like being left alone.'),
   ('Say what is decided, what is theirs to decide, and when you will review it. Ask for help with your load.', 'Yes. That is delegation with support, and naming your overload is a strength, not a failing.', True),
   ('Keep putting it off until things calm down.', 'Things rarely calm down. Meanwhile people are guessing, and the people with the least inside knowledge guess at the highest cost.')]),
 ],
 'ls-03-directive': [
  ('The phones are down and people are arriving for appointments. You are the most senior person present.', 'What does the moment need?', [
   ('Gather everyone to discuss options.', 'On a normal day, good instinct. Right now it leaves people waiting while the confusion grows.'),
   ('Give clear instructions, say where exceptions go, and promise to explain later.', 'Yes. Clear direction is a kindness in an emergency, as long as there is a route for the case that does not fit.', True),
   ('Wait for someone above you to decide.', 'It avoids overstepping, but the people in the lobby pay for the delay.')]),
  ('You supervise an experienced worker and notice you still review every letter they send.', 'What is the fair question to ask yourself?', [
   ('"Has anything gone wrong lately?"', 'Useful, but it only looks backward. It does not tell you whether the checking is still needed.'),
   ('"Does this person still need this, or have I just not stopped?"', 'Yes. Direction should ease as skill is shown. If you cannot name the reason, the checking has become a habit.', True),
   ('"Would they tell me if they minded?"', 'Probably not. People rarely tell the person who controls their review that the oversight feels like distrust.')]),
  ('A new schedule has been announced. You know it removes the only time working families could attend.', 'What do you do with that knowledge?', [
   ('Nothing. It was decided above you.', 'That keeps you out of trouble, and the people who made the decision still do not know what you know.'),
   ('Describe the effect on families, in writing, to someone who can revisit it.', 'Yes. You are not challenging authority. You are supplying information the decision was missing.', True),
   ('Tell families to complain.', 'It shifts the work onto the people already shut out, and it is slower than telling the decision makers yourself.')]),
  ('You need a team to follow a fixed method that some of them dislike.', 'How do you say it?', [
   ('"This is how we do it. No discussion."', 'Clear, and it invites quiet resistance. People follow rules they understand far more reliably.'),
   ('"This part is required by law, and here is why. Tell me where it causes a problem."', 'Yes. Firm on the requirement, open about the effects. That is direction people can respect.', True),
   ('"Do whatever works for you."', 'It avoids the tension and drops a legal requirement. That is not kindness. It exposes the people served.')]),
 ],
 'ls-04-transactional': [
  ('Your supervisor gives you three written goals for the year and asks if they are clear.', 'What is worth asking now?', [
   ('Nothing. Clear goals are clear goals.', 'They may be. But now is the cheapest moment to find a problem, before you are judged on it.'),
   ('"How will each one be measured, and what happens to work that is not on this list?"', 'Yes. Knowing the measure and the blind spot in advance protects you and the people you serve.', True),
   ('"Can we skip the goals this year?"', 'Without stated expectations, your review depends on impressions. That is rarely the fairer deal.')]),
  ('A dashboard ranks staff by calls closed per hour. The colleague at the bottom takes most interpreter calls.', 'What does the ranking actually show?', [
   ('That your colleague is slow.', 'That is what the chart says. It is not what is happening. The measure cannot tell a slow worker from a longer call.'),
   ('That the measure penalizes the calls that take longer for good reason.', 'Yes. The number is accurate and the conclusion is wrong. The measure needs adjusting, not the person.', True),
   ('That interpreter calls should go to someone faster.', 'Speed is not the issue. Those calls take longer for everyone.')]),
  ('Your unit reports 100 percent completion of accessibility training. Documents are still going out inaccessible.', 'What is the honest reading?', [
   ('The training worked. The documents are a separate problem.', 'That protects the number. But if practice did not change, the training has not yet done its job.'),
   ('We measured attendance. We have not measured whether documents are accessible.', 'Yes. Say it plainly. Then measure the thing people actually experience.', True),
   ('Staff are ignoring what they learned.', 'Possibly, but blame comes too early. Check first whether they have the time, tools and templates to apply it.')]),
  ('You are asked to set a performance measure for your team.', 'What do you do before posting it?', [
   ('Post it and adjust if there are complaints.', 'Fast, and the people harmed by a bad measure are often the least likely to complain.'),
   ('Test it: who would score worse for serving someone well? Then ask the team.', 'Yes. Ten minutes of testing can prevent a year of the wrong incentive.', True),
   ('Copy the measure another unit uses.', 'It saves time and imports their blind spots along with it.')]),
 ],
 'ls-05-procedural': [
  ('A well-connected person asks you to move their relative\'s application ahead of others.', 'What do you do?', [
   ('Move it. It is one small favor.', 'It feels small. Someone else in that line, with no one to call, just got pushed back.'),
   ('Follow the stated order, and explain that documented emergencies are handled the same way for everyone.', 'Yes. The rule is doing its job: protecting people who have no connections.', True),
   ('Refuse and say nothing more.', 'Correct on the rule. Explaining the emergency route is more helpful and just as fair.')]),
  ('A form requires a signature in person. An applicant cannot travel because of a disability.', 'What is the right first question?', [
   ('"Can someone bring them in anyway?"', 'It keeps the rule intact by moving the burden onto the applicant.'),
   ('"What is this step meant to confirm, and is there an approved way to confirm it otherwise?"', 'Yes. The requirement may hold while the route changes. That is an accommodation question, with its own process.', True),
   ('"Can we just skip it?"', 'Well meant, but skipping a requirement without approval can put the application itself at risk.')]),
  ('You reported an inaccessible online form three months ago. The fix is "in review."', 'What do you ask for now?', [
   ('Nothing more. It is in the process.', 'The process is running, and people are still being turned away every week it runs.'),
   ('An interim way for people to apply today, and a date for the permanent fix.', 'Yes. Both. Serving people now does not have to wait for the rule change.', True),
   ('Permission to bypass the form for everyone.', 'It overshoots. An approved interim route solves the access problem without discarding what the form protects.')]),
  ('You own a procedure that staff say is too rigid.', 'What is the most useful change?', [
   ('Remove the procedure.', 'It ends the complaints and removes the protection against favoritism along with them.'),
   ('State which parts are required and where staff may adjust, and how to record it.', 'Yes. People use judgment well when they know where it is permitted.', True),
   ('Tell staff to use common sense.', 'Without limits, common sense varies by person, and that is how unequal treatment returns.')]),
 ],
 'ls-06-charismatic': [
  ('A leader gives a moving speech promising to fix a long-standing problem. The room is energized.', 'What is the most useful response in that moment?', [
   ('Enjoy it. Do not spoil the mood.', 'The feeling is real and worth having. On its own it will not change anything by next month.'),
   ('Ask, with goodwill, who will own it and when people will hear back.', 'Yes. That question helps a sincere leader keep their word.', True),
   ('Assume it is just talk.', 'Cynicism is safe and it guarantees nothing changes. Give the promise a chance to become a plan.')]),
  ('Six months after a public promise, nothing has changed and community members are asking you about it.', 'What do you tell them?', [
   ('"It is coming soon."', 'It buys time and spends your credibility. If you do not know that, do not say it.'),
   ('"I do not have a date. I have asked in writing who owns it, and I will tell you what I learn."', 'Yes. Honest, and it shows you are acting. People can work with the truth.', True),
   ('"Leadership never follows through."', 'It may feel true today. It also closes the door on the follow-up that could still get it done.')]),
  ('You are helping choose a team lead. One candidate is polished and outgoing. The other is quiet with a strong record.', 'How do you keep the choice fair?', [
   ('Go with the one people would enjoy following.', 'Charm is pleasant to work with and it is not evidence of results. This is how capable people get passed over.'),
   ('Compare both against written criteria based on what the role must deliver.', 'Yes. Criteria put the record ahead of the impression.', True),
   ('Pick the quiet one to make a point.', 'That is another impression in place of evidence. Use the criteria for both.')]),
  ('You are about to announce an equity commitment to your whole division.', 'What must be ready before you speak?', [
   ('A strong story.', 'It helps people listen. It does not help them a month later.'),
   ('An owner, a first date, and when you will report back, including if you miss.', 'Yes. That is what makes the promise checkable, and what protects trust.', True),
   ('Nothing. The details can follow.', 'They often do not. A promise without a plan costs more trust than silence would have.')]),
 ],
 'ls-07-participative': [
  ('You have drafted a new process and must decide by Friday.', 'When do you ask your team?', [
   ('After it is final, to explain it.', 'That is informing, not asking. Any problem they see arrives too late to fix cheaply.'),
   ('Now, with a clear question about what the draft gets wrong.', 'Yes. Early, specific and honest about the deadline. That is input that can still change something.', True),
   ('Not at all. It will only slow things down.', 'It will be faster this week. The problems your team could have named will surface after launch, at a higher cost.')]),
  ('You ask, "Any concerns?" and the room is silent.', 'What does the silence tell you?', [
   ('Everyone agrees.', 'It may. It may also mean people need time, or will not disagree in front of you. You cannot tell from silence.'),
   ('Very little. I should offer another way to respond.', 'Yes. Follow up in writing or one to one. Quiet is not consent.', True),
   ('People are not engaged.', 'That reads a format problem as an attitude problem. Change the format before judging the people.')]),
  ('Your group is about to vote on whether to pay for an interpreter a member has requested.', 'What do you say?', [
   ('"Let us see what the group wants."', 'It sounds democratic. It lets people who do not need the interpreter decide whether a colleague can take part.'),
   ('"Access is not up for a vote. We can discuss how to provide it."', 'Yes. Direct, and correct. The floor comes first.', True),
   ('"Maybe ask them to manage without, this once."', 'That puts the cost on the one person with the least power in the room.')]),
  ('You asked for input, received ten suggestions and can use three.', 'What do you owe the people who replied?', [
   ('Nothing. The decision speaks for itself.', 'It does not. People who hear nothing conclude the asking was for show, and answer less next time.'),
   ('What you decided, which ideas you used, and why the others did not fit.', 'Yes. An honest no, with a reason, keeps people willing to contribute.', True),
   ('A general thank-you.', 'Polite, and it leaves seven people wondering whether anyone read what they wrote.')]),
 ],
}
