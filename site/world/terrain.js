/* One field of 1 x 1 bricks, five landscapes. The maths is the subject itself; the bricks only show it. */
import * as THREE from "three";
import { BRICK, PLATE, GAP, C, Kit, block, colour, part, plastic, rnd, reseed } from "./bricks.js";
import D from "./data.json";

const { exp, abs, min, max, hypot, floor, round, tanh, sin, cos, PI } = Math;
export const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const bump = (x, y, a, b, s) => exp(-((x - a) ** 2 + (y - b) ** 2) / s);
const rim = (x, y, rx, ry) => ((abs(x) / rx) ** 2.6 + (abs(y) / ry) ** 2.6) ** (1 / 2.6);
const shore = (x, y, rx = 1.42, ry = 0.98) => 1 - smooth(0.72, 1, rim(x, y, rx, ry));

/* ------------------------------------------------------------- the maths */
export const M = D.matrix.map((r) => r.slice()), ROWS = M.length, COLS = M[0].length, points = D.points.map(([x, y, k]) => ({ x, y, k })), added = [], places = D.places;
export const decide = (x, y) => { let s = D.b; const a = x / 1.35; for (let i = 0; i < D.sv.length; i++) s += D.coef[i] * exp(-D.gamma * ((a - D.sv[i][0]) ** 2 + (y - D.sv[i][1]) ** 2)); return s; };
export const loss = (x, y) => {
  const p = x * 2.1, q = y * 2.9;
  return 2.35 + 0.05 * (p * p + q * q) - 2.2 * bump(p, q, 1.35, 0.9, 1.9) - 0.8 * bump(p, q, -1.05, 0.1, 0.6)
    + 0.75 * bump(p, q, 1.2, -1.7, 0.9) + 0.55 * bump(p, q, -1.9, -1.6, 0.8) + 0.35 * bump(p, q, -0.4, 1.9, 0.7);
};
export const density = (x, y) => { let s = 0; for (const p of points) s += bump(x, y, p.x, p.y, 0.03); for (const p of added) s += p.w * bump(x, y, p.x, p.y, 0.03); return min(1.25, s / 11.5); };
/** Gradient descent with momentum, learning rate 0.02, 260 steps. */
export function descend(x, y, m) {
  let p = x * 2.1, q = y * 2.9, a = 0, b = 0; const path = [], f = (u, v) => loss(u / 2.1, v / 2.9), e = 1e-4;
  for (let i = 0; i <= 260; i++) { path.push([p / 2.1, q / 2.9]); a = m * a + (f(p + e, q) - f(p - e, q)) / (2 * e); b = m * b + (f(p, q + e) - f(p, q - e)) / (2 * e); p -= 0.02 * a; q -= 0.02 * b; }
  return path;
}

/* ------------------------------------------------------------- the field of bricks */
export const NX = 55, NZ = 35, PITCH = 0.0545; // studs, and map units per stud
export const toStud = (x, y) => [x / PITCH, y / PITCH], toMap = (X, Z) => [X * PITCH, Z * PITCH];
const cellOf = (i, j) => { const c = floor(i / 5), r = floor(j / 5); return [r, c, i % 5 === 4 || j % 5 === 4]; };
export const cellCentre = (r, c) => [c * 5 + 1.5 - NX / 2 + 0.5, r * 5 + 1.5 - NZ / 2 + 0.5];
export const cell = (X, Z) => { const r = floor((Z + NZ / 2) / 5), c = floor((X + NX / 2) / 5); return r >= 0 && r < ROWS && c >= 0 && c < COLS ? [r, c] : null; };
const plates = (h) => max(0, round(h / PLATE)) * PLATE, pick = (list, t) => list[clamp(floor(t * list.length), 0, list.length - 1)];
const HEAT = ["white", "#fff0b8", "#ffe07a", "yellow", "#fba81f", "orange", "#ea4a1f", "red"];
const WORD = { 猫: "orange", 狗: "yellow", 矩阵: "blue", 向量: "azure", 北京: "red", 上海: "pink", 雨: "aqua", 云: "white", 模型: "violet" };

/** Each state gives a column its height (studs) and its colour. */
export const STATE = [
  (x, y, i, j) => { const [r, c, gap] = cellOf(i, j); return gap ? [0, "white"] : [plates(0.4 + M[r][c] * 9), pick(HEAT, M[r][c] * 1.02 - 0.02)]; },
  (x, y) => { const d = density(x, y); return d < 0.03 ? [0, "white"] : [plates(0.4 + d * 10.5), pick(["#d6ecab", "#b9dc62", "lime", "#7fbf3a", "#4fae3f", "green", "#23893d"], d)]; },
  (x, y) => { const f = decide(x, y), s = shore(x, y, 1.5, 0.98); if (s < 0.05) return [0, "white"]; return [plates((3.6 + 3.4 * tanh(f * 1.15)) * s + 0.4), abs(f) < 0.13 ? "white" : f > 0 ? (f > 0.75 ? "red" : "#e2413a") : f < -0.75 ? "blue" : "#2b82d6"]; },
  (x, y, i, j) => {
    const v = clamp((loss(x, y) - 0.25) / 2.9), h = plates(0.8 + v * 10.5);
    return [h, v < 0.12 ? "blue" : v < 0.2 ? "azure" : v < 0.27 ? "tan" : v < 0.44 ? "green" : v < 0.6 ? "#69b53a" : v < 0.74 ? "lime" : v < 0.86 ? "#98a1a7" : v < 0.95 ? "#c3c9cc" : "white", (i === 0 || j === 0 || i === NX - 1 || j === NZ - 1) && "brown"];
  },
  (x, y) => {
    let hill = 0, land = 0, best = 0, name = ""; for (const [a, b, h, s, w] of places) { const v = h * bump(x, y, a, b, s); hill += v; land += bump(x, y, a, b, 0.05); if (bump(x, y, a, b, 0.05) > best) { best = bump(x, y, a, b, 0.05); name = w; } }
    if (land < 0.3) return [0, "white"]; return [plates(0.8 + min(1, hill) * 6), name === "云" ? "#dfe5e8" : WORD[name]];
  },
];

export class Terrain {
  constructor() {
    this.group = new THREE.Group(); const n = NX * NZ;
    // A column is a stretched body under a plate with a stud. Seams are drawn a brick apart, measured from the top.
    const body = block(1, 1, 1, 0.02), mat = plastic();
    mat.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float soil; varying float vDrop, vSoil; varying vec3 vAt;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvDrop = ( 1.0 - position.y ) * instanceMatrix[ 1 ].y; vSoil = soil; vAt = ( instanceMatrix * vec4( position, 1. ) ).xyz;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vDrop, vSoil; varying vec3 vAt;").replace("#include <color_fragment>", "#include <color_fragment>\nif ( vSoil > .5 ) { float row = floor( vAt.y / 1.2 ), k = fract( sin( dot( vec2( floor( ( vAt.x + vAt.z ) / 3. + row * 1.37 ), row ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); diffuseColor.rgb = k < .3 ? vec3( .19, .057, .018 ) : k < .62 ? vec3( .30, .115, .04 ) : k < .85 ? vec3( .47, .24, .1 ) : vec3( .68, .5, .25 ); }\nfloat seam = abs( fract( ( vDrop - 0.8 ) / 1.2 + 0.5 ) - 0.5 ) * 1.2, wide = fwidth( vDrop );\ndiffuseColor.rgb *= mix( 0.45, 1.0, smoothstep( 0.012, 0.026 + wide, seam ) );");
    };
    const make = (g, m) => { const k = new THREE.InstancedMesh(g, m, n); k.castShadow = k.receiveShadow = true; k.frustumCulled = false; k.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.group.add(k); return k; };
    body.setAttribute("soil", (this.soil = new THREE.InstancedBufferAttribute(new Float32Array(n), 1))); this.body = make(body, mat); this.cap = make(part("p1x1"), plastic());
    const base = new Kit(); base.add(`t${NX + 4}x${NZ + 4}`, "white", 0, 0, 0, {}); base.build(); this.base = base.group; base.group.position.y = -PLATE; this.group.add(base.group);
    this.H = STATE.map(() => new Float32Array(n)); this.K = STATE.map(() => new Float32Array(n * 3)); this.B = STATE.map(() => new Float32Array(n * 3)); this.lag = new Float32Array(n); this.h = new Float32Array(n);
    reseed(11); this.jit = Float32Array.from({ length: n }, () => rnd());
    STATE.forEach((_, k) => this.compute(k)); this.show(0, 0, 0);
  }
  compute(k) {
    reseed(3); const col = new THREE.Color();
    for (let j = 0, o = 0; j < NZ; j++) for (let i = 0; i < NX; i++, o++) { const X = i - NX / 2 + 0.5, Z = j - NZ / 2 + 0.5, [h, c, side] = STATE[k](X * PITCH, Z * PITCH, i, j); this.H[k][o] = h; col.copy(colour(c, 0.014)); this.K[k].set([col.r, col.g, col.b], o * 3); if (side) col.copy(colour(side, 0.02)); this.B[k].set([col.r, col.g, col.b], o * 3); }
  }
  /** Show state a turning into state b; the change sweeps across the field. */
  show(a, b, t) {
    const m = new THREE.Matrix4(), e = m.elements, { body, cap, H, K, B, h } = this, c = new THREE.Color();
    for (let j = 0, o = 0; j < NZ; j++) for (let i = 0; i < NX; i++, o++) {
      const start = 0.62 * ((i / NX) * 0.75 + (j / NZ) * 0.25) + 0.08 * this.jit[o], q = clamp((t - start) / 0.3), s = q < 1 ? q * q * (3 - 2 * q) : 1, over = q > 0 && q < 1 ? sin(q * PI) * 0.12 * min(1, abs(H[b][o] - H[a][o]) / 3) : 0;
      const y = H[a][o] + (H[b][o] - H[a][o]) * (s + over), X = i - NX / 2 + 0.5, Z = j - NZ / 2 + 0.5, k = q < 0.5 ? a : b; h[o] = y;
      const top = max(0, y - PLATE); e[12] = X; e[14] = Z; e[13] = 0; e[5] = top > 0.01 ? top : 1e-4; body.setMatrixAt(o, m); e[5] = 1; e[13] = y > 0.02 ? top - (y < PLATE ? PLATE - y : 0) : -PLATE; cap.setMatrixAt(o, m);
      body.setColorAt(o, c.fromArray(B[k], o * 3)); cap.setColorAt(o, c.fromArray(K[k], o * 3));
    }
    const e0 = b === 3 || a === 3; this.soil.array.forEach((_, o) => { const i = o % NX, j = floor(o / NX); this.soil.array[o] = e0 && (i === 0 || j === 0 || i === NX - 1 || j === NZ - 1) && (a === b || (t > 0.62 * ((i / NX) * 0.75 + (j / NZ) * 0.25) + 0.08 * this.jit[o] + 0.15) === (b === 3)) ? 1 : 0; }); this.soil.needsUpdate = true;
    for (const k of [body, cap]) { k.instanceMatrix.needsUpdate = true; k.instanceColor.needsUpdate = true; }
  }
  at(X, Z) { const i = clamp(floor(X + NX / 2), 0, NX - 1), j = clamp(floor(Z + NZ / 2), 0, NZ - 1); return this.h[j * NX + i]; }
}
