"""Subset the two display faces to the characters the site sets in them.

    npm i @fontsource/geologica @fontsource/noto-serif-sc && pip install fonttools brotli
    python site/fonts.py node_modules/@fontsource

Rerun after adding a chapter heading with new characters; until then those fall back to a system serif.
"""
import io
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.merge import Merger
from fontTools.ttLib import TTFont

SITE = Path(__file__).resolve().parent
source = Path(sys.argv[1])
text = (SITE / "index.html").read_text(encoding="utf-8") + (SITE / "chapter.html").read_text(encoding="utf-8") + (SITE / "terrain.js").read_text(encoding="utf-8")
sys.path.insert(0, str(SITE.parent / "assets" / "src"))
sys.dont_write_bytecode = True
from ideas import WORDS  # noqa: E402
from terrain import PLACES  # noqa: E402

text += "".join(WORDS) + "".join(p[4] for p in PLACES)
for page in (SITE.parent / "docs").glob("*.md"):
    text += "".join(re.findall(r"^#{1,3} .+$|学完这一层.+$", page.read_text(encoding="utf-8"), re.M))
wanted = {ord(c) for c in text if c.isprintable()} | set(range(0x20, 0x7F))


def cut(font, chars):
    options = subset.Options(layout_features=["kern", "palt", "liga"], notdef_outline=True, name_IDs=["*"])
    s = subset.Subsetter(options)
    s.populate(unicodes=chars)
    s.subset(font)
    return font


def build(pattern, out, chars):
    parts, left = [], set(chars)
    for path in sorted(source.glob(pattern)):
        font = TTFont(path)
        here = left & set(font.getBestCmap())
        if not here:
            continue
        left -= here
        font.flavor = None
        data = io.BytesIO()
        cut(font, here).save(data)
        data.seek(0)
        parts.append(data)
    font = TTFont(parts[0]) if len(parts) == 1 else Merger().merge(parts)
    font.flavor = "woff2"
    font.save(SITE / "fonts" / out)
    print(out, len(chars) - len(left), "characters,", (SITE / "fonts" / out).stat().st_size // 1024, "KB; not in the font:", "".join(map(chr, sorted(left)))[:60])


build("geologica/files/geologica-latin-700-normal.woff", "geologica-700.woff2", set(range(0x20, 0x7F)))
build("noto-serif-sc/files/noto-serif-sc-*-900-normal.woff", "noto-serif-sc-900.woff2", wanted)
