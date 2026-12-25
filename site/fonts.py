"""Subset the rounded display faces to the characters the site and the README pictures set in them.

    pip install fonttools brotli
    python site/fonts.py ResourceHanRoundedCN-Heavy.ttf ResourceHanRoundedCN-Medium.ttf fredoka-latin-700-normal.woff2

Resource Han Rounded: https://github.com/CyanoHao/Resource-Han-Rounded. Fredoka: npm i @fontsource/fredoka.
Rerun after adding a heading with new characters; until then those fall back to a system font.
"""
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

SITE = Path(__file__).resolve().parent
heavy, medium, latin = sys.argv[1:4]
read = lambda *names: "".join((SITE / n).read_text(encoding="utf-8") for n in names)
world = "".join(p.read_text(encoding="utf-8") for p in sorted((SITE / "world").glob("*.js*")))
heads = "".join("".join(re.findall(r"^#{1,3} .+$|学完这一章.+$", p.read_text(encoding="utf-8"), re.M)) for p in (SITE.parent / "docs").glob("*.md"))
ascii_ = set(range(0x20, 0x7F))


def cut(path, out, text, chars=frozenset()):
    font = TTFont(path)
    wanted = {ord(c) for c in text if c.isprintable()} | set(chars)
    s = subset.Subsetter(subset.Options(layout_features=["kern", "palt", "liga"], notdef_outline=True, name_IDs=["*"]))
    s.populate(unicodes=wanted)
    s.subset(font)
    font.flavor = "woff2"
    font.save(out)
    missing = "".join(map(chr, sorted(wanted - set(TTFont(path).getBestCmap()))))
    print(out.name, out.stat().st_size // 1024, "KB; not in the font:", missing[:60])


cut(heavy, SITE / "fonts" / "round-900.woff2", read("index.html", "chapter.html") + world + heads, ascii_)
cut(medium, SITE / "world" / "round-500.woff2", world, ascii_)  # only for the README pictures
cut(latin, SITE / "fonts" / "fredoka-700.woff2", "", ascii_)
