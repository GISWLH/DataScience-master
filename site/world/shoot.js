/* Poses the scenes for the README pictures. shoot.mjs drives this page and saves what it draws. */
import { Studio, Set3 } from "./studio.js";
import { Atlas, START } from "./atlas.js";
import { EigenSet, KernelSet, AttentionSet } from "./labs3d.js";
import { room, COAT, W } from "./rooms.js";
import { House } from "./house.js";
import { shelf } from "./shelf.js";
import shop from "./books.json";
import { C } from "./bricks.js";
import { clamp, smooth } from "./terrain.js";

const FPS = 12, gl = document.createElement("canvas"), st = new Studio({ canvas: gl, shadow: 2048 }), out = document.getElementById("c"), g = out.getContext("2d");
const LATIN = '"DSM Latin","DSM Round"', INK = "#1d2227", SOFT = "#59636c";
const set = (size, heavy = true) => { g.font = `${heavy ? 900 : 500} ${size}px ${LATIN}`; };
const write = (lines, x, y, size, { lead = 1.5, colour = INK, heavy = true, align = "left" } = {}) => { set(size, heavy); g.fillStyle = colour; g.textAlign = align; g.textBaseline = "alphabetic"; lines.forEach((t, i) => g.fillText(t, x, y + i * size * lead)); return y + (lines.length - 1) * size * lead; };
/** The project's name on a red brick, as in the corner of the website. */
const logo = (x, y, h, align = "left") => { const t = "Data Science Master"; set(h * 0.5); const w = g.measureText(t).width + h * 0.9; if (align === "center") x -= w / 2; const slab = (a, b, c, d, q) => { g.beginPath(); g.roundRect(a, b, c, d, q); g.fill(); }, n = Math.round(w / (h * 0.72)), pitch = w / n;
  g.fillStyle = "#0000001a"; slab(x + 2, y + h * 0.1, w - 4, h, h * 0.12); for (let i = 0; i < n; i++) { g.fillStyle = "#d8332d"; slab(x + pitch * (i + 0.2), y - h * 0.13, pitch * 0.6, h * 0.2, h * 0.045); g.fillStyle = "#ffffff30"; slab(x + pitch * (i + 0.2), y - h * 0.13, pitch * 0.6, h * 0.05, h * 0.045); }
  const k = g.createLinearGradient(0, y, 0, y + h); k.addColorStop(0, "#df2c26"); k.addColorStop(0.86, "#cf1f1a"); k.addColorStop(0.9, "#a81713"); k.addColorStop(1, "#a81713"); g.fillStyle = k; slab(x, y, w, h, h * 0.1); g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "alphabetic"; set(h * 0.5); g.fillText(t, x + h * 0.45, y + h * 0.63); };
/** A number on a stud, the page's only ornament. */
const badge = (n, x, y, r, c) => { g.fillStyle = "#0000001f"; g.beginPath(); g.arc(x, y + r * 0.12, r, 0, 7); g.fill(); g.fillStyle = C[c]; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); set(r * 1.25); g.fillStyle = c === "yellow" ? INK : "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(n, x, y + r * 0.08); };
const T = (t, a, b) => smooth(a, b, t), at = (list, t) => { for (const [a, b, f] of list) if (t < b) return f((t - a) / (b - a)); return list[list.length - 1][2](1); };

/* ---------------------------------------------------------------- clips: seconds, camera, pose(t), words */
const idea = (title, lines, note) => ({ title, lines, note });
const MATRIX = [1.5, 0.5, 0.5, 1];
const CLIPS = {
  hero: { secs: 17.5, still: 9.4, size: [1280, 820], m: [780, 860], make: () => { const A = new Atlas(st); A.quiet = true; A.drop(...START, 0, 0); A.drop(...START, 0.95, 0); return A; },
    pose(A, t) { // each landscape rests, then the change sweeps across
      const rest = [1.3, 1.5, 1.5, 4.3, 1.9], move = 1.4; let k = 0, s = t; while (s >= rest[k] + move && k < 4) { s -= rest[k] + move; k++; }
      const q = clamp((s - rest[k]) / move); if (k === 3) this.t3 = s; const roll = k === 3 ? s + 0.35 : k === 2 && q > 0 ? 0.01 : 9;
      if (k === 4) { A.loop = q; A.pose(4, 9); if (q > 0) A.home(q); } else A.pose(k + q, roll, { sweep: [0, 1] }); A.face(-0.34); },
    cam: [-0.34, 0.62, 134, [0, 1, 0], [0.1, 0.118]], mcam: [-0.34, 0.66, 176, [0, 1, 0], [0, 0.14]],
    text(w, h, m, t) { // the five subjects, with the one on show lit
      const rest = [1.3, 1.5, 1.5, 4.3, 1.9]; let k = 0, s = t; while (k < 4 && s >= rest[k] + 1.4) { s -= rest[k] + 1.4; k++; } if (s > rest[k] + 0.7) k = (k + 1) % 5;
      const names = ["线性代数", "数据科学", "机器学习", "深度学习", "大模型"], c = ["blue", "azure", "green", "yellow", "orange"];
      if (m) { write(["从矩阵到大模型"], w / 2, 96, 76, { align: "center" }); write(["同一块底板，五门学问"], w / 2, 158, 36, { align: "center", colour: SOFT, heavy: false }); names.forEach((n, i) => { const x = w * (0.115 + 0.1925 * i); g.fillStyle = i === k ? C[c[i]] : "#e4e9ed"; g.beginPath(); g.roundRect(x - 68, h - 66, 136, 46, 8); g.fill(); write([n], x, h - 34, 28, { align: "center", colour: i === k ? (i === 3 ? INK : "#fff") : "#5f6b74" }); }); return; }
      write(["从矩阵", "到大模型"], 58, 118, 100, { lead: 1.16 }); write(["同一块底板，五门学问"], 62, 296, 34, { colour: SOFT, heavy: false });
      names.forEach((n, i) => { const y = h - 332 + i * 58; g.fillStyle = i === k ? C[c[i]] : "#e4e9ed"; g.beginPath(); g.roundRect(60, y, 168, 48, 8); g.fill(); write([n], 144, y + 34, 30, { align: "center", colour: i === k ? (i === 3 ? INK : "#fff") : "#5f6b74" }); }); } },
  eigen: { secs: 6, still: 2.9, make: () => new EigenSet(st), pose(L, t) { const q = T(t, 0.5, 2.1) - T(t, 4.2, 5.4), m = [1, 0, 0, 1].map((v, i) => v + (MATRIX[i] - v) * q); L.put(m, { arms: 0 }); L.robot.arm(0.06 + 0.4 * q, 0.06 + 0.4 * q); },
    cam: [-0.25, 0.8, 70, [0, 0, 0], [-0.225, 0]], mcam: [-0.25, 0.85, 94, [0, 0, 0], [0, -0.17]], side: "right", words: idea("矩阵是一个动作", ["它把一圈积木拉成椭圆。", "只有黄色的两个方向没有变：", "那是特征向量，也是 PCA 要找的。"]) },
  kernel: { secs: 7, still: 3.6, make: () => new KernelSet(st), pose(L, t) { const q = T(t, 0.6, 2.4) - T(t, 5.4, 6.6), s = T(t, 2.2, 3.3) - T(t, 4.9, 5.7); L.put(q, 1.75); L.glass.group.position.x = (1 - s) * 34; L.glass.group.visible = s > 0; L.ring.forEach(() => 0); if (s < 0.999) L.hide(); },
    cam: [0.5, 0.62, 66, [0, 3, 0], [0.225, 0]], mcam: [0.5, 0.66, 86, [0, 2.6, 0], [0, -0.175]], side: "left", cut: 5, words: idea("换个维度，问题就简单了", ["没有直线能分开红点和蓝点。", "按 x² + y² 把它们垫高，", "一块平板就够了。"]) },
  descent: { secs: 8, still: 7, make: () => { const A = new Atlas(st); A.quiet = true; A.drop(...START, 0, 0.5); A.drop(...START, 0.95, 0.5); return A; }, pose(A, t) { A.pose(3, t); A.face(-0.2); },
    cam: [-0.2, 0.86, 132, [0, 1, 0], [-0.215, 0]], mcam: [-0.2, 0.9, 176, [0, 0, 0], [0, -0.15]], side: "right", words: idea("训练就是下山", ["两个球的起点和学习率都相同。", "白球是 SGD，停在浅坑，误差 1.52；", "橙球加了动量，一路降到 0.28。"]) },
  attention: { secs: 6.5, still: 4, make: () => new AttentionSet(st), pose(L, t) { const q = clamp((t - 0.3) / 2.6), back = T(t, 5.7, 6.4); if (back > 0) L.put(5, 1 - back); else L.put(5, q); },
    cam: [-0.12, 0.27, 92, [0, 8.6, 0], [0.185, 0]], mcam: [-0.12, 0.3, 124, [0, 9, 0], [0, -0.14]], side: "left", cut: 5, words: idea("注意力就是“该看谁”", ["读到“它”时，前面每个词", "各分到一份权重。一块砖", "代表 5%，“小猫”最多。"], "示意数据") },
  house: { secs: 15.2, still: 0, size: [1280, 1040], m: [780, 1190], make: () => new House(st),
    pose(L, t) { // opens on the finished house, winds back to an empty lawn, then builds it room by room
      const hold = 1.5, lift = 0.4, back = 1.5, each = 1.2, party = 3.4; let s = t; if (s < hold) return L.build(7, party + s); s -= hold;
      if (s < lift) { L.build(7, 1.2 * (1 - s / lift)); return L.calm(); } s -= lift; if (s < back) return L.build(6.999 * (1 - smooth(0, 1, s / back))); s -= back;
      if (s < 7 * each) L.build(Math.min(6.9999, s / each)); else L.build(7, s - 7 * each); },
    cam: [0.36, 0.17, 176, [0, 27, 0], [0.1, 0]], mcam: [0.36, 0.17, 233.6, [0, 26, 0], [0, -0.042]],
    text(w, h, m) { if (m) { logo(w / 2, 34, 64, "center"); write(["读完一章，多一间房"], w / 2, h - 112, 70, { align: "center" }); write(["从线性代数到大模型，七章盖成一座楼"], w / 2, h - 50, 34, { align: "center", colour: SOFT, heavy: false }); } else { logo(60, 60, 64); write(["读完一章，", "多一间房"], 56, 238, 92, { lead: 1.2 }); write(["从线性代数到大模型，", "七章盖成一座楼。"], 62, 412, 34, { colour: SOFT, heavy: false }); } } },
};
const CAN = ["看懂公式", "让数据听话", "从数据里找规律", "训练自己的网络", "让模型读写和行动", "把模型送上线", "提出自己的问题"];
const live = {};
/** Every picture ends in pure white, so pictures join without a line. */
function melt(w, h, d = 44) { for (const [x0, y0, x1, y1, r] of [[0, 0, d, 0, [0, 0, d, h]], [w, 0, w - d, 0, [w - d, 0, d, h]], [0, 0, 0, d, [0, 0, w, d]], [0, h, 0, h - d, [0, h - d, w, d]]]) { const k = g.createLinearGradient(x0, y0, x1, y1); k.addColorStop(0, "#ffffffff"); k.addColorStop(0.06, "#ffffffff"); k.addColorStop(0.5, "#ffffff66"); k.addColorStop(1, "#ffffff00"); g.fillStyle = k; g.fillRect(...r); } }
function draw(L, w, h, cam, passes) { const [turn, tilt, dist, target, lens] = cam, s = L.set; s.lens = lens; s.look(turn, tilt, dist, target); s.render(w, h, { moved: true, passes, limit: passes }); out.width = w; out.height = h; g.drawImage(gl, 0, 0); melt(w, h); }
function caption(c, w, h, m, t) {
  if (c.text) return c.text(w, h, m, t); const { title, lines, note } = c.words;
  if (m) { write([title], w / 2, h - 246, 58, { align: "center" }); const y = write(lines, w / 2, h - 180, 32, { align: "center", colour: SOFT, heavy: false }); if (note) write([note], w / 2, y + 44, 24, { align: "center", colour: "#8b959d", heavy: false }); return; }
  const x = c.side === "right" ? 766 : 60; let y = h / 2 - 66; const a = title.slice(0, c.cut || 99), b = title.slice(c.cut || 99); if (b) { write([a], x, y - 78, 60); write([b], x - (b[0] === "“" ? 28 : 0), y, 60); } else write([a], x, y, 60); y = write(lines, x + 2, y + 66, 29, { colour: SOFT, heavy: false, lead: 1.6 }); if (note) write([note], x + 2, y + 44, 21, { colour: "#8b959d", heavy: false });
}
/** Frame i of a clip, wide or tall. */
window.frame = (name, i, m, passes = 32) => { const c = CLIPS[name], L = (live[name] ||= c.make()), [w, h] = m ? c.m || [780, 860] : c.size || [1280, 600]; const t = i === "still" ? c.still : i / FPS; c.pose(L, t); draw(L, w, h, m ? c.mcam : c.cam, passes); caption(c, w, h, m, t); return out.toDataURL("image/png"); };
window.count = (name) => Math.round(CLIPS[name].secs * FPS);
/** Chapter pictures: "banner" for the top of a chapter, "art" for the website. */
window.chapter = (n, kind) => {
  const [w, h] = { banner: [1280, 440], art: [1200, 860] }[kind], c = COAT[n - 1], L = (live[n] ||= (() => { const s = new Set3(st, { reach: 15, target: [0, 0, 0], soft: 0.08 }); s.add(room(n).group); return { set: s }; })()), can = CAN[n - 1];
  draw(L, w, h, { banner: [0.42, 0.34, 54, [0, 4.6, 0], [0.235, 0]], art: [0.42, 0.34, 51, [0, 4.8, 0], [0, 0]] }[kind], 64);
  if (kind === "banner") { badge(n, 104, 166, 44, c); write(["学完这一章"], 168, 180, 38, { colour: SOFT, heavy: false }); write([can], 58, 304, can.length > 7 ? 74 : 84); }
  return out.toDataURL("image/png");
};
/** Row r of chapter n's bookshelf, four equal slots wide so it can be cut into one picture per book. */
const images = {};
window.covers = () => shop.shelves.flat().map((b) => b.cover).filter(Boolean);
window.cover = async (name, url) => { const i = new Image(); i.src = url; await i.decode(); images[name] = i; };
window.shelf = (n, r) => { const s = shelf(st, n, shop.shelves[n - 1].slice(r * 4 - 4, r * 4), images, shop.art), w = 1640, h = 584; s.lens = [0, 0]; s.look(0, 0.2, 107.4, [0, 3.62, 0]); s.render(w, h, { moved: true, passes: 64, limit: 64 }); out.width = w; out.height = h; g.drawImage(gl, 0, 0); melt(w, h, 24); return out.toDataURL("image/png"); };
/** The house after n chapters. */
window.stage = (n) => { const L = (live.house ||= CLIPS.house.make()); if (n < 7) L.build(n); else L.build(7, 2.2); draw(L, 900, 640, [0.36, 0.17, 196, [0, 25, 0], [0, 0]], 64); return out.toDataURL("image/png"); };
window.heading = (m) => { const [w, h] = m ? [780, 220] : [1280, 210]; out.width = w; out.height = h; g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); write(["七章，七个房间"], w / 2, m ? 104 : 104, m ? 64 : 68, { align: "center" }); write(["不用从头读，从你卡住的那一章进去"], w / 2, m ? 168 : 164, m ? 33 : 31, { align: "center", colour: SOFT, heavy: false }); return out.toDataURL("image/png"); };
/** The matrix alone, for browsers without WebGL. */
window.plain = () => { const A = (live.hero ||= CLIPS.hero.make()); A.pose(0); A.face(-0.34); draw(A, 1280, 860, [-0.4, 0.62, 118, [0, 1, 0], [0, 0]], 64); return out.toDataURL("image/png"); };
