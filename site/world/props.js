/* Small builds that turn up in more than one scene. */
import * as THREE from "three";
import { Kit, C, BRICK, PLATE, place } from "./bricks.js";

export const FONT = '"DSM Round","Fredoka","PingFang SC","Microsoft YaHei",sans-serif';
export const roundRect = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
/** Ink centred on a print, shrunk to fit. */
export const words = (text, { ink = "#1d2227", size = 0.62, fill } = {}) => (g, w, h) => {
  g.clearRect(0, 0, w, h); if (fill) { g.fillStyle = C[fill] || fill; g.fillRect(0, 0, w, h); }
  const lines = [].concat(text); let s = (h * size) / lines.length; g.font = `900 ${s}px ${FONT}`; const wide = Math.max(...lines.map((t) => g.measureText(t).width)); if (wide > w * 0.88) { s *= (w * 0.88) / wide; g.font = `900 ${s}px ${FONT}`; }
  g.fillStyle = C[ink] || ink; g.textAlign = "center"; g.textBaseline = "middle"; lines.forEach((t, i) => g.fillText(t, w / 2, h / 2 + (i - (lines.length - 1) / 2) * s * 1.22 + s * 0.04));
};
export const rewrite = (print, text, opt) => { const u = print.userData; words(text, opt)(u.ctx, u.canvas.width, u.canvas.height); u.texture.needsUpdate = true; };

/** A name board on a post. Set `.group.position`, turn it with `.group.rotation.y`. */
export function sign(text, { w = 6, h = 3, post = 2.4, back = "white", ink = "black", stick = "steel", size = 0.6 } = {}) {
  const k = new Kit(); k.add("bar", stick, 0, 0, 0, { sy: post, sx: 1.25, sz: 1.25 }); k.add(`t${w}x1h${Math.round(h / PLATE)}`, back, 0, post, 0);
  k.build(); k.board = k.print(w - 0.12, h - 0.12, words(text, { ink, size }), 0, post + h / 2, 0.5, { res: 64, glow: 0.42 }); return k;
}
export function flag(col = "red", h = 5) {
  const k = new Kit(); k.add("rp1", "black", 0, 0, 0); k.add("bar", "white", 0, 0.3, 0, { sy: h }); k.add("t3x1h5", col, 1.45, h - 1.85, 0, { sz: 0.22 }); return k.build();
}

/** 小砖, the builder: a brick-built robot, about four studs tall. */
export class Robot {
  constructor(coat = "azure") {
    const body = (this.body = new Kit()), head = (this.head = new Kit()), arms = (this.arms = [new Kit(), new Kit()]);
    for (const s of [-0.5, 0.5]) { body.add("t1x1", "black", s, 0, 0.12); body.add("b1x1h2", "steel", s, 0.4, 0); }
    body.add("b2x1h1", "black", 0, 1.2, 0, { s: 0.98 }); body.add("t2x1h4", coat, 0, 1.6, 0, { sz: 1.15 });
    body.build(); body.print(1.3, 0.95, (g, w, h) => { g.fillStyle = "#f6f5f1"; roundRect(g, 0, 0, w, h, h * 0.18); g.fill(); ["red", "yellow", "green"].forEach((c, i) => { g.fillStyle = C[c]; g.beginPath(); g.arc(w * (0.22 + 0.28 * i), h * 0.3, h * 0.13, 0, 7); g.fill(); }); g.fillStyle = "#23272d"; g.fillRect(w * 0.12, h * 0.6, w * 0.76, h * 0.1); g.fillRect(w * 0.12, h * 0.77, w * 0.5, h * 0.1); }, 0, 2.42, 0.575);
    head.add("rp1", "steel", 0, 0, 0, { s: 0.7 }); head.add("t2x2h4", "white", 0, 0.24, 0, { sx: 1.08, sz: 0.88 }); head.add("rt1", coat, 1.12, 1.04, 0, { rz: Math.PI / 2, s: 0.8 }); head.add("rt1", coat, -1.12, 1.04, 0, { rz: -Math.PI / 2, s: 0.8 });
    head.add("bar", "black", 0, 1.8, 0, { sy: 0.55, sx: 0.7, sz: 0.7 }); head.add("ball", "red", 0, 2.45, 0, { s: 0.42 }); head.build();
    this.face = head.print(1.75, 1.15, (g, w, h) => { g.fillStyle = "#1a1e23"; roundRect(g, 0, 0, w, h, h * 0.26); g.fill(); g.fillStyle = "#7fe3ff"; for (const x of [0.3, 0.7]) { roundRect(g, w * x - h * 0.11, h * 0.24, h * 0.22, h * 0.34, h * 0.11); g.fill(); } g.strokeStyle = "#7fe3ff"; g.lineWidth = h * 0.07; g.lineCap = "round"; g.beginPath(); g.arc(w / 2, h * 0.56, h * 0.2, 0.35, Math.PI - 0.35); g.stroke(); }, 0, 1.04, 0.885);
    head.group.position.y = 3.2;
    arms.forEach((a, i) => { a.add("ball", coat, 0, 0, 0, { s: 0.55 }); a.add("bar", "steel", 0, -1.15, 0, { sy: 1.1, sx: 1.1, sz: 1.1 }); a.add("rt1", "yellow", 0, -1.5, 0, { s: 0.75 }); a.build(); a.group.position.set(i ? 1.35 : -1.35, 2.95, 0); });
    this.group = new THREE.Group(); this.group.add(body.group, head.group, ...arms.map((a) => a.group)); this.wave(0);
  }
  /** Arms: 0 down, 1 up. */
  arm(l, r) { this.arms[0].group.rotation.x = -l * Math.PI; this.arms[1].group.rotation.x = -r * Math.PI; this.arms[0].group.rotation.z = -0.18; this.arms[1].group.rotation.z = 0.18; return this; }
  wave(t) { this.arm(0.06, 0.06); this.head.group.rotation.y = 0; return this; }
  at(x, y, z, ry = 0) { this.group.position.set(x, y, z); this.group.rotation.y = ry; return this; }
}
