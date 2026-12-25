/* The finale: the seven rooms stacked into one house, craned in one at a time. */
import * as THREE from "three";
import { Set3 } from "./studio.js";
import { Kit, BRICK, PLATE, C, place, rnd, reseed } from "./bricks.js";
import { room, W, D, TALL, COAT } from "./rooms.js";
import { Robot, flag } from "./props.js";
import { clamp, smooth } from "./terrain.js";
const { sin, cos, PI, max, min, abs, sqrt } = Math;

const SPOT = [[-W / 2, 0], [W / 2, 0], [-W / 2, 1], [W / 2, 1], [-W / 2, 2], [W / 2, 2], [0, 3]], HEAD = 57, MAST = 25;
const tree = (k, x, z, s = 1) => { k.add("r1", "brown", x, 0, z, { s }); [[1.55, 1.1], [1.3, 2.2], [0.95, 3.3], [0.55, 4.3]].forEach(([r, y], i) => k.add("rp2", i % 2 ? "green" : "#3aa850", x, y * s, z, { sx: r * s, sz: r * s, sy: 2.3 * s, ry: i })); k.add("cone1", "green", x, 5.2 * s, z, { s: 0.8 * s }); };

export class House {
  constructor(studio) {
    this.set = new Set3(studio, { reach: 44, target: [0, 0, 0], soft: 0.07 }); this.group = new THREE.Group(); this.set.add(this.group); reseed(21);
    const g = new Kit(); g.add("t62x30", "white", 0, -PLATE, 4); g.add("t60x28", "#8ccb4b", 0, 0, 4); for (let i = 0; i < 110; i++) { const x = -29 + rnd() * 58, z = -9 + rnd() * 26; if (abs(x) < W + 1 && z < D / 2 + 1) continue; if (abs(x) < 3.5 && z > 5) continue; g.add("p1x1", rnd() < 0.5 ? "lime" : "#7fbf3a", Math.floor(x) + 0.5, PLATE - 0.02, Math.floor(z) + 0.5, { sy: 0.4 }); }
    for (let i = 0; i < 6; i++) g.add("t4x2", i % 2 ? "#e9dcc0" : "tan", 0, PLATE, D / 2 + 1.5 + i * 2, { sy: 0.4 }); tree(g, -25, 6); tree(g, -22, 12, 0.75); tree(g, 26, 13, 0.9); tree(g, -27.5, -3, 0.8);
    for (let i = 0; i < 16; i++) { const x = (i % 2 ? 1 : -1) * (4 + rnd() * 16), z = 9 + rnd() * 7; g.add("bar", "forest", x, PLATE, z, { sy: 0.9 }); g.add("flower", ["yellow", "violet", "red", "pink"][i % 4], x, PLATE + 0.9, z, { s: 1.35 }); }
    g.build(); this.group.add(g.group); this.y0 = PLATE;
    this.rooms = SPOT.map(([x, l], i) => { const r = room(i + 1); this.group.add(r.group); return r; }); this.order = [1, 2, 3, 4, 5, 6, 7];

    const m = (this.crane = new THREE.Group()), k = new Kit(); k.add("b4x4", "steel", 0, 0, 0); for (let y = BRICK; y < HEAD; y += 3) { for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.add("bar", "yellow", a, y, b, { sy: 3, sx: 1.7, sz: 1.7 }); k.add("t3x3", "yellow", 0, y, 0, { sy: 0.6 }); const d = (y / 3) % 2 > 1 ? 1 : -1; k.add("bar", "yellow", -d, y, 1, { sy: 3.6, rz: -d * 0.588 }); k.add("bar", "yellow", -1, y, d, { sy: 3.6, rx: -d * 0.588 }); }
    k.add("b4x4", "yellow", 0, HEAD, 0); k.add("t3x3h6", "white", 0, HEAD + BRICK, 0.4); k.print(2.4, 1.4, (c, w, h) => { c.fillStyle = "#23272d"; c.fillRect(0, 0, w, h); c.fillStyle = "#7fe3ff"; c.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.6); }, 0, HEAD + BRICK + 1.5, 1.95); for (let i = 0; i < 48; i += 3) { for (const z of [-0.8, 0.8]) k.add("bar", "yellow", 8 - i, HEAD + 1.2, z, { sy: 3, rz: PI / 2, sx: 1.6, sz: 1.6 }); k.add("bar", "yellow", 8 - i, HEAD + 1.2, -0.8, { sy: 3.4, rz: PI / 2, rx: 0 }); k.add("t1x2", "yellow", 8 - i, HEAD + 1.05, 0, { sx: 0.4, sy: 0.7 }); } k.add("b3x3", "steel", 8, HEAD - 0.6, 0); k.add("b3x3", "steel", 8, HEAD + 0.6, 0);
    this.trolley = k.add("b2x2", "red", 0, HEAD + 0.3, 0); this.rope = k.add("bar", "black", 0, HEAD, 0, { sx: 0.8, sz: 0.8 }); this.hook = k.add("b2x2", "red", 0, 0, 0); this.slings = [0, 1, 2, 3].map(() => k.add("bar", "black", 0, -99, 0, { sx: 0.6, sz: 0.6 })); k.build(); m.add(k.group); m.position.set(MAST, PLATE, -5.5 + 5.5); this.group.add(m); this.craneKit = k;
    m.position.z = 0;

    const r = (this.roof = new Kit()), top = 0; r.add(`b${W}x${D}h1`, "violet", 0, top, 0); r.add("rp2", "white", 0, 0.4, 0, { sx: 4.2, sz: 4.2, sy: 2.6 }); r.build(); this.lid = new THREE.Group(); for (const s of [0, 1]) { const q = new Kit(); q.add("dome2", s ? "azure" : "white", 0, 0, 0, { s: 4 }); q.build(); if (!s) { this.lid.add(q.group); } } this.lid.position.y = 1.4; r.group.add(this.lid);
    const t = new Kit(); for (const [p, c, d, s, h] of [["r1", "white", 0, 1.3, 2.4], ["r1", "red", 2.8, 1.55, 0.8], ["rt1", "azure", 3.75, 1.45, 0.5]]) t.add(p, c, 0, d, 0, { sx: s, sz: s, sy: h }); t.build(); t.group.position.set(0, 3.2, 1.2); t.group.rotation.set(0.85, 0, -0.35); this.scope = t.group; r.group.add(t.group); this.group.add(r.group);
    this.flags = [-1, 1].map((s) => { const f = flag(s < 0 ? "yellow" : "red", 6); f.x = s * (W - 3); this.group.add(f.group); return f; });
    const cs = ["red", "yellow", "blue", "green", "orange", "pink", "azure", "violet"], c = (this.party = new Kit()); this.bits = Array.from({ length: 150 }, (_, i) => Object.assign(c.add(["p1x1", "rt1", "cheese", "flower"][i % 4], cs[i % 8], 0, -99, 0, { s: 0.85 }), { a: rnd() * 6.28, v: 7 + rnd() * 17, u: 16 + rnd() * 17, sp: rnd() * 5, d: rnd() * 0.5 })); c.build(); this.group.add(c.group);
    this.robot = new Robot("azure"); this.group.add(this.robot.group); this.build(0);
  }
  /** Clear the confetti away. */
  calm() { this.bits.forEach((b) => { b.y = -99; place(b); }); }
  /** `n` rooms standing plus the next one on its way: build(2.4) is two rooms and the third 40% lowered.
      `party` counts seconds since the house was finished. */
  build(n, party = -1) {
    const k = Math.floor(n), t = n - k, drop = k < 7 && t > 0 ? k : -1;
    let hx = 0, hy = HEAD - 8;
    const slots = this.order.map((n) => this.rooms[n - 1]); this.rooms.forEach((r) => { r.group.visible = false; });
    slots.forEach((r, i) => { r.x = SPOT[i][0]; r.y = this.y0 + SPOT[i][1] * TALL;
      r.group.visible = i < k || i === drop; r.group.position.set(r.x, r.y, 0); r.group.rotation.set(0, 0, 0);
      if (i === drop) { const a = smooth(0, 0.42, t), b = smooth(0.4, 0.94, t), up = HEAD - TALL - 5.6; r.group.position.set(r.x + (1 - a) * 0 , r.y + (up - r.y) * (1 - b) + (1 - smooth(0, 0.2, t)) * 26, 0); r.group.rotation.z = 0.035 * sin(t * 15) * (1 - b) ; hx = r.x; hy = r.group.position.y + TALL + 4.5; }
    });
    const last = k ? slots[Math.min(k, slots.length) - 1] : null; if (drop < 0) { hx = last ? last.x : -W / 2; hy = HEAD - 6; }
    const e = party >= 0 ? clamp(party / 1.1) : 0, gone = smooth(0, 1, e); this.crane.visible = gone < 1; this.crane.position.y = PLATE - gone * 78;
    const lx = hx - MAST, load = drop >= 0; hy = min(hy, HEAD - 1.5); Object.assign(this.trolley, { x: lx }); Object.assign(this.hook, { x: lx, y: hy }); Object.assign(this.rope, { x: lx, y: hy + 1, sy: max(0.1, HEAD - hy) }); [this.trolley, this.hook, this.rope].forEach(place);
    this.slings.forEach((s, i) => { const sx = i % 2 ? 1 : -1, sz = i < 2 ? 1 : -1; if (!load) { s.y = -99; place(s); return; } const dx = sx * (W / 2 - 1), dz = sz * (D / 2 - 0.6), dy = -4.5, l = Math.hypot(dx, dy, dz), v = new THREE.Vector3(dx, dy, dz).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v), u = new THREE.Euler().setFromQuaternion(q, "YXZ"); Object.assign(s, { x: lx, y: hy, z: 0, sy: l, rx: u.x, ry: u.y, rz: u.z }); place(s); });
    const f = party >= 0 ? smooth(0.5, 1.2, party) : 0; this.roof.group.visible = f > 0; this.roof.group.position.set(0, this.y0 + 4 * TALL + (1 - f) * 22, 0); this.lid.rotation.y = 0.7; this.lid.scale.setScalar(max(1e-3, 0.62 + 0.38 * f)); this.scope.visible = true;
    this.flags.forEach((g) => { g.group.visible = f > 0; g.group.position.set(g.x, this.y0 + 3 * TALL + 0.1 - (1 - f) * 8, 1.5); });
    this.bits.forEach((b) => { const q = party - 0.9 - b.d; if (q <= 0) { if (b.y > -90) { b.y = -99; place(b); } return; } const land = b.v * cos(b.a), z = 6 + b.v * 0.55 * sin(b.a), y = 40 + b.u * q - 17 * q * q; const ground = PLATE + 0.02; Object.assign(b, { x: land * min(1.6, q * 0.75) * 1.1, z: z * 1, y: max(ground, y), rx: y > ground ? q * b.sp : 0, rz: y > ground ? q * 3 : 0 }); if (abs(b.x) < W && b.z < D / 2 && b.y < 30) b.z = D / 2 + 1 + b.sp; place(b); });
    const cheer = party >= 0 ? abs(sin(party * 5)) : load ? 0.35 : 0; this.robot.at(k % 2 || party >= 0 ? 5.5 : -6, PLATE + (party >= 0 && party < 6 ? cheer * 1.2 : 0), 11.5, party >= 0 ? 0 : k % 2 ? -2.6 : 2.7).arm(0.08 + cheer * 0.8, 0.08 + cheer * 0.8); this.robot.group.scale.setScalar(1.5);
  }
}
