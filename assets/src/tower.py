"""The observatory: one storey per chapter, one brick at a time.

Writes tower.svg and tower-m.svg (the animated build, last slice of the poster) and
step-1.svg … step-7.svg (the tower after each chapter, for the foot of its page).
Each storey is built in the colour of its rock layer.
"""
import math
import random

import bricks as B
from atlas import CHAPTER, INK, MUTED, SAND, TEXT, mix, slice_svg
from bricks import AZURE, C, WHITE, iso
from lettering import n, save, text, text_width
from strata import line, wave

LEVELS = [
    ("数学与信号", "Maths & signals", "看懂公式", CHAPTER[0]),
    ("编程与数据", "Code & data", "让数据听话", CHAPTER[1]),
    ("机器学习", "Machine learning", "从数据里找规律", CHAPTER[2]),
    ("深度学习", "Deep learning", "训练自己的网络", CHAPTER[3]),
    ("大模型与智能体", "LLMs & agents", "让模型读写和行动", CHAPTER[4]),
    ("云与工程化", "Cloud & MLOps", "把模型送上线", CHAPTER[5]),
    ("研究前沿", "Research frontier", "提出自己的问题", CHAPTER[6]),
]
GLASS, DOOR = "glass", "#8a3b12"
PLATE = 0.36
rnd = random.Random(11)


def shade(col, t):
    k = 255 if t > 0 else 0
    return "#" + "".join(f"{round(int(col[i:i + 2], 16) + (k - int(col[i:i + 2], 16)) * abs(t)):02x}" for i in (1, 3, 5))


# ------------------------------------------------------------- the building
courses = []  # (level, z, height, [(x, y, w, d, colour)])
z = 0.0


def course(level, h, bricks):
    global z
    courses.append((level, z, h, bricks))
    z += h


def run(length, offset):
    """Split a wall into brick lengths, with the joints shifted by `offset`."""
    out, at = [], 0
    if offset:
        out.append(offset)
        at = offset
    while at < length:
        step = min(rnd.choice((2, 3, 4)), length - at)
        out.append(step)
        at += step
    return out


def ring(size, col, odd, holes=None):
    """One course of a hollow square wall. holes = {(face, i): colour}."""
    o, holes, out = (10 - size) // 2, holes or {}, []
    tint = lambda: shade(col, rnd.uniform(-0.09, 0.07))

    def wall(face, length, start, at):
        i = 0
        for step in run(length, 1 if odd else 0):
            cells = list(range(i, i + step))
            i += step
            while cells:
                hole = holes.get((face, cells[0]))
                j = 1
                while j < len(cells) and holes.get((face, cells[j])) == hole:
                    j += 1
                out.append((*at(start + cells[0], j), hole or tint()))
                cells = cells[j:]

    e = size - 1
    wall("back-right", size, 0, lambda i, j: (o + i, o, j, 1))
    wall("back-left", size - 2, 1, lambda i, j: (o, o + i, 1, j))
    wall("left", size, 0, lambda i, j: (o + i, o + e, j, 1))
    wall("right", size - 2, 1, lambda i, j: (o + e, o + i, 1, j))
    return out


def slab(size, col, step=2):
    """A solid course of 2 x 2 bricks."""
    o = (10 - size) // 2
    return [
        (o + i, o + j, step, step, shade(col, rnd.uniform(-0.06, 0.05)))
        for i in range(0, size, step)
        for j in range(0, size, step)
    ]


def holes(left=(), right=(), col=GLASS):
    return {**{("left", i): col for i in left}, **{("right", i): col for i in right}}


# 1 foundation: a solid block, laid like a matrix
course(0, 1, slab(10, CHAPTER[0]))
course(0, 1, [(x, y, w, d, shade(c, rnd.uniform(-0.1, 0.1))) for x, y, w, d, c in slab(10, mix(CHAPTER[0], "#ffffff", 0.14))])
# 2 workshop: a door and two shop windows
door = holes(left=(1, 2), col=DOOR)
course(1, 1, ring(8, CHAPTER[1], 0, door))
course(1, 1, ring(8, CHAPTER[1], 1, {**door, **holes((4, 5, 6), (1, 2, 3, 4))}))
course(1, 1, ring(8, CHAPTER[1], 0, {**door, **holes((4, 5, 6), (1, 2, 3, 4))}))
course(1, 1, ring(8, CHAPTER[1], 1))
course(1, PLATE, slab(8, WHITE))
# 3 machine learning: evenly sampled windows
for k in range(4):
    course(2, 1, ring(8, CHAPTER[2], k % 2, holes((1, 3, 4, 6), (0, 2, 3, 5)) if k in (1, 2) else None))
course(2, PLATE, slab(8, WHITE))
# 4 deep learning: stacked layers of small panes
for k in range(4):
    course(3, 1, ring(6, CHAPTER[3], k % 2, holes((1, 2, 3, 4) if k != 2 else (), (0, 1, 2, 3) if k != 2 else ()) if k in (0, 2, 1) else None))
course(3, PLATE, slab(6, WHITE))
# 5 language models: one wide window, open to the world
for k in range(4):
    course(4, 1, ring(6, CHAPTER[4], k % 2, holes((1, 2, 3, 4), (0, 1, 2, 3)) if k in (1, 2) else None))
course(4, PLATE, slab(6, WHITE))
# 6 cloud
for k in range(3):
    course(5, 1, ring(4, CHAPTER[5] if k % 2 == 0 else WHITE, k % 2))
# 7 the dome
course(6, PLATE, slab(6, CHAPTER[6]))
DRUM, RAD = 0.9, 2.55  # the dome itself is a round piece, drawn by dome()
DOME_Z = z
TOP = z + DRUM + RAD


def ordered(bricks):
    """Back-to-front order inside one course."""
    todo, out = sorted(bricks, key=lambda b: b[0] + b[1]), []
    behind = lambda a, b: a[0] + a[2] <= b[0] or a[1] + a[3] <= b[1]
    while todo:
        for b in todo:
            if not any(a is not b and behind(a, b) and not behind(b, a) for a in todo):
                break
        out.append(b)
        todo.remove(b)
    return out


BRICKS = [(lv, z0, h, *b) for lv, z0, h, row in courses for b in ordered(row)]
symbols = {}


def use(u, lv, z0, h, x, y, w, d, col, studs=True, attrs=""):
    key = (w, d, h, studs, u)
    if key not in symbols:
        symbols[key] = f"k{len(symbols)}"
    px, py = iso(x - 5, y - 5, z0)
    cls = ' class="w"' if col == GLASS else f' color="{col}"'
    return f'<use href="#{symbols[key]}" x="{n(px * u)}" y="{n(py * u)}"{cls}{attrs}/>'


def defs():
    return "".join(f'<g id="{name}">{B.brick(w, d, h, u, studs)}</g>' for (w, d, h, studs, u), name in symbols.items())


def dome(u):
    """The round pieces: drum, shell with an open slit, telescope."""
    k = 1.2247  # a sphere of radius r covers a circle of radius k r on screen
    az = (0.93, -0.37)  # compass direction of the slit
    side = (-az[1], az[0])

    def at(x, y, z):
        px, py = iso(x, y, z)
        return px * u, py * u

    base = DOME_Z + DRUM
    cx, cy = at(0, 0, base)
    rx, ry, rr = RAD * k * u, RAD * 0.7071 * u, RAD * k * u
    drop = DRUM * u
    drum_d = f"M{n(cx - rx)} {n(cy)}v{n(drop)}a{n(rx)} {n(ry)} 0 0 0 {n(2 * rx)} 0v{n(-drop)}z"
    drum = f'<path d="{drum_d}" fill="#cfd6e4"/><path d="{drum_d}" fill="url(#cyl)"/>'

    def meridian(offset, a, b, steps=14):
        r = math.sqrt(RAD**2 - offset**2)
        ts = [math.radians(a + (b - a) * i / steps) for i in range(steps + 1)]
        return [at(az[0] * math.cos(t) * r + side[0] * offset, az[1] * math.cos(t) * r + side[1] * offset, base + math.sin(t) * r) for t in ts]

    line = lambda ps: "L".join(f"{n(px)} {n(py)}" for px, py in ps)
    shell = (
        f'<path d="M{n(cx - rr)} {n(cy)}A{n(rr)} {n(rr)} 0 0 1 {n(cx + rr)} {n(cy)}A{n(rx)} {n(ry)} 0 0 1 {n(cx - rr)} {n(cy)}z" fill="url(#ball)"/>'
        f'<path d="M{line(meridian(-0.62, 4, 104))}L{line(meridian(0.62, 104, 4))}z" fill="#142247"/>'
        f'<path d="M{line(meridian(-0.62, 4, 104))}M{line(meridian(0.62, 4, 104))}" fill="none" stroke="#fff" stroke-width="{n(0.09 * u)}"/>'
    )

    el = math.radians(38)
    beam = lambda t: at(az[0] * math.cos(el) * t, az[1] * math.cos(el) * t, base + 0.25 + math.sin(el) * t)
    (ax, ay), (bx, by) = beam(0), beam(1)
    ang = n(math.degrees(math.atan2(by - ay, bx - ax)))

    def tube(a, b, wd, col, light):
        (x1, y1), (x2, y2) = beam(a), beam(b)
        cap = lambda x, y, w, c: f'<ellipse cx="{n(x)}" cy="{n(y)}" rx="{n(w * u * 0.24)}" ry="{n(w * u / 2)}" transform="rotate({ang} {n(x)} {n(y)})" fill="{c}"/>'
        d = f"M{n(x1)} {n(y1)}L{n(x2)} {n(y2)}"
        return (
            cap(x1, y1, wd, col)
            + f'<path d="{d}" stroke="{col}" stroke-width="{n(wd * u)}"/>'
            + f'<path d="{d}" stroke="{light}" stroke-width="{n(wd * u * 0.26)}" transform="translate({n(-0.1 * wd * u)} {n(-0.2 * wd * u)})"/>'
            + cap(x2, y2, wd, B.INK) + cap(x2, y2, wd * 0.76, AZURE) + cap(x2, y2, wd * 0.34, "#d9f3ff")
        )

    scope = tube(2.0, 4.3, 0.85, "#3a4d78", "#6f86b8") + tube(3.7, 5.9, 1.25, CHAPTER[6], "#ffb09c")
    return drum, shell, scope


DOME_DEFS = (
    '<radialGradient id="ball" cx=".34" cy=".3" r=".85"><stop stop-color="#fff"/><stop offset=".45" stop-color="#eceff5"/><stop offset="1" stop-color="#9fadc8"/></radialGradient>'
    '<linearGradient id="cyl"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#4b5d86" stop-opacity=".55"/></linearGradient>'
)


# ------------------------------------------------------- the animated build
START, PER, REST = 0.8, 2.5, 6.0
END = START + PER * len(LEVELS)
T = END + REST
FALL, OUT = 0.34, T - 0.9
pct = lambda t: f"{n(t / T * 100)}%"
GROUND = "#1f6f63"


def ridges(W, H, ground):
    """Contour-line hills behind the tower."""
    out = ""
    for k in range(9):
        r = random.Random(60 + k)
        amp, y = 74 - 6 * k, ground - 96 + 20 * k
        waves = [(amp * r.uniform(0.3, 0.6) / f, f * r.uniform(2.2, 3.4) / 640, r.uniform(0, 6.28)) for f in (1, 2, 3.7)]
        pts = [(x, y - sum(a * math.sin(q * x + p) for a, q, p in waves)) for x in range(-20, W + 41, 20)]
        tone = mix("#1b5560", INK, 0.35 + 0.075 * k)
        out += f'<path d="M{line(pts)}V{H + 60}H-20z" fill="{tone}" stroke="{mix(tone, CHAPTER[1], .5 - .04 * k)}" stroke-width="1.6"/>'
    return out


def animated(name, W, H, U, OX, OY, x0, foot, row_h, small=False):
    symbols.clear()
    rnd.seed(5)
    css = []

    def keyframes(key, frames, prop):
        css.append(f"@keyframes {key}{{" + "".join(f"{pct(t)}{{{prop(v)}}}" for t, v in frames) + "}")

    groups, slot = [], 0
    for lv in range(len(LEVELS)):
        mine = [b for b in BRICKS if b[0] == lv]
        per = max(1, -(-len(mine) // 14))
        batches = [mine[i : i + per] for i in range(0, len(mine), per)]
        for i, batch in enumerate(batches):
            t = START + lv * PER + i / len(batches) * (PER - 0.55 if lv < 6 else 0.5)
            keyframes(
                f"d{slot}",
                [(0, (0, -90)), (t, (0, -90)), (t + FALL, (1, 0)), (t + FALL + 0.07, (1, -4)), (t + FALL + 0.14, (1, 0)), (T, (1, 0))],
                lambda v: f"opacity:{v[0]};transform:translateY({v[1]}px)",
            )
            groups.append(f'<g class="d" style="animation-name:d{slot}">' + "".join(use(U, *b) for b in batch) + "</g>")
            slot += 1
        if lv == 6:
            for i, piece in enumerate(dome(U)):
                t = START + lv * PER + 0.75 + i * 0.5
                fall = [(0, (0, 0, -90)), (t, (0, 0, -90)), (t + FALL, (1, 0, 0)), (t + FALL + 0.07, (1, 0, -4)), (t + FALL + 0.14, (1, 0, 0)), (T, (1, 0, 0))]
                slide = [(0, (0, -58, 28)), (t, (0, -58, 28)), (t + 0.25, (1, -46, 22)), (t + 1.1, (1, 0, 0)), (T, (1, 0, 0))]
                keyframes(f"d{slot}", slide if i == 2 else fall, lambda v: f"opacity:{v[0]};transform:translate({v[1]}px,{v[2]}px)")
                groups.append(f'<g class="d" style="animation-name:d{slot}">{piece}</g>')
                slot += 1

    base = [use(U, 0, -PLATE, PLATE, -2, -2, 14, 14, GROUND)]
    path = [use(U, 0, 0, 0.12, 2, y, 2, 1, "#d9c9a0", studs=False) for y in (10, 11)]

    labels = []
    for lv, (zh, _, can, col) in enumerate(LEVELS):
        y = foot - lv * row_h
        a, done = START + lv * PER, START + (lv + 1) * PER - 0.5
        keyframes(f"n{lv}", [(0, 0.4), (a, 0.4), (a + 0.4, 1), (OUT + 0.4, 1), (T, 0.4)], lambda v: f"opacity:{v}")
        keyframes(f"p{lv}", [(0, 0), (a, 0), (done, 1), (OUT + 0.4, 1), (T, 0)], lambda v: f"transform:scaleX({v})")
        studs = "".join(f"M{x0 + 5 + j * 20} {y - 58}h11v-5h-11z" for j in range(4))
        plate = f'<path d="{studs}M{x0} {y - 58}h82v46h-82z"/>'
        css.append(f"#p{lv}{{transform-origin:{x0}px 0;animation:p{lv} {n(T)}s linear infinite}}#n{lv}{{animation:n{lv} {n(T)}s linear infinite}}")
        can_x = x0 + 104 + (text_width(zh, 27, "zh") + 18)
        labels.append(
            f'<g fill="#fff" fill-opacity=".12">{plate}</g>'
            f'<clipPath id="c{lv}"><rect id="p{lv}" x="{x0}" y="{y - 64}" width="82" height="54"/></clipPath>'
            f'<g id="n{lv}"><g clip-path="url(#c{lv})" fill="{col}">{plate}</g>'
            f'<g clip-path="url(#c{lv})">' + text(f"{lv + 1}", x0 + 41, y - 23, 34, "display", INK, "middle") + "</g>"
            + text(zh, x0 + 104, y - 25, 27, "zh", SAND) + text(can, can_x, y - 25, 21, "zh-body", TEXT) + "</g>"
        )

    x_lo, y_hi = (20, 780) if small else (640, 600)
    stars = "".join(
        f'<circle cx="{n(rnd.uniform(x_lo, W - 18))}" cy="{n(rnd.uniform(110, y_hi))}" r="{n(rnd.choice((1, 1.3, 1.6, 2.3)))}" class="t{i % 4}"/>' for i in range(70)
    )
    keyframes("night", [(0, 0), (START + PER * 3, 0.15), (END, 1), (OUT, 1), (T, 0)], lambda v: f"opacity:{v}")
    keyframes("stars", [(0, 0), (END - PER, 0), (END + 0.6, 1), (OUT, 1), (T - 0.2, 0), (T, 0)], lambda v: f"opacity:{v}")
    keyframes("lamp", [(0, "#143a4a"), (END + 0.3, "#143a4a"), (END + 0.9, "#ffd21f"), (OUT, "#ffd21f"), (T, "#143a4a")], lambda v: f"color:{v}")
    keyframes("away", [(0, 1), (OUT, 1), (T - 0.15, 0), (T, 0)], lambda v: f"opacity:{v}")
    keyframes("comet", [(0, (0, 0)), (END + 2.2, (0, 0)), (END + 2.3, (1, 0)), (END + 3.3, (0, 1)), (T, (0, 1))], lambda v: f"opacity:{v[0]};transform:translate({n(-250 * v[1])}px,{n(120 * v[1])}px)")
    css += [
        f".d{{animation:{n(T)}s cubic-bezier(.5,0,.9,.6) infinite}}",
        f"#night{{animation:night {n(T)}s linear infinite}}#stars{{animation:stars {n(T)}s linear infinite}}",
        f".w{{color:#ffd21f;animation:lamp {n(T)}s linear infinite}}#all{{animation:away {n(T)}s linear infinite}}",
        f"#comet{{opacity:0;animation:comet {n(T)}s ease-in infinite}}",
        "@keyframes tw{50%{opacity:.25}}" + "".join(f".t{i}{{animation:tw {n(2.1 + i * .7)}s {n(-i * .8)}s ease-in-out infinite}}" for i in range(4)),
        "@media (prefers-reduced-motion:reduce){*{animation:none!important}}",
    ]

    # dusk behind contour-line hills; both skies start from the poster's ink
    ground = OY + 2 * U
    hills = ridges(W, H, ground)
    edge = wave(7, W, 30, 15)
    bed = "".join(
        f'<path d="M{line(edge, dy)}" fill="none" stroke="{CHAPTER[6]}" stroke-width="{wd}" stroke-opacity="{op}"/>' for dy, wd, op in ((9, 3.4, 0.5), (19, 1.8, 0.35), (33, 1.1, 0.25))
    )
    sky = (
        f'<linearGradient id="dusk" x2="0" y2="1"><stop stop-color="{INK}"/><stop offset=".12" stop-color="{INK}"/><stop offset=".45" stop-color="#17505f"/><stop offset=".7" stop-color="#c98a5c"/><stop offset=".8" stop-color="#f3c98a"/></linearGradient>'
        f'<linearGradient id="sky" x2="0" y2="1"><stop stop-color="{INK}"/><stop offset=".4" stop-color="#0a1c30"/><stop offset=".85" stop-color="#1c3f55"/></linearGradient>'
        '<linearGradient id="tail"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
        f'<linearGradient id="veil"><stop stop-color="{INK}" stop-opacity=".86"/><stop offset=".3" stop-color="{INK}" stop-opacity=".78"/><stop offset="1" stop-color="{INK}" stop-opacity="0"/></linearGradient>'
        f'<linearGradient id="floor" x2="0" y2="1"><stop stop-color="{INK}" stop-opacity="0"/><stop offset=".3" stop-color="{INK}" stop-opacity=".95"/></linearGradient>'
    )
    veil = f'<rect y="{n(ground + 60)}" width="{W}" height="{n(H - ground)}" fill="url(#floor)"/>' if small else f'<rect width="760" height="{H}" fill="url(#veil)"/>'
    head = (
        text("每读完一章，", x0, 134, 46, "zh", SAND) + text("天文台就高一层", x0, 194, 46, "zh", SAND)
        if small
        else text("每读完一章，天文台就高一层", x0, 142, 46, "zh", SAND) + text("砖的颜色来自刚才那七层岩石。", x0 + 1, 188, 23, "zh-body", TEXT)
    )
    body = (
        f'<rect x="-60" y="-60" width="{W + 120}" height="160" fill="{CHAPTER[6]}"/><clipPath id="under"><path d="M{line(edge)}V{H + 60}H-60z"/></clipPath><g clip-path="url(#under)">'
        f'<rect width="{W}" height="{n(ground + 40)}" fill="url(#dusk)"/><rect id="night" width="{W}" height="{n(ground + 40)}" fill="url(#sky)"/>{bed}'
        f'<g id="stars" fill="#fff">{stars}<path id="comet" d="M{W - 90} 176l120 -58" stroke="url(#tail)" stroke-width="3" stroke-linecap="round"/></g>'
        f'{hills}{veil if not small else ""}<g transform="translate({OX} {OY})">{"".join(base + path)}<g id="all">{"".join(groups)}</g></g>{veil if small else ""}{head}{"".join(labels)}</g>'
    )
    save(name, slice_svg(W, H, "每读完一章，天文台就高一层", "A brick observatory is built storey by storey in the colours of the seven rock layers. When the dome is finished the windows light up and a telescope points at the stars.", defs() + DOME_DEFS + sky, body, "".join(css), "bottom"))


# ------------------------------------------------- the tower after each chapter
SU = 11
covered = lambda b, others: all(
    any(o[1] == b[1] + b[2] and o[3] <= x < o[3] + o[5] and o[4] <= y < o[4] + o[6] for o in others)
    for x in range(b[3], b[3] + b[5])
    for y in range(b[4], b[4] + b[6])
)


def standing(step):
    """The foot of a chapter page: how far the reader has built."""
    symbols.clear()
    built = [b for b in BRICKS if b[0] < step]
    out = [use(SU, 0, -PLATE, PLATE, -1, -1, 12, 12, GROUND)]
    for b in built:
        roofed = covered(b, built)
        lv, z0, h, x, y, w, d, col = b
        if roofed and x + w <= 5 and y + d <= 5 and lv != 6:
            continue  # inside the walls, never seen
        out.append(use(SU, *b, studs=not roofed))
    if step == 7:
        out += dome(SU)
    height = sum(h for l, _, h, _ in courses if l < step) + (DRUM + RAD * 1.2247 if step == 7 else 0)
    W, H = 1280, int(max(300, height * SU * abs(iso(0, 0, 1)[1]) + 12 * SU * 2 * abs(iso(1, 0, 0)[1]) + 90))
    title = "天文台完工了" if step == 7 else f"天文台盖到第 {step} 层"
    note = "窗户亮了，望远镜也架好了。" if step == 7 else f"下一层：{LEVELS[step][0]}"
    m = H / 2
    ticks = "".join(f'<rect x="{66 + 52 * k}" y="{n(m + 62)}" width="44" height="12" rx="2" fill="{CHAPTER[k] if k < step else "#1b3342"}"/>' for k in range(7))
    body = (
        text(title, 64, m - 12, 46, "zh", SAND) + text(note, 66, m + 32, 24, "zh-body", TEXT) + ticks
        + f'<g transform="translate(930 {n(H - 40 - 6 * SU)})">{"".join(out)}</g>'
    )
    css = f'.w{{color:{"#ffd21f" if step == 7 else "#143a4a"}}}'
    save(f"step-{step}.svg", slice_svg(W, H, title, LEVELS[step - 1][0], defs() + (DOME_DEFS if step == 7 else ""), body, css, "all"))


if __name__ == "__main__":
    animated("tower.svg", 1280, 960, 22, 890, 776, 64, 890, 84)
    animated("tower-m.svg", 640, 1530, 20, 320, 800, 40, 1490, 72, small=True)
    for step in range(1, 8):
        standing(step)
