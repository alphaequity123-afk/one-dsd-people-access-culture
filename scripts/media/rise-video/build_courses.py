"""Builds whole courses: page data, voices (recorded once per course), videos. Runs unattended.

    python scripts/media/rise-video/build_courses.py ls-02-laissez-faire ls-03-directive ...

A lesson whose voice check fails is listed at the end and the rest carry on. Progress is written to
output/course-progress.txt and to the tracker file on the desktop.
"""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import time

sys.path.insert(0, str(Path(__file__).parent))
from make_video import ROOT  # noqa: E402
from style_course import build  # noqa: E402

PY = sys.executable
REFERENCES = 'C:/Users/garyb/Projects/dsd-inclusive-leadership-20261123/outputs/character-voice-previews'
TRACKER = Path('C:/Users/garyb/OneDrive/Desktop/Leadership courses progress.txt')
OUTPUT = ROOT / 'output'


def run(args, log):
    with open(log, 'w', encoding='utf8') as handle:
        return subprocess.run(args, cwd=ROOT, stdout=handle, stderr=subprocess.STDOUT).returncode


def note(message):
    line = f'{time.strftime("%I:%M %p")}  {message}'
    print(line, flush=True)
    with open(OUTPUT / 'course-progress.txt', 'a', encoding='utf8') as handle:
        handle.write(line + '\n')
    try:
        with open(TRACKER, 'a', encoding='utf8') as handle:
            handle.write(line + '\n')
    except OSError:
        pass


def main():
    OUTPUT.mkdir(exist_ok=True)
    failed = []
    for course_id in sys.argv[1:]:
        began = time.time()
        if course_id.startswith('@'):  # hand-written lesson scripts, by file-name prefix
            specs = sorted((Path(__file__).parent).glob(course_id[1:] + '*.json'))
            course_id = json.loads(specs[0].read_text(encoding='utf8'))['course']
        else:
            specs = build(course_id)
        jobs = []
        for path in specs:
            spec = json.loads(path.read_text(encoding='utf8'))
            lines = [{'key': f'{s}.{n}', 'cast': spec['speakers'][who]['cast'], 'role': spec['speakers'][who]['label'], 'text': text}
                     for s, scene in enumerate(spec['scenes']) for n, (who, _, text) in enumerate(scene['lines'])]
            jobs.append({'course': course_id, 'lesson': spec['lesson'] + '-video', 'title': spec['title'],
                         'narration': {'cast': 3, 'text': spec['title'] + '.'}, 'lines': lines})
        jobfile = OUTPUT / f'jobs-{course_id}.json'
        jobfile.write_text(json.dumps({'jobs': jobs}, indent=1), encoding='utf8')
        note(f'{course_id}: recording voices')
        registry = ROOT / 'lib/content/courses/rise/recordings.json'
        keep = registry.read_bytes()
        try:
            run([PY, '-u', 'scripts/media/record-rise-course.py', '--keep-going', '--references', REFERENCES, '--jobs', str(jobfile)],
                OUTPUT / f'record-{course_id}.log')
        finally:
            registry.write_bytes(keep)
            for folder in (ROOT / 'public/learning-media/rise' / course_id).glob('*-video'):
                shutil.rmtree(folder)
        note(f'{course_id}: making videos')
        done = 0
        for path in specs:
            log = OUTPUT / f'render-{path.stem}.log'
            if run([PY, 'scripts/media/rise-video/make_video.py', 'render', str(path)], log):
                lines = log.read_text(encoding='utf8', errors='replace').strip().splitlines()
                failed.append(f'{path.stem}: {lines[-1] if lines else "failed"}')
            else:
                done += 1
        shutil.rmtree(OUTPUT / 'rise-video', ignore_errors=True)
        jobfile.unlink()
        note(f'{course_id}: {done} of {len(specs)} videos ready ({(time.time() - began) / 60:.0f} minutes)')
    note('Run finished. ' + ('Needs rewording: ' + ' | '.join(failed) if failed else 'Every video was made.'))
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
