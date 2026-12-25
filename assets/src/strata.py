"""Poster slice 6: the seven chapters as rock layers, each textured by its own subject.

Writes route.svg (the title), layer-1..7.svg and their phone versions (-m), plus
chapter-1..7.svg, the same layers as banners for the chapter pages.
"""
import math
import random

import terrain as M
from atlas import CHAPTER, INK, SAND, TEXT, mix, n, save, slice_svg, text, text_width, tint, trail

LAYERS = [
    ("数学与信号", "看懂公式", "先读《线性代数的本质》", "正弦波逐项相加，慢慢逼近方波"),
    ("编程与数据", "让数据听话", "先读 Python Data Science Handbook", "一片大小不一的数据点，按密度排成网格"),
    ("机器学习", "从数据里找规律", "先读 An Introduction to Statistical Learning", "决策树把数据平面一刀一刀切成小格"),
    ("深度学习", "训练自己的网络", "先读《动手学深度学习》", "信号穿过一层层相连的神经元"),
    ("大模型与智能体", "让模型读写和行动", "先读 Hugging Face LLM 课程", "词元像流水一样经过"),
    ("云与工程化", "把模型送上线", "先读 Made With ML", "数据、训练、部署、监控连成一个循环"),
    ("研究前沿", "提出自己的问题", "先读 How to Read a Paper", "一圈圈已知的边界，被一个点向外推开"),
]
light = lambda c, t=0.4: mix(c, "#ffffff", t)
dark = lambda c, t=0.4: mix(c, INK, t)


def wave(k, w, y0, amp):
    """The boundary above layer k."""
    r = random.Random(20 + k)
    parts = [(amp / f, f * r.uniform(0.8, 1.2) * 2 * math.pi / 1280, r.uniform(0, 6.28)) for f in (1, 2, 3.4, 6)]
    return [(x, y0 + sum(a * math.sin(q * x + p) for a, q, p in parts)) for x in range(-20, w + 41, 20)]


line = lambda pts, dy=0: "L".join(f"{n(x)} {n(y + dy)}" for x, y in pts)


# Each texture fills a w x h box whose origin is its top left corner. css(name, rule) registers an animation.
def signals(w, h, c, css):
    """Partial sums of a square wave's Fourier series: 1, 2, 3, 5, 9 and 25 terms."""
    period = 260
    css("slide", f"to{{transform:translateX({-period}px)}}")
    out = []
    for k, terms in enumerate((1, 2, 3, 5, 9, 25)):
        y0, a = h * (0.1 + 0.158 * k), h * 0.052
        f = lambda x: sum(math.sin((2 * j + 1) * 2 * math.pi * x / period) / (2 * j + 1) for j in range(terms)) * 4 / math.pi
        step = 4 if terms > 4 else 8
        d = "M" + "L".join(f"{x} {n(y0 - a * f(x))}" for x in range(0, int(w + period + step), step))
        out.append(f'<path d="{d}" stroke="{INK if k == 5 else light(c, .8)}" stroke-opacity="{n(min(1, .5 + .13 * k))}" stroke-width="{n(2 + k * .6)}" style="animation:slide {n(9 + 2.4 * k)}s linear infinite"/>')
    return f'<g fill="none" stroke-linejoin="round">{"".join(out)}</g>'


def data(w, h, c, css):
    """The density of the Iris samples as a dot grid."""
    css("swell", "50%{transform:scale(.55)}")
    s, cols, rows = 24, int(w / 24) + 1, int(h / 24) + 1
    out = []
    for i in range(cols):
        col = ""
        for j in range(rows):
            v = M.density((i / cols - 0.5) * 2.5, (j / rows - 0.5) * 1.7)
            col += f'<circle cx="{i * s + 12}" cy="{j * s + 12}" r="{n(1.8 + 9.6 * v)}" fill="{INK if v > .8 else light(c, .8) if v > .2 else dark(c, .38)}" style="animation-delay:{n(-0.22 * i - 0.12 * j)}s"/>'
        out.append(col)
    return f'<g class="swell">{"".join(out)}</g>'


def tree(points, box, depth=0):
    """A small CART: [(box, share of class 1, depth)] for the leaves, and the cuts."""
    share = sum(p[2] for p in points) / len(points)
    gini = lambda ps: 0 if not ps else 2 * (q := sum(p[2] for p in ps) / len(ps)) * (1 - q) * len(ps)
    best = None
    if depth < 5 and 0 < share < 1 and len(points) > 5:
        for axis in (0, 1):
            vals = sorted({p[axis] for p in points})
            for a, b in zip(vals, vals[1:]):
                cut = (a + b) / 2
                one, two = [p for p in points if p[axis] <= cut], [p for p in points if p[axis] > cut]
                score = gini(one) + gini(two)
                if min(len(one), len(two)) > 1 and (best is None or score < best[0]):
                    best = (score, axis, cut, one, two)
    if best is None:
        return [(box, share, depth)], []
    _, axis, cut, one, two = best
    x0, y0, x1, y1 = box
    a, b = ((x0, y0, cut, y1), (cut, y0, x1, y1)) if axis == 0 else ((x0, y0, x1, cut), (x0, cut, x1, y1))
    la, ca = tree(one, a, depth + 1)
    lb, cb = tree(two, b, depth + 1)
    return la + lb, [((cut, y0, cut, y1) if axis == 0 else (x0, cut, x1, cut), depth)] + ca + cb


def learning(w, h, c, css):
    """A decision tree fitted to the same samples; cuts appear in the order they are made."""
    box = (-1.06, -0.8, 1.06, 0.8)
    leaves, cuts = tree(M.POINTS, box)
    px = lambda x: (x - box[0]) / (box[2] - box[0]) * w
    py = lambda y: (y - box[1]) / (box[3] - box[1]) * h
    out = [
        f'<rect x="{n(px(a))}" y="{n(py(b))}" width="{n(px(e) - px(a))}" height="{n(py(f) - py(b))}" fill="{mix(light(c, .3), dark(c, .5), share)}"/>'
        for (a, b, e, f), share, _ in leaves
    ]
    for (a, b, e, f), d in sorted(cuts, key=lambda q: q[1]):
        at = 6 + 9 * d
        css(f"cut{d}", f"0%,{at}%{{stroke-dashoffset:1;opacity:1}}{at + 8}%,94%{{stroke-dashoffset:0;opacity:1}}100%{{stroke-dashoffset:0;opacity:0}}")
        out.append(f'<path d="M{n(px(a))} {n(py(b))}L{n(px(e))} {n(py(f))}" pathLength="1" stroke-dasharray="1 1" stroke="{INK}" stroke-width="{n(6 - .8 * d)}" style="animation:cut{d} 12s ease-in-out infinite"/>')
    for a, b, k in M.POINTS:
        out.append(f'<circle cx="{n(px(a))}" cy="{n(py(b))}" r="5" fill="{light(c, .8) if k else INK}"/>')
    return "".join(out)


def network(w, h, c, css):
    css("pulse", "0%{stroke-dashoffset:.23}100%{stroke-dashoffset:-1}")
    rnd = random.Random(8)
    sizes = (5, 8, 8, 6, 3)
    xs = [w * (0.05 + 0.225 * i) for i in range(5)]
    at = [[(x, h * (j + 0.5) / m * 0.86 + h * 0.07) for j in range(m)] for x, m in zip(xs, sizes)]
    wires, pulses = "", ""
    for k, (left, right) in enumerate(zip(at, at[1:])):
        for a in left:
            for b in right:
                s = rnd.random() ** 2
                d = f"M{n(a[0])} {n(a[1])}C{n(a[0] + 60)} {n(a[1])} {n(b[0] - 60)} {n(b[1])} {n(b[0])} {n(b[1])}"
                wires += f'<path d="{d}" stroke-width="{n(.5 + 3.4 * s)}" stroke-opacity="{n(.25 + .6 * s)}"/>'
                if s > 0.55:
                    pulses += f'<path d="{d}" pathLength="1" stroke-dasharray=".22 2" style="animation:pulse 3.2s {n(k * .5 - 3.2)}s linear infinite"/>'
    nodes = "".join(
        f'<circle cx="{n(x)}" cy="{n(y)}" r="11" fill="{tint(.12 + .86 * rnd.random())}"/>' for layer in at for x, y in layer
    )
    return f'<g fill="none" stroke="{dark(c, .62)}">{wires}</g><g fill="none" stroke="#e2442f" stroke-width="3.6">{pulses}</g><g stroke="{INK}" stroke-width="2.6">{nodes}</g>'


TOKENS = ["把 这 份 观测 数据 读 进来 ， 找出 缺测 的 站点", "先 查 资料 ， 再 写 代码 ， 最后 检查 一遍", "搜索 → 阅读 → 调用 工具 → 回答 → 复核"]


def tokens(w, h, c, css):
    out = []
    size, pad, gap = h * 0.125, h * 0.075, h * 0.05
    for r, words in enumerate(TOKENS):
        x, row = 0, ""
        for k, word in enumerate(words.split(" ")):
            wd = text_width(word, size, "zh") + pad * 2
            hot = (k * 5 + r * 3) % 7 == 0
            fill = INK if hot else mix(light(c, .62), dark(c, .22), ((k * 3 + r) % 5) / 4)
            row += f'<rect x="{n(x)}" width="{n(wd)}" height="{n(h * .25)}" rx="{n(h * .05)}" fill="{fill}"/>' + text(word, x + pad, h * 0.17, size, "zh", SAND if hot else INK)
            x += wd + gap
        times = max(2, math.ceil(w / x) + 1)
        css(f"flow{r}", f"to{{transform:translateX({n(-x)}px)}}")
        out.append(f'<g transform="translate(0 {n(h * (.05 + .315 * r))})"><g style="animation:flow{r} {n(x / (26 + 9 * r))}s linear infinite">' + "".join(f'<g transform="translate({n(x * q)})">{row}</g>' for q in range(times)) + "</g></g>")
    return "".join(out)


def cloud(w, h, c, css):
    """The loop a model lives in once it is online."""
    x0, x1, y0, y1 = w * 0.1, w * 0.86, h * 0.24, h * 0.76
    r = (y1 - y0) / 2
    d = f"M{n(x0 + r)} {n(y0)}H{n(x1 - r)}A{n(r)} {n(r)} 0 0 1 {n(x1 - r)} {n(y1)}H{n(x0 + r)}A{n(r)} {n(r)} 0 0 1 {n(x0 + r)} {n(y0)}z"
    out = "".join(f'<path d="{d}" fill="none" stroke="{s}" stroke-width="{wd}"/>' for s, wd in ((dark(c, .3), h * 0.27), (c, h * 0.2), (dark(c, .55), 2.5)))
    for k in range(9):
        out += f'<rect x="-10" y="-7" width="20" height="14" rx="3" class="go" fill="{light(c, .75) if k % 3 else INK}"><animateMotion dur="14s" begin="{n(-14 * k / 9)}s" repeatCount="indefinite" rotate="auto" path="{d}"/></rect>'
    a, b = x0 + r + (x1 - x0 - 2 * r) * 0.12, x0 + r + (x1 - x0 - 2 * r) * 0.88
    for label, x, y in (("数据", a, y0), ("训练", b, y0), ("部署", b, y1), ("监控", a, y1)):
        s = h * 0.115
        wd = text_width(label, s, "zh") + 34
        out += f'<rect x="{n(x - wd / 2)}" y="{n(y - s * .95)}" width="{n(wd)}" height="{n(s * 1.9)}" rx="{n(s * .4)}" fill="{INK}"/>' + text(label, x, y + s * 0.36, s, "zh", SAND, "middle")
    return out


def frontier(w, h, c, css):
    """Rings of what is known, with one point pushing outwards."""
    css("push", "0%,8%{transform:scaleX(.02);opacity:0}12%{transform:scaleX(.04);opacity:1}55%,86%{transform:scaleX(1);opacity:1}98%{transform:scaleX(.04);opacity:1}100%{transform:scaleX(.02);opacity:0}")
    out = []
    cx, cy = w * (1.16 if w < 700 else 1.02), h * (0.5 if w < 700 else 0.56)
    if w < 700:
        h *= 1.06
    for k in range(13):
        r = h * (0.16 + 0.135 * k)
        out.append(f'<circle cx="{n(cx)}" cy="{n(cy)}" r="{n(r)}" fill="none" stroke="{INK if k == 12 else light(c, .7)}" stroke-opacity="{n(1 if k == 12 else .95 - .05 * k)}" stroke-width="{n(4.6 if k == 12 else 2)}"/>')
    r = h * (0.16 + 0.135 * 12)
    tip = h * 0.34
    arc = lambda a: (cx + r * math.cos(a), cy + r * math.sin(a))
    (ax, ay), (bx, by) = arc(math.pi + 0.16), arc(math.pi - 0.16)
    ex = cx - r - tip
    bump = f"M{n(ax)} {n(ay)}C{n(ax - 6)} {n(cy - 12)} {n(ex + tip * .5)} {n(cy - 9)} {n(ex)} {n(cy)}C{n(ex + tip * .5)} {n(cy + 9)} {n(bx - 6)} {n(cy + 12)} {n(bx)} {n(by)}z"
    out.append(f'<g style="transform-origin:{n(cx - r + 4)}px {n(cy)}px;animation:push 9s ease-in-out infinite"><path d="{bump}" fill="{c}" stroke="{c}" stroke-width="5"/><path d="{bump[:-1]}" fill="none" stroke="{INK}" stroke-width="4.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><circle cx="{n(ex)}" cy="{n(cy)}" r="8" fill="#fff"/></g>')
    return "".join(out)


TEXTURES = [signals, data, learning, network, tokens, cloud, frontier]


def layer(k, W, H, small, prev, corners=""):
    title, can, first, alt = LAYERS[k]
    c, rules = CHAPTER[k], {}
    css = lambda name, rule: rules.setdefault(name, f"@keyframes {name}{{{rule}}}")
    y0 = 0 if prev is None else 30
    if prev is None:
        edge = [(-60, -60), (W + 60, -60)]
    else:
        edge = wave(k, W, y0, 15)
    shape = f"M{line(edge)}V{H + 60}H-60z"
    if small:
        bx, by, bw, bh = 0, 214, W, H - 214 - (0 if prev is None else 0)
    else:
        bx, by, bw, bh = 700, 0 if prev is None else 44, W - 700, H - (0 if prev is None else 44)
    if k in (1, 2, 3, 5):  # these sit inside the layer; the others run off its edge
        px, top, foot = (40, 0, 34) if small else (0, 24 if prev else 34, 16 if prev else 34)
        bx, by, bw, bh = bx + px, by + top, bw - px - (40 if small else 64), bh - top - foot
    if k == 4:
        bh -= 30
    art = f'<g transform="translate({bx} {by})">{TEXTURES[k](bw, bh, c, css)}</g>'
    if k not in (1, 2, 3, 5):
        art = f'<g mask="url(#soft)">{art}</g>'
    seams = "" if prev is None else "".join(
        f'<path d="M{line(edge, dy)}" fill="none" stroke="{dark(c, .5)}" stroke-width="{wd}" stroke-opacity="{op}"/>' for dy, wd, op in ((9, 3.4, .55), (19, 1.8, .4), (33, 1.1, .3))
    )
    if small:
        words = text(str(k + 1), 40, 142, 104, "display", INK) + text(title, 128, 104, 44, "zh", INK) + text(can, 129, 146, 25, "zh-body", INK) + text(first, 129, 183, 21, "zh-body", dark(c, .82))
    else:
        m = (H + (0 if prev is None else 40)) / 2
        words = text(str(k + 1), 62, m + 52, 150, "display", INK) + text(title, 190, m - 22, 50, "zh", INK) + text(can, 192, m + 24, 26, "zh-body", INK) + text(first, 192, m + 64, 20, "zh-body", dark(c, .82))
    clip = f'<clipPath id="rock"><path d="{shape}"/></clipPath>'
    if k not in (1, 2, 3, 5):
        side = "" if small else f'<rect x="{bx - 40}" width="200" height="{H + 60}" fill="url(#side)"/>'
        clip += (
            '<linearGradient id="side"><stop offset=".12"/><stop offset="1" stop-opacity="0"/></linearGradient><linearGradient id="low" x2="0" y2="1"><stop stop-opacity="0"/><stop offset="1"/></linearGradient>'
            f'<mask id="soft" maskUnits="userSpaceOnUse" x="{bx - 20}" y="0" width="{bw + 80}" height="{H + 60}"><rect x="{bx - 20}" width="{bw + 80}" height="{H}" fill="#fff"/>{side}<rect x="{bx - 20}" y="{H - 46}" width="{bw + 80}" height="47" fill="url(#low)"/></mask>'
        )
    body = (f'<rect x="-60" y="-60" width="{W + 120}" height="{H}" fill="{prev}"/>' if prev else "") + f'<g clip-path="url(#rock)"><path d="{shape}" fill="{c}"/>{art}{seams}</g>{words}'
    style = "".join(rules.values())
    if "swell" in rules:
        style += ".swell circle{transform-box:fill-box;transform-origin:center;animation:swell 5s ease-in-out infinite}"
    style += "@media (prefers-reduced-motion:reduce){*{animation:none!important}.go{display:none}}"
    return slice_svg(W, H, f"第 {k + 1} 章 {title}", alt, clip, body, style, corners, c if prev is None else INK)


if __name__ == "__main__":
    save("route.svg", slice_svg(1280, 250, "七章，一层一层往下读", "学习路线的标题", "", trail([(640, -10), (900, 150)], (900, 150, tint(0.7))) + text("七章，一层一层往下读", 64, 132, 58, "zh", SAND) + text("每一层点开就是一章。不必从头开始，从你卡住的那一层挖起。", 66, 186, 24, "zh-body", TEXT)))
    save("route-m.svg", slice_svg(640, 240, "七章，一层一层往下读", "学习路线的标题", "", text("七章，一层一层往下读", 40, 104, 50, "zh", SAND) + text("每一层点开就是一章。", 41, 156, 25, "zh-body", TEXT) + text("从你卡住的那一层挖起就好。", 41, 196, 25, "zh-body", TEXT)))
    for k in range(7):
        prev = CHAPTER[k - 1] if k else INK
        save(f"layer-{k + 1}.svg", layer(k, 1280, 270, False, prev))
        save(f"layer-{k + 1}-m.svg", layer(k, 640, 400, True, prev))
        save(f"chapter-{k + 1}.svg", layer(k, 1280, 280, False, None, "all"))
