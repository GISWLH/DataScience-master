/* The first five screens: the brick field with the things that live on each landscape. */
import * as THREE from "three";
import { Set3 } from "./studio.js";
import { Kit, PLATE, place, paint, reseed, rnd } from "./bricks.js";
import { Terrain, NX, NZ, PITCH, points, added, places, cellCentre, loss, descend, clamp, smooth, toStud, M } from "./terrain.js";
import { Robot, sign, flag, rewrite } from "./props.js";

export const START = [-2.4 / 2.1, -0.9 / 2.9];
// turn, tilt, distance; where the robot stands and which way it faces
export const VIEW = [[-0.46, 0.6, 118], [-0.3, 0.56, 118], [0.24, 0.62, 118], [-0.2, 0.9, 120], [0.3, 0.66, 118]];
const STAND = [[-24.5, 18.6, 0.2], [24, 17.6, -0.5], [0.5, 18.6, 0.1], [-24.5, 11.5, 0.5], [-24, 15.2, 0.4]];
const hop = (t) => Math.abs(Math.sin(t * Math.PI));

export class Atlas {
  constructor(studio) {
    this.set = new Set3(studio, { reach: 37, target: [0, -PLATE, 0] }); this.field = new Terrain(); this.robot = new Robot(); this.balls = []; this.time = 0; this.word = 2;
    this.set.add(this.field.group, this.robot.group);
    const used = new Set(), spot = (x, y) => { let [X, Z] = toStud(x, y), i = Math.floor(X + NX / 2), j = Math.floor(Z + NZ / 2); for (let r = 0; r < 4; r++) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { const k = `${i + a},${j + b}`; if (Math.max(Math.abs(a), Math.abs(b)) === r && i + a >= 0 && i + a < NX && j + b >= 0 && j + b < NZ && !used.has(k)) { used.add(k); return [i + a - NX / 2 + 0.5, j + b - NZ / 2 + 0.5]; } } return [X, Z]; };
    this.spot = spot; const f = (this.flowers = new Kit()); this.buds = []; reseed(5);
    for (const p of points) this.bud(...spot(p.x, p.y), p.k); for (let i = 0; i < 60; i++) this.bud(0, 0, 0, true);
    f.build();
    this.names = places.map(([x, y, , , w]) => { const s = sign(w, { w: w.length > 1 ? 6 : 4, h: 2.8, post: 2.2 }); [s.x, s.z] = toStud(x, y); s.group.position.set(s.x, 0, s.z); return s; });
    this.flag = flag("red", 5); [this.flag.x, this.flag.z] = [15.5, 2.5];
    this.pin = sign("0.00", { w: 6, h: 2.8, post: 5, back: "black", ink: "white" }); this.tag = sign("", { w: 9, h: 2.8, post: 5, back: "yellow" });
    this.trail = new Kit(); this.dots = Array.from({ length: 220 }, () => this.trail.add("rt1", "yellow", 0, -9, 0, { s: 0.55 })); this.beads = Array.from({ length: 6 }, () => this.trail.add("ball", "orange", 0, -9, 0, { s: 1.5 })); this.trail.build();
    this.ends = Array.from({ length: 6 }, () => sign("", { w: 9, h: 2.6, post: 3.4 }));
    this.set.add(f.group, this.flag.group, this.pin.group, this.tag.group, this.trail.group, ...this.names.map((n) => n.group), ...this.ends.map((n) => n.group));
    this.chosen = [5, 6]; this.probe = null; this.turn = VIEW[0][0]; this.pose(0);
  }
  bud(x, z, k, spare = false) { const c = k ? "yellow" : "violet", f = this.flowers, b = { x, z, k, spare, w: spare ? 0 : 1, stem: f.add("bar", "forest", x, 0, z, { sx: 0.9, sz: 0.9 }), head: f.add("flower", c, x, 0, z, { ry: rnd() * 6 }), mid: f.add("rt1", k ? "orange" : "yellow", x, 0, z, { s: 0.3 }) }; this.buds.push(b); return b; }
  /** Release a ball. Returns where it ends. */
  drop(x, y, m, start = 0) { const path = descend(x, y, m), end = path[path.length - 1]; if (this.balls.length > 5) this.balls.shift(); this.balls.push({ path, m, start, end: loss(...end) }); return end; }
  /** `pos` runs from 0 (matrix) to 4 (words); `time` in seconds moves the balls. */
  pose(pos, time = 0, { sweep = [0.5, 1] } = {}) {
    const a = Math.min(4, Math.floor(pos)), part = pos - a, t = a === 4 ? 0 : clamp((part - sweep[0]) / (sweep[1] - sweep[0])), b = Math.min(4, a + 1), F = this.field, id = `${a},${t.toFixed(3)}`;
    if (id !== this.id || this.fresh) { F.show(a, b, t); this.id = id; this.fresh = false; }
    const on = (k) => (a === k ? 1 - smooth(0, 0.3, t) : 0) + (b === k && a !== k ? smooth(0.75, 1, t) : 0); // how present a landscape's own things are
    const near = t > 0.5 ? b : a, e = smooth(0.1, 0.9, t), mix = (p, q) => p + (q - p) * e; this.near = near; this.view = VIEW[a].map((v, i) => mix(v, VIEW[b][i]));

    const grown = Math.max(on(1), on(2), a === 1 ? 1 : 0); // flowers stay for the classifier
    for (const f of this.buds) { const s = grown * f.w, y = F.at(f.x, f.z), h = 0.9; f.stem.y = y; f.stem.sy = h * s; f.head.y = y + h * s; f.head.sx = f.head.sy = f.head.sz = 1.55 * s; f.mid.y = f.head.y + 0.5 * s; f.mid.sx = f.mid.sz = 0.55 * s; f.mid.sy = 0.6 * s; f.head.x = f.stem.x = f.mid.x = f.x; f.head.z = f.stem.z = f.mid.z = f.z; place(f.stem); place(f.head); place(f.mid); }
    const w = on(4); this.names.forEach((n, i) => { n.group.position.y = F.at(n.x, n.z) - (1 - w) * 3; n.group.scale.setScalar(Math.max(1e-3, w * (i === this.word ? 1.25 : 1))); n.group.visible = w > 0; });
    const r3 = on(3); this.flag.group.position.set(this.flag.x, F.at(this.flag.x, this.flag.z) - (1 - r3) * 6, this.flag.z); this.flag.group.visible = r3 > 0;

    let d = 0; this.ends.forEach((s) => { s.group.visible = false; });
    this.balls.forEach((q, i) => {
      const n = clamp(Math.floor((time - q.start) * 52), 0, q.path.length - 1), [x, y] = q.path[n], [X, Z] = toStud(x, y), bead = this.beads[i], live = r3;
      Object.assign(bead, { x: X, z: Z, y: F.at(X, Z) + 0.9 + PLATE * 0.5, sx: 1.5 * live, sy: 1.5 * live, sz: 1.5 * live }); if (bead.shade !== q.m) { paint(bead, q.m < 0.5 ? "white" : "orange"); bead.shade = q.m; } place(bead);
      let last = null; for (let s = 0; s < n && d < this.dots.length; s++) { const [u, v] = toStud(...q.path[s]); if (last && Math.hypot(u - last[0], v - last[1]) < 1.15) continue; last = [u, v]; if (Math.hypot(u - X, v - Z) < 1) continue; const o = this.dots[d++]; Object.assign(o, { x: u, z: v, y: F.at(u, v) + 0.18, sx: 0.62 * live, sy: 0.5 * live, sz: 0.62 * live }); const c = q.m < 0.5 ? "white" : "orange"; if (o.shade !== c) { paint(o, c); o.shade = c; } place(o); }
      if (n === q.path.length - 1 && live > 0.9) { const s = this.ends[i], txt = `误差 ${q.end.toFixed(2)}`; if (s.txt !== txt) { rewrite(s.board, txt); s.txt = txt; } s.group.visible = true; s.group.position.set(X, F.at(X, Z) + 0.6, Z - 0.6); }
    });
    for (let i = d; i < this.dots.length; i++) if (this.dots[i].y > -8) { this.dots[i].y = -9; place(this.dots[i]); }
    for (let i = this.balls.length; i < this.beads.length; i++) if (this.beads[i].y > -8) { this.beads[i].y = -9; place(this.beads[i]); }

    const p0 = STAND[a], p1 = STAND[b], leaps = 4, g = clamp((t - 0.05) / 0.9), R = this.robot, up = t > 0 && t < 1 ? hop(g * leaps) : 0;
    const rx = p0[0] + (p1[0] - p0[0]) * g, rz = p0[1] + (p1[1] - p0[1]) * g, over = Math.abs(rx) < NX / 2 && Math.abs(rz) < NZ / 2;
    R.at(rx, up * 2.2 + (over ? F.at(rx, rz) + 0.2 : 0), rz, p0[2] + (p1[2] - p0[2]) * g + (t > 0 && t < 1 ? 0.6 * Math.sign(p1[0] - p0[0]) * Math.sin(g * Math.PI) : 0)); R.group.scale.setScalar(1.5); R.arm(0.08 + up * 0.75, 0.08 + up * 0.75);
    this.mark();
  }
  /** Sweep from the last landscape back to the first, for a seamless loop. */
  home(t) { const F = this.field; F.show(4, 0, t); this.fresh = true; const s = 1 - smooth(0, 0.3, t); this.names.forEach((n) => { n.group.position.y = F.at(n.x, n.z) - (1 - s) * 3; n.group.scale.setScalar(Math.max(1e-3, s)); n.group.visible = s > 0; }); const [a, , ta] = STAND[4], b = STAND[0], g = clamp((t - 0.05) / 0.9), up = hop(g * 3); this.robot.at(a + (b[0] - a) * g, up * 2.2, STAND[4][1] + (b[1] - STAND[4][1]) * g, ta + (b[2] - ta) * g); this.robot.arm(0.08 + up * 0.75, 0.08 + up * 0.75); }
  /** Signs that answer a click. */
  mark() {
    const F = this.field, [r, c] = this.chosen, [x, z] = cellCentre(r, c), on0 = this.near === 0 && !this.quiet, txt = M[r][c].toFixed(2);
    this.pin.group.visible = on0; if (on0) { this.pin.group.position.set(x, F.at(x, z), z); if (this.pin.txt !== txt) { rewrite(this.pin.board, txt, { ink: "white" }); this.pin.txt = txt; } }
    const q = this.probe, on2 = this.near === 2 && q; this.tag.group.visible = !!on2; if (on2) { const [X, Z] = toStud(q[0], q[1]); this.tag.group.position.set(X, F.at(X, Z), Z); if (this.tag.txt !== q[2]) { rewrite(this.tag.board, q[2]); this.tag.txt = q[2]; } }
  }
  /** Boards always face the reader. */
  face(turn) { for (const s of [...this.names, ...this.ends, this.pin, this.tag, this.flag]) s.group.rotation.y = turn; }
}
