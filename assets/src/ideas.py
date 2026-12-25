"""Poster slices 2-5: four ideas worth seeing before reading. Writes idea-*.svg.

eigen    a symmetric matrix applied gradually to a sphere
kernel   points lifted by x^2 + y^2 until a plane separates them
descent  gradient descent with and without momentum on a stacked-paper relief
attention  one row of an attention map, drawn as threads (hand-set scores, real softmax)
"""
import math
import random

import terrain as M
from atlas import CHAPTER, INK, LINE, MUTED, SAND, TEXT, halo, mix, n, save, slice_svg, smil, text, text_width, tint, trail

T, FRAMES = 12.0, 36
ease = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(min(1.0, max(0.0, (v - a) / (b - a))))
WHITE_LINE = 'stroke="#ffffff" stroke-width="3.4"'


def track(attr, values, dur=T):
    return smil(attr, [(dur * k / (len(values) - 1), v) for k, v in enumerate(values)], dur)


# ------------------------------------------------------------------ 1 eigen
def eigen(u):
    """A stack of translucent discs centred on the origin; u is the radius in pixels."""
    dot = lambda a, b: sum(p * q for p, q in zip(a, b))
    unit = lambda a: tuple(p / math.sqrt(dot(a, a)) for p in a)
    cross = lambda a, b: (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
    e1 = unit((1, 0.42, 0.1))
    e2 = unit(cross((0.1, 0.1, 1), e1))
    e3 = cross(e1, e2)
    lam = (1.78, 1.04, 0.56)

    def frame(k):
        p = k / FRAMES
        t = ease(0.10, 0.38, p) - ease(0.66, 0.94, p)
        a = 0.22 * math.sin(2 * math.pi * p) - 0.62
        ca, sa, ce, se = math.cos(a), math.sin(a), math.cos(0.62), math.sin(0.62)

        def see(v):  # stretch along the eigenvectors, turn, tilt
            v = [sum(dot(v, e) * (1 + (l - 1) * t) * e[i] for e, l in zip((e1, e2, e3), lam)) for i in range(3)]
            x, z = v[0] * ca + v[2] * sa, -v[0] * sa + v[2] * ca
            return x * u, -(v[1] * ce - z * se) * u, v[1] * se + z * ce

        return t, see

    views = [frame(k) for k in range(FRAMES + 1)]
    count, k4, discs = 30, 0.5523, []
    for r in range(count):
        s = math.cos(math.pi * (r + 0.5) / count)
        rad = math.sqrt(1 - s * s)
        shape, colours = [], []
        for t, see in views:
            c, a, b = (see(tuple(q * m for q in e)) for e, m in ((e1, s), (e2, rad), (e3, rad)))
            at = lambda p, q: f"{c[0] + p * a[0] + q * b[0]:.0f} {c[1] + p * a[1] + q * b[1]:.0f}"
            shape.append(f"M{at(1, 0)}C{at(1, k4)} {at(k4, 1)} {at(0, 1)}S{at(-1, k4)} {at(-1, 0)}S{at(-k4, -1)} {at(0, -1)}S{at(1, -k4)} {at(1, 0)}z")
            grow = math.sqrt((s * (1 + 0.78 * t)) ** 2 + (rad * (1 - 0.2 * t)) ** 2)
            colours.append(tint(0.36 + (grow - 1) * 0.86))
        depth = views[0][1](tuple(q * s for q in e1))[2]
        discs.append((depth, f'<path d="{shape[0]}" stroke="{colours[0]}" fill="{colours[0]}">{track("d", shape)}{track("stroke", colours)}{track("fill", colours)}</path>'))
    discs = "".join(d for _, d in sorted(discs))

    def arrow(v, colour, width):
        ends = [see(tuple(1.42 * q for q in v)) for _, see in views]
        d = [f"M0 0L{x:.0f} {y:.0f}" for x, y, _ in ends]
        where = ";".join(f"{x:.0f} {y:.0f}" for x, y, _ in ends)
        return ends[0][2] > 0, (
            f'<path d="{d[0]}" stroke="{colour}" stroke-width="{width}">{track("d", d)}</path>'
            f'<circle r="{n(width * 2.2)}" fill="{colour}"><animateTransform attributeName="transform" type="translate" dur="{n(T)}s" repeatCount="indefinite" values="{where}"/></circle>'
        )

    neg = lambda e: tuple(-q for q in e)
    arrows = [arrow(v, "#ffce6b", 4) for e in (e1, e2, e3) for v in (e, neg(e))]
    arrows += [arrow(unit(v), "#ffffff", 2.4) for v in ((0.45, 0.85, 0.2), (-0.75, 0.6, 0.5), (0.5, -0.75, 0.55), (0.2, 0.5, -0.9))]
    pick = lambda side: "".join(a for near, a in arrows if near == side)
    return f'<g fill="none" stroke-linecap="round">{pick(False)}<g stroke-width="1.7" fill-opacity=".13">{discs}</g>{pick(True)}</g>'


# ----------------------------------------------------------------- 2 kernel
def kernel(u):
    rnd = random.Random(5)
    pts = [(0.98 * math.sqrt(rnd.random()), rnd.random() * 6.2832, 0) for _ in range(62)]
    pts += [(1.55 + 0.72 * rnd.random(), rnd.random() * 6.2832, 1) for _ in range(120)]
    tilt, rise, cut = 0.42, 0.40, 1.27
    lift = [ease(0.10, 0.36, k / FRAMES) - ease(0.74, 0.96, k / FRAMES) for k in range(FRAMES + 1)]
    spin = [0.38 + 0.26 * math.sin(2 * math.pi * k / FRAMES) for k in range(FRAMES + 1)]
    out = []
    grid = []
    for a in spin:
        d = ""
        for g in range(-4, 5):
            for p, q in (((g * 0.55, -2.2), (g * 0.55, 2.2)), ((-2.2, g * 0.55), (2.2, g * 0.55))):
                ends = [(x * math.cos(a) - y * math.sin(a), (x * math.sin(a) + y * math.cos(a)) * tilt) for x, y in (p, q)]
                d += "M" + "L".join(f"{x * u:.0f} {y * u:.0f}" for x, y in ends)
        grid.append(d)
    out.append(f'<path d="{grid[0]}" stroke="{LINE}" stroke-width="1.3" fill="none">{track("d", grid)}</path>')

    def ring(r, look):
        return f'<ellipse rx="{n(r * u)}" ry="{n(r * u * tilt)}" fill="none" {look}>{track("cy", [f"{-h * rise * r * r * u:.0f}" for h in lift])}</ellipse>'

    bowl = [ring(0.25 * k, f'stroke="{tint(0.1 + 0.09 * k)}" stroke-opacity=".55" stroke-width="1.4"') for k in range(1, 10)]
    out += bowl

    def dots(want):
        got = []
        for r, a, k in sorted(pts, key=lambda p: math.sin(p[1]) * p[0]):
            if k != want:
                continue
            where = ";".join(f"{r * math.cos(a + s) * u:.0f} {(r * math.sin(a + s) * tilt - h * rise * r * r) * u:.0f}" for s, h in zip(spin, lift))
            got.append(
                f'<circle r="{n(u * 0.05)}" fill="{"#ffce6b" if k else "#ec5a3c"}" stroke="{INK}" stroke-width="1"><animateTransform attributeName="transform" type="translate" dur="{n(T)}s" repeatCount="indefinite" values="{where}"/></circle>'
            )
        return "".join(got)

    h0 = rise * cut * cut * u
    corners = [[(x * math.cos(a) - y * math.sin(a), (x * math.sin(a) + y * math.cos(a)) * tilt) for x, y in ((-2, -2), (2, -2), (2, 2), (-2, 2))] for a in spin]
    sheet = [" ".join(f"{x * u:.0f},{y * u - h0:.0f}" for x, y in c) for c in corners]
    show = [ease(0.36, 0.46, k / FRAMES) - ease(0.66, 0.74, k / FRAMES) for k in range(FRAMES + 1)]
    seen = [ease(0.40, 0.48, k / FRAMES) - ease(0.985, 1.0, k / FRAMES) for k in range(FRAMES + 1)]
    out.append(dots(0))
    out.append(
        f'<g opacity="0">{track("opacity", [n(v) for v in show])}<polygon points="{sheet[0]}" fill="#dff3ee" fill-opacity=".2" stroke="#dff3ee" stroke-width="2" stroke-linejoin="round">{track("points", sheet)}</polygon></g>'
    )
    out.append(f'<g opacity="0">{track("opacity", [n(v) for v in seen])}{ring(cut, WHITE_LINE)}</g>')
    out.append(dots(1))
    return "".join(out)


# ---------------------------------------------------------------- 3 descent
def descent(u):
    """Superlevel sets of the loss, cut from paper and stacked."""
    levels = [0.05 + 0.062 * k for k in range(15)]
    tilt, lift = 0.74, 11.5 * u / 230
    up = [ease(0.03, 0.2, k / FRAMES) - ease(0.88, 0.99, k / FRAMES) for k in range(FRAMES + 1)]
    out = []
    for i, level in enumerate(levels):
        d = ""
        for line, closed in M.contour(M.loss, level, -1.62, 1.62, -1.14, 1.14, 108, 76):
            if len(line) > 8:
                d += "M" + "L".join(f"{x * u:.0f} {y * u * tilt:.0f}" for x, y in line[::2]) + "z"
        colour = tint(0.06 + 0.94 * level / 0.92)
        move = ";".join(f"0 {-i * lift * h:.1f}" for h in up)
        wall = "".join(f'<path d="{d}" transform="translate(0 {n(lift * q)})" fill="{mix(colour, INK, .62)}"/>' for q in (1, 0.66, 0.33))
        out.append(
            f'<g fill-rule="evenodd"><animateTransform attributeName="transform" type="translate" dur="{n(T)}s" repeatCount="indefinite" values="{move}"/>'
            f'<path d="{d}" transform="translate(5 {n(lift + 7)})" fill="{INK}" fill-opacity=".34"/>{wall if i else ""}'
            f'<path d="{d}" fill="{mix(colour, INK, .12)}" stroke="{mix(colour, "#ffffff", .35)}" stroke-width="1"/></g>'
        )
    top = lambda x, y: (M.loss(x, y) - levels[0]) / 0.062 * lift
    show = [(0, 0), (T * 0.2, 0), (T * 0.23, 1), (T * 0.86, 1), (T * 0.89, 0), (T, 0)]
    over = [smil("opacity", show, T)]
    a, z = 0.24, 0.66
    for momentum, colour, label, dy in ((0.0, "#ffffff", "SGD 停在浅坑", 62), (0.95, "#8fe6ff", "加上动量，到达谷底", 96)):
        route = [(x * u, y * u * tilt - top(x, y)) for x, y in M.descend(momentum)]
        keep, when = [route[0]], [0.0]
        for k, p in enumerate(route):
            if (p[0] - keep[-1][0]) ** 2 + (p[1] - keep[-1][1]) ** 2 > 9:
                keep.append(p)
                when.append(k / (len(route) - 1))
        d = "M" + "L".join(f"{n(x)} {n(y)}" for x, y in keep)
        run = [0.0]
        for p, q in zip(keep, keep[1:]):
            run.append(run[-1] + math.dist(p, q))
        far = [r / run[-1] for r in run]
        times = [0] + [a + (z - a) * w for w in when] + [1]
        thin = [0] + sorted(set(range(1, len(times) - 1, max(1, len(times) // 40))) | {len(times) - 2}) + [len(times) - 1]
        points = [0] + far + [1]
        kt = ";".join(f"{times[i]:.4f}" for i in thin)
        kp = ";".join(f"{points[i]:.4f}" for i in thin)
        ko = ";".join(f"{1 - points[i]:.4f}" for i in thin)
        x, y = keep[-1]
        over.append(
            f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" stroke-opacity=".55" pathLength="1" stroke-dasharray="1 1"><animate attributeName="stroke-dashoffset" dur="{n(T)}s" repeatCount="indefinite" keyTimes="{kt}" values="{ko}"/></path>'
            f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1"><animate attributeName="stroke-dashoffset" dur="{n(T)}s" repeatCount="indefinite" keyTimes="{kt}" values="{ko}"/></path>'
            f'<g><circle r="9" fill="{colour}" stroke="{INK}" stroke-width="2.5"/><animateMotion dur="{n(T)}s" repeatCount="indefinite" calcMode="linear" path="{d}" keyTimes="{kt}" keyPoints="{kp}"/></g>'
            f'<g opacity="0">{smil("opacity", [(0, 0), (T * z, 0), (T * (z + 0.03), 1), (T * 0.86, 1), (T * 0.89, 0), (T, 0)], T)}'
            f'<path d="M{n(x)} {n(y - 12)}v{-dy + 12}" stroke="{colour}" stroke-width="1.8"/>{halo(label, x, y - dy - 10, 23, colour, width=6)}</g>'
        )
    return f'{"".join(out)}<g opacity="0">{"".join(over)}</g>'


# -------------------------------------------------------------- 4 attention
WORDS = ["小猫", "没", "吃", "鱼", "因为", "它", "饱", "了"]
SCORE = [[2], [1, 1.6], [2.2, 1.6, 1.2], [1.4, 0.6, 2.4, 1], [0.6, 1, 1.4, 1, 1.2], [3.5, 0.2, 0.8, 1.6, 0.4, 0.9], [2.4, 0.4, 2, 0.6, 1, 2.2, 0.8], [0.6, 0.4, 0.8, 0.2, 0.4, 0.8, 2.2, 1]]


def attention(width, size):
    rnd = random.Random(3)
    soft = [[math.exp(v) / sum(map(math.exp, row)) for v in row] for row in SCORE]
    gap = size * 0.62
    widths = [text_width(w, size, "zh") for w in WORDS]
    total = sum(widths) + gap * (len(WORDS) - 1)
    x, xs = -total / 2, []
    for w in widths:
        xs.append(x + w / 2)
        x += w + gap

    def bundle(i, j, w, strong):
        many = max(1, round(w * (46 if strong else 9)))
        out = []
        for _ in range(many):
            a, b = xs[i] + rnd.gauss(0, 5), xs[j] + rnd.gauss(0, 5 + 9 * w)
            high = (abs(a - b) * 0.6 + 34) * (1 + rnd.gauss(0, 0.085))
            out.append(f"M{a:.0f} 0C{a:.0f} {-high:.0f} {b:.0f} {-high:.0f} {b:.0f} 0")
        return "".join(out)

    quiet = "".join(
        f'<path d="{bundle(i, j, soft[i][j], False)}" stroke="{mix(INK, tint(0.2 + 0.5 * soft[i][j]), 0.5)}"/>' for i in range(8) for j in range(i) if i != 5
    )
    loud, notes = "", ""
    on = [(0, 0), (T * 0.12, 0), (T * 0.16, 1), (T * 0.86, 1), (T * 0.92, 0), (T, 0)]
    for j, w in sorted(enumerate(soft[5][:5]), key=lambda p: p[1]):
        loud += (
            f'<path d="{bundle(5, j, w, True)}" stroke="{tint(0.28 + w * 1.25)}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" stroke-opacity="{n(0.55 + 0.4 * w)}">'
            + smil("stroke-dashoffset", [(0, 1), (T * 0.14, 1), (T * 0.40, 0), (T, 0)], T) + "</path>"
        )
        notes += text(f"{w * 100:.0f}%", xs[j], size * 1.95, size * 0.5, "body", tint(0.28 + w * 1.25) if w > 0.1 else MUTED, "middle")
    hot = tint(1)
    words = "".join(text(w, xs[k], size * 1.15, size, "zh", hot if k == 5 else SAND, "middle") for k, w in enumerate(WORDS))
    own = text(f"{soft[5][5] * 100:.0f}%", xs[5], size * 1.95, size * 0.5, "body", MUTED, "middle")
    return (
        f'<g fill="none" stroke-width="1.15"><g>{quiet}</g><g opacity="0">{smil("opacity", on, T)}{loud}</g></g>'
        f'{words}<g opacity="0">{smil("opacity", on, T)}{notes}{own}</g>'
    )


# ------------------------------------------------------------------- layout
IDEAS = [
    ("eigen", "矩阵是一个动作", ["它把球拉成椭球。白色箭头都偏了方向，", "只有金色的特征向量还指着原处。", "PCA 找的就是它们。"], 0, "数学与信号", "一个由细线环绕的球面被矩阵拉成椭球，金色特征向量方向不变，白色箭头发生偏转"),
    ("kernel", "换个维度，问题就简单了", ["没有直线能分开这两圈点。", "按 x² + y² 抬高，一块平板就够了；", "放回原处，它正好是那个圆。"], 2, "机器学习", "内外两圈点被抬升成碗形，一块平板把两类切开，交线落回平面变成圆形边界"),
    ("descent", "训练就是下山", ["起点和学习率都相同。", "SGD 停在浅坑，loss 是 1.52；", "加上动量后冲了过去，降到 0.28。"], 3, "深度学习", "层叠纸雕般的损失地形上，两条下降路线从同一点出发，一条停在浅坑，一条到达谷底"),
    ("attention", "注意力就是“该看谁”", ["读到“它”时，模型要决定回头看哪个词。", "线越密，权重越大：最密的一束连着“小猫”。", "（示意数据）"], 4, "大模型与智能体", "一句中文里，“它”字向前面的词连出许多细线，最粗的一束连到“小猫”"),
]


def block(x, y, title, lines, ch, where, size=46, body=23, lead=40):
    out = text(title, x, y, size, "zh", SAND)
    y += 24
    for k, line in enumerate(lines):
        y += lead
        out += text(line, x + 1, y, body, "zh-body", MUTED if line.startswith("（") else TEXT)
    y += lead + 16
    label = f"第 {ch + 1} 章  {where}"
    out += text(label, x + 1, y, body - 2, "zh", CHAPTER[ch])
    out += f'<path d="M{x + 1} {y + 11}h{n(text_width(label, body - 2, "zh"))}" stroke="{CHAPTER[ch]}" stroke-width="2"/>'
    return out


if __name__ == "__main__":
    art = {
        "eigen": lambda big: eigen(172 if big else 150),
        "kernel": lambda big: kernel(112 if big else 100),
        "descent": lambda big: descent(212 if big else 200),
        "attention": lambda big: attention(620, 39 if big else 36),
    }
    spot = {"eigen": (0, 0), "kernel": (0, 96), "descent": (0, 62), "attention": (0, 118)}
    for i, (key, title, lines, ch, where, desc) in enumerate(IDEAS):
        left = i % 2 == 0
        dx, dy = spot[key]
        W, H = 1280, 540
        size = 46 if len(title) < 11 else 42
        words = block(64 if left else 760, 178, title, lines, ch, where, size)
        cx = 935 if left else 350
        gutter = 545 if left else 712
        path = trail([(640, 24 if i == 0 else -10), (gutter, 162), (gutter, 380), (640, 550)], (gutter, 162, CHAPTER[ch]))
        save(f"idea-{key}.svg", slice_svg(W, H, title, desc, "", f'<g transform="translate({cx + dx} {H / 2 + dy})">{art[key](True)}</g>{path}{words}'))
        W, H = 640, 820
        words = block(40, 520, title, lines, ch, where, min(46, int(560 / len(title))), 25, 42)
        save(f"idea-{key}-m.svg", slice_svg(W, H, title, desc, "", f'<g transform="translate(320 {(262 if key == "kernel" else 225) + dy})">{art[key](False)}</g>{words}'))
