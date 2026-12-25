/* Three things to try by hand: a 2 x 2 matrix, the kernel trick, and one attention row. */
(() => {
  const D = window.ATLAS, GOLD = "#ffce6b", SAND = "#f6ecd4", TEAL = "#4fb3a2", FIRE = "#ec5a3c", LINE = "#23404f", INK = "#07131f";
  const { sin, cos, sqrt, abs, min, max, PI, hypot, exp } = Math;

  /* A canvas in CSS pixels that redraws on resize. */
  function sheet(canvas, draw) {
    const c = canvas.getContext("2d"), s = { c, w: 0, h: 0, draw: () => { c.setTransform(s.d, 0, 0, s.d, 0, 0); c.clearRect(0, 0, s.w, s.h); draw(s); } };
    new ResizeObserver(() => { s.d = min(2, devicePixelRatio || 1); s.w = canvas.clientWidth; s.h = canvas.clientHeight; canvas.width = s.w * s.d; canvas.height = s.h * s.d; s.draw(); }).observe(canvas);
    return s;
  }
  const spot = (canvas, e) => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };

  // ---------------------------------------------------------------- eigenvectors
  {
    const lab = document.getElementById("lab-eigen"), canvas = lab.querySelector("canvas"), boxes = [...lab.querySelectorAll("input")], out = lab.querySelector("output");
    let m = [1.5, 0.5, 0.5, 1]; // a b / c d
    const unit = () => min(view.w, view.h) / 5.4, to = (x, y) => [view.w / 2 + x * unit(), view.h / 2 - y * unit()], A = (x, y) => [m[0] * x + m[1] * y, m[2] * x + m[3] * y];
    function eigen() {
      const [a, b, c, d] = m, half = (a + d) / 2, root = half * half - (a * d - b * c);
      if (root < -1e-9) return [];
      const r = sqrt(max(0, root));
      if (r < 1e-6 && abs(b) < 1e-9 && abs(c) < 1e-9) return [{ l: half, all: true }];
      return (r < 1e-6 ? [half] : [half + r, half - r]).map((l) => { let v = abs(b) > 1e-9 ? [b, l - a] : abs(c) > 1e-9 ? [l - d, c] : abs(l - a) < abs(l - d) ? [1, 0] : [0, 1]; const n = hypot(...v); return { l, v: [v[0] / n, v[1] / n] }; });
    }
    const view = sheet(canvas, ({ c }) => {
      const seg = (p, q, colour, width) => { c.strokeStyle = colour; c.lineWidth = width; c.beginPath(); c.moveTo(...to(...p)); c.lineTo(...to(...q)); c.stroke(); };
      const arrow = (p, colour, width, r) => { seg([0, 0], p, colour, width); c.fillStyle = colour; c.beginPath(); c.arc(...to(...p), r, 0, 7); c.fill(); };
      c.lineCap = "round";
      for (let i = -6; i <= 6; i++) { const k = i / 2; seg(A(k, -3), A(k, 3), i ? LINE : "#3d6274", i ? 1 : 1.6); seg(A(-3, k), A(3, k), i ? LINE : "#3d6274", i ? 1 : 1.6); }
      const ring = (f, colour, width, fill) => { c.beginPath(); for (let i = 0; i <= 90; i++) c.lineTo(...to(...f(cos((i * PI) / 45), sin((i * PI) / 45)))); if (fill) { c.fillStyle = fill; c.fill(); } c.strokeStyle = colour; c.lineWidth = width; c.stroke(); };
      ring((x, y) => [x, y], "#8ea3ad", 1.4); ring(A, TEAL, 2.4, "rgba(79,179,162,.16)");
      const e = eigen();
      for (const q of e) if (q.v) { const far = 6; c.setLineDash([2, 9]); seg([-q.v[0] * far, -q.v[1] * far], [q.v[0] * far, q.v[1] * far], GOLD, 2); c.setLineDash([]); arrow([q.v[0] * q.l, q.v[1] * q.l], GOLD, 4, 6); }
      for (let i = 0; i < 12; i++) { const t = (i * PI) / 6 + 0.2, p = [cos(t), sin(t)]; seg(p, A(...p), "rgba(246,236,212,.35)", 1.2); }
      arrow([m[0], m[2]], FIRE, 3, 11); arrow([m[1], m[3]], "#8fe6ff", 3, 11);
      const n = (v) => (abs(v) < 0.005 ? 0 : v).toFixed(2).replace("-", "−"), det = m[0] * m[3] - m[1] * m[2];
      out.textContent = !e.length ? `没有方向保持不变：这个变换带着旋转。面积变为 ${n(abs(det))} 倍` : e[0].all ? `每个方向都不变，长度都乘以 ${n(e[0].l)}` : `特征值 ${e.map((q) => n(q.l)).join(" 和 ")}，面积变为 ${n(abs(det))} 倍`;
    });
    const set = (v, from) => { m = v; boxes.forEach((b, i) => { if (b !== from) b.value = +m[i].toFixed(2); }); view.draw(); };
    boxes.forEach((b, i) => b.addEventListener("input", () => { if (Number.isFinite(b.valueAsNumber)) { const v = m.slice(); v[i] = max(-3, min(3, b.valueAsNumber)); set(v, b); } }));
    lab.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => set(b.dataset.m.split(",").map(Number))));
    let held = -1;
    const handle = (e) => { const [x, y] = spot(canvas, e), d = [0, 1].map((k) => { const [a, b] = to(m[k], m[2 + k]); return hypot(a - x, b - y); }), k = d[0] < d[1] ? 0 : 1; return d[k] < 34 ? k : -1; };
    canvas.addEventListener("pointerdown", (e) => { held = handle(e); if (held >= 0) canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", (e) => { if (held < 0) { canvas.style.cursor = handle(e) >= 0 ? "grab" : ""; return; } const [x, y] = spot(canvas, e), v = m.slice(), r = (q) => max(-2.4, min(2.4, Math.round(q * 20) / 20)); v[held] = r((x - view.w / 2) / unit()); v[2 + held] = r((view.h / 2 - y) / unit()); set(v); });
    for (const t of ["pointerup", "pointercancel"]) canvas.addEventListener(t, () => { held = -1; });
    canvas.addEventListener("touchstart", (e) => { if (handle(e.touches[0]) >= 0) e.preventDefault(); }, { passive: false });
    set(m);
  }

  // ---------------------------------------------------------------- kernel trick
  {
    const lab = document.getElementById("lab-kernel"), canvas = lab.querySelector("canvas"), [lift, plate] = lab.querySelectorAll("input"), out = lab.querySelector("output");
    let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const pts = [];
    for (let i = 0; i < 62; i++) pts.push([0.98 * sqrt(rnd()), rnd() * 2 * PI, 0]);
    for (let i = 0; i < 120; i++) pts.push([1.55 + 0.72 * rnd(), rnd() * 2 * PI, 1]);
    let turn = 0.4;
    const view = sheet(canvas, ({ c, w, h }) => {
      const u = min(w / 5.2, h / 4.6), tilt = 0.42, rise = 0.4, up = +lift.value, z0 = +plate.value, cy = h * 0.68;
      const at = (x, y, z) => { const a = x * cos(turn) - y * sin(turn), b = x * sin(turn) + y * cos(turn); return [w / 2 + a * u, cy + (b * tilt - z * rise) * u, b]; };
      const poly = (ps, stroke, width, fill) => { c.beginPath(); ps.forEach((p) => c.lineTo(p[0], p[1])); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); };
      const ring = (r, z, stroke, width) => { c.beginPath(); c.ellipse(w / 2, cy - z * rise * u, r * u, r * u * tilt, 0, 0, 7); c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); };
      for (let g = -4; g <= 4; g++) { poly([at(g * 0.55, -2.2, 0), at(g * 0.55, 2.2, 0)], LINE, 1.2); poly([at(-2.2, g * 0.55, 0), at(2.2, g * 0.55, 0)], LINE, 1.2); }
      for (let k = 1; k < 10; k++) ring(0.25 * k, up * (0.25 * k) ** 2, "rgba(169,211,176,.3)", 1.2);
      const all = pts.map(([r, a, k]) => { const x = r * cos(a), y = r * sin(a), z = up * r * r; return { p: at(x, y, z), z, k }; }).sort((a, b) => a.p[2] - b.p[2]);
      const dots = (list) => list.forEach(({ p, k }) => { c.beginPath(); c.arc(p[0], p[1], max(3.4, u * 0.05), 0, 7); c.fillStyle = k ? GOLD : FIRE; c.fill(); c.strokeStyle = INK; c.lineWidth = 1; c.stroke(); });
      dots(all.filter((q) => q.z <= z0));
      poly([at(-2.2, -2.2, z0), at(2.2, -2.2, z0), at(2.2, 2.2, z0), at(-2.2, 2.2, z0)], "#dff3ee", 2, "rgba(223,243,238,.18)");
      if (up > 0.02) { const r = sqrt(z0 / up); if (r < 2.27) { ring(r, z0, "#fff", 3.2); ring(r, 0, "rgba(255,255,255,.45)", 1.6); } }
      dots(all.filter((q) => q.z > z0));
      const right = all.filter((q) => (q.z > z0 ? 1 : 0) === q.k).length;
      out.textContent = `平板分对了 ${right} / ${all.length} 个点` + (right === all.length ? "，全部分开。它落回平面正好是那个圆" : up < 0.05 ? "，现在所有点都贴在地上" : "");
    });
    for (const s of [lift, plate]) s.addEventListener("input", view.draw);
    let held = null;
    canvas.addEventListener("pointerdown", (e) => { held = [e.clientX, turn]; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", (e) => { if (held) { turn = held[1] + (e.clientX - held[0]) / 180; view.draw(); } });
    for (const t of ["pointerup", "pointercancel"]) canvas.addEventListener(t, () => { held = null; });
  }

  // ---------------------------------------------------------------- attention
  {
    const lab = document.getElementById("lab-attention"), svg = lab.querySelector("svg"), row = lab.querySelector(".tokens"), out = lab.querySelector("output"), NS = "http://www.w3.org/2000/svg";
    const soft = D.scores.map((r) => { const e = r.map((v) => exp(v)), s = e.reduce((a, b) => a + b); return e.map((v) => v / s); });
    let on = 5;
    const words = D.words.map((w, i) => { const b = document.createElement("button"); b.innerHTML = `<span>${w}</span><small></small>`; b.addEventListener("click", () => { on = i; draw(); }); b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { on = i; draw(); } }); row.append(b); return b; });
    const heat = (w) => (w > 0.5 ? FIRE : w > 0.25 ? "#f2914d" : w > 0.12 ? "#f3e2ae" : TEAL);
    function draw() {
      const box = svg.getBoundingClientRect(), W = box.width, H = box.height, mid = words.map((b) => { const r = b.getBoundingClientRect(); return r.left + r.width / 2 - box.left; });
      let seed = 11; const jig = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 + (seed = (seed * 16807) % 2147483647) / 2147483647 - 1);
      svg.replaceChildren(); svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const reach = max(1, ...soft[on].map((_, j) => abs(mid[on] - mid[j])));
      soft[on].forEach((w, j) => {
        for (let i = 0; i < max(2, Math.round(w * 60)); i++) {
          const p = document.createElementNS(NS, "path"), a = mid[on] + jig() * 8, b = mid[j] + jig() * (8 + 12 * w), t = j === on ? 34 : (abs(mid[on] - mid[j]) / reach) * H * 1.12 + 20, k = min(H * 1.28, t) * (1 + jig() * 0.09), pull = j === on ? 26 : 0;
          p.setAttribute("d", `M${a} ${H}C${a - pull} ${H - k} ${b + pull} ${H - k} ${b} ${H}`); p.setAttribute("stroke", heat(w)); p.setAttribute("stroke-opacity", 0.45 + 0.5 * w); p.setAttribute("pathLength", 1); p.style.setProperty("--i", i); svg.append(p);
        }
      });
      words.forEach((b, j) => { const w = soft[on][j]; b.setAttribute("aria-pressed", j === on); b.querySelector("small").textContent = w === undefined ? "" : `${Math.round(w * 100)}%`; b.style.setProperty("--w", w === undefined ? "transparent" : heat(w)); });
      const best = soft[on].indexOf(max(...soft[on]));
      out.textContent = on === 0 ? "第一个词前面没有别的词，只能看自己" : `“${D.words[on]}”最关注${best === on ? "自己" : `“${D.words[best]}”`}，占 ${Math.round(soft[on][best] * 100)}%`;
    }
    new ResizeObserver(draw).observe(row);
    document.fonts?.ready.then(draw);
  }
})();
