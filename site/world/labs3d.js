/* Three ideas as builds: a matrix that stretches a ring, the kernel trick, one row of attention. */
import * as THREE from "three";
import { Set3 } from "./studio.js";
import { Kit, BRICK, PLATE, C, place, paint } from "./bricks.js";
import { Robot, FONT, words, rewrite, roundRect } from "./props.js";
import D from "./data.json";
const { sin, cos, sqrt, abs, min, max, PI, hypot, exp, atan2, round } = Math;
const RAINBOW = ["red", "#ea4a1f", "orange", "#fba81f", "yellow", "lime", "green", "#1f9a7d", "azure", "blue", "violet", "pink"];
const lay = (p, x, z, y, len, ang) => { Object.assign(p, { x, y, z, rx: 0, ry: ang, rz: -PI / 2, sy: max(1e-3, len) }); place(p); }; // a bar lying flat along `ang`

export const UNIT = 4.4;
export class EigenSet {
  constructor(studio) {
    this.set = new Set3(studio, { reach: 21, target: [0, 0, 0] }); const base = new Kit(); base.add("t30x22", "white", 0, 0, 0); base.build(); this.plate = base; this.top = PLATE;
    base.print(29.4, 21.4, (g, w, h) => { const u = w / 29.4; g.strokeStyle = "#cfd8de"; g.lineWidth = u * 0.09; g.beginPath(); for (let x = -3; x <= 3; x++) { g.moveTo(w / 2 + x * UNIT * u, 0); g.lineTo(w / 2 + x * UNIT * u, h); } for (let y = -2; y <= 2; y++) { g.moveTo(0, h / 2 + y * UNIT * u); g.lineTo(w, h / 2 + y * UNIT * u); } g.stroke(); g.strokeStyle = "#9fb0bb"; g.lineWidth = u * 0.14; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); g.setLineDash([u * 0.5, u * 0.4]); g.strokeStyle = "#8b9aa5"; g.beginPath(); g.arc(w / 2, h / 2, UNIT * u, 0, 7); g.stroke(); }, 0, PLATE + 0.004, 0, { rx: -PI / 2, res: 40 });
    const k = (this.kit = new Kit()); this.N = 48; this.ring = Array.from({ length: this.N }, (_, i) => k.add("rp1", RAINBOW[Math.floor((i / this.N) * 12)], 0, PLATE, 0, { s: 0.94 }));
    this.gold = Array.from({ length: 44 }, () => k.add("b1x1h2", "yellow", 0, -9, 0)); this.arms = [k.add("bar", "red", 0, 0, 0, { sx: 2, sz: 2 }), k.add("bar", "blue", 0, 0, 0, { sx: 2, sz: 2 })]; this.tips = [k.add("ball", "red", 0, 0, 0, { s: 1.5 }), k.add("ball", "blue", 0, 0, 0, { s: 1.5 })]; k.build();
    this.robot = new Robot("green").at(12.6, PLATE, 7.2, -0.6); this.set.add(base.group, k.group, this.robot.group); this.put([1, 0, 0, 1]);
  }
  put(m, { arms = 1 } = {}) {
    const A = (x, y) => [m[0] * x + m[1] * y, m[2] * x + m[3] * y], u = UNIT; this.m = m;
    this.ring.forEach((p, i) => { const t = (i / this.N) * 2 * PI, [x, y] = A(cos(t), sin(t)); Object.assign(p, { x: x * u, z: -y * u, ry: t }); place(p); });
    let n = 0; const e = eigen(m);
    for (const q of e) if (q.v) { const c = min(11, max(1, round(abs(q.l) * u))), ang = atan2(q.v[1], q.v[0]); for (const s of [-1, 1]) for (let i = 0; i < c && n < this.gold.length; i++) { const r = s * (i + 0.5) * ((abs(q.l) * u) / c); Object.assign(this.gold[n], { x: q.v[0] * r, z: -q.v[1] * r, y: PLATE, ry: ang }); place(this.gold[n++]); } }
    while (n < this.gold.length) { this.gold[n].y = -9; place(this.gold[n++]); }
    [[m[0], m[2]], [m[1], m[3]]].forEach(([x, y], i) => { const L = hypot(x, y) * u * arms; lay(this.arms[i], 0, 0, PLATE + 1.35, L, atan2(y, x)); this.arms[i].sx = this.arms[i].sz = 2 * arms + 1e-3; place(this.arms[i]); Object.assign(this.tips[i], { x: x * u, z: -y * u, y: PLATE + 1.35, s: 1 }); this.tips[i].sx = this.tips[i].sy = this.tips[i].sz = 1.5 * arms + 1e-3; place(this.tips[i]); });
    return e;
  }
}
export function eigen([a, b, c, d]) {
  const half = (a + d) / 2, root = half * half - (a * d - b * c); if (root < -1e-9) return [];
  const r = sqrt(max(0, root)); if (r < 1e-6 && abs(b) < 1e-9 && abs(c) < 1e-9) return [{ l: half, all: true }];
  return (r < 1e-6 ? [half] : [half + r, half - r]).map((l) => { const v = abs(b) > 1e-9 ? [b, l - a] : abs(c) > 1e-9 ? [l - d, c] : abs(l - a) < abs(l - d) ? [1, 0] : [0, 1], n = hypot(...v); return { l, v: [v[0] / n, v[1] / n] }; });
}

export class KernelSet {
  constructor(studio) {
    this.set = new Set3(studio, { reach: 20, target: [0, 0, 0] }); const base = new Kit(); base.add("p20x20", "white", 0, 0, 0); base.build();
    let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), used = new Set(); this.u = 3.9; this.rise = 1.3;
    const k = (this.kit = new Kit()); this.pts = [];
    const spot = (r0, r1, cls, n) => { for (let i = 0, t = 0; i < n && t < 9999; t++) { const X = Math.floor(rnd() * 20) - 9.5, Z = Math.floor(rnd() * 20) - 9.5, r = hypot(X, Z) / this.u, id = `${X},${Z}`; if (r < r0 || r > r1 || used.has(id)) continue; used.add(id); i++; this.pts.push({ X, Z, r, cls, post: k.add("bar", cls ? "#3f8fe0" : "#f0604f", X, PLATE, Z, { sx: 2.9, sz: 2.9 }), top: k.add("r1", cls ? "blue" : "red", X, PLATE, Z) }); } };
    spot(0, 1.02, 0, 30); spot(1.62, 2.5, 1, 74); this.ring = Array.from({ length: 60 }, () => k.add("rt1", "yellow", 0, -9, 0, { s: 0.6 })); k.build();
    const g = (this.glass = new Kit()); g.add("t21x21", "#9fdcf2", 0, 0, 0, { glass: true }); g.build(); this.set.add(base.group, k.group, g.group); this.put(0, 0.6);
  }
  hide() { for (const d of this.ring) { d.y = -9; place(d); } }
  put(up, z0) {
    let right = 0; for (const p of this.pts) { const z = up * p.r * p.r, y = z * this.rise; p.post.sy = max(1e-3, y); p.top.y = PLATE + y; place(p.post); place(p.top); if ((z > z0 ? 1 : 0) === p.cls) right++; }
    this.glass.group.position.y = PLATE + z0 * this.rise + 0.4; const r = up > 0.02 ? sqrt(z0 / up) : 9;
    this.ring.forEach((d, i) => { const t = (i / this.ring.length) * 2 * PI, ok = r * this.u < 10; Object.assign(d, { x: cos(t) * r * this.u, z: sin(t) * r * this.u, y: ok ? PLATE + z0 * this.rise + 0.62 : -9 }); place(d); }); return right;
  }
}

export const softmax = D.scores.map((r) => { const e = r.map(exp), s = e.reduce((a, b) => a + b); return e.map((v) => v / s); });
export const WORDS = D.words;
/** One brick is 5%. */
export class AttentionSet {
  constructor(studio) {
    this.set = new Set3(studio, { reach: 25, target: [0, 0, 0] }); const base = new Kit(); base.add("p42x12", "white", 0, 0, 0); base.build(); const k = (this.kit = new Kit()); this.x = WORDS.map((_, i) => (i - (WORDS.length - 1) / 2) * 5);
    this.keys = WORDS.map((w, i) => { const g = new Kit(), body = g.add("b4x2h4", "white", 0, 0, 0); g.build(); g.board = g.print(3.8, 1.5, words(w, { size: 0.86 }), 0, 0.8, 0.995, { res: 90, glow: 0.25 }); g.body = body; g.group.position.set(this.x[i], PLATE, 3.4); this.set.add(g.group); return g; });
    this.stack = WORDS.map((_, i) => Array.from({ length: 20 }, (_, r) => k.add("b4x2", "yellow", this.x[i], -99, 0))); k.build();
    this.tags = WORDS.map((_, i) => { const g = new Kit(); g.add("t3x1h4", "white", 0, 0, 0); g.build(); g.board = g.print(2.9, 1.5, words("0%", { size: 0.7 }), 0, 0.8, 0.5, { res: 80, glow: 0.3 }); this.set.add(g.group); return g; });
    this.set.add(base.group, k.group); this.robot = new Robot("azure"); this.set.add(this.robot.group); this.put(5, 1);
  }
  /** Show word `on`; `t` from 0 to 1 drops the bricks in. */
  put(on, t = 1, from = on) {
    const w = softmax[on];
    this.keys.forEach((g, i) => { const c = i === on ? "red" : i > on ? "#dfe3e6" : "white"; if (g.shade !== c) { paint(g.body, c); rewrite(g.board, WORDS[i], { size: 0.86, ink: i === on ? "white" : i > on ? "#a3abb1" : "black" }); g.shade = c; } g.group.position.y = PLATE + (i === on ? 0.35 * min(1, t * 6) : 0); });
    this.stack.forEach((list, i) => { const n = i <= on ? max(1, round(w[i] * 20)) : 0; list.forEach((p, r) => { const q = min(1, max(0, (t - 0.1 - r * 0.045) / 0.13)); p.y = r < n && q > 0 ? PLATE + r * BRICK + (1 - q) * (1 - q) * 9 : -99; const c = w[i] > 0.5 ? "red" : w[i] > 0.25 ? "orange" : w[i] > 0.12 ? "yellow" : "azure"; if (p.shade !== c) { paint(p, c); p.shade = c; } place(p); });
      const g = this.tags[i], q = min(1, max(0, (t - 0.14 - n * 0.045) / 0.12)), txt = i <= on ? `${round(w[i] * 100)}%` : ""; g.group.visible = i <= on && q > 0; if (g.txt !== txt) { rewrite(g.board, txt, { size: 0.7 }); g.txt = txt; } g.group.position.set(this.x[i], PLATE + n * BRICK + (1 - q) * 6, 0); });
    const best = w.indexOf(max(...w)), hop = from === on ? 0 : min(1, t * 5), x = this.x[from] + (this.x[on] - this.x[from]) * (from === on ? 1 : hop); this.robot.at(x, PLATE + 1.8 + (from === on ? 0.35 : sin(hop * PI) * 3 + 0.35 * hop), 3.4, best === on ? 0 : -1.05); this.robot.arm(0.06, 0.06 + 0.42 * min(1, max(0, t * 5 - 1)));
  }
}
