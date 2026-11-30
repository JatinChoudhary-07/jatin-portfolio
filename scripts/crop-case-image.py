"""Crop the KrayaSetu dashboard capture to its useful top section.

The original is 1280 x 3151 with ~2000px of empty canvas below the last row;
keeping that makes the case study page absurdly tall, so this keeps the
header banner, the three corridors and their Gantt bars.
"""

from PIL import Image

src = "assets/krayasetu-gantt.png"
out = "assets/krayasetu-gantt.webp"

im = Image.open(src).convert("RGB")
im.crop((0, 0, 1280, 1000)).save(out, "WEBP", quality=84, method=6)
print(out, Image.open(out).size)
