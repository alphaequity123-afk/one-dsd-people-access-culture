"""Writes the seven video discussions for Equity vs. Equality (dc-s3-equity-vs-equality-1..7)."""
import json
from pathlib import Path

COURSE = 'dc-s3-equity-vs-equality'
HOSTS = ["kelly", "john"]  # keys only; hosts.py assigns the cast per lesson
NAMES = {1: 'Brian', 2: 'LaToya', 3: 'Kelly', 4: 'John', 5: 'Susan', 6: 'Robert', 7: 'Takoda', 8: 'Noor'}


def lesson(number, title, actors, scenes):
    speakers = {'kelly': {'cast': 3, 'label': 'Kelly'}, 'john': {'cast': 4, 'label': 'John'}}
    speakers.update({key: {'cast': cast, 'label': label} for key, (cast, label) in actors.items()})
    spec = {'course': COURSE, 'lesson': f'{COURSE}-{number}', 'title': title, 'speakers': speakers,
            'scenes': [{'heading': h, 'pair': pair, 'points': points, 'lines': [list(line) for line in lines]}
                       for h, pair, points, lines in scenes]}
    (Path(__file__).parent / f'{COURSE}-{number}.json').write_text(json.dumps(spec, indent=1), encoding='utf8')


lesson(1, 'Equality and equity are partners, not opposites', {'spec': (2, 'Program specialist'), 'case': (6, 'Case manager')}, [
    ('The same link for everyone', HOSTS, ['One form, one link, one deadline', 'It feels fair', 'Sent is not the same as usable'], [
        ('john', 0, 'I want to defend something. If my team sends everyone the same form and the same deadline, I call that fair.'),
        ('kelly', 1, 'It is a decent start. Nobody got a head start and nobody got a different story.'),
        ('john', 1, 'But you have a face on.'),
        ('kelly', 2, 'Because I want to know what happened after they clicked. Could they read it? Could a screen reader get through it? Your send button cannot tell us.')]),
    ('Your team\'s online form', ['spec', 'case'], ['Everyone got the same thing', 'Nobody checked whether it works', 'Two different claims'], [
        ('spec', 0, 'Everyone got the same link and the same deadline. That is equal, is it not?'),
        ('case', 1, 'Equal to send, maybe. I am not sure everyone could open it, read it or finish it.'),
        ('spec', 2, 'So we know what we did. We do not know what they could do.')]),
    ('Two questions, working together', HOSTS, ['Is it the same for everyone?', 'Can everyone actually use it?', 'You need both answers'], [
        ('kelly', 0, 'That is the whole thing in two questions. The first is equality. Same standard, same honest explanation.'),
        ('kelly', 1, 'The second is equity. Can people actually reach it, and is what stops them part of the requirement or just part of the route?'),
        ('john', 2, 'So equity is not throwing the rules out.'),
        ('kelly', 2, 'Not at all. Drop equality and people get different answers depending on who picks up the phone. Drop equity and the rule is fair on paper only.')]),
    ('Ask, do not assume', HOSTS, ['A label is not a need', 'Ask about the task', 'Let people keep their choice'], [
        ('john', 0, 'Could I save time by guessing? Older adults probably want paper.'),
        ('kelly', 0, 'Some do. Some would be insulted. A group tells you where you might look, never what one person needs.'),
        ('john', 1, 'So I ask what got in the way.'),
        ('kelly', 2, 'And you let them say what would help. Removing one barrier someone has named does more than three you imagined.')]),
])

lesson(2, 'Separate the requirement from the route', {'case': (7, 'Case manager'), 'spec': (8, 'Program specialist')}, [
    ('Two things that look like one', HOSTS, ['The requirement: what is truly needed', 'The route: how we ask for it', 'Mixed together, nothing seems fixable'], [
        ('kelly', 0, 'A lot of stuck conversations come from treating two different things as one rule.'),
        ('john', 0, 'Which two?'),
        ('kelly', 0, 'What the program needs in order to decide, and the way we happen to collect it.'),
        ('john', 1, 'An address and a document on one side. And on the other side, a button for uploading it.'),
        ('kelly', 2, 'Exactly. One may be fixed in law or policy. The other might just be how somebody built the page.')]),
    ('Stuck at the upload', ['case', 'spec'], ['The document is in hand', 'The button will not work', 'Two quick answers, both wrong'], [
        ('case', 0, 'They have the document right here. The upload button just will not work for them.'),
        ('spec', 2, 'Then we either deny it today or waive everything. Which is faster?'),
        ('case', 1, 'Neither one fixes the button. Is there another permitted way to send the same document?')]),
    ('Why both shortcuts fail', HOSTS, ['Denying punishes the method', 'Waiving changes the decision', 'The barrier is still there'], [
        ('john', 0, 'I understand the pull. Both of those close the ticket.'),
        ('kelly', 0, 'One says a broken button means you did not qualify. That is not what happened.'),
        ('john', 1, 'Dropping every requirement could go further than our role allows.'),
        ('kelly', 2, 'Right. And the next person still meets the same button.')]),
    ('Walk the whole path', HOSTS, ['How did they hear about it?', 'Where does it go after sending?', 'Do they know it arrived?'], [
        ('kelly', 0, 'I like to walk it as if I had never seen it. How did I find out, and could I follow the instructions?'),
        ('kelly', 1, 'Then, once I send something, who gets it? A new route that drops it on the way is not a route.'),
        ('kelly', 2, 'And does anyone tell me it arrived?'),
        ('john', 2, 'Because otherwise I send it three times, or I give up.')]),
])

lesson(3, 'Ask about access, do not assume it', {'sup': (5, 'Supervisor'), 'lead': (1, 'Team lead')}, [
    ('Two people, two problems', HOSTS, ['People notice what reviews miss', 'One could not use the upload', 'One could not tell which documents'], [
        ('kelly', 0, 'People who use a process see things a staff review walks right past.'),
        ('john', 1, 'Say one person cannot move through the upload control.'),
        ('kelly', 2, 'And another says the instructions never explained which documents count. Same form, two separate problems.'),
        ('john', 2, 'Fix the button and the second person is still lost.')]),
    ('The follow-up question', ['sup', 'lead'], ['A concern is raised', 'Then comes a bigger ask', 'One person becomes a whole group'], [
        ('sup', 0, 'Thank you for telling us about the navigation problem.'),
        ('lead', 1, 'Could you also tell us what everyone with your disability needs?'),
        ('sup', 2, 'Let us not put that on them. What happened when you tried it, and what would have helped you?')]),
    ('What that question costs', HOSTS, ['Nobody speaks for a group', 'No diagnosis required', 'Ask about the task'], [
        ('john', 0, 'The team lead meant well. They wanted to fix it for more than one person.'),
        ('kelly', 0, 'I believe that. But it asks someone to represent people they have never met.'),
        ('john', 1, 'And to make their disability the topic.'),
        ('kelly', 2, 'When the topic is a form. Ask which step failed and what happened next. Nobody has to explain themselves to be taken seriously.')]),
    ('Close the loop', HOSTS, ['Say what you learned', 'Say what is still open', 'If nothing changes, say why'], [
        ('kelly', 0, 'Then go back to the person. Here is what we heard and what we will check.'),
        ('john', 1, 'And if we cannot change it?'),
        ('kelly', 2, 'Tell them that, and why. People can live with a no far better than with silence.')]),
])

lesson(4, 'Weigh changes against a shared purpose', {'mgr': (7, 'Program manager'), 'analyst': (8, 'Management analyst')}, [
    ('Resist the first fix', HOSTS, ['A different route is not automatically better', 'The old route is not automatically fine', 'Agree on the yardstick first'], [
        ('john', 0, 'Once I see a barrier, I want to fix it by lunch.'),
        ('kelly', 0, 'I love that instinct, and I would slow it by about ten minutes.'),
        ('john', 1, 'To do what?'),
        ('kelly', 2, 'Agree what a good answer has to do. Be usable, stay accurate, protect privacy, not bury staff, and be decided by the right person.')]),
    ('Problem solved?', ['mgr', 'analyst'], ['A new assisted route', 'Nothing checked yet', 'A promise ahead of the facts'], [
        ('mgr', 0, 'Let us offer assisted submission. Problem solved.'),
        ('analyst', 1, 'Have we checked appointment times, privacy and whether people would even choose it?'),
        ('mgr', 2, 'Not yet. Let us write it as a proposal, with those questions on it.')]),
    ('Who carries the new work?', HOSTS, ['Appointments and travel', 'Telling the story again', 'Staff handoffs'], [
        ('kelly', 0, 'Help can be heavy. An appointment means a time, a ride, and maybe explaining yourself all over again.'),
        ('john', 1, 'So we traded a broken button for half a day off work.'),
        ('kelly', 2, 'We might have. And a separate route nobody chose can start to feel like being set apart.')]),
    ('Recommend it honestly', HOSTS, ['The benefit and the burden', 'What is still uncertain', 'Who decides'], [
        ('john', 0, 'So what do I put in front of my director?'),
        ('kelly', 0, 'What it helps, and what it asks of people.'),
        ('kelly', 1, 'What you still do not know, and how you will test it.'),
        ('kelly', 2, 'And who has the authority to say yes. That is a recommendation someone can act on.')]),
])

lesson(5, 'Let the numbers raise good questions', {'analyst': (2, 'Management analyst'), 'mgr': (1, 'Program manager')}, [
    ('Same count, different story', HOSTS, ['30 of 40 is 75 percent', '30 of 60 is 50 percent', 'Practice figures, not a finding'], [
        ('kelly', 0, 'Two test groups each turn in thirty completed forms. Practice numbers, made up to show the idea.'),
        ('john', 0, 'Thirty and thirty. Sounds even.'),
        ('kelly', 1, 'Until you hear that one group had forty invitations and the other sixty.'),
        ('john', 2, 'Then the two reply rates are far apart. That is not even at all.')]),
    ('The team update', ['analyst', 'mgr'], ['A real difference', 'A jump to a conclusion', 'A stereotype in the making'], [
        ('analyst', 0, 'Seventy-five percent in one group, fifty in the other.'),
        ('mgr', 2, 'So the second group just does not care about the service?'),
        ('analyst', 1, 'The numbers cannot tell us that. They tell us to look at what happened on the way to finishing.')]),
    ('What the gap cannot say', HOSTS, ['Not why', 'Not whether groups compare', 'Not who was never invited'], [
        ('john', 0, 'Twenty-five points has to mean something.'),
        ('kelly', 0, 'It means look here. It does not say why.'),
        ('kelly', 1, 'Maybe one group had a shorter deadline. Then we are not comparing the same thing.'),
        ('kelly', 2, 'And everyone who never got an invitation is not in either number.')]),
    ('Say it well', HOSTS, ['Give the totals', 'Name the limits', 'End with a question about the process'], [
        ('john', 0, 'Give me the sentence for the meeting.'),
        ('kelly', 1, 'Completion was seventy-five percent in one group and fifty in the other. We do not know why yet.'),
        ('kelly', 2, 'Where in the process are people stopping? Then protect small groups while you look.')]),
])

lesson(6, 'Your equity question and next step', {'lead': (5, 'Team lead'), 'sup': (6, 'Supervisor')}, [
    ('Put it on one page', HOSTS, ['Purpose and what stays the same', 'The barrier and the evidence', 'An option, a next step, a person'], [
        ('kelly', 0, 'Here is where it comes together. A short note about one real task. What is it for, and what must stay the same?'),
        ('kelly', 1, 'Where might someone get stuck, how do you know, and what do you not know?'),
        ('kelly', 2, 'Then one option worth reviewing, and who takes the next step.'),
        ('john', 2, 'I can do that without anyone\'s records.'),
        ('kelly', 2, 'You can. Use the practice form, or public details that identify nobody.')]),
    ('Wrapping up', ['lead', 'sup'], ['A finished note', 'A tempting checkbox', 'Preparation is not compliance'], [
        ('lead', 0, 'Our note is done. Can we mark every access and equity duty complete?'),
        ('sup', 2, 'The note is good preparation. The formal reviews still have to happen.')]),
    ('Proud and honest', HOSTS, ['The note sharpens the question', 'Some actions need formal analysis', 'Finishing is not proof'], [
        ('john', 0, 'That feels a little deflating.'),
        ('kelly', 0, 'I would call it accurate. You arrive at the formal work knowing what to ask.'),
        ('john', 1, 'When is formal work required?'),
        ('kelly', 1, 'The policy calls for it on actions with long-term impact that go to leadership for approval.'),
        ('john', 2, 'And if we fix the button?'),
        ('kelly', 2, 'Test it, and look for what is still in the way. A fix is progress, not proof that results are now equal.')]),
])

lesson(7, 'Knowledge check', {}, [
    ('Two questions to keep', HOSTS, ['Is it the same for everyone?', 'Can everyone actually use it?', 'Five questions follow, no score'], [
        ('john', 0, 'If I forget everything else, what do I keep?'),
        ('kelly', 0, 'Is it the same for everyone?'),
        ('kelly', 1, 'And can everyone actually use it?'),
        ('john', 2, 'There are five questions under this video. No score.'),
        ('kelly', 2, 'Each one shows why an answer fits. Take them as often as you like, and bring your note to your next team conversation.')]),
])

print('seven scripts written')
