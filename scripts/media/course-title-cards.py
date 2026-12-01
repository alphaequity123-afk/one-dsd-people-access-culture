"""Make a plain title card for a course whose cover photo was taken down.

Owner rule, December 1, 2026: a photo that shows people must match the course topic and any group it names, and no
photo is repeated across courses. Until a matched photo exists, the course shows this card instead: the course title in
white on DHS navy with the green line. It holds no people and no photo.

Usage: python3 scripts/media/course-title-cards.py cards.json
cards.json: [{"id": "...", "title": "..."}]  ->  public/images/covers/title-cards/<id>.png (1536 x 1024)
"""
import json, sys, textwrap, pathlib
from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "public/images/covers/title-cards"
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
NAVY, GREEN, WHITE = (0, 56, 101), (120, 190, 33), (255, 255, 255)

def card(title: str, path: pathlib.Path) -> None:
    w, h = 1536, 1024
    im = Image.new("RGB", (w, h), NAVY)
    d = ImageDraw.Draw(im)
    for size in (96, 84, 74, 64, 56):
        font = ImageFont.truetype(FONT, size)
        lines = textwrap.wrap(title, width=max(12, int(1200 / (size * 0.58))))
        if len(lines) <= 5: break
    line_h = int(size * 1.25)
    block = line_h * len(lines)
    y = (h - block) // 2 + 30
    d.rectangle([160, y - 70, 160 + 150, y - 70 + 18], fill=GREEN)
    for line in lines:
        d.text((160, y), line, font=font, fill=WHITE)
        y += line_h
    im = im.quantize(colors=32)
    im.save(path, optimize=True)

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for item in json.load(open(sys.argv[1])):
        card(item["title"], OUT / f"{item['id']}.png")
