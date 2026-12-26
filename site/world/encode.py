"""Turn shoot.mjs frames into the pictures the README uses. Needs Pillow; clips also need ffmpeg with SVT-AV1.

    python encode.py still QUALITY OUT.webp FRAME.png
    python encode.py row   QUALITY OUT_PREFIX COUNT ROW.png     one shelf, cut into a picture per book
    python encode.py clip  CRF     OUT.avif FRAMES_PREFIX       PREFIX-000.png onwards, 12 frames a second
"""
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageFilter


def polish(im, clamp_white=True):
    """Post-edit studio renders: crisp edges and pure #ffffff outer background for seamless README blending."""
    if clamp_white:
        px = im.load()
        w, h = im.size
        for y in range(h):
            for x in range(w):
                r, g, b = px[x, y]
                if r >= 251 and g >= 251 and b >= 251:
                    px[x, y] = (255, 255, 255)
    return im.filter(ImageFilter.UnsharpMask(radius=0.75, percent=40, threshold=3))


kind, quality, out, *rest = sys.argv[1:]
if kind == "clip":
    # The background is written a shade over white, so that it is still pure white after compression.
    look = "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p10le,lutyuv=y='if(gt(val,926),min(val+8,1019),val)'"
    tags = "-color_range tv -colorspace bt709 -color_primaries bt709 -color_trc iec61966-2-1".split()
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", "12", "-i", f"{rest[0]}-%03d.png", "-vf", look, *tags, "-c:v", "libsvtav1", "-preset", "4", "-crf", quality, "-g", "120", "-loop", "0", out], check=True, env={"SVT_LOG": "1", "PATH": __import__("os").environ["PATH"]})
    made = [Path(out)]
elif kind == "row":
    image, made = polish(Image.open(rest[1]).convert("RGB")), []
    for i in range(int(rest[0])):
        made.append(Path(f"{out}-{i + 1}.webp"))
        image.crop((image.width * i // 4, 0, image.width * (i + 1) // 4, image.height)).save(made[-1], quality=max(86, int(quality)), method=6)
else:
    polish(Image.open(rest[0]).convert("RGB")).save(out, quality=max(86, int(quality)), method=6)
    made = [Path(out)]
print(", ".join(p.name for p in made), f"{sum(p.stat().st_size for p in made) / 1e3:.0f} KB")
