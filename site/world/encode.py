"""Turn shoot.mjs frames into WebP: python encode.py QUALITY OUT.webp frame.png [frame.png ...]   (needs Pillow)

One frame makes a still, several make a loop at 12 frames a second; repeated frames are stored once.
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops

quality, out, *frames = sys.argv[1:]
images, times, last = [], [], None
for i, name in enumerate(sorted(frames)):
    image, ms = Image.open(name).convert("RGB"), round((i + 1) * 1000 / 12) - round(i * 1000 / 12)
    if last is not None and ImageChops.difference(image, last).getbbox() is None:
        times[-1] += ms
    else:
        images.append(image)
        times.append(ms)
        last = image
extra = dict(save_all=True, append_images=images[1:], duration=times, loop=0) if len(images) > 1 else {}
images[0].save(out, quality=int(quality), method=4 if extra else 6, **extra)
print(Path(out).name, f"{len(images)}/{len(frames)} frames,", f"{Path(out).stat().st_size / 1e3:.0f} KB")
