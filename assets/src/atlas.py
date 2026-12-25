"""The visual system of the README poster: palette, text styles and slices.

The README is one continuous dark sheet cut into slices that sit edge to edge, so
every slice paints the same INK behind itself and bleeds past its own viewBox.
"""
from lettering import n, save, text, text_width  # noqa: F401

INK = "#07131f"
SAND, TEXT, MUTED, LINE = "#f6ecd4", "#c3d0d4", "#8ea3ad", "#23404f"
# Hypsometric tint: sea level to summit. Chapters climb it from 1 to 7.
RAMP = [(0, "#123246"), (0.10, "#14586a"), (0.26, "#2f9a93"), (0.46, "#a9d3b0"), (0.64, "#f3e2ae"), (0.82, "#f2914d"), (1, "#e2442f")]
CHAPTER = ["#2b8f9b", "#4fb3a2", "#a9d3b0", "#f3e2ae", "#f5b56f", "#f2914d", "#ec5a3c"]


def mix(a, b, t):
    pa, pb = (tuple(int(c[i : i + 2], 16) for i in (1, 3, 5)) for c in (a, b))
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in zip(pa, pb))


def tint(v):
    """Colour of a height between 0 and 1."""
    v = min(1.0, max(0.0, v))
    for (a, ca), (b, cb) in zip(RAMP, RAMP[1:]):
        if v <= b:
            return mix(ca, cb, (v - a) / (b - a))
    return RAMP[-1][1]


def stops(shade=None):
    pick = (lambda o, c: c) if shade is None else shade
    return "".join(f'<stop offset="{o}" stop-color="{pick(o, c)}"/>' for o, c in RAMP)


def smil(attr, frames, dur, spline=None, extra=""):
    """An endless <animate>. frames = [(seconds, value)], first at 0 and last at dur."""
    times = ";".join(n4(t / dur) for t, _ in frames)
    values = ";".join(str(v) for _, v in frames)
    ease = f' calcMode="spline" keySplines="{";".join([spline] * (len(frames) - 1))}"' if spline else ""
    return f'<animate attributeName="{attr}" dur="{n(dur)}s" repeatCount="indefinite" keyTimes="{times}" values="{values}"{ease}{extra}/>'


def n4(v):
    return f"{v:.4f}".rstrip("0").rstrip(".") or "0"


def slice_svg(w, h, title, desc, defs, body, css="", corners="", paper=INK):
    """Wrap a drawing. corners: which end of the poster to round (top, bottom, all)."""
    r, clip, attr = 22, "", ""
    if corners:
        y0, y1 = {"top": (0, h + 60), "bottom": (-60, h), "all": (0, h)}[corners]
        clip = f'<clipPath id="sheet"><rect y="{y0}" width="{w}" height="{y1 - y0}" rx="{r}"/></clipPath>'
        attr = ' clip-path="url(#sheet)"'
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="t d">'
        f'<title id="t">{title}</title><desc id="d">{desc}</desc>'
        + (f"<style>{css}</style>" if css else "")
        + f"<defs>{clip}{defs}</defs><g{attr}><rect x=\"-60\" y=\"-60\" width=\"{w + 120}\" height=\"{h + 120}\" fill=\"{paper}\"/>{body}</g></svg>\n"
    )


def halo(s, x, y, size, colour=SAND, anchor="middle", font="place", width=5):
    """A map label: text with a dark outline so that it reads over line work."""
    return text(s, x, y, size, font, INK, anchor, attrs=f'stroke="{INK}" stroke-width="{n(width * 1000 / size)}" stroke-linejoin="round"') + text(s, x, y, size, font, colour, anchor)


def trail(points, stop=None):
    """The footpath that runs through the dark slices. points = [(x, y)] top to bottom."""
    d = f"M{points[0][0]} {points[0][1]}"
    for (x0, y0), (x1, y1) in zip(points, points[1:]):
        m = (y0 + y1) / 2
        d += f"C{x0} {n(m)} {x1} {n(m)} {x1} {y1}"
    out = f'<path d="{d}" fill="none" stroke="{tint(0.7)}" stroke-width="2.6" stroke-dasharray="2 11" stroke-linecap="round" stroke-opacity=".75"/>'
    if stop:
        x, y, colour = stop
        out += f'<circle cx="{x}" cy="{y}" r="13" fill="{INK}" stroke="{colour}" stroke-width="2.6"/><circle cx="{x}" cy="{y}" r="5" fill="{colour}"/>'
    return out
