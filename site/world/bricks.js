/* The parts bin. One unit is one stud (8 mm); a plate is 0.4 high and a brick 1.2. */
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export const PLATE = 0.4, BRICK = 1.2, STUD = 0.2, GAP = 0.012;
export const C = {
  white: "#f6f5f1", ivory: "#efe6cf", grey: "#a7aeb3", steel: "#6d757c", black: "#23272d",
  red: "#d3201b", orange: "#f47b20", yellow: "#fdc814", lime: "#a4c936", green: "#2a9a42", forest: "#14653a",
  aqua: "#8fd6d8", azure: "#2fa4dc", blue: "#0b62bd", navy: "#123c78", violet: "#7a53a8", pink: "#f08bb4", tan: "#dcc48e", brown: "#7a4524", skin: "#f3c13a",
};

/* ------------------------------------------------------------- geometry */
const bevel = 0.035;
/** A box with bevelled edges, base at y = 0. Its foot covers the bevel of the brick below and is darkened: that is the seam. */
export function block(w, h, d, b = bevel) {
  const x = w / 2 - GAP, z = d / 2 - GAP, p = [], n = [], k = []; let shade = 1;
  const quad = (a, q, c, e) => { k.push(...Array(18).fill(shade)); const u = new THREE.Vector3().subVectors(q, a), v = new THREE.Vector3().subVectors(c, a), m = u.cross(v).normalize(); for (const t of [a, q, c, a, c, e]) { p.push(t.x, t.y, t.z); n.push(m.x, m.y, m.z); } };
  const V = (i, j, k) => new THREE.Vector3(i, j, k), X = x - b, Z = z - b, H = h - b, L = 0.022, F = -0.026;
  quad(V(-X, h, Z), V(X, h, Z), V(X, h, -Z), V(-X, h, -Z)); // top
  quad(V(-X, 0, -Z), V(X, 0, -Z), V(X, 0, Z), V(-X, 0, Z)); // bottom
  quad(V(-X, L, z), V(X, L, z), V(X, H, z), V(-X, H, z)); quad(V(X, L, -z), V(-X, L, -z), V(-X, H, -z), V(X, H, -z));
  quad(V(x, L, Z), V(x, L, -Z), V(x, H, -Z), V(x, H, Z)); quad(V(-x, L, -Z), V(-x, L, Z), V(-x, H, Z), V(-x, H, -Z));
  quad(V(-X, H, z), V(X, H, z), V(X, h, Z), V(-X, h, Z)); quad(V(X, H, -z), V(-X, H, -z), V(-X, h, -Z), V(X, h, -Z));
  quad(V(x, H, Z), V(x, H, -Z), V(X, h, -Z), V(X, h, Z)); quad(V(-x, H, -Z), V(-x, H, Z), V(-X, h, Z), V(-X, h, -Z));
  quad(V(X, L, z), V(x, L, Z), V(x, H, Z), V(X, H, z)); quad(V(x, L, -Z), V(X, L, -z), V(X, H, -z), V(x, H, -Z));
  quad(V(-x, L, Z), V(-X, L, z), V(-X, H, z), V(-x, H, Z)); quad(V(-X, L, -z), V(-x, L, -Z), V(-x, H, -Z), V(-X, H, -z));
  shade = 0.42;
  quad(V(-X, F, z), V(X, F, z), V(X, L, z), V(-X, L, z)); quad(V(X, F, -z), V(-X, F, -z), V(-X, L, -z), V(X, L, -z));
  quad(V(x, F, Z), V(x, F, -Z), V(x, L, -Z), V(x, L, Z)); quad(V(-x, F, -Z), V(-x, F, Z), V(-x, L, Z), V(-x, L, -Z));
  quad(V(X, F, z), V(x, F, Z), V(x, L, Z), V(X, L, z)); quad(V(x, F, -Z), V(X, F, -z), V(X, L, -z), V(x, L, -Z));
  quad(V(-x, F, Z), V(-X, F, z), V(-X, L, z), V(-x, L, Z)); quad(V(-X, F, -z), V(-x, F, -Z), V(-x, L, -Z), V(-X, L, -z));
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(k, 3));
  return g;
}
const whiten = (g) => { if (!g.attributes.color) g.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3)); return g; };
/** A turned profile: [radius, height] pairs, smooth around, creased along. */
export function turned(profile, seg = 24) {
  const p = [], n = [];
  for (let i = 0; i + 1 < profile.length; i++) {
    const [r0, y0] = profile[i], [r1, y1] = profile[i + 1], l = Math.hypot(r1 - r0, y1 - y0) || 1, nr = (y1 - y0) / l, ny = -(r1 - r0) / l;
    for (let s = 0; s < seg; s++) {
      const a = (s / seg) * 2 * Math.PI, b = ((s + 1) / seg) * 2 * Math.PI, P = (r, y, t) => [r * Math.sin(t), y, r * Math.cos(t)], N = (t) => [nr * Math.sin(t), ny, nr * Math.cos(t)];
      const q = [[r0, y0, a], [r0, y0, b], [r1, y1, b], [r1, y1, a]];
      for (const k of r1 === 0 ? [0, 1, 2] : r0 === 0 ? [0, 2, 3] : [0, 1, 2, 0, 2, 3]) { p.push(...P(...q[k])); n.push(...N(q[k][2])); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3));
  return g;
}
const stud = (y, seg = 18, r = 0.3) => turned([[r, y - 0.01], [r, y + STUD - 0.035], [r - 0.035, y + STUD], [0, y + STUD]], seg);
const shift = (g, x, y, z) => g.translate(x, y, z);
const merge = (list) => mergeGeometries(list.map(whiten), false);

function arch(w, h, d) { // an opening w-2 wide under a flat top
  const s = new THREE.Shape(), x = w / 2 - GAP, r = w / 2 - 1;
  s.moveTo(-x, 0); s.lineTo(-r, 0); s.lineTo(-r, Math.max(0, h - 0.4 - r)); s.absarc(0, Math.max(0, h - 0.4 - r), r, Math.PI, 0, true); s.lineTo(r, 0); s.lineTo(x, 0); s.lineTo(x, h); s.lineTo(-x, h); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * GAP - 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.025, bevelSegments: 1, curveSegments: 14 });
  g.translate(0, 0, -d / 2 + GAP + 0.025); g.deleteAttribute("uv"); return g.index ? g.toNonIndexed() : g;
}
function wedge(w, h, d, lip = 0.12) { // slopes down towards +z
  const s = new THREE.Shape(), z = d / 2 - GAP;
  s.moveTo(-z, 0); s.lineTo(z, 0); s.lineTo(z, lip); s.lineTo(-z + 0.02, h); s.lineTo(-z, h); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: w - 2 * GAP, bevelEnabled: false }); g.translate(0, 0, -w / 2 + GAP); g.rotateY(-Math.PI / 2); g.deleteAttribute("uv"); return g.index ? g.toNonIndexed() : g;
}
function flower() {
  const parts = [];
  for (let i = 0; i < 5; i++) { const g = turned([[0.2, 0.04], [0.235, 0.12], [0.235, 0.27], [0.19, 0.33], [0, 0.34]], 14); const a = (i / 5) * 2 * Math.PI; parts.push(shift(g, 0.3 * Math.cos(a), 0, 0.3 * Math.sin(a))); }
  parts.push(turned([[0.2, 0.3], [0.2, 0.4], [0.17, 0.43], [0, 0.43]], 14)); return merge(parts);
}
const cache = new Map();
/** Look a part up by name: "b2x4" brick, "p1x1" plate, "t2x2" tile, "r1" round brick ... */
export function part(name) {
  if (cache.has(name)) return cache.get(name);
  let g, m;
  if ((m = name.match(/^([bpt])(\d+)x(\d+)(?:h(\d+))?$/))) {
    const [, k, w, d, hh] = m, h = hh ? hh * PLATE : k === "b" ? BRICK : PLATE, W = +w, D = +d, list = [block(W, h, D)];
    if (k !== "t") for (let i = 0; i < W; i++) for (let j = 0; j < D; j++) list.push(shift(stud(h, W * D > 40 ? 12 : 18), i - W / 2 + 0.5, 0, j - D / 2 + 0.5));
    g = merge(list);
  } else if (name === "r1") g = merge([turned([[0, 0], [0.36, 0], [0.36, 0.14], [0.485, 0.14], [0.485, 1.16], [0.45, 1.2], [0, 1.2]], 28), stud(1.2)]);
  else if (name === "rp1") g = merge([turned([[0, 0], [0.4, 0], [0.4, 0.1], [0.485, 0.1], [0.485, 0.365], [0.45, 0.4], [0, 0.4]], 28), stud(0.4)]);
  else if (name === "rt1") g = turned([[0, 0], [0.44, 0], [0.485, 0.05], [0.485, 0.365], [0.45, 0.4], [0, 0.4]], 28);
  else if (name === "r2") g = merge([turned([[0, 0], [0.9, 0], [0.9, 0.1], [0.985, 0.1], [0.985, 1.16], [0.95, 1.2], [0, 1.2]], 40), ...[[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]].map(([x, z]) => shift(stud(1.2), x, 0, z))]);
  else if (name === "rp2") g = merge([turned([[0, 0], [0.985, 0], [0.985, 0.365], [0.95, 0.4], [0, 0.4]], 40), ...[[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]].map(([x, z]) => shift(stud(0.4), x, 0, z))]);
  else if (name === "cone1") g = turned([[0, 0], [0.48, 0], [0.48, 0.12], [0.2, 1.12], [0.17, 1.2], [0, 1.2]], 28);
  else if (name === "cone2") g = turned([[0, 0], [0.98, 0], [0.98, 0.15], [0.32, 2.25], [0.28, 2.4], [0, 2.4]], 36);
  else if (name === "dome2") g = new THREE.SphereGeometry(0.98, 40, 16, 0, 2 * Math.PI, 0, Math.PI / 2).toNonIndexed();
  else if (name === "ball") g = new THREE.SphereGeometry(0.62, 32, 22).toNonIndexed();
  else if (name === "bar") g = turned([[0, 0], [0.13, 0], [0.13, 1], [0, 1]], 14);
  else if (name === "flower") g = flower();
  else if ((m = name.match(/^arch(\d+)x(\d+)(?:h(\d+))?$/))) g = arch(+m[1], (+m[3] || 1) * BRICK, +m[2]);
  else if ((m = name.match(/^slope(\d+)x(\d+)$/))) g = wedge(+m[1], BRICK, +m[2]);
  else if (name === "cheese") g = wedge(1, 0.8, 1, 0.1);
  else throw Error(`no part called ${name}`);
  g.deleteAttribute("uv"); if (g.index) g = g.toNonIndexed();
  whiten(g); g.computeBoundingSphere(); cache.set(name, g); return g;
}

/* ------------------------------------------------------------- materials */
// Sky light comes from sampled, shadowed lights (see studio.js), so the environment only feeds reflections,
// and those are dimmed where little light gets in.
THREE.ShaderChunk.lights_fragment_maps = THREE.ShaderChunk.lights_fragment_maps.replace("irradiance += getIBLIrradiance( geometryNormal );", "")
  .replace("radiance += iblRadiance;", "radiance += iblRadiance * smoothstep( 0.0, 0.55, dot( reflectedLight.directDiffuse, vec3( 1.0 ) ) / ( dot( diffuseColor.rgb, vec3( 1.0 ) ) + 1e-3 ) );");
export const plastic = (extra = {}) => new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.22, metalness: 0, envMapIntensity: 0.42, vertexColors: true, shadowSide: THREE.DoubleSide, ...extra });
const solid = plastic(), clear = plastic({ transparent: true, opacity: 0.32, roughness: 0.08, depthWrite: false });
const tint = new THREE.Color(), hsl = {};
let seed = 7;
export const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
export const reseed = (n) => { seed = n; };
/** Real bricks never match exactly. */
export function colour(hex, jitter = 0.012) { tint.set(C[hex] || hex); if (jitter) { tint.getHSL(hsl); tint.setHSL(hsl.h, hsl.s, hsl.l + (rnd() - 0.5) * 2 * jitter); } return tint; }

/* ------------------------------------------------------------- building */
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
/** Collects parts, then makes one instanced mesh per shape. Every part keeps a handle so it can move later. */
export class Kit {
  constructor() { this.group = new THREE.Group(); this.parts = []; this.prints = []; }
  /** x, z are the part's centre; y its base. */
  add(name, colour, x, y, z, { ry = 0, rx = 0, rz = 0, s = 1, sx, sy, sz, glass = false } = {}) {
    const p = { name, colour, x, y, z, ry, rx, rz, sx: sx ?? s, sy: sy ?? s, sz: sz ?? s, glass, kit: this }; this.parts.push(p); return p;
  }
  /** Fill a box with bricks laid like masonry: x0..x1, z0..z1 in studs, `rows` bricks high. */
  wall(colour, x0, z0, x1, z1, y, rows, { skip = () => false, alt } = {}) {
    const alongX = x1 - x0 >= z1 - z0, L = alongX ? x1 - x0 : z1 - z0;
    for (let r = 0; r < rows; r++) {
      let a = 0; const first = r % 2 ? 1 : 2;
      while (a < L) {
        let n = a === 0 ? first : [2, 3, 4, 2][Math.floor(rnd() * 4)]; n = Math.min(n, L - a);
        const cells = []; for (let i = 0; i < n; i++) if (!skip(a + i, r)) cells.push(a + i);
        for (let i = 0; i < cells.length; ) { let j = i; while (j + 1 < cells.length && cells[j + 1] === cells[j] + 1) j++; const len = j - i + 1, at = cells[i] + len / 2; const c = alt ? alt(cells[i], r) || colour : colour; alongX ? this.add(`b${len}x1`, c, x0 + at, y + r * BRICK, (z0 + z1) / 2) : this.add(`b1x${len}`, c, (x0 + x1) / 2, y + r * BRICK, z0 + at); i = j + 1; }
        a += n;
      }
    }
  }
  /** A flat print on a face: `draw(ctx, w, h)` paints it. */
  print(w, h, draw, x, y, z, { ry = 0, rx = 0, res = 96, rough = 0.3, glow = 0 } = {}) {
    const c = document.createElement("canvas"); c.width = Math.round(w * res); c.height = Math.round(h * res); const g = c.getContext("2d"); draw(g, c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), plastic({ map: t, vertexColors: false, emissive: glow ? "#ffffff" : "#000000", emissiveMap: glow ? t : null, emissiveIntensity: glow, transparent: true, roughness: rough, polygonOffset: true, polygonOffsetFactor: -2 }));
    m.position.set(x, y, z); m.rotation.set(rx, ry, 0, "YXZ"); m.receiveShadow = true; m.userData = { canvas: c, ctx: g, texture: t, draw }; this.group.add(m); this.prints.push(m); return m;
  }
  build() {
    const bins = new Map();
    for (const p of this.parts) { const k = p.name + (p.glass ? "*" : ""); if (!bins.has(k)) bins.set(k, []); bins.get(k).push(p); }
    for (const [k, list] of bins) {
      const glass = k.endsWith("*"), m = new THREE.InstancedMesh(part(list[0].name), glass ? clear : solid, list.length);
      m.castShadow = !glass; m.receiveShadow = true; m.frustumCulled = false; if (glass) m.renderOrder = 2;
      list.forEach((p, i) => { p.mesh = m; p.i = i; m.setColorAt(i, colour(p.colour)); place(p); });
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.group.add(m);
    }
    return this;
  }
}
export function place(p) {
  E.set(p.rx, p.ry, p.rz, "YXZ"); Q.setFromEuler(E); M.compose(P.set(p.x, p.y, p.z), Q, S.set(p.sx || 1e-5, p.sy || 1e-5, p.sz || 1e-5));
  p.mesh.setMatrixAt(p.i, M); p.mesh.instanceMatrix.needsUpdate = true;
}
export function paint(p, hex, jitter = 0) { p.mesh.setColorAt(p.i, colour(hex, jitter)); p.mesh.instanceColor.needsUpdate = true; }
