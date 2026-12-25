/* The landscape behind the first five screens: one mesh, five height fields, all of it clickable.
   The fields mirror assets/src/terrain.py, which draws the same surfaces for the README. */
(() => {
  const D = window.ATLAS, box = document.getElementById("atlas"), glc = document.getElementById("gl"), over = document.getElementById("over");
  const steps = [...box.querySelectorAll(".step")], calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = glc.getContext("webgl2", { antialias: true, alpha: false });
  if (!gl) { box.classList.add("flat"); return; }
  const g2 = over.getContext("2d");

  // ---------------------------------------------------------------- height fields
  const { exp, sin, cos, tan, abs, min, max, hypot, floor, PI, tanh } = Math;
  const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const bump = (x, y, a, b, s) => exp(-((x - a) ** 2 + (y - b) ** 2) / s);
  const shore = (x, y, rx = 1.42, ry = 0.98) => 1 - smooth(0.72, 1, ((abs(x) / rx) ** 2.6 + (abs(y) / ry) ** 2.6) ** (1 / 2.6));
  const M = D.matrix.map((r) => r.slice()), ROWS = M.length, COLS = M[0].length;
  const cell = (x, y) => { const c = floor(((x / 1.22 + 1) / 2) * COLS), r = floor(((y / 0.86 + 1) / 2) * ROWS); return r >= 0 && r < ROWS && c >= 0 && c < COLS ? [r, c] : null; };
  const centre = (r, c) => [(((c + 0.5) / COLS) * 2 - 1) * 1.22, (((r + 0.5) / ROWS) * 2 - 1) * 0.86];
  const pts = D.points.map(([a, b, k]) => ({ x: a * 1.35, y: b, k })), added = [];
  const decide = (x, y) => { let s = D.b; const a = x / 1.35; for (let i = 0; i < D.sv.length; i++) s += D.coef[i] * exp(-D.gamma * ((a - D.sv[i][0]) ** 2 + (y - D.sv[i][1]) ** 2)); return s; };
  const loss = (x, y) => {
    const p = x * 2.1, q = y * 2.9;
    return 2.35 + 0.05 * (p * p + q * q) - 2.2 * bump(p, q, 1.35, 0.9, 1.9) - 0.8 * bump(p, q, -1.05, 0.1, 0.6)
      + 0.75 * bump(p, q, 1.2, -1.7, 0.9) + 0.55 * bump(p, q, -1.9, -1.6, 0.8) + 0.35 * bump(p, q, -0.4, 1.9, 0.7);
  };
  const field = [
    (x, y) => {
      const u = ((x / 1.22 + 1) / 2) * COLS, v = ((y / 0.86 + 1) / 2) * ROWS;
      if (u < 0 || v < 0 || u >= COLS || v >= ROWS) return 0;
      const fu = u % 1, fv = v % 1;
      return M[floor(v)][floor(u)] * smooth(0.04, 0.2, min(fu, 1 - fu)) * smooth(0.04, 0.2, min(fv, 1 - fv)) * 0.8;
    },
    (x, y) => { let s = 0; for (const p of pts) s += bump(x, y, p.x, p.y, 0.03); for (const p of added) s += p.w * bump(x, y, p.x, p.y, 0.03); return min(1.25, s / 11.5); },
    (x, y) => (0.46 + 0.4 * tanh(decide(x, y) * 1.15)) * shore(x, y),
    (x, y) => clamp((loss(x, y) - 0.25) / 2.9) * shore(x, y, 1.5, 1.05),
    (x, y) => {
      let hill = 0, land = 0;
      for (const [a, b, h, s] of D.places) { hill += h * bump(x, y, a, b, s); land += 0.2 * bump(x, y, a, b, 0.16); }
      return min(1, hill * 0.86 + min(0.24, land)) * shore(x, y, 1.6, 1.08);
    },
  ];
  window.ATLAS_FIELDS = { field, loss, decide }; // for the parity test

  // ---------------------------------------------------------------- mesh
  const axis = (r, n, far, m) => { const a = []; for (let i = m; i > 0; i--) a.push(-r - (far - r) * (i / m) ** 1.6); for (let i = 0; i <= n; i++) a.push(-r + (2 * r * i) / n); for (let i = 1; i <= m; i++) a.push(r + (far - r) * (i / m) ** 1.6); return a; };
  const EDGE = 10, NX = 240, NY = 160, RX = 1.6, RY = 1.1, X = axis(RX, NX, 7, EDGE), Y = axis(RY, NY, 5, EDGE), W = X.length, H = Y.length, R = 0.62;
  const F = field.map(() => new Float32Array(W * H)), stale = field.map(() => true), ready = field.map(() => false);
  const compute = (k) => { const a = F[k], f = field[k]; for (let j = EDGE; j <= EDGE + NY; j++) for (let i = EDGE; i <= EDGE + NX; i++) a[j * W + i] = f(X[i], Y[j]); stale[k] = true; ready[k] = true; };
  const sample = (k, x, y) => {
    const u = ((x + RX) / (2 * RX)) * NX, v = ((y + RY) / (2 * RY)) * NY;
    if (u < 0 || v < 0 || u >= NX || v >= NY) return 0;
    const i = floor(u), j = floor(v), a = u - i, b = v - j, o = (j + EDGE) * W + i + EDGE, f = F[k];
    return (f[o] * (1 - a) + f[o + 1] * a) * (1 - b) + (f[o + W] * (1 - a) + f[o + W + 1] * a) * b;
  };

  const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, make(gl.VERTEX_SHADER, `#version 300 es
    in vec2 p; in float a, b; uniform float t, R, dist; uniform mat4 M; uniform vec2 shift;
    out float h, away; out vec3 w;
    void main(){ h = mix(a, b, t); w = vec3(p.x, h * R, p.y); vec4 q = M * vec4(w, 1.); away = q.w - dist; q.xy += shift * q.w; gl_Position = q; }`));
  gl.attachShader(prog, make(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float; in float h, away; in vec3 w; uniform float px; out vec4 o;
    const vec3 INK = vec3(.027, .075, .122);
    vec3 ramp(float v){
      vec3 c = mix(vec3(.071,.196,.275), vec3(.078,.345,.416), smoothstep(0., .10, v));
      c = mix(c, vec3(.184,.604,.576), smoothstep(.10, .26, v)); c = mix(c, vec3(.663,.827,.690), smoothstep(.26, .46, v));
      c = mix(c, vec3(.953,.886,.682), smoothstep(.46, .64, v)); c = mix(c, vec3(.949,.569,.302), smoothstep(.64, .82, v));
      return mix(c, vec3(.886,.267,.184), smoothstep(.82, 1., v)); }
    void main(){
      float v = w.z * 34., d = fwidth(v), l = abs(fract(v - .5) - .5) / d;
      float line = mix(1. - smoothstep(px * .5, px * .5 + 1., l), .42, smoothstep(.35, .9, d));
      vec3 n = normalize(cross(dFdy(w), dFdx(w))); if (n.y < 0.) n = -n;
      float sun = .72 + .55 * max(dot(n, normalize(vec3(-.55, .62, .35))), 0.);
      vec3 c = ramp(h), col = mix(mix(INK, c, .08 + .40 * h) * sun, c, line * (.45 + .55 * smoothstep(0., .15, h)));
      float fade = smoothstep(1.0, 3.4, away) + smoothstep(1.7, 4.2, abs(w.x)) + smoothstep(1.25, 2.6, w.z);
      o = vec4(mix(col, INK, clamp(fade, 0., 1.)), 1.); }`));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  const U = Object.fromEntries(["t", "R", "dist", "M", "shift", "px"].map((k) => [k, gl.getUniformLocation(prog, k)])), A = Object.fromEntries(["p", "a", "b"].map((k) => [k, gl.getAttribLocation(prog, k)]));
  const buffer = (target, data, use) => { const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, use); return b; };
  const flat = new Float32Array(W * H * 2), tri = new Uint16Array((W - 1) * (H - 1) * 6);
  for (let j = 0, n = 0; j < H; j++) for (let i = 0; i < W; i++) { flat[n++] = X[i]; flat[n++] = Y[j]; }
  for (let j = 0, n = 0; j < H - 1; j++) for (let i = 0; i < W - 1; i++) { const o = j * W + i; tri.set([o, o + W, o + 1, o + 1, o + W, o + W + 1], n); n += 6; }
  buffer(gl.ARRAY_BUFFER, flat, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(A.p); gl.vertexAttribPointer(A.p, 2, gl.FLOAT, false, 0, 0);
  buffer(gl.ELEMENT_ARRAY_BUFFER, tri, gl.STATIC_DRAW);
  const heights = F.map((f) => buffer(gl.ARRAY_BUFFER, f, gl.DYNAMIC_DRAW));
  gl.enableVertexAttribArray(A.a); gl.enableVertexAttribArray(A.b);
  gl.enable(gl.DEPTH_TEST); gl.clearColor(0.027, 0.075, 0.122, 1);

  // ---------------------------------------------------------------- camera
  const VIEW = [[-0.34, 0.60], [0.10, 0.55], [0.30, 0.62], [-0.12, 0.72], [0.12, 0.60]]; // turn, tilt
  const cam = { turn: VIEW[0][0], tilt: VIEW[0][1], drag: 0, lean: 0 };
  let w = 0, h = 0, dpr = 1, dist = 4.4, shift = [0, 0], eye, right, up, ahead, mat, pos = 0, stage = 0, mixT = 0;
  const FOV = tan((32 * PI) / 360), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

  function resize() {
    dpr = min(2, devicePixelRatio || 1); w = glc.clientWidth; h = glc.clientHeight;
    for (const c of [glc, over]) { c.width = w * dpr; c.height = h * dpr; }
    const wide = w > 860;
    dist = wide ? max(4.3, 6.6 / (w / h)) : max(4.6, 1.95 / (FOV * (w / h)) / 1.55);
    shift = wide ? [0.30, -0.06] : [0, 0.20];
  }
  function aim(time) {
    const turn = cam.turn + cam.drag + (calm ? 0 : 0.045 * sin(time / 4200)), tilt = clamp(cam.tilt + cam.lean, 0.28, 1.35), at = [0, 0.16, 0];
    const back = [sin(turn) * cos(tilt), sin(tilt), cos(turn) * cos(tilt)];
    eye = back.map((v, i) => at[i] + v * dist); ahead = back.map((v) => -v);
    right = [cos(turn), 0, -sin(turn)]; up = [-sin(turn) * sin(tilt), cos(tilt), -cos(turn) * sin(tilt)];
    const fy = 1 / FOV, fx = fy / (w / h), n = 0.1, f = 40, zz = (f + n) / (f - n), zw = (-2 * f * n) / (f - n), e = [dot(right, eye), dot(up, eye), dot(ahead, eye)];
    mat = [right[0] * fx, up[0] * fy, ahead[0] * zz, ahead[0], right[1] * fx, up[1] * fy, ahead[1] * zz, ahead[1], right[2] * fx, up[2] * fy, ahead[2] * zz, ahead[2], -e[0] * fx, -e[1] * fy, -e[2] * zz + zw, -e[2]];
  }
  const project = (x, z, y) => { // map x, height in world units, map y -> CSS pixels
    const q = [0, 1, 3].map((r) => mat[r] * x + mat[4 + r] * z + mat[8 + r] * y + mat[12 + r]);
    return [((q[0] / q[2] + shift[0]) * 0.5 + 0.5) * w, (0.5 - (q[1] / q[2] + shift[1]) * 0.5) * h];
  };
  const ground = (x, y) => (mixT ? sample(stage, x, y) * (1 - mixT) + sample(stage + 1, x, y) * mixT : sample(stage, x, y)) * R;
  const seen = (x, z, y) => { const d = [eye[0] - x, eye[1] - z, eye[2] - y], l = hypot(...d); for (let s = 0.05; s < 1.6; s += 0.045) { const zz = z + (d[1] / l) * s; if (zz > R * 1.25) return true; if (ground(x + (d[0] / l) * s, y + (d[2] / l) * s) > zz) return false; } return true; };
  function pick(cx, cy) {
    const nx = (cx / w) * 2 - 1 - shift[0], ny = 1 - (cy / h) * 2 - shift[1], a = FOV * (w / h), d = ahead.map((v, i) => v + right[i] * nx * a + up[i] * ny * FOV);
    for (let s = dist * 0.4, last = s; s < dist * 2.4; last = s, s += 0.02) {
      const at = (q) => [eye[0] + d[0] * q, eye[1] + d[1] * q, eye[2] + d[2] * q], p = at(s);
      if (p[1] <= ground(p[0], p[2])) { let lo = last, hi = s; for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2, q = at(m); q[1] <= ground(q[0], q[2]) ? (hi = m) : (lo = m); } const q = at(hi); return abs(q[0]) < 1.5 && abs(q[2]) < 1.02 ? [q[0], q[2]] : null; }
    }
    return null;
  }

  // ---------------------------------------------------------------- drawing on top
  const SAND = "#f6ecd4", INK = "#07131f", SKY = "#8fe6ff";
  const dot2 = (x, z, y, r, fill, ring) => { const [a, b] = project(x, z, y); g2.globalAlpha = level * (seen(x, z + 0.012, y) ? 1 : 0.14); g2.beginPath(); g2.arc(a, b, r, 0, 7); g2.fillStyle = fill; g2.fill(); if (ring) { g2.lineWidth = 1.4; g2.strokeStyle = ring; g2.stroke(); } };
  let level = 1;
  function flag(x, y, words, { up: rise = 44, colour = SAND, size = 17, strong = false } = {}) {
    const [a, b] = project(x, ground(x, y), y);
    g2.globalAlpha = level; g2.strokeStyle = colour; g2.lineWidth = strong ? 2 : 1.3; g2.beginPath(); g2.moveTo(a, b); g2.lineTo(a, b - rise); g2.stroke();
    g2.beginPath(); g2.arc(a, b, strong ? 5 : 3.4, 0, 7); g2.fillStyle = colour; g2.fill();
    g2.font = `600 ${size}px "DSM Serif","Songti SC","Noto Serif SC",serif`; g2.textAlign = "center"; g2.lineJoin = "round"; g2.lineWidth = 5; g2.strokeStyle = INK;
    const tx = clamp(a, g2.measureText(words).width / 2 + 10, w - g2.measureText(words).width / 2 - 10);
    g2.strokeText(words, tx, b - rise - 9); g2.fillText(words, tx, b - rise - 9);
  }
  function route(path, colour, width, upto = path.length) {
    g2.lineJoin = g2.lineCap = "round";
    const at = path.slice(0, upto).map(([x, y]) => project(x, ground(x, y) + 0.012, y)), vis = path.slice(0, upto).map(([x, y]) => seen(x, ground(x, y) + 0.02, y));
    for (const [c, wd, k] of [[INK, width + 4, 0.5], [colour, width, 1]]) for (const show of [true, false]) {
      g2.beginPath();
      for (let i = 1; i < at.length; i++) if (vis[i] === show) { g2.moveTo(...at[i - 1]); g2.lineTo(...at[i]); }
      g2.globalAlpha = level * k * (show ? 1 : 0.2); g2.strokeStyle = c; g2.lineWidth = wd; g2.stroke();
    }
  }

  // ---------------------------------------------------------------- what a click does on each landscape
  const say = (k, s) => { steps[k].querySelector("output").textContent = s; };
  let chosen = [5, 6], change = null, probe = null, word = 2, balls = [];
  const speed = document.getElementById("momentum");
  const names = ["变色鸢尾", "维吉尼亚鸢尾"];
  function descend(x, y, m) {
    let p = x * 2.1, q = y * 2.9, a = 0, b = 0; const path = [], f = (u, v) => loss(u / 2.1, v / 2.9), e = 1e-4;
    for (let i = 0; i <= 260; i++) { path.push([p / 2.1, q / 2.9]); a = m * a + (f(p + e, q) - f(p - e, q)) / (2 * e); b = m * b + (f(p, q + e) - f(p, q - e)) / (2 * e); p -= 0.02 * a; q -= 0.02 * b; }
    return path;
  }
  const drop = (x, y, m, start = performance.now()) => { const path = descend(x, y, m), end = path[path.length - 1]; balls.push({ path, m, start, end: loss(...end) }); if (balls.length > 6) balls.shift(); return end; };
  const act = [
    (x, y) => { const at = cell(x, y); if (!at) return; chosen = at; const [r, c] = at, from = M[r][c], to = from < 0.5 ? 0.95 : 0.12; change = { r, c, from, to, start: performance.now() }; say(0, `第 ${r + 1} 行第 ${c + 1} 列：${from.toFixed(2)} → ${to.toFixed(2)}`); },
    (x, y) => { added.push({ x, y, w: 0, start: performance.now() }); say(1, `现在有 ${pts.length + added.length} 朵花，密度跟着变了`); },
    (x, y) => { const f = decide(x, y); probe = [x, y, f]; say(2, `f = ${f >= 0 ? "+" : "−"}${abs(f).toFixed(2)}，判为${names[f > 0 ? 1 : 0]}${abs(f) < 0.25 ? "，但很没把握" : ""}`); },
    (x, y) => { const m = +speed.value, end = drop(x, y, m); say(3, `动量 ${m.toFixed(2)}：误差从 ${loss(x, y).toFixed(2)} 降到 ${loss(...end).toFixed(2)}`); },
    (x, y) => { word = D.places.map((p, i) => [hypot(p[0] - x, p[1] - y), i]).sort((a, b) => a[0] - b[0])[0][1]; const n = near(word); say(4, n.length ? `“${D.places[word][4]}”的邻居是“${D.places[n[0]][4]}”` : `“${D.places[word][4]}”附近没有意思相近的词`); },
  ];
  const near = (i) => D.places.map((p, j) => [hypot(p[0] - D.places[i][0], p[1] - D.places[i][1]), j]).filter((q) => q[1] !== i && q[0] < 0.45).sort((a, b) => a[0] - b[0]).map((q) => q[1]);
  const paint = [
    () => { const [r, c] = chosen, [x, y] = centre(r, c); flag(x, y, `a${r + 1},${c + 1} = ${M[r][c].toFixed(2)}`, { up: 58, strong: true }); },
    () => { for (const p of pts) dot2(p.x, ground(p.x, p.y) + 0.02, p.y, 3, SAND); for (const p of added) dot2(p.x, ground(p.x, p.y) + 0.02, p.y, 5, "#ffce6b", INK); },
    () => {
      for (const p of pts) dot2(p.x, ground(p.x, p.y) + 0.02, p.y, 3.4, p.k ? "#e2442f" : "#6fd3c8", INK);
      route(D.boundary, "#ffffff", 3); flag(...D.boundary[floor(D.boundary.length * 0.5)], "决策边界", { up: 50 });
      if (probe) flag(probe[0], probe[1], names[probe[2] > 0 ? 1 : 0], { up: 70, colour: "#ffce6b", strong: true });
    },
    (now) => {
      for (const b of balls) {
        const n = calm ? b.path.length : clamp(floor((now - b.start) / 11), 1, b.path.length), colour = b.m < 0.5 ? "#ffffff" : SKY, [x, y] = b.path[n - 1];
        route(b.path, colour, 2.6, n); dot2(x, ground(x, y) + 0.03, y, 7, colour, INK);
        if (n === b.path.length) flag(x, y, `误差 ${b.end.toFixed(2)}`, { up: b.m < 0.5 ? 46 : 74, colour, size: 16 });
      }
    },
    () => { const n = near(word), a = D.places[word]; for (const j of n.slice(0, 1)) { const b = D.places[j], line = []; for (let i = 0; i <= 30; i++) line.push([a[0] + ((b[0] - a[0]) * i) / 30, a[1] + ((b[1] - a[1]) * i) / 30]); route(line, "#ffce6b", 2.4); } D.places.forEach((p, i) => flag(p[0], p[1], p[4], { up: 26, size: 20, strong: i === word, colour: i === word ? "#ffce6b" : SAND })); },
  ];

  // ---------------------------------------------------------------- frame
  let visible = true, drew = "";
  function tick(now) {
    requestAnimationFrame(tick);
    if (!visible) return;
    const r = box.getBoundingClientRect(), each = steps[0].offsetHeight;
    pos = clamp(-r.top / each, 0, field.length - 1);
    stage = min(field.length - 1, floor(pos)); const part = pos - stage;
    mixT = stage === field.length - 1 ? 0 : smooth(0.55, 0.92, part);
    for (const k of [stage, min(stage + 1, field.length - 1)]) if (!ready[k]) compute(k);
    const here = mixT > 0.5 ? stage + 1 : stage; level = max(1 - smooth(0.02, 0.25, mixT), smooth(0.8, 0.98, mixT));

    if (change) { const t = calm ? 1 : smooth(0, 420, now - change.start); M[change.r][change.c] = change.from + (change.to - change.from) * t; compute(0); if (t >= 1) change = null; }
    if (added.some((p) => p.w < 1)) { for (const p of added) p.w = calm ? 1 : max(p.w, smooth(0, 600, now - p.start)); compute(1); }

    const want = VIEW[here], k = calm ? 1 : 0.06;
    cam.turn += (want[0] - cam.turn) * k; cam.tilt += (want[1] - cam.tilt) * k;
    if (!held) { cam.drag *= 0.985; cam.lean *= 0.985; }
    aim(now);

    const id = [mixT.toFixed(4), stage, mat.map((v) => v.toFixed(4)), w, h].join();
    if (id !== drew || stale.some(Boolean)) {
      drew = id;
      stale.forEach((s, i) => { if (s && ready[i]) { gl.bindBuffer(gl.ARRAY_BUFFER, heights[i]); gl.bufferSubData(gl.ARRAY_BUFFER, 0, F[i]); stale[i] = false; } });
      gl.bindBuffer(gl.ARRAY_BUFFER, heights[stage]); gl.vertexAttribPointer(A.a, 1, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, heights[min(stage + 1, field.length - 1)]); gl.vertexAttribPointer(A.b, 1, gl.FLOAT, false, 0, 0);
      gl.viewport(0, 0, glc.width, glc.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(U.t, mixT); gl.uniform1f(U.R, R); gl.uniform1f(U.dist, dist); gl.uniform1f(U.px, 1.15 * dpr); gl.uniform2f(U.shift, ...shift); gl.uniformMatrix4fv(U.M, false, mat);
      gl.drawElements(gl.TRIANGLES, tri.length, gl.UNSIGNED_SHORT, 0);
    }
    g2.setTransform(dpr, 0, 0, dpr, 0, 0); g2.clearRect(0, 0, w, h);
    if (level > 0.01) { if (here === 3 && !balls.length) { const s = [-2.4 / 2.1, -0.9 / 2.9]; drop(...s, 0, now); drop(...s, 0.95, now); } paint[here](now); }
    g2.globalAlpha = 1;
    rail.forEach((a, i) => a.toggleAttribute("aria-current", i === here));
  }

  // ---------------------------------------------------------------- input
  let held = null;
  const rail = [...box.querySelectorAll(".rail a")];
  rail.forEach((a, i) => a.addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: box.offsetTop + i * steps[0].offsetHeight + 1, behavior: calm ? "auto" : "smooth" }); }));
  const here = () => (mixT > 0.5 ? stage + 1 : stage);
  over.addEventListener("pointerdown", (e) => { held = { x: e.clientX, y: e.clientY, drag: cam.drag, lean: cam.lean, moved: false }; over.setPointerCapture(e.pointerId); });
  over.addEventListener("pointermove", (e) => {
    if (!held) return;
    const dx = e.clientX - held.x, dy = e.clientY - held.y;
    if (hypot(dx, dy) > 6) held.moved = true;
    if (held.moved) { cam.drag = clamp(held.drag - dx / 260, -1.6, 1.6); cam.lean = held.lean + dy / 420; }
  });
  over.addEventListener("pointerup", (e) => { const q = held; held = null; if (!q || q.moved) return; const b = over.getBoundingClientRect(), p = pick(e.clientX - b.left, e.clientY - b.top); if (p) act[here()](...p); });
  over.addEventListener("pointercancel", () => { held = null; });
  steps.forEach((s, i) => s.querySelector("[data-act]").addEventListener("click", () => { const r = () => Math.random() * 2 - 1; if (i === 4) { const p = D.places[floor(Math.random() * D.places.length)]; act[4](p[0], p[1]); } else act[i](r() * [1.15, 0.8, 0.9, 1.05][i], r() * [0.8, 0.6, 0.7, 0.75][i]); }));
  speed.addEventListener("input", () => { document.getElementById("momentum-now").textContent = (+speed.value).toFixed(2); });
  document.getElementById("clear").addEventListener("click", () => { balls = []; const s = [-2.4 / 2.1, -0.9 / 2.9]; drop(...s, 0); drop(...s, 0.95); say(3, "起点相同：白球没有动量，蓝球动量 0.95"); });
  addEventListener("resize", resize);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(box);
  resize();
  compute(0);
  requestAnimationFrame(tick);
  field.forEach((_, k) => setTimeout(() => ready[k] || compute(k), 300 + 250 * k));
})();
