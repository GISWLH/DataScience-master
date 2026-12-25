"""Isometric bricks for the observatory (standard library only)."""
import math

from lettering import n

# One colour per chapter. Everything in the README reuses these.
BLUE, YELLOW, GREEN, RED = "#1a5ae0", "#ffcb1f", "#12a150", "#e5322d"
ORANGE, AZURE, WHITE = "#ff7d1a", "#45bff0", "#f5f3ee"
INK, NIGHT = "#10203f", "#0b1c4a"

C, S = math.cos(math.radians(30)), 0.5


def iso(x, y, z=0.0):
    """World to screen, in brick units. x runs right-down, y left-down, z up."""
    return (x - y) * C, (x + y) * S - z


def pts(points, u=1.0, ox=0.0, oy=0.0):
    return " ".join(f"{n(ox + px * u)},{n(oy + py * u)}" for px, py in points)


def stud(cx, cy, u, r=0.3, h=0.2):
    """One stud whose base is centred on the screen point (cx, cy)."""
    a, b = r * 1.2247 * u, r * 0.7071 * u
    k = h * u
    return (
        f'<path d="M{n(cx - a)} {n(cy - k)}v{n(k)}a{n(a)} {n(b)} 0 0 0 {n(2 * a)} 0v{n(-k)}z" fill="currentColor"/>'
        f'<path d="M{n(cx - a)} {n(cy - k)}v{n(k)}a{n(a)} {n(b)} 0 0 0 {n(2 * a)} 0v{n(-k)}z" fill="#000" fill-opacity=".2"/>'
        f'<ellipse cx="{n(cx)}" cy="{n(cy - k)}" rx="{n(a)}" ry="{n(b)}" fill="currentColor"/>'
        f'<ellipse cx="{n(cx)}" cy="{n(cy - k)}" rx="{n(a)}" ry="{n(b)}" fill="#fff" fill-opacity=".34"/>'
    )


def brick(w=1, d=1, h=1.0, u=1.0, studs=True, stud_r=0.3):
    """A w x d brick; its local origin is the back corner of its base (0,0,0)."""
    P = lambda x, y, z: iso(x, y, z)
    top = [P(0, 0, h), P(w, 0, h), P(w, d, h), P(0, d, h)]
    left = [P(0, d, h), P(w, d, h), P(w, d, 0), P(0, d, 0)]
    right = [P(w, 0, h), P(w, d, h), P(w, d, 0), P(w, 0, 0)]
    hull = [P(0, 0, h), P(w, 0, h), P(w, 0, 0), P(w, d, 0), P(0, d, 0), P(0, d, h)]
    out = [
        f'<polygon points="{pts(hull, u)}" fill="currentColor" stroke="currentColor" stroke-width="{n(.02 * u)}"/>',
        f'<polygon points="{pts(top, u)}" fill="#fff" fill-opacity=".2"/>',
        f'<polygon points="{pts(left, u)}" fill="#000" fill-opacity=".07"/>',
        f'<polygon points="{pts(right, u)}" fill="#000" fill-opacity=".26"/>',
    ]
    edge = [P(0, d, h), P(w, d, h), P(w, 0, h)]
    out.append(
        f'<polyline points="{pts(edge, u)}" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="{n(.035 * u)}"/>'
    )
    if studs:
        for i in range(int(w)):
            for j in range(int(d)):
                sx, sy = P(i + 0.5, j + 0.5, h)
                out.append(stud(sx * u, sy * u, u, stud_r))
    return "".join(out)
