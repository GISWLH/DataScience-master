/* The live site: every scene shares one WebGL context and is copied to its own canvas. */
import { Studio } from "./studio.js";
import { Atlas, START, VIEW } from "./atlas.js";
import { EigenSet, KernelSet, AttentionSet, UNIT, softmax, WORDS } from "./labs3d.js";
import { House } from "./house.js";
import { M, NX, NZ, added, points, decide, loss, places, cell, clamp, smooth, toMap, toStud } from "./terrain.js";
import * as THREE from "three";

const $ = (id) => document.getElementById(id), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, { abs, min, max, hypot, floor, round } = Math;
let studio = null;
try { studio = new Studio({ canvas: document.createElement("canvas"), shadow: 1024, live: true }); } catch { document.body.classList.add("flat"); }

/* ---------------------------------------------------------------- stages */
const stages = []; let tier = innerWidth < 700 ? 1 : 0, slow = 0;
const CAP = [2.6e6, 1.3e6, 0.7e6];
class Stage {
  /** `tick(now)` returns true while something on the stage moves. */
  constructor(canvas, make, { cam, tick = () => false, limit = 36 }) { Object.assign(this, { canvas, make, tick, limit, cam: { ...cam }, near: false, seen: false, moved: true, turned: true }); this.g = canvas.getContext("2d"); stages.push(this);
    new ResizeObserver(() => { this.turned = true; }).observe(canvas); new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; if (!this.seen) this.thing?.set.rest(); else this.turned = true; }).observe(canvas); new IntersectionObserver(([e]) => { if (e.isIntersecting) this.near = true; }, { rootMargin: "120%" }).observe(canvas); }
  wake() { if (!this.thing) { this.thing = this.make(); if (tier === 2) this.thing.set.thrift(512, 3); this.ready?.(this.thing); this.moved = true; } return this.thing; }
  draw(now) {
    const w0 = this.canvas.clientWidth, h0 = this.canvas.clientHeight; if (!w0 || !h0) return false; const live = this.tick(now) || this.moved, k = min(devicePixelRatio || 1, 2, Math.sqrt(CAP[tier] / (w0 * h0))), w = round(w0 * k), h = round(h0 * k), s = this.thing.set, c = this.cam;
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; this.turned = true; }
    s.lens = c.lens || [0, 0]; if (this.turned || live) s.look(c.turn, c.tilt, c.dist, c.at);
    const drew = s.render(w, h, { moved: live, turned: this.turned, limit: this.limit }); this.moved = this.turned = false;
    if (drew) this.g.drawImage(studio.r.domElement, 0, studio.h - h, w, h, 0, 0, w, h); return live;
  }
  /** CSS pixels to a ray in scene units. */
  ray(e) { const b = this.canvas.getBoundingClientRect(), L = this.cam.lens || [0, 0], v = new THREE.Vector3(((e.clientX - b.left) / b.width - L[0]) * 2 - 1, 1 - ((e.clientY - b.top) / b.height - L[1]) * 2, 0.5), c = this.thing.set.camera; c.clearViewOffset(); c.updateProjectionMatrix(); v.unproject(c); return { o: c.position.clone(), d: v.sub(c.position).normalize() }; }
  /** Drag to turn, click to act. `grab` may claim the drag for itself. */
  hold({ click, grab, reach = [0.9, 0.35], onturn } = {}) {
    const c = this.cam, home = { turn: 0, tilt: 0 }; let q = null; this.home = home;
    this.canvas.addEventListener("pointerdown", (e) => { if (!this.thing) return; q = { x: e.clientX, y: e.clientY, turn: c.turn, tilt: c.tilt, moved: false, grab: grab?.(e) }; this.canvas.setPointerCapture(e.pointerId); this.canvas.classList.add("held"); });
    this.canvas.addEventListener("pointermove", (e) => { if (!q) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; if (hypot(dx, dy) > 6) q.moved = true; if (q.grab) return q.grab(e); if (!q.moved) return; const z = this.zero || q; c.turn = clamp(q.turn - dx / 240, z.turn - reach[0], z.turn + reach[0]); c.tilt = clamp(q.tilt + dy / 400, max(0.12, z.tilt - reach[1]), min(1.45, z.tilt + reach[1])); this.turned = true; onturn?.(); });
    const end = (e) => { const p = q; q = null; this.canvas.classList.remove("held"); if (p && !p.moved && !p.grab && e.type === "pointerup") click?.(e); }; for (const t of ["pointerup", "pointercancel"]) this.canvas.addEventListener(t, end);
    this.zero = { turn: c.turn, tilt: c.tilt }; return this;
  }
}
let last = 0;
function loop(now) {
  requestAnimationFrame(loop); const gap = now - last; last = now; let live = false;
  for (const s of stages) if (s.seen) { s.wake(); live = s.draw(now) || live; }
  // A machine that cannot keep up while things move gets smaller pictures and fewer shadows.
  if (live && gap < 400) { slow = clamp(slow + (gap > 34 ? 1 : -0.5), 0, 30); if (slow >= 30 && tier < 2) { tier++; slow = 0; if (tier === 2) stages.forEach((s) => s.thing?.set.thrift(512, 3)); stages.forEach((s) => { s.turned = true; }); } }
  if (!live && now > 1500) { const s = stages.find((q) => q.near && !q.thing); if (s) s.wake(); } // build the next scenes while nothing moves
}

/* ---------------------------------------------------------------- five landscapes */
function atlas() {
  const box = $("atlas"), steps = [...box.querySelectorAll(".step")], rail = [...box.querySelectorAll(".rail a")], speed = $("momentum"), names = ["变色鸢尾", "维吉尼亚鸢尾"]; let pos = 0, A, change = null, start = 0, here = 0, shown = -1, growing = false, joy = 0;
  const say = (k, s) => { steps[k].querySelector("output").textContent = s; }, wide = () => innerWidth > 860;
  const at = () => clamp(-box.getBoundingClientRect().top / steps[0].offsetHeight, 0, 4);
  const stage = new Stage($("world"), () => { A = new Atlas(studio); return A; }, { cam: { turn: VIEW[0][0], tilt: VIEW[0][1], dist: 118, at: [0, 1, 0] }, tick(now) {
    const t = now / 1000, p = at(), k = floor(min(p, 3.999)), part = p - k, q = p >= 4 ? 4 : k + smooth(0.5, 0.95, part); let live = false; if (q !== pos || !shown) live = true; pos = q; here = A.near ?? 0;
    if (change) { const e = calm ? 1 : smooth(0, 0.45, t - change.t); M[change.r][change.c] = change.a + (change.b - change.a) * e; A.field.compute(0); A.fresh = live = true; if (e >= 1) change = null; }
    if (growing) { growing = false; A.buds.forEach((b) => { if (b.t !== undefined && b.w < 1) { b.w = calm ? 1 : smooth(0, 0.6, t - b.t); added[b.n].w = b.w; growing = true; } }); A.field.compute(1); A.fresh = live = true; }
    if (joy) { const e = t - joy; live = true; if (e > 1.1) joy = 0; }
    if (pos > 2.6 && pos < 3.6) { if (!A.balls.length) again(t); if (A.balls.some((b) => t - b.start < 5.3)) live = true; } else if (A.balls.length && (pos < 2.05 || pos > 3.95) && !A.asked) A.balls = [];
    if (live || shown < 0) { A.pose(pos, calm ? 1e4 : t, { sweep: [0, 1] }); if (joy) { const e = t - joy, y = abs(Math.sin(e * 5.7)) * (1 - e / 1.1); A.robot.group.position.y += y * 3; A.robot.arm(0.1 + y, 0.1 + y); } aim(); shown = 1; }
    if (A.near !== here || !rail[A.near].hasAttribute("aria-current")) rail.forEach((a, i) => a.toggleAttribute("aria-current", i === A.near));
    return live;
  } });
  const aim = () => { const v = A.view, c = stage.cam, z = stage.zero, off = [c.turn - z.turn, c.tilt - z.tilt], r = innerWidth / innerHeight, w = wide(), tight = max(0, 1440 / innerWidth - 1); z.turn = v[0]; z.tilt = v[1]; c.turn = v[0] + off[0] * 0.97; c.tilt = clamp(v[1] + off[1] * 0.97, 0.15, 1.4); c.dist = w ? v[2] * max(1.02, 1.95 / r) * (1 + tight * 0.35) : v[2] * max(1, 1.22 / r); c.lens = w ? [0.155 + tight * 0.1, 0.02] : [0, -0.2]; A.face(c.turn); stage.turned = true; };
  const again = (t) => { A.balls = []; A.asked = false; A.drop(...START, 0, t + 0.3); A.drop(...START, 0.95, t + 0.3); };
  const near = (i) => places.map((p, j) => [hypot(p[0] - places[i][0], p[1] - places[i][1]), j]).filter((q) => q[1] !== i && q[0] < 0.45).sort((a, b) => a[0] - b[0]).map((q) => q[1]);
  const act = [
    (X, Z) => { const at = cell(X, Z); if (!at) return; const [r, c] = at, a = M[r][c], b = a < 0.5 ? 0.95 : 0.12; if (change) { M[change.r][change.c] = change.b; } A.chosen = at; change = { r, c, a, b, t: performance.now() / 1000 }; say(0, `第 ${r + 1} 行第 ${c + 1} 列：${a.toFixed(2)} → ${b.toFixed(2)}`); },
    (X, Z) => { const [x, y] = toMap(X, Z), b = A.buds.find((q) => q.spare && q.t === undefined); if (!b) return say(1, "地上种满了，换一片地形看看"); const [u, v] = A.spot(x, y); Object.assign(b, { x: u, z: v, t: performance.now() / 1000, n: added.length }); added.push({ x, y, w: 0 }); growing = true; say(1, `现在有 ${points.length + added.length} 朵花，山的形状跟着变了`); },
    (X, Z) => { const [x, y] = toMap(X, Z), f = decide(x, y), n = names[f > 0 ? 1 : 0]; A.probe = [x, y, f > 0 ? "维吉尼亚" : "变色鸢尾"]; stage.moved = true; shown = -1; say(2, `f = ${f >= 0 ? "+" : "−"}${abs(f).toFixed(2)}，判为${n}${abs(f) < 0.25 ? "，但很没把握" : ""}`); },
    (X, Z) => { const [x, y] = toMap(X, Z), m = +speed.value, end = A.drop(x, y, m, performance.now() / 1000); A.asked = true; say(3, `动量 ${m.toFixed(2)}：误差从 ${loss(x, y).toFixed(2)} 降到 ${loss(...end).toFixed(2)}`); },
    (X, Z) => { const [x, y] = toMap(X, Z), w = (A.word = places.map((p, i) => [hypot(p[0] - x, p[1] - y), i]).sort((a, b) => a[0] - b[0])[0][1]), n = near(w); stage.moved = true; shown = -1; say(4, n.length ? `“${places[w][4]}”的邻居是“${places[n[0]][4]}”` : `“${places[w][4]}”附近没有意思相近的词`); },
  ];
  const hit = (e) => { const { o, d } = stage.ray(e), r = A.robot.group.position; const c = new THREE.Vector3(r.x, r.y + 4, r.z); if (new THREE.Ray(o, d).distanceToPoint(c) < 3) return "robot"; const far = o.length(); for (let s = max(1, far - 70); s < far + 90; s += 0.25) { const p = o.clone().addScaledVector(d, s); if (p.y < -1) return null; if (abs(p.x) < NX / 2 && abs(p.z) < NZ / 2 && p.y <= A.field.at(p.x, p.z) + 0.15) return [p.x, p.z]; } return null; };
  stage.hold({ click: (e) => { const p = hit(e); if (p === "robot") joy = performance.now() / 1000; else if (p) act[A.near](...p); }, onturn: () => { A.face(stage.cam.turn); stage.moved = true; } });
  steps.forEach((s, i) => s.querySelector("[data-act]").addEventListener("click", () => { stage.wake(); const r = () => Math.random() * 2 - 1; if (i === 4) { const p = places[floor(Math.random() * places.length)]; act[4](...toStud(p[0], p[1])); } else act[i](r() * [26, 14, 18, 22][i], r() * [16, 11, 13, 15][i]); }));
  speed.addEventListener("input", () => { $("momentum-now").textContent = (+speed.value).toFixed(2); });
  $("clear").addEventListener("click", () => { if (A) again(performance.now() / 1000); say(3, "起点相同：白球没有动量，橙球动量 0.95"); });
  addEventListener("resize", () => { shown = -1; stage.moved = true; });
}
const railJump = () => { const box = $("atlas"), step = box.querySelector(".step"); box.querySelectorAll(".rail a").forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: box.offsetTop + i * step.offsetHeight + 1, behavior: calm ? "auto" : "smooth" }); })); };

/* ---------------------------------------------------------------- three labs */
function eigenLab() {
  const lab = $("lab-eigen"), boxes = [...lab.querySelectorAll("input")], out = lab.querySelector("output"); let L, m = [1.5, 0.5, 0.5, 1], show = m.slice(), from = null, t0 = 0;
  const n = (v) => (abs(v) < 0.005 ? 0 : v).toFixed(2).replace("-", "−");
  const tell = (e) => { const det = m[0] * m[3] - m[1] * m[2]; out.textContent = !e.length ? `没有方向保持不变：这个变换带着旋转。面积变为 ${n(abs(det))} 倍` : e[0].all ? `每个方向都不变，长度都乘以 ${n(e[0].l)}` : `特征值 ${e.map((q) => n(q.l)).join(" 和 ")}，面积变为 ${n(abs(det))} 倍`; };
  const stage = new Stage(lab.querySelector("canvas"), () => (L = new EigenSet(studio)), { cam: { turn: -0.22, tilt: 0.85, dist: 70, at: [0, 0, 0] }, tick(now) { if (!from) return false; const t = calm ? 1 : clamp((now - t0) / 520), e = 1 - (1 - t) ** 3; show = m.map((v, i) => from[i] + (v - from[i]) * e); L.put(show); if (t >= 1) from = null; return true; } });
  stage.ready = () => { L.put(m); fit(); }; const fit = () => { const c = stage.canvas; stage.cam.dist = 66 * max(1, 1.34 / (c.clientWidth / c.clientHeight)); stage.turned = true; }; new ResizeObserver(fit).observe(stage.canvas);
  const set = (v, by, glide = true) => { from = glide ? show.slice() : v.slice(); m = v; t0 = performance.now(); boxes.forEach((b, i) => { if (b !== by) b.value = +m[i].toFixed(2); }); tell(eig(m)); };
  boxes.forEach((b, i) => b.addEventListener("input", () => { if (Number.isFinite(b.valueAsNumber)) { const v = m.slice(); v[i] = clamp(b.valueAsNumber, -2.4, 2.4); set(v, b); } }));
  lab.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => set(b.dataset.m.split(",").map(Number))));
  const ground = (e) => { const { o, d } = stage.ray(e), s = (1.75 - o.y) / d.y; return [(o.x + d.x * s) / UNIT, -(o.z + d.z * s) / UNIT]; };
  stage.hold({ grab: (e) => { const [x, y] = ground(e), d = [0, 1].map((k) => hypot(m[k] - x, m[2 + k] - y)), k = d[0] < d[1] ? 0 : 1; if (d[k] > 0.42) return null; return (ev) => { const p = ground(ev), v = m.slice(), r = (q) => clamp(round(q * 20) / 20, -2.4, 2.4); v[k] = r(p[0]); v[2 + k] = r(p[1]); set(v, null, false); }; } });
  stage.canvas.addEventListener("touchstart", (e) => { if (!L) return; const t = e.touches[0], [x, y] = ground(t); if (min(hypot(m[0] - x, m[2] - y), hypot(m[1] - x, m[3] - y)) < 0.42) e.preventDefault(); }, { passive: false });
  boxes.forEach((b, i) => { b.value = m[i]; }); tell(eig(m));
}
import { eigen as eig } from "./labs3d.js";
function kernelLab() {
  const lab = $("lab-kernel"), [lift, plate] = lab.querySelectorAll("input"), out = lab.querySelector("output"); let L, dirty = true;
  const stage = new Stage(lab.querySelector("canvas"), () => (L = new KernelSet(studio)), { cam: { turn: 0.5, tilt: 0.6, dist: 66, at: [0, 2.6, 0] }, tick() { if (!dirty) return false; dirty = false; const up = +lift.value, n = L.put(up, +plate.value), all = L.pts.length; out.textContent = `平板分对了 ${n} / ${all} 个点` + (n === all ? "，全部分开。黄圈落回平面，就是那条圆形边界" : up < 0.05 ? "，现在所有点都贴在地上" : ""); return true; } });
  for (const s of [lift, plate]) s.addEventListener("input", () => { dirty = true; }); stage.hold({ reach: [9, 0.5] });
  new ResizeObserver(() => { const c = stage.canvas; stage.cam.dist = 62 * max(1, 1.08 / (c.clientWidth / c.clientHeight)); stage.turned = true; }).observe(stage.canvas);
}
function attentionLab() {
  const lab = $("lab-attention"), row = lab.querySelector(".tokens"), out = lab.querySelector("output"); let L, on = 5, was = 5, t0 = -1e9, fresh = true;
  const say = () => { const w = softmax[on], b = w.indexOf(max(...w)); out.textContent = on === 0 ? "第一个词前面没有别的词，只能看自己" : `“${WORDS[on]}”最关注${b === on ? "自己" : `“${WORDS[b]}”`}，占 ${round(w[b] * 100)}%`; keys.forEach((k, i) => k.setAttribute("aria-pressed", i === on)); };
  const go = (i) => { if (i === on) return; was = on; on = i; t0 = performance.now(); fresh = true; say(); };
  const keys = WORDS.map((w, i) => { const b = document.createElement("button"); b.textContent = w; b.addEventListener("click", () => go(i)); row.append(b); return b; });
  const stage = new Stage(lab.querySelector("canvas"), () => (L = new AttentionSet(studio)), { cam: { turn: -0.12, tilt: 0.28, dist: 90, at: [0, 8, 0] }, tick(now) { const t = calm ? 1 : clamp((now - t0) / 1500); if (t >= 1 && !fresh) return false; if (t >= 1) fresh = false; L.put(on, t, was); if (t >= 1) was = on; return true; } });
  stage.hold({ click: (e) => { const { o, d } = stage.ray(e), s = (4.4 - o.z) / d.z, x = o.x + d.x * s, y = o.y + d.y * s; if (y < 20 && y > 0) { const i = L.x.findIndex((q) => abs(q - x) < 2.4); if (i >= 0) go(i); } } });
  new ResizeObserver(() => { const c = stage.canvas; stage.cam.dist = 84 * max(1, 1.4 / (c.clientWidth / c.clientHeight)); stage.turned = true; }).observe(stage.canvas); say();
}

/* ---------------------------------------------------------------- the house */
function house() {
  const Read = window.Read, ticks = [...document.querySelectorAll("[data-chapter][type=checkbox]")]; let H, demo = false, now0 = 0, k = 0, busy = false, party = -1, want = [], pace = 2, stale = true;
  const lines = (n) => (demo ? "这是七章都读完的样子。" : n === 0 ? "还是一块草地。读完一章，就在下面打个勾。" : n === 7 ? "七章都读完了，封顶！" : `已经有 ${n} 间房。你先读哪章，哪间就先盖。`);
  const stage = studio && new Stage($("house"), () => (H = new House(studio)), { limit: 40, cam: { turn: 0.36, tilt: 0.17, dist: 176, at: [0, 26, 0] }, tick(now) {
    const t = now / 1000, dt = min(0.05, t - now0); now0 = t; if (!busy && !stale) return false; stale = false; H.order = [...want, ...[1, 2, 3, 4, 5, 6, 7].filter((n) => !want.includes(n))];
    if (k > want.length) { k = want.length; party = -1; } if (k < want.length) { party = -1; k = calm ? want.length : min(want.length, k + dt / pace); if (want.length - k < 1e-3) k = want.length; } else if (k === 7) { party = calm ? 9 : (party < 0 ? 0 : party + dt); }
    H.build(k, k === 7 ? max(0, party) : -1); busy = k < want.length || (k === 7 && party < 5.2); return true;
  } });
  const update = () => { want = demo ? [1, 2, 3, 4, 5, 6, 7] : Read.list(); pace = demo ? 0.75 : 2; busy = stale = true; const n = Read.count(); ticks.forEach((t) => { t.checked = Read.has(+t.dataset.chapter); }); $("progress").textContent = lines(n); $("demo").textContent = demo ? "回到我的进度" : "先看看完工的样子"; $("demo").setAttribute("aria-pressed", demo); };
  ticks.forEach((t) => t.addEventListener("change", () => { demo = false; Read.set(+t.dataset.chapter, t.checked); update(); })); $("demo").addEventListener("click", () => { demo = !demo; k = demo ? 0 : k; if (!demo) k = min(k, Read.count()); update(); }); $("reset").addEventListener("click", () => { demo = false; Read.clear(); update(); });
  update(); addEventListener("pageshow", update); if (!stage) return;
  stage.ready = () => { k = 0; busy = stale = true; }; stage.hold({ reach: [0.55, 0.2] }); new ResizeObserver(() => { const c = stage.canvas, r = c.clientWidth / c.clientHeight; stage.cam.dist = 180 * max(1, 0.98 / r); stage.turned = true; }).observe(stage.canvas);
}

railJump(); house(); // reading progress works without WebGL too
if (studio) { atlas(); eigenLab(); kernelLab(); attentionLab(); (document.fonts?.load ? Promise.race([Promise.all([document.fonts.load('900 40px "DSM Round"', "误差"), document.fonts.load('900 40px "DSM Latin"', "0.9")]), new Promise((r) => setTimeout(r, 2500))]) : Promise.resolve()).catch(() => {}).then(() => requestAnimationFrame(loop)); } // signs are drawn with these fonts, but a missing font must not stop the scenes
window.WORLD = { stages, get tier() { return tier; } };
