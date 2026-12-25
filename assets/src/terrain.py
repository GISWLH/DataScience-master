"""Five surfaces from the subject itself, and a perspective view of them.

Every function maps (x, y) with x in [-1.5, 1.5] and y in [-1, 1] to a height in 0..1.
"""
import json
import math
import random

from lettering import HERE

DATA = json.loads((HERE / "terrain.json").read_text())
smooth = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(min(1.0, max(0.0, (v - a) / (b - a))))
bump = lambda x, y, a, b, s: math.exp(-((x - a) ** 2 + (y - b) ** 2) / s)


def shore(x, y, rx=1.42, ry=0.98):
    """1 inland, falling to 0 at the edge of the map."""
    r = ((abs(x) / rx) ** 2.6 + (abs(y) / ry) ** 2.6) ** (1 / 2.6)
    return 1 - smooth(0.72, 1.0, r)


_rnd = random.Random(4)
COLS, ROWS = 11, 7
MATRIX = [
    [min(1, max(0.08, 0.5 + 0.38 * math.sin(r * 0.9 + 0.5) * math.cos(c * 0.62 - 0.6) + _rnd.uniform(-0.2, 0.2))) for c in range(COLS)]
    for r in range(ROWS)
]


def matrix(x, y):
    """The entries of a matrix as plateaus."""
    u, v = (x / 1.22 + 1) / 2 * COLS, (y / 0.86 + 1) / 2 * ROWS
    if not (0 <= u < COLS and 0 <= v < ROWS):
        return 0.0
    fu, fv = u % 1, v % 1
    edge = smooth(0.04, 0.2, min(fu, 1 - fu)) * smooth(0.04, 0.2, min(fv, 1 - fv))
    return MATRIX[int(v)][int(u)] * edge * 0.8


POINTS = [(a * 1.35, b * 1.0, k) for a, b, k in DATA["points"]]


def density(x, y):
    """Kernel density of the 100 Iris samples."""
    return min(1.0, sum(bump(x, y, a, b, 0.03) for a, b, _ in POINTS) / 11.5)


def decision(x, y):
    """The decision function of an RBF support vector machine fitted to them."""
    a, b = x / 1.35, y
    return sum(c * math.exp(-DATA["gamma"] * ((a - p) ** 2 + (b - q) ** 2)) for c, (p, q) in zip(DATA["coef"], DATA["sv"])) + DATA["b"]


def classifier(x, y):
    return (0.46 + 0.4 * math.tanh(decision(x, y) * 1.15)) * shore(x, y)


def loss_value(x, y):
    """A non-convex loss with a shallow pit and a deep one."""
    p, q = x * 2.1, y * 2.9
    return (
        2.35 + 0.05 * (p * p + q * q) - 2.2 * bump(p, q, 1.35, 0.9, 1.9) - 0.8 * bump(p, q, -1.05, 0.1, 0.6)
        + 0.75 * bump(p, q, 1.2, -1.7, 0.9) + 0.55 * bump(p, q, -1.9, -1.6, 0.8) + 0.35 * bump(p, q, -0.4, 1.9, 0.7)
    )


def loss(x, y):
    return min(1.0, max(0.0, (loss_value(x, y) - 0.25) / 2.9)) * shore(x, y, 1.5, 1.05)


PLACES = [  # (x, y, height, spread, name): an illustrative map of word meanings
    (-0.95, -0.42, 0.80, 0.030, "猫"), (-0.70, -0.20, 0.72, 0.026, "狗"),
    (0.05, -0.50, 0.95, 0.034, "矩阵"), (0.30, -0.26, 0.80, 0.030, "向量"),
    (0.98, -0.30, 0.78, 0.030, "北京"), (1.14, 0.02, 0.62, 0.026, "上海"),
    (-0.42, 0.45, 0.62, 0.030, "雨"), (-0.14, 0.62, 0.52, 0.028, "云"),
    (0.72, 0.52, 0.66, 0.032, "模型"),
]


def meaning(x, y):
    hills = sum(h * bump(x, y, a, b, s) for a, b, h, s, _ in PLACES)
    land = sum(0.2 * bump(x, y, a, b, 0.16) for a, b, *_ in PLACES)
    return min(1.0, hills * 0.86 + min(0.24, land)) * shore(x, y, 1.6, 1.08)


class View:
    """Pinhole camera. Rows are evenly spaced on screen, far to near."""

    def __init__(self, w, far, near, cx, focus=510.0, ratio=2.0, relief=0.5, rows=72, cols=132, margin=40):
        self.w, self.cx, self.relief, self.margin = w, cx, relief, margin
        s_near, s_far = focus, focus / ratio
        self.h = (near - far) / (s_near - s_far)
        self.top = far - self.h * s_far
        self.d_near, self.d_far, self.f = 1 / s_near, 1 / s_far, 1.0
        self.base = [far + (near - far) * i / (rows - 1) for i in range(rows)]
        self.cols = cols

    def depth(self, sy):
        """Screen baseline -> (pixels per unit, map y)."""
        s = (sy - self.top) / self.h
        return s, 1 - 2 * (1 / s - self.d_near) / (self.d_far - self.d_near)

    def project(self, x, y, z=0.0):
        s = 1 / (self.d_near + (1 - y) / 2 * (self.d_far - self.d_near))
        return self.cx + x * s, self.top + self.h * s - z * self.relief * s

    def row(self, i, f):
        """Screen points of one profile line of the surface f."""
        s, y = self.depth(self.base[i])
        out = []
        for k in range(self.cols):
            sx = -self.margin + (self.w + 2 * self.margin) * k / (self.cols - 1)
            out.append((sx, self.base[i] - f((sx - self.cx) / s, y) * self.relief * s))
        return out, s, y


def descend(momentum, rate=0.02, steps=260, start=(-2.4, -0.9)):
    """Gradient descent on loss_value, returned as map coordinates."""
    f = lambda p, q: loss_value(p / 2.1, q / 2.9)
    (p, q), a, b, h, path = start, 0.0, 0.0, 1e-4, []
    for _ in range(steps + 1):
        path.append((p / 2.1, q / 2.9))
        a = momentum * a + (f(p + h, q) - f(p - h, q)) / (2 * h)
        b = momentum * b + (f(p, q + h) - f(p, q - h)) / (2 * h)
        p, q = p - rate * a, q - rate * b
    return path


def contour(f, level, x0=-1.5, x1=1.5, y0=-1.0, y1=1.0, nx=150, ny=100):
    """Marching squares: the closed or open polylines where f = level."""
    xs = [x0 + (x1 - x0) * i / nx for i in range(nx + 1)]
    ys = [y0 + (y1 - y0) * j / ny for j in range(ny + 1)]
    g = [[f(x, y) - level for x in xs] for y in ys]
    cut = lambda a, b: a / (a - b)
    links = {}

    def join(p, q):
        links.setdefault(p, []).append(q)
        links.setdefault(q, []).append(p)

    where = {}

    def edge(kind, i, j):
        key = (kind, i, j)
        if key not in where:
            if kind == "h":
                where[key] = (xs[i] + (xs[i + 1] - xs[i]) * cut(g[j][i], g[j][i + 1]), ys[j])
            else:
                where[key] = (xs[i], ys[j] + (ys[j + 1] - ys[j]) * cut(g[j][i], g[j + 1][i]))
        return key

    for j in range(ny):
        for i in range(nx):
            a, b, c, d = g[j][i] > 0, g[j][i + 1] > 0, g[j + 1][i + 1] > 0, g[j + 1][i] > 0
            hit = []
            if a != b:
                hit.append(edge("h", i, j))
            if b != c:
                hit.append(edge("v", i + 1, j))
            if c != d:
                hit.append(edge("h", i, j + 1))
            if d != a:
                hit.append(edge("v", i, j))
            for k in range(0, len(hit) - 1, 2):
                join(hit[k], hit[k + 1])
    lines, seen = [], set()
    for start in sorted(links, key=lambda k: len(links[k])):
        if start in seen:
            continue
        line, at = [start], start
        seen.add(start)
        while True:
            onward = [k for k in links[at] if k not in seen]
            if not onward:
                break
            at = onward[0]
            seen.add(at)
            line.append(at)
        closed = len(line) > 2 and start in links[at]
        lines.append(([where[k] for k in line], closed))
    return lines
