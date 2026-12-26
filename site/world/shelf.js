/* Bookshelves for the README: four books to a row, standing on a run of bricks in the chapter's colour. */
import * as THREE from "three";
import { Set3 } from "./studio.js";
import { Kit, BRICK, PLATE, C, block, plastic, colour } from "./bricks.js";
import { COAT } from "./rooms.js";

const SLOT = 6.5, RUN = 26, WIDE = 4.15, THICK = 0.85, FACE = '"DSM Latin","DSM Round"';
const INK = { r: "red", o: "orange", y: "yellow", l: "lime", g: "green", G: "forest", a: "azure", b: "blue", n: "navy", q: "aqua", v: "violet", p: "pink", w: "white", k: "black", s: "grey", t: "tan", i: "ivory", m: "brown" };
const pale = (c) => ["white", "ivory", "yellow", "aqua", "tan"].includes(c);
const hash = (s) => [...String(s || "")].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7);
const shiftHex = (c, f = 0.82) => "#" + colour(c, 0).clone().multiplyScalar(f).getHexString();
const board = (w, h, d, c, x, y, z) => { const m = new THREE.Mesh(block(w, h, d, 0.03), plastic({ color: colour(c, 0).clone(), roughness: 0.3 })); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };

/** A book standing at the origin with its front towards +z. `image` is a loaded cover, if there is one. */
function book(b, image, art) {
  const hVar = 5.48 + (hash(b.find) % 25) * 0.01;
  const tall = image ? Math.min(6, Math.max(5.1, (WIDE * image.height) / image.width)) : hVar, k = new Kit(), coat = b.coat || edge(image), front = THICK / 2;
  const hinge = shiftHex(coat, 0.72), band = pale(coat) ? "red" : "ivory";
  // Front/back boards, spine, page block
  k.group.add(
    board(WIDE, tall, 0.14, coat, 0, 0, front - 0.07),
    board(WIDE, tall, 0.14, coat, 0, 0, -front + 0.07),
    board(0.16, tall, THICK, coat, -WIDE / 2 + 0.08, 0, 0),
    board(WIDE - 0.2, tall - 0.22, THICK - 0.26, "#f7f2e4", -0.02, 0.11, 0),
    // Subtle spine hinge grooves on front & back boards
    board(0.055, tall - 0.06, 0.03, hinge, -WIDE / 2 + 0.28, 0.03, front - 0.008),
    board(0.055, tall - 0.06, 0.03, hinge, -WIDE / 2 + 0.28, 0.03, -front + 0.008),
    // Top & bottom woven headbands on the page block
    board(0.24, 0.1, THICK - 0.22, band, -WIDE / 2 + 0.24, tall - 0.19, 0),
    board(0.24, 0.1, THICK - 0.22, band, -WIDE / 2 + 0.24, 0.09, 0),
  );
  // Subtle page edges texture
  k.print(THICK - 0.3, tall - 0.3, (g, w, h) => { g.fillStyle = "#f7f2e4"; g.fillRect(0, 0, w, h); for (let x = 2; x < w; x += 5) { g.fillStyle = x % 3 ? "#ddd3ba" : "#cfc3a5"; g.fillRect(x, 0, 1.6, h); } }, WIDE / 2 - 0.115, tall / 2, 0, { ry: Math.PI / 2, res: 80, glow: 0.12 });
  if (image) k.print(WIDE - 0.05, tall - 0.05, (g, w, h) => { const s = Math.max(w / image.width, h / image.height), iw = image.width * s, ih = image.height * s; g.drawImage(image, (w - iw) / 2, 0, iw, ih); }, 0, tall / 2, front + 0.006, { res: 130, rough: 0.42, glow: 0.3 });
  else {
    // Bookmark ribbon peeking from the bottom edge of brick-bound volumes
    const rib = coat === "red" || coat === "orange" ? "yellow" : "red";
    k.group.add(board(0.22, 0.28, 0.08, rib, 0.52 + (hash(b.find) % 5) * 0.12, -0.04, 0.04));
    const ink = pale(coat) ? C.black : "#ffffff";
    k.print(WIDE - 0.05, tall - 0.05, (g, w, h) => {
      const u = w / 41, room = w - 7.8 * u; let size = Math.min(8.0 * u, (16.8 * u) / (b.words.length * 1.12 - 0.04)); g.font = `900 100px ${FACE}`; size = Math.min(size, (room / Math.max(...b.words.map((t) => g.measureText(t).width))) * 100);
      g.fillStyle = ink; g.font = `900 ${size}px ${FACE}`; g.textBaseline = "alphabetic"; b.words.forEach((t, i) => g.fillText(t, 4.1 * u, 3.8 * u + size * (0.84 + i * 1.1)));
      g.font = `900 ${2.65 * u}px ${FACE}`; g.globalAlpha = 0.86; g.fillText(b.by, 4.1 * u, h - 3.3 * u);
    }, 0, tall / 2, front + 0.004, { res: 130, rough: 0.35, glow: 0.24 });
    const p = 0.345, x0 = -4 * p + 0.08, y0 = 0.94 + 6 * p;
    art[b.art].forEach((row, j) => [...row].forEach((c, i) => { if (INK[c]) k.add("rt1", INK[c], x0 + i * p, y0 - j * p, front - 0.01, { rx: Math.PI / 2, sx: p * 0.98, sz: p * 0.98, sy: 0.3 }); }));
  }
  k.build(); return k.group;
}
/** The cover's own colour along its left edge, for the spine. */
function edge(image) { const c = document.createElement("canvas"); c.width = 1; c.height = 1; const g = c.getContext("2d"); g.drawImage(image, image.width * 0.02, image.height * 0.15, image.width * 0.04, image.height * 0.7, 0, 0, 1, 1); return "#" + [...g.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => v.toString(16).padStart(2, "0")).join(""); }

export function shelf(studio, n, books, images, art) {
  const set = new Set3(studio, { reach: 17, target: [0, 0, 0], soft: 0.07, fov: 5 }), k = new Kit(), c = COAT[n - 1], L = RUN;
  // Continuous 26-stud LEGO shelf: 1x1 end caps + eight 3x1 bricks + white back ledge + subtle end stud accents
  k.add("b1x1", c, -L / 2 + 0.5, 0, 1.9);
  for (let x = -12; x < 12; x += 3) k.add("b3x1", c, x + 1.5, 0, 1.9);
  k.add("b1x1", c, L / 2 - 0.5, 0, 1.9);
  k.add(`t${L}x4`, "white", 0, 0, -0.6, { sy: BRICK / PLATE });
  k.add("rp1", c, -L / 2 + 0.5, BRICK, -0.6, { s: 0.85 });
  k.add("rp1", c, L / 2 - 0.5, BRICK, -0.6, { s: 0.85 });
  k.build(); set.add(k.group);
  books.forEach((b, i) => { const m = book(b, images[b.cover], art); m.position.set((i - 1.5) * SLOT - 0.05, BRICK + 0.02, -0.25); m.rotation.set(-0.045, -0.27, 0, "YXZ"); set.add(m); });
  return set;
}
