"""Make a Rise lesson video from still cast pictures, the approved local voices and captions.

    python scripts/media/rise-video/make_video.py jobs  scripts/media/rise-video/ls-01-1.json
    python scripts/media/record-rise-course.py --references <folder> --jobs output/rise-video-jobs.json
    python scripts/media/rise-video/make_video.py render scripts/media/rise-video/ls-01-1.json

"jobs" lists the lines for the local recorder, which checks and caches every sentence. "render" reads those
cached sentences (so captions are timed from the real audio), draws the frames and writes lesson.mp4,
captions.vtt, poster.jpg and transcript.txt. Nothing is sent to any service.

Layout rule (owner, 2026-11-28): nothing is drawn over the pictures. Heading above, names under each
person, key points beside, and an empty band at the bottom where the player shows captions.
"""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import textwrap

ROOT = Path(__file__).resolve().parents[3]
RATE = 24000
# 4K (owner, 2026-11-28: photorealistic images in e-learning are 4K). K scales the 1920x1080 layout.
K = 2
W, H = 1920 * K, 1080 * K
CAPTION_BAND = 230 * K
NAVY, TEAL, PAGE, INK, MUTED, LINE = '#003865', '#007a8a', '#f5f7f9', '#14283a', '#5b6b7a', '#d5dde4'


def sha(data):
    return hashlib.sha256(data).hexdigest()


def sentences(text):
    # Same split as the recorder, so cache keys match.
    parts = []
    for paragraph in text.split('\n\n'):
        parts += [s.strip() for s in re.split(r'(?<=[.!?])\s+', paragraph.strip()) if s.strip()]
    return parts


def all_lines(spec):
    for s, scene in enumerate(spec['scenes']):
        for n, (who, point, text) in enumerate(scene['lines']):
            yield s, n, who, point, text


def write_jobs(spec):
    lines = [{'key': f'{s}.{n}', 'cast': spec['speakers'][who]['cast'], 'role': spec['speakers'][who]['label'], 'text': text}
             for s, n, who, _, text in all_lines(spec)]
    job = {'course': spec['course'], 'lesson': spec['lesson'] + '-video', 'title': spec['title'],
           'narration': {'cast': 3, 'text': spec['title'] + '.'}, 'lines': lines}
    out = ROOT / 'output/rise-video-jobs.json'
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps({'jobs': [job]}, indent=1), encoding='utf8')
    print(f'{len(lines)} lines, {sum(len(l["text"].split()) for l in lines)} words -> {out}')


def stamp(t):
    ms = round(t * 1000)
    return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d}.{ms % 1000:03d}'


def caption_chunks(sentence, width=46):
    """A sentence as one or more captions of at most two short lines, split between words."""
    lines = textwrap.wrap(sentence, width) or [sentence]
    return ['\n'.join(lines[i:i + 2]) for i in range(0, len(lines), 2)]


def render(spec):
    import numpy as np
    import soundfile as sf
    from PIL import Image, ImageChops, ImageDraw, ImageFont

    profile = json.loads((ROOT / 'config/character-voices.json').read_text(encoding='utf8'))
    cache = ROOT / 'output/rise-recording'
    font = lambda size, bold=False: ImageFont.truetype(f'C:/Windows/Fonts/segoeui{"b" if bold else ""}.ttf', size * K)

    def portrait(cast):
        """Head to mid-thigh of one cast member, whole face kept, from the 4K picture."""
        image = Image.open(ROOT / f'public/images/cast/4k/C{cast}.webp').convert('RGB')
        difference = ImageChops.difference(image, Image.new('RGB', image.size, (255, 255, 255))).convert('L')
        left, top, right, bottom = difference.point(lambda v: 255 if v > 18 else 0).getbbox()
        height = bottom - top
        centre = (left + right) // 2
        crop_h = int(height * .60)
        crop_w = int(crop_h * 520 / 600)
        y0 = max(0, top - int(height * .035))
        canvas = Image.new('RGB', (crop_w, crop_h), 'white')
        canvas.paste(image, (crop_w // 2 - centre, -y0))
        return canvas.resize((500 * K, round(500 * K * crop_h / crop_w)), Image.LANCZOS).crop((0, 0, 500 * K, 570 * K))

    portraits = {who: portrait(v['cast']) for who, v in spec['speakers'].items()}

    def frame(scene, speaking, lit):
        page = Image.new('RGB', (W, H), PAGE)
        draw = ImageDraw.Draw(page)
        box = lambda *xy: tuple(v * K for v in xy)
        draw.rectangle(box(0, 0, 1920, 10), fill='#78be21')
        draw.text(box(70, 52), scene['heading'], font=font(54, True), fill=NAVY)
        # One speaker (the introduction) stands a little further in than the first of a pair.
        first = 340 if len(scene['pair']) == 1 else 70
        for i, who in enumerate(scene['pair']):
            x, y = first + i * 540, 158
            active = who == speaking
            picture = portraits[who]
            if not active:
                picture = Image.blend(picture, Image.new('RGB', picture.size, 'white'), .38)
            draw.rounded_rectangle(box(x - 6, y - 6, x + 506, y + 642), 18 * K, fill='white',
                                   outline=TEAL if active else LINE, width=(6 if active else 2) * K)
            page.paste(picture, box(x, y))
            label = spec['speakers'][who]['label']
            width = draw.textlength(label, font=font(34, True))
            draw.text(((x + 250) * K - width / 2, (y + 582) * K), label, font=font(34, True), fill=NAVY if active else MUTED)
        y = 190
        for i, point in enumerate(scene['points']):
            on = i == lit
            wrapped = textwrap.wrap(point, 30)
            box_h = 66 + 48 * len(wrapped)
            draw.rounded_rectangle(box(1180, y, 1850, y + box_h), 16 * K, fill='white' if i <= lit else PAGE,
                                   outline=TEAL if on else LINE, width=(5 if on else 2) * K)
            draw.rectangle(box(1208, y + 30, 1218, y + box_h - 30), fill=TEAL if i <= lit else LINE)
            for k, text in enumerate(wrapped):
                draw.text(box(1248, y + 30 + 48 * k), text, font=font(36, on), fill=INK if i <= lit else MUTED)
            y += box_h + 34
        # Bottom band: left empty for the player's captions.
        draw.rectangle((0, H - CAPTION_BAND, W, H), fill='#e5edf6')
        return page

    work = ROOT / 'output/rise-video' / spec['lesson']
    work.mkdir(parents=True, exist_ok=True)
    audio, shots, cues, transcript = [], [], [], []
    clock = 0.0

    def silence(seconds):
        nonlocal clock
        audio.append(np.zeros(round(seconds * RATE), dtype=np.float32))
        clock += round(seconds * RATE) / RATE

    previous_scene = None
    for s, n, who, point, text in all_lines(spec):
        scene = spec['scenes'][s]
        identity = profile['characters'][f"C{spec['speakers'][who]['cast']}"]['sha256']
        picture = work / f's{s}-{who}-p{point}.png'
        if not picture.exists() or s != previous_scene:
            frame(scene, who, point).save(picture)
        start = clock
        if s != previous_scene:
            silence(.9)
            transcript.append(f'\n{scene["heading"]}\n')
        else:
            silence(.3)
        previous_scene = s
        for k, sentence in enumerate(sentences(text)):
            if k:
                silence(.15)
            clip = cache / (sha(json.dumps([1, identity, sentence]).encode()) + '.flac')
            if not clip.exists():
                raise SystemExit(f'Not recorded yet: {sentence}')
            wave = sf.read(clip, dtype='float32')[0]
            name = f"{spec['speakers'][who]['label']}: " if k == 0 else ''
            chunks = caption_chunks(name + sentence)
            total = sum(len(c) for c in chunks)
            at = clock
            for j, chunk in enumerate(chunks):
                span = len(wave) / RATE * len(chunk) / total
                cues.append((at, at + span, chunk))
                at += span
            audio.append(wave)
            clock += len(wave) / RATE
        shots.append((picture, clock - start))
        transcript.append(f"{spec['speakers'][who]['label']}: {text}")
    silence(1.2)
    shots[-1] = (shots[-1][0], shots[-1][1] + 1.2)

    sf.write(work / 'audio.wav', np.concatenate(audio), RATE, subtype='PCM_16')
    listing = ''.join(f"file '{p.as_posix()}'\nduration {d:.4f}\n" for p, d in shots)
    (work / 'shots.txt').write_text(listing + f"file '{shots[-1][0].as_posix()}'\n", encoding='utf8')

    out = ROOT / 'public/learning-media/rise' / spec['course'] / spec['lesson']
    out.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(work / 'shots.txt'),
                    '-i', str(work / 'audio.wav'), '-vf', 'fps=12,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium',
                    '-crf', '23', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', '-shortest',
                    str(out / 'lesson.mp4')], check=True)
    frame(spec['scenes'][0], spec['scenes'][0]['pair'][0], 0).convert('RGB').save(out / 'poster.jpg', quality=90)
    vtt = 'WEBVTT\n\n' + ''.join(f'{i}\n{stamp(a)} --> {stamp(b)} line:81%\n{text}\n\n' for i, (a, b, text) in enumerate(cues, 1))
    (out / 'captions.vtt').write_text(vtt, encoding='utf8')
    (out / 'transcript.txt').write_text('\n'.join(transcript).strip() + '\n', encoding='utf8')
    if spec.get('register', True):
        register(spec, round(clock), [line.strip() for line in transcript if line.strip()])
    print(f'{out / "lesson.mp4"}: {clock:.0f} seconds, {len(cues)} captions')


def register(spec, seconds, transcript):
    """Records the finished video where the course reads it (lib/content/courses/rise/videos.ts)."""
    path = ROOT / 'lib/content/courses/rise/videos.ts'
    head = ('// Written by scripts/media/rise-video/make_video.py; do not edit by hand.\n'
            'import type { RiseVideo } from "./types";\n\n'
            'export const riseVideos: Record<string, RiseVideo> = ')
    videos = json.loads(path.read_text(encoding='utf8').split(head)[1].rstrip().rstrip(';')) if path.exists() else {}
    media = f"/learning-media/rise/{spec['course']}/{spec['lesson']}"
    videos[spec['lesson']] = {'src': f'{media}/lesson.mp4', 'captions': f'{media}/captions.vtt',
                              'poster': f'{media}/poster.jpg', 'seconds': seconds, 'transcript': transcript}
    path.write_text(head + json.dumps(dict(sorted(videos.items())), indent=1, ensure_ascii=False) + ';\n', encoding='utf8')


if __name__ == '__main__':
    command, path = sys.argv[1], Path(sys.argv[2])
    spec = json.loads(path.read_text(encoding='utf8'))
    {'jobs': write_jobs, 'render': render}[command](spec)
