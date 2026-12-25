"""Poster slice 1: one landscape that becomes five parts of the subject.

Writes hero.svg and hero-m.svg (the phone layout).
"""
import terrain as M
from atlas import halo, INK, LINE, MUTED, SAND, TEXT, mix, n, save, slice_svg, smil, stops, text, tint

STAGES = [
    ("线性代数", "A = [a_{ij}]", M.matrix),
    ("数据科学", "x ~ p(x)", M.density),
    ("机器学习", "f(x) = 0", M.classifier),
    ("深度学习", "θ ← θ − η∇L", M.loss),
    ("大模型", "e(词) ∈ ℝ^{d}", M.meaning),
]
SEG = 5.0
T = SEG * len(STAGES)
EASE = "0.9 0 0.1 1"  # rests at each landscape, moves quickly between them
Q = 4  # drawing units per pixel, so that path steps can be whole numbers


def path_data(points, floor):
    p = [(round(x * Q), round(y * Q)) for x, y in points]
    steps = "".join(f"{b[0] - a[0]}{b[1] - a[1]:+d} ".replace("+", " ") for a, b in zip(p, p[1:]))
    return f"M{p[0][0]} {p[0][1]}l{steps.strip()}V{floor * Q}H{p[0][0]}z"


def shown(k, inner, lead=1.45, fade=0.45):
    """Visible only while landscape k is at rest."""
    c = k * SEG
    if k == 0:
        fr = [(0, 1), (lead - fade, 1), (lead, 0), (T - lead, 0), (T - lead + fade, 1), (T, 1)]
    else:
        fr = [(0, 0), (c - lead, 0), (c - lead + fade, 1), (c + lead - fade, 1), (c + lead, 0), (T, 0)]
    return f'<g opacity="{1 if k == 0 else 0}">{smil("opacity", fr, T)}{inner}</g>'


def pin(v, x, y, z, label, note="", up=46, colour=SAND, size=20):
    """A place name on the map: dot, stem, name."""
    px, py = v.project(x, y, z)
    out = (
        f'<path d="M{n(px)} {n(py)}v{-up}" stroke="{colour}" stroke-width="1.4"/>'
        f'<circle cx="{n(px)}" cy="{n(py)}" r="3.6" fill="{colour}"/>'
        + halo(label, px, py - up - 9, size, colour)
    )
    return out


def build(name, W, H, view, title, rail):
    v = view
    rows = len(v.base)
    defs = [f'<linearGradient id="ramp">{stops()}</linearGradient>']
    deep = lambda fog: stops(lambda o, c: mix(INK, c, (0.10 + 0.42 * o) * fog))
    for band in range(4):
        defs.append(f'<linearGradient id="deep{band}">{deep(0.45 + 0.183 * band)}</linearGradient>')
    move, still = [], []
    for i in range(rows):
        states = [path_data(v.row(i, f)[0], H + 60) for *_, f in STAGES]
        s = v.depth(v.base[i])[0]
        near = i / (rows - 1)
        span = f'gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="{n(v.base[i] * Q)}" y2="{n((v.base[i] - v.relief * s) * Q)}"'
        defs.append(f'<linearGradient id="r{i}" {span} href="#ramp"/><linearGradient id="q{i}" {span} href="#deep{min(3, int(near * 7))}"/>')
        look = f'fill="url(#q{i})" stroke="url(#r{i})" stroke-width="{n((0.9 + 0.9 * near) * Q)}" stroke-opacity="{n(min(1, 0.3 + 1.5 * near))}"'
        frames = [(k * SEG, d) for k, d in enumerate(states + states[:1])]
        move.append(f'<path {look} d="{states[0]}">{smil("d", frames, T, EASE)}</path>')
        still.append(f'<path {look} d="{states[3]}"/>')

    over = []
    # 1 a matrix entry
    r, c = max(((r, c) for r in range(2, 6) for c in range(3, 9)), key=lambda rc: M.MATRIX[rc[0]][rc[1]])
    mx, my = ((c + 0.5) / M.COLS * 2 - 1) * 1.22, ((r + 0.5) / M.ROWS * 2 - 1) * 0.86
    over.append(shown(0, pin(v, mx, my, M.matrix(mx, my), f"a_{{{r + 1}{c + 1}}} = {M.MATRIX[r][c]:.2f}", up=92, size=23)))
    # 2 the samples, resting on their own density
    dots = "".join(
        f'<circle cx="{n(px)}" cy="{n(py)}" r="3"/>' for px, py in (v.project(a, b, M.density(a, b) + 0.035) for a, b, _ in M.POINTS)
    )
    top = max(M.POINTS, key=lambda p: M.density(p[0], p[1]))
    over.append(shown(1, f'<g fill="{SAND}">{dots}</g>' + pin(v, top[0], top[1], M.density(top[0], top[1]) + 0.03, "数据最密处")))
    # 3 the line where the classifier changes its mind
    lines = ""
    best = []
    for line, _ in M.contour(M.decision, 0):
        run = [(a, b) for a, b in line if M.shore(a, b) > 0.35]
        if len(run) > len(best):
            best = run
        if len(run) > 8:
            lines += "M" + "L".join(f"{n(px)} {n(py)}" for px, py in (v.project(a, b, M.classifier(a, b) + 0.012) for a, b in run))
    marks = "".join(
        f'<circle cx="{n(px)}" cy="{n(py)}" r="3.4" fill="{tint(1) if k else "#6fd3c8"}" stroke="{INK}" stroke-width="1"/>'
        for px, py, k in ((*v.project(a, b, M.classifier(a, b) + 0.03), k) for a, b, k in M.POINTS)
    )
    mid = min(best, key=lambda p: abs(p[1] + 0.45))
    over.append(shown(2, marks + f'<path d="{lines}" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>' + pin(v, *mid, M.classifier(*mid), "决策边界", up=58)))
    # 4 descent with momentum
    route = [v.project(a, b, M.loss(a, b) + 0.02) for a, b in M.descend(0.95)]
    keep = [route[0]]
    for p in route[1:]:
        if (p[0] - keep[-1][0]) ** 2 + (p[1] - keep[-1][1]) ** 2 > 16:
            keep.append(p)
    d = "M" + "L".join(f"{n(px)} {n(py)}" for px, py in keep)
    a, z = 3 * SEG - 1.2, 3 * SEG + 1.0
    trail = (
        f'<path d="{d}" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1">'
        + smil("stroke-dashoffset", [(0, 1), (a, 1), (z, 0), (T, 0)], T) + "</path>"
        f'<circle r="7.5" fill="#fff"><animateMotion dur="{n(T)}s" repeatCount="indefinite" calcMode="linear" path="{d}" keyTimes="0;{a / T:.4f};{z / T:.4f};1" keyPoints="0;0;1;1"/></circle>'
    )
    lows = [(-0.91 / 2.1, 0.13 / 2.9, "局部极小"), (1.30 / 2.1, 0.86 / 2.9, "全局最小")]
    over.append(shown(3, trail + "".join(pin(v, x, y, M.loss(x, y), t, up=96 if i else 74) for i, (x, y, t) in enumerate(lows))))
    # 5 words as towns
    over.append(shown(4, "".join(pin(v, x, y, M.meaning(x, y), t, up=26, size=22) for x, y, _, _, t in M.PLACES)))

    defs.append(
        f'<linearGradient id="foot" x2="0" y2="1"><stop stop-color="{INK}" stop-opacity="0"/><stop offset=".46" stop-color="{INK}" stop-opacity=".94"/><stop offset=".6" stop-color="{INK}"/></linearGradient>'
    )
    foot = f'<rect x="-60" y="{H - 230}" width="{W + 120}" height="290" fill="url(#foot)"/>'
    css = ".still{display:none}@media (prefers-reduced-motion:reduce){.move{display:none}.still{display:inline}}"
    body = (
        f'<g class="move"><g transform="scale({n(1 / Q)})">{"".join(move)}</g>{"".join(over)}</g>'
        f'<g class="still" transform="scale({n(1 / Q)})">{"".join(still)}</g>{foot}{title}{rail}'
    )
    save(
        name,
        slice_svg(W, H, "Data Science Master", "A landscape of fine contour lines slowly changes shape: the entries of a matrix, the density of a dataset, a classifier's decision surface, a loss landscape with a descent path, and a map of word meanings.", "".join(defs), body, css, "top"),
    )


def rail(x0, x1, y, size, formulas=True):
    """The five stages under the landscape, with a marker that keeps time."""
    k = len(STAGES)
    step = (x1 - x0) / k
    out = [f'<path d="M{x0} {y}H{x1}" stroke="{LINE}" stroke-width="2"/>']
    for i, (zh, formula, _) in enumerate(STAGES):
        x = x0 + i * step
        c, lead = i * SEG, SEG / 2
        lit = [(0, 1), (lead - 0.3, 1), (lead + 0.3, 0), (T - lead - 0.3, 0), (T - lead + 0.3, 1), (T, 1)] if i == 0 else [(0, 0), (c - lead - 0.3, 0), (c - lead + 0.3, 1), (c + lead - 0.3, 1), (c + lead + 0.3, 0), (T, 0)]
        colour = tint(0.3 + 0.7 * i / (k - 1))
        out.append(text(zh, x, y + size * 1.75, size, "zh", MUTED))
        out.append(
            f'<g opacity="{int(i == 0)}">{smil("opacity", lit, T)}<path d="M{n(x)} {y}h{n(step - 24)}" stroke="{colour}" stroke-width="4"/>'
            + text(zh, x, y + size * 1.75, size, "zh", SAND) + "</g>"
        )
        if formulas:
            out.append(text(formula, x, y + size * 1.75 + 30, 19, "body", MUTED))
    return "".join(out)


def headline(x, y, size, zh, gap):
    return (
        text("Data Science", x, y, size, "display", SAND, track=-0.035)
        + text("Master", x, y + size * 1.0, size, "display", SAND, track=-0.035)
        + text("从矩阵到大模型的一张地图", x + 2, y + size + gap, zh, "zh", tint(0.7))
    )


if __name__ == "__main__":
    build(
        "hero.svg", 1280, 800,
        M.View(1280, far=384, near=850, cx=835, focus=505, ratio=1.9, relief=0.40, rows=66, cols=124),
        headline(62, 146, 92, 34, 62) + text("Matrices, data, models and", 65, 348, 20, "body", TEXT) + text("language as one landscape.", 65, 376, 20, "body", TEXT),
        rail(64, 1240, 694, 25),
    )
    build(
        "hero-m.svg", 640, 900,
        M.View(640, far=400, near=900, cx=330, focus=292, ratio=1.75, relief=0.62, rows=60, cols=84),
        headline(40, 118, 78, 35, 66),
        rail(40, 612, 810, 24, formulas=False),
    )
