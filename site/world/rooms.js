/* Seven rooms, one per chapter. Each stands on its own; together they stack into the house at the end. */
import * as THREE from "three";
import { Kit, BRICK, PLATE, C, rnd, reseed } from "./bricks.js";
import { Robot, FONT, words, roundRect } from "./props.js";
const { sin, cos, PI, round, abs, max, min } = Math;

export const W = 18, D = 11, ROWS = 7, TALL = BRICK * (ROWS + 1); // footprint in studs, wall rows, height including the floor
export const COAT = ["blue", "azure", "green", "yellow", "orange", "red", "violet"];
export const LIGHT = ["#bcd6f2", "#c9e8f7", "#cfe9c9", "#fdeaa8", "#fbd3ad", "#f6c3bd", "#d9c9ea"];
const F = BRICK + PLATE; // the top of the floor

function shell(n, { window: win = [3, 7], poster } = {}) {
  const k = new Kit(), c = COAT[n - 1], x0 = -W / 2, z0 = -D / 2; reseed(40 + n);
  for (let i = 0; i < W; i += 3) k.add("b3x1", c, x0 + i + 1.5, 0, D / 2 - 0.5); for (let j = 0; j < D - 1; j += 2) { k.add("b1x2", c, W / 2 - 0.5, 0, z0 + j + 1); k.add("b1x2", c, x0 + 0.5, 0, z0 + j + 1); } k.add(`t${W - 2}x${D - 1}h3`, c, 0, 0, -0.5);
  for (let i = 0; i < 4; i++) k.add("t4x9", i % 2 ? "#e9dcc0" : "#f0e6cf", x0 + 3 + i * 4, BRICK, 0.0); k.add(`t${W}x1`, "white", 0, BRICK, D / 2 - 0.5); k.add("t1x9", "white", W / 2 - 0.5, BRICK, 0);
  const tone = (a, r) => (r === ROWS - 1 ? c : null);
  k.wall("white", x0, z0, W / 2, z0 + 1, BRICK, ROWS, { alt: tone });
  k.wall("white", x0, z0 + 1, x0 + 1, D / 2 - 1, BRICK, ROWS, { alt: tone, skip: (a, r) => win && a >= win[0] && a < win[1] && r >= 2 && r <= 4 });
  if (win) { const wz = z0 + 1 + (win[0] + win[1]) / 2, ww = win[1] - win[0]; k.add(`t1x${ww}h9`, "#bfe6f5", x0 + 0.5, BRICK * 3, wz, { sx: 0.3, glass: true }); k.add(`t1x${ww}`, c, x0 + 0.7, BRICK * 3 - 0.05, wz, { sy: 0.5, sx: 1.2 }); k.add("t1x1h9", c, x0 + 0.5, BRICK * 3, wz, { sx: 0.5, sz: 0.25 }); }
  for (const x of [W / 2 - 0.5, x0 + 0.5]) { const z = D / 2 - 0.5; k.add("rp1", c, x, F, z); k.add("bar", "white", x, F, z, { sy: ROWS * BRICK - PLATE - 0.8, sx: 1.8, sz: 1.8 }); k.add("b1x1", c, x, BRICK + (ROWS - 1) * BRICK, z); }
  if (poster) { k.add(`t${poster.w}x1h${round(poster.h / PLATE)}`, poster.frame || c, poster.x, poster.y, z0 + 0.72, { sz: 0.7 }); k.print(poster.w - 0.5, poster.h - 0.5, poster.draw, poster.x, poster.y + poster.h / 2, z0 + 1.08, { res: 64, glow: 0.22 }); }
  return k;
}
const table = (k, x, z, w, col = "tan") => { k.add(`t${w}x3`, col, x, F + 2, z); for (const a of [-w / 2 + 0.5, w / 2 - 0.5]) for (const b of [-1, 1]) k.add("bar", "white", x + a, F, z + b, { sy: 2, sx: 1.4, sz: 1.4 }); };
const plant = (k, x, z, y = F) => { k.add("r1", "white", x, y, z, { sy: 0.8 }); for (let i = 0; i < 5; i++) { const a = i * 1.26; k.add("flower", i % 2 ? "green" : "lime", x + 0.32 * cos(a), y + 0.95 + 0.22 * (i % 3), z + 0.32 * sin(a), { s: 1.1, rx: 0.4 * sin(a), rz: -0.4 * cos(a) }); } };

const builders = [
  // 1 Fourier: a square wave and the sine waves inside it
  () => {
    const k = shell(1, { poster: { w: 7, h: 4, x: 3.6, y: 4.1, frame: "navy", draw: (g, w, h) => { g.fillStyle = "#f8f6ef"; g.fillRect(0, 0, w, h); g.strokeStyle = "#d3201b"; g.lineWidth = h * 0.07; g.lineJoin = "round"; g.beginPath(); for (let i = 0; i <= 200; i++) { const t = (i / 200) * 4 * PI, y = [1, 3, 5, 7].reduce((s, n) => s + sin(n * t) / n, 0); g.lineTo(w * (0.08 + 0.84 * (i / 200)), h * (0.5 - 0.32 * y)); } g.stroke(); } } });
    [[1, "red", 1.5, 3.1], [3, "yellow", 0, 2.35], [5, "azure", -1.5, 1.9]].reverse().forEach(([n, c, , ], row) => { for (let i = 0; i < 15; i++) { const z = [-2.6, 0.2, 3][row], v = sin(n * ((i + 0.5) / 15) * 2 * PI) / (n === 1 ? 1 : n * 0.62), h = max(1, round((1.25 + 1.05 * v * (n === 1 ? 1.35 : 1.5)) / PLATE)); k.add(`p1x1`, "white", i - 7 + 0.4, F, z); for (let p = 0; p < h; p++) k.add("p1x1", p === h - 1 ? c : { red: "#ea6a60", yellow: "#ffe27d", azure: "#8fcdec" }[c], i - 7 + 0.4, F + PLATE + p * PLATE, z); } });
    return { kit: k };
  },
  // 2 a sorting machine: mixed studs in, tidy columns out
  () => {
    const k = shell(2, { poster: { w: 8, h: 4.6, x: -1.5, y: 4, frame: "black", draw: (g, w, h) => { g.fillStyle = "#1d232a"; g.fillRect(0, 0, w, h); const c = ["#f08bb4", "#8fd6d8", "#fdc814", "#a4c936", "#ffffff"]; let s = 3; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = 0; i < 8; i++) { let x = w * (0.07 + 0.06 * [0, 0, 1, 1, 2, 1, 0, 0][i]); for (let j = 0; j < 4 && x < w * 0.8; j++) { const l = w * (0.06 + 0.14 * r()); g.fillStyle = c[Math.floor(r() * 5)]; roundRect(g, x, h * (0.1 + i * 0.106), l, h * 0.055, h * 0.02); g.fill(); x += l + w * 0.025; } } } } });
    k.add("t9x3h2", "steel", -3, F + 1.2, 1.2); k.add("t9x3", "black", -3, F + 2, 1.2, { sz: 0.86 }); for (let i = 0; i < 5; i++) k.add("rt1", "grey", -6.6 + i * 1.8, F + 1.6, 2.75, { rx: PI / 2, s: 0.75 }); for (const x of [-6.8, 0.8]) for (const z of [0.2, 2.2]) k.add("b1x1", "steel", x, F, z);
    const cs = ["red", "yellow", "blue", "green"]; for (let i = 0; i < 8; i++) k.add(i % 3 ? "rp1" : "p1x1", cs[(i * 7 + 1) % 4], -6.6 + i * 1.02, F + 2.4, 1.2 + (i % 2 ? 0.55 : -0.45), { ry: i });
    cs.forEach((c, i) => { const n = [3, 5, 4, 2][i]; k.add("t1x3", "white", 3.1 + i * 1.5, F, 1.4); for (let j = 0; j < n; j++) k.add("b1x1", c, 3.1 + i * 1.5, F + PLATE + j * BRICK, 1.4); });
    k.add("b3x3", "azure", -6, F + 4.9, 1.2, { sy: 0.9 }); k.add("t2x2", "steel", -6, F + 4.2, 1.2, { sy: 1.8 }); k.add("bar", "steel", -7.3, F, -0.3, { sy: 5, sx: 1.6, sz: 1.6 }); k.add("bar", "steel", -4.7, F, -0.3, { sy: 5, sx: 1.6, sz: 1.6 }); for (let i = 0; i < 9; i++) k.add("rp1", cs[(i * 5) % 4], -6.8 + (i % 3) * 0.8, F + 5.98 + Math.floor(i / 6) * 0.35, 0.5 + (Math.floor(i / 3) % 3) * 0.7, { rx: rnd() - 0.5, rz: rnd() - 0.5 });
    return { kit: k };
  },
  // 3 a decision tree that is a tree
  () => {
    const k = shell(3, { win: [3, 7] }), base = -0.6; k.add("t14x7", "#7fbf3a", 0.4, F, 0); for (let i = 0; i < 26; i++) k.add("cheese", i % 2 ? "green" : "lime", -6 + rnd() * 13, F + PLATE, -3 + rnd() * 6, { s: 0.42, ry: rnd() * 6 });
    const limb = (x0, y0, x1, y1, t) => { const l = Math.hypot(x1 - x0, y1 - y0); k.add("bar", "brown", x0, y0, base, { sy: l, sx: t, sz: t, rz: Math.atan2(x0 - x1, y1 - y0) }); };
    const y = F + PLATE; for (let i = 0; i < 2; i++) k.add("r2", "brown", 0.4, y + i * BRICK, base, { s: 0.8, sy: 1 }); limb(0.4, y + 2.2, -3.3, y + 4.4, 4.2); limb(0.4, y + 2.2, 4.1, y + 4.4, 4.2);
    [[-3.3, -5.1], [-3.3, -1.7], [4.1, 2.5], [4.1, 5.9]].forEach(([a, b]) => limb(a, y + 4.3, b, y + 5.8, 3)); const leaf = (x, c, d, z = base) => { for (const [a, b, e, s] of [[0, 0, 0, 1.35], [-0.8, 0.3, 0.6, 0.95], [0.8, 0.25, 0.5, 0.95], [0, 0.7, -0.5, 1.1], [0.1, 0.95, 0.35, 0.85]]) k.add("r2", rnd() < 0.5 ? c : d, x + a, y + 5.2 + b, z + e, { s: 0.74 * s, sy: 0.85 * s, ry: rnd() }); };
    leaf(-5.1, "violet", "#9a78c4"); leaf(-1.7, "yellow", "#ffdc5e"); leaf(2.5, "violet", "#9a78c4"); leaf(5.9, "yellow", "#ffdc5e");
    const tag = (t, x, yy, w) => { k.add(`t${w}x1h3`, "white", x, yy, base + 1.4, { sz: 0.4 }); k.print(w - 0.15, 1.05, words(t, { size: 0.78 }), x, yy + 0.6, base + 1.62, { res: 90, glow: 0.3 }); }; tag("花瓣长？", 0.4, y + 1.9, 4); tag("宽？", -3.4, y + 3.9, 2); tag("宽？", 4.2, y + 3.9, 2);
    for (let i = 0; i < 7; i++) { const x = -5.6 + i * 1.9, c = i % 3 === 1; k.add("bar", "forest", x, y, 2.6 + (i % 2) * 0.6, { sy: 0.8 }); k.add("flower", c ? "yellow" : "violet", x, y + 0.8, 2.6 + (i % 2) * 0.6, { s: 1.1 }); } return { kit: k };
  },
  // 4 a neural network
  () => {
    const k = shell(4), L = [[3, "azure"], [5, "yellow"], [5, "yellow"], [2, "red"]], xs = [-5.4, -1.6, 2.2, 6], at = L.map(([n], i) => Array.from({ length: n }, (_, j) => [xs[i], F + 1.4 + (j + (5 - n) / 2) * 1.32, 0.4])); k.add("t15x3", "steel", 0.3, F, 0.4); let s = 9; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    at.slice(0, -1).forEach((a, i) => a.forEach((p) => at[i + 1].forEach((q) => { const hot = r(); if (hot < 0.3) return; const d = new THREE.Vector3(q[0] - p[0], q[1] - p[1], 0), l = d.length(); k.add("bar", hot > 0.72 ? "orange" : "#d9dee2", p[0], p[1], p[2], { sy: l, sx: hot > 0.72 ? 1.05 : 0.55, sz: hot > 0.72 ? 1.05 : 0.55, rz: -Math.atan2(d.x, d.y) }); })));
    at.forEach((a, i) => { k.add("b1x1h2", "black", xs[i], F, 0.4); k.add("bar", "grey", xs[i], F, 0.4, { sy: a[a.length - 1][1] - F, sx: 0.9, sz: 0.9 }); a.forEach((p) => k.add("ball", r() < 0.35 ? "white" : L[i][1], ...p, { s: 0.92 })); }); plant(k, -7, 3.6); return { kit: k };
  },
  // 5 the assistant: books behind it, tools beside it, the next word in front
  () => {
    const k = shell(5, { win: null }), z = -D / 2 + 1.9, cs = ["red", "blue", "yellow", "green", "white", "violet", "azure", "orange"]; for (const x of [-6.9, 6.9]) k.add("t1x2h15", "brown", x + 0.6, F, z, { sx: 0.5 }); for (let r = 0; r < 4; r++) { k.add("t14x2", "brown", 0.6, F + r * 1.86, z, { sy: 0.6 }); if (r < 3) for (let x = -6; x < 7.2; ) { const h = 3 + Math.floor(rnd() * 2), t = 0.5 + rnd() * 0.35; if (rnd() < 0.86) k.add(`t1x1h${h}`, cs[Math.floor(rnd() * 8)], x + t / 2, F + 0.24 + r * 1.86, z + 0.1, { sx: t, sz: 1.3 }); x += t; } }
    const t = [["我", "white"], ["爱", "white"], ["积", "white"], ["木", "red"]]; t.forEach(([w, c], i) => { k.add("b3x2h3", c, -5 + i * 3.3, F, 3.6); k.print(1.5, 1.1, words(w, { size: 0.95, ink: c === "red" ? "white" : "black" }), -5 + i * 3.3, F + 0.6, 4.6, { res: 110, glow: 0.25 }); });
    const b = new Robot("orange"); b.at(1.2, F, 0.9, 0.12).arm(0.1, 0.62); b.group.scale.setScalar(1.12); k.add("t5x1h6", "white", -4.1, F + 3.7, 0.9, { sz: 0.5 }); k.add("cheese", "white", -1.45, F + 4.3, 0.9, { s: 0.5, ry: PI / 2 }); k.print(4.7, 2.15, words("你好！", { size: 0.68 }), -4.1, F + 4.9, 1.17, { res: 80, glow: 0.3 }); k.add("bar", "grey", -4.1, F, 0.9, { sy: 3.7 });
    k.add("b3x2", "red", 6, F, 1.4); k.add("bar", "yellow", 5, F + 1, 1.4, { sy: 1.9, rz: 0.25 }); k.add("bar", "azure", 6, F + 1, 1.4, { sy: 2.2 }); k.add("bar", "lime", 7, F + 1, 1.4, { sy: 1.7, rz: -0.3 }); k.add("rt1", "yellow", 4.5, F + 2.8, 1.4, { s: 0.6 }); k.add("ball", "azure", 6, F + 3.3, 1.4, { s: 0.45 }); return { kit: k, extra: [b.group], robot: b };
  },
  // 6 a cloud over the racks
  () => {
    const k = shell(6); for (let i = 0; i < 3; i++) { const x = -4.6 + i * 4.6; k.add("t3x3h9", "black", x, F, 0.2); for (let r = 0; r < 6; r++) { k.add("t3x1", "steel", x, F + 0.35 + r * 0.55, 1.62, { sy: 0.75, sz: 0.3, sx: 0.92 }); for (let j = 0; j < 4; j++) k.add("rt1", ["green", "lime", "yellow", "green", "red"][(i * 3 + r * 5 + j * 2) % 5], x - 0.9 + j * 0.42, F + 0.5 + r * 0.55, 1.72, { s: 0.28, rx: PI / 2 }); } k.add("bar", "azure", x, F + 3.6, 0.2, { sy: 1.7, sx: 1.4, sz: 1.4 }); }
    for (const [x, y, z, s] of [[-4.4, 0, 0.2, 1.25], [-2.1, 0.35, 0.6, 1.65], [0.4, 0.5, 0, 1.95], [2.8, 0.3, 0.5, 1.6], [4.9, 0, 0.2, 1.2], [-0.8, 0.1, 1.5, 1.2], [1.8, 0.05, 1.6, 1.2]]) k.add("dome2", "white", x, F + 5.1 + y * 0.4, z, { s, sy: s * 0.86 }); k.add("t11x3", "white", 0.2, F + 4.85, 0.4, { sy: 0.9 });
    k.add("cone1", "red", 7.2, F + 1.2, 3.2); k.add("r1", "white", 7.2, F, 3.2); plant(k, -7, 3.6); return { kit: k };
  },
  // 7 the question nobody has answered yet
  () => {
    const k = shell(7, { win: null }), q = [".###.", "#...#", "....#", "...#.", "..#..", ".....", "..#.."]; k.add("t7x3", "white", 1.6, F, -0.6);
    q.forEach((row, r) => [...row].forEach((ch, i) => { if (ch === "#") k.add("b1x1", r === 6 ? "red" : "yellow", -0.4 + i, F + PLATE + (6 - r) * BRICK * 0.86, -0.6, { sy: 0.86, sz: 1.5 }); }));
    const y = F, x = -4.6, z = 1; for (const a of [0, 2.1, 4.2]) k.add("bar", "steel", x + 1.1 * cos(a), y, z + 1.1 * sin(a), { sy: 3.2, sx: 1.2, sz: 1.2, rz: 0.36 * cos(a), rx: -0.36 * sin(a) }); const u = 0.92; k.add("ball", "black", x, y + 3.1, z, { s: 0.7 }); [["rt1", "steel", -1.9, 0.75, 1], ["r1", "white", -1.4, 1.1, 1.2], ["r1", "white", -0.1, 1.1, 1.2], ["r1", "violet", 1.2, 1.35, 0.8], ["rt1", "azure", 2.1, 1.28, 0.5]].forEach(([p, c, d, s, h]) => k.add(p, c, x + d * sin(u), y + 3.5 + d * cos(u), z, { rz: -u, sx: s, sz: s, sy: h }));
    const b = new Robot("violet").at(5.6, F, 2.2, -0.7).arm(0.06, 0.8); for (let i = 0; i < 9; i++) k.add("flower", "yellow", -7 + rnd() * 14, 5 + rnd() * 3.2, -D / 2 + 1.05, { rx: PI / 2, s: 0.4 + 0.35 * rnd() }); return { kit: k, extra: [b.group], robot: b };
  },
];
/** Build room n (1 to 7). `.group` has its floor at y = 0 and its open side towards +z. */
export function room(n) { const { kit, extra = [], robot } = builders[n - 1](); kit.build(); if (extra.length) kit.group.add(...extra); return { group: kit.group, kit, robot }; }
