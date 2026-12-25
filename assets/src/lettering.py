"""Lettering as vector outlines, shared by all the README artwork.

An SVG shown through <img> cannot load web fonts, so text is drawn as paths. The
outlines are cached in glyphs.json; to add characters, install fontTools and point
BRICK_FONTS at a folder holding the @fontsource packages named in FONTS.
"""
import json
import os
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / "readme"


def n(v):
    """Compact number for SVG output."""
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


FONTS = {
    "display": ("geologica", "700"),
    "body": ("geologica", "300"),
    "place": ("source-serif-4", "400", "italic"),
    "zh": ("noto-serif-sc", "900"),
    "zh-place": ("noto-serif-sc", "600"),
    "zh-body": ("noto-sans-sc", "400"),
    "greek": ("noto-sans", "500"),
    "math": ("noto-sans-math", "400"),
}
_CACHE = HERE / "glyphs.json"
_glyphs = json.loads(_CACHE.read_text()) if _CACHE.exists() else {}
_open = {}
_dirty = False


def _load(font, ch):
    global _dirty
    root = os.environ.get("BRICK_FONTS")
    if not root:
        raise SystemExit(f"{ch!r} is not in glyphs.json; set BRICK_FONTS to add it")
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    from fontTools.ttLib import TTFont

    family, weight, style = (*FONTS[font], "normal")[:3]
    if font not in _open:
        files = sorted(Path(root, family, "files").glob(f"{family}-*-{weight}-{style}.woff"))
        _open[font] = {}
        for f in files:
            t = TTFont(f, lazy=True)
            for cp in t.getBestCmap():
                _open[font].setdefault(cp, t)
    t = _open[font].get(ord(ch))
    if t is None:
        return None
    gs, name = t.getGlyphSet(), t.getBestCmap()[ord(ch)]
    k = 1000 / t["head"].unitsPerEm
    pen = SVGPathPen(gs, ntos=lambda v: str(round(v)))
    gs[name].draw(TransformPen(pen, (k, 0, 0, -k, 0, 0)))
    _glyphs[f"{font}:{ch}"] = [round(gs[name].width * k), pen.getCommands()]
    _dirty = True
    return _glyphs[f"{font}:{ch}"]


def glyph(font, ch):
    """Look a character up in `font`, then in the other scripts' fonts."""
    fallback = {"display": "zh", "body": "zh-body", "place": "zh-place", "zh": "display", "zh-place": "place", "zh-body": "body"}
    order = ("math",) if ch in "√∇∈←−" else (font, fallback[font], "greek", "math")
    for f in order:
        g = _glyphs.get(f"{f}:{ch}") or (_load(f, ch) if os.environ.get("BRICK_FONTS") else None)
        if g:
            return g
    raise SystemExit(f"no glyph for {ch!r}; set BRICK_FONTS to add it")


def text(s, x, y, size, font="body", fill="#fff", anchor="start", track=0.0, attrs=""):
    """Text as outlines. ^{..} and _{..} set superscripts and subscripts."""
    runs, i, k, dy = [], 0, 1.0, 0.0
    while i < len(s):
        if s[i] in "^_" and s[i + 1 : i + 2] == "{":
            k, dy, i = 0.62, (-0.36 if s[i] == "^" else 0.16), i + 2
            continue
        if s[i] == "}" and k != 1.0:
            k, dy, i = 1.0, 0.0, i + 1
            continue
        runs.append((s[i], k, dy))
        i += 1
    pen, parts = 0.0, []
    for ch, k, dy in runs:
        adv, d = glyph(font, ch)
        if d:
            parts.append((pen, dy * size, k * size / 1000, d))
        pen += adv * k * size / 1000 + track * size
    x0 = x - {"start": 0, "middle": pen / 2, "end": pen}[anchor]
    body = "".join(
        f'<path transform="translate({n(x0 + px)} {n(y + py)}) scale({k:.4f})" d="{d}"/>'
        for px, py, k, d in parts
    )
    return f'<g fill="{fill}" {attrs}>{body}</g>'


def text_width(s, size, font="body", track=0.0):
    return sum(glyph(font, c)[0] * size / 1000 + track * size for c in s)


def save(name, svg):
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / name).write_text(svg, encoding="utf-8")
    if _dirty:
        _CACHE.write_text(json.dumps(_glyphs, ensure_ascii=False, separators=(",", ":"), sort_keys=True))
    print(f"{name}: {len(svg.encode()) / 1024:.0f} KB")
