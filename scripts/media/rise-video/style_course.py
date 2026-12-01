"""Turns one compact leadership-style course file into the Rise course page data and its video scripts.

A course file (courses/<name>.py) calls course(...). Running

    python scripts/media/rise-video/style_course.py ls-02-laissez-faire

writes lib/content/courses/rise/<id>.ts, one video script per lesson, and registers the course.

Dialogue lines are "<speaker><key point>: text": k = Kelly, j = John, a and b = the two people in the scene.
"""
import json
from pathlib import Path
import re
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from hosts import hosts, NAMES  # noqa: E402

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
RISE = ROOT / 'lib/content/courses/rise'
COURSE = {}

POLICIES = [
    {'title': 'Statewide HR/LR Policy #1432, Respectful Workplace', 'href': 'https://mn.gov/mmb-stat/policies/1432-respectfulworkplace.pdf',
     'note': 'The standard of conduct for respectful treatment at work.'},
    {'title': 'Statewide HR/LR Policy #1436, Harassment and Discrimination Prohibited', 'href': 'https://mn.gov/mmb-stat/policies/1436-harassmentdiscrimination.pdf',
     'note': 'Covers harassment, discrimination and retaliation, and the formal routes for reporting them.'},
]


def course(**data):
    COURSE.clear()
    COURSE.update(data)


def _block(item):
    kind = item[0]
    if kind == 'accordion':
        return {'kind': kind, 'heading': item[1], 'intro': 'Select each heading.', 'items': [{'title': t, 'body': b} for t, b in item[2]]}
    if kind == 'tabs':
        return {'kind': kind, 'heading': item[1], 'intro': 'Select each tab.', 'items': [{'label': t, 'body': b} for t, b in item[2]]}
    if kind == 'flashcards':
        return {'kind': kind, 'heading': item[1], 'intro': 'Select a card to turn it over.', 'cards': [{'front': f, 'back': b} for f, b in item[2]]}
    if kind == 'process':
        return {'kind': kind, 'title': item[1], 'intro': item[2], 'steps': [{'title': t, 'body': b} for t, b in item[3]]}
    if kind == 'sorting':
        _, heading, intro, categories, items, done = item
        return {'kind': kind, 'heading': heading, 'intro': intro, 'categories': categories,
                'items': [{'text': t, 'category': c} for t, c in items], 'done': done}
    if kind == 'check':
        _, question, options, correct, right, wrong = item
        return {'kind': kind, 'question': question,
                'options': [{'text': t, **({'correct': True} if i == correct else {})} for i, t in enumerate(options)],
                'right': right, 'wrong': wrong}
    if kind == 'decide':
        _, title, setup, question, options = item
        return {'kind': 'scenario', 'title': title, 'setup': setup, 'question': question,
                'options': [{'text': t, 'feedback': fb, **({'best': True} if len(rest) else {})} for t, fb, *rest in options]}
    raise ValueError(kind)


def build(course_id):
    exec((HERE / 'courses' / f'{course_id}.py').read_text(encoding='utf8'), {'course': course})
    c = dict(COURSE)
    scope = {}
    exec((HERE / 'courses' / 'decisions.py').read_text(encoding='utf8'), scope)
    for lesson, decision in zip(c['lessons'], scope['DECISIONS'].get(course_id, [])):
        lesson.setdefault('decide', decision)
    page = f"/learn/leadership/styles/{c['slug']}"
    lessons = []
    # Everyone who appears in a scene counts as heard; the guides fill in whoever is left.
    seen = {a[0] for lesson in c['lessons'] for a in (lesson.get('actors') or [])}
    guides = []
    for n, lesson in enumerate(c['lessons'], 1):
        lesson_id = f'{course_id}-{n}'
        actors = lesson.get('actors')
        guide, asker = hosts(int(course_id.split('-')[1]), n, [a[0] for a in actors] if actors else [], seen, guides)
        seen |= {guide, asker}
        guides.append((guide, asker))
        speakers = {'k': {'cast': guide, 'label': NAMES[guide]}, 'j': {'cast': asker, 'label': NAMES[asker]}}
        if actors:
            speakers['a'] = {'cast': actors[0][0], 'label': actors[0][1]}
            speakers['b'] = {'cast': actors[1][0], 'label': actors[1][1]}
        scenes = []
        for heading, points, lines in lesson['scenes']:
            parsed = []
            for line in lines:
                match = re.fullmatch(r'([kjab])([012]): (.+)', line, re.S)
                if not match:
                    raise ValueError(f'{lesson_id}: bad line {line[:60]}')
                parsed.append([match[1], int(match[2]), match[3]])
            pair = ['a', 'b'] if parsed[0][0] in 'ab' else ['k', 'j']
            scenes.append({'heading': heading, 'pair': pair, 'points': points, 'lines': parsed})
        spec = {'course': course_id, 'lesson': lesson_id, 'title': lesson['title'], 'speakers': speakers, 'scenes': scenes}
        (HERE / f'{lesson_id}.json').write_text(json.dumps(spec, indent=1, ensure_ascii=False), encoding='utf8')

        # The reading text is what search and Ask see; the lesson page itself teaches by video.
        summary = [f"{heading}. " + '. '.join(p.rstrip('?.') for p in points) + '.' for heading, points, _ in lesson['scenes']]
        blocks = [{'kind': 'text', 'paragraphs': summary}]
        # One step at a time: a decision first, then each activity, each behind its own Continue.
        steps = ([('decide', 'What would you do?') + tuple(lesson['decide'])] if lesson.get('decide') else []) + list(lesson.get('activities', []))
        for item in steps:
            blocks.append(_block(item))
            blocks.append({'kind': 'continue'})
        if not lesson.get('checks') and blocks[-1]['kind'] == 'continue':
            blocks.pop()
        blocks += [_block(item) for item in lesson.get('checks', [])]
        if lesson.get('remember'):
            blocks.append({'kind': 'numbered', 'heading': 'Keep these in mind', 'items': lesson['remember']})
        if lesson.get('note'):
            blocks.append({'kind': 'note', 'lead': lesson['note'][0], 'text': lesson['note'][1]})
        step, text = lesson['use']
        blocks.append({'kind': 'useAtWork', 'tool': c['short'], 'step': step, 'href': page, 'text': text})
        lessons.append({'id': lesson_id, 'title': lesson['title'], 'minutes': lesson.get('minutes', 5), 'blocks': blocks})

    if len(seen) < 8:
        raise ValueError(f'{course_id}: only {len(seen)} of the eight cast members appear')
    data = {
        'id': course_id, 'title': c['title'], 'eyebrow': 'Leadership styles and equity', 'presentation': 'video',
        'reviewed': '2026-11-28', 'intents': ['workplace_culture', 'access_barriers', 'next_actions'],
        'summary': c['summary'],
        'description': [c['place'], 'It is written for people who lead and for people who are led. It describes a style and the situations it creates. It does not ask you to label or diagnose anyone, and nothing here asks you to describe a personal experience.'],
        'cover': {'src': c['cover'] if c['cover'].startswith('/') else f"/images/covers/{c['cover']}.webp", 'alt': c['cover_alt']},
        'outcomes': c['outcomes'],
        'sections': [{'title': 'The style', 'lessons': lessons[:2]}, {'title': 'Equity', 'lessons': lessons[2:3]},
                     {'title': 'Choosing well', 'lessons': lessons[3:]}],
        'sources': [{'title': f"Leadership styles guide: {c['short'].lower()}", 'href': page,
                     'note': "The program's description of the style, its effects and practical guardrails, on which this course is built."}] + POLICIES,
    }
    name = 'ls' + ''.join(part.capitalize() for part in course_id.split('-')[2:])
    (RISE / f'{course_id}.ts').write_text(
        f'// Written from scripts/media/rise-video/courses/{course_id}.py; edit that file and rebuild.\n'
        'import type { RiseCourse } from "./types";\n\n'
        f'export const {name}: RiseCourse = {json.dumps(data, indent=1, ensure_ascii=False)};\n', encoding='utf8')

    registry = RISE / 'courses.ts'
    text = registry.read_text(encoding='utf8')
    if f'"./{course_id}"' not in text:
        text = text.replace('import type { RiseCourse } from "./types";\n',
                            f'import type {{ RiseCourse }} from "./types";\nimport {{ {name} }} from "./{course_id}";\n', 1)
        start = text.index('export const riseCourses')
        end = text.index('];', start)
        body = text[:end].rstrip()
        text = body + ('' if body.endswith(',') or body.endswith('[') else ',') + f'\n  {name},\n' + text[end:]
        registry.write_text(text, encoding='utf8')
    print(f'{course_id}: {len(lessons)} lessons written and registered')
    return [HERE / f'{lesson["id"]}.json' for lesson in lessons]


if __name__ == '__main__':
    for identifier in sys.argv[1:]:
        build(identifier)
