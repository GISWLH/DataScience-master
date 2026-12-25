/* A white photo studio. Light is sampled: every pass moves a key light and a few sky lights, each with its own
   shadow map, and passes are averaged. A moving picture uses one pass; a still one keeps refining until the
   shadows are soft and the gaps between bricks are dark. */
import * as THREE from "three";
import { plastic } from "./bricks.js";

const KEY = 2.6, SKY = 1.7, FILL = 0.55, SKIES = 6, GOLDEN = Math.PI * (3 - Math.sqrt(5));
const quad = new THREE.PlaneGeometry(2, 2), flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const vert = "varying vec2 u; void main(){ u = uv; gl_Position = vec4( position.xy, 0., 1. ); }";
const pass = (uniforms, fragmentShader) => { const m = new THREE.Mesh(quad, new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader, depthTest: false, depthWrite: false })); m.frustumCulled = false; const s = new THREE.Scene(); s.add(m); return { s, u: uniforms }; };

/** What the shiny plastic reflects: a white room with a large window, a strip light and a dim floor. */
function room(renderer) {
  const s = new THREE.Scene(), box = (c, w, h, d, x, y, z, k = 1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  s.background = new THREE.Color("#8d949c");
  box("#ffffff", 30, 0.2, 30, 0, 14, 0, 0.75); box("#cfd3d6", 60, 0.2, 60, 0, -9, 0, 0.8);
  box("#fffaf0", 0.2, 11, 15, -15, 5, 4, 5.5); box("#ffffff", 13, 9, 0.2, 9, 5, 16, 2.2); box("#ffffff", 9, 0.2, 3, 2, 12, -4, 6);
  const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(s, 0.02, 0.1, 100).texture; p.dispose(); return t;
}

export class Studio {
  constructor({ canvas, shadow = 1024, live = false } = {}) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.shadowMap.autoUpdate = false; this.r.autoClear = false; this.r.setPixelRatio(1);
    this.env = room(this.r); this.shadow = shadow; this.live = live; this.w = this.h = 0;
    this.mixer = pass({ a: { value: null }, b: { value: null }, k: { value: 1 } }, "varying vec2 u; uniform sampler2D a, b; uniform float k; void main(){ gl_FragColor = mix( texture2D( a, u ), texture2D( b, u ), k ); }");
    // The unshadowed floor sits at 1.15 and lands on pure white; below 0.7 nothing changes.
    this.final = pass({ a: { value: null }, e: { value: new THREE.Vector3() } }, `varying vec2 u; uniform sampler2D a; uniform vec3 e;
      vec3 tone( vec3 c ){ float p = max( c.r, max( c.g, c.b ) ); if ( p < .7 ) return c; float q = 1. - .3 * pow( max( 0., 1. - ( p - .7 ) / .45 ), 1.5 ), d = 1. - 1. / ( .3 * max( 0., p - 1. ) + 1. ); return mix( c * q / p, vec3( q ), d ); }
      void main(){ vec3 c = texture2D( a, u ).rgb * e; c = tone( max( vec3( 0. ), mix( vec3( dot( c, vec3( .2126, .7152, .0722 ) ) ), c, 1.2 ) ) ); c = mix( c * 12.92, 1.055 * pow( max( c, 0. ), vec3( 1. / 2.4 ) ) - .055, step( .0031308, c ) ); gl_FragColor = vec4( min( c * 1.008, 1. ), 1. ); }`);
  }
  /** The canvas only grows; a smaller picture uses its lower left corner. */
  fit(w, h) { if (w > this.w || h > this.h || !this.live) { if (w === this.w && h === this.h) return; this.w = this.live ? Math.max(w, this.w) : w; this.h = this.live ? Math.max(h, this.h) : h; this.r.setSize(this.w, this.h, false); } }
  buffers(w, h) { const make = (type, extra = {}) => new THREE.WebGLRenderTarget(w, h, { type, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...extra }), t = this.live ? THREE.HalfFloatType : THREE.FloatType; return [make(THREE.HalfFloatType, { samples: 4 }), make(t, { depthBuffer: false }), make(t, { depthBuffer: false })]; }
}

/** One thing to look at: a scene with its own lights and camera. */
export class Set3 {
  constructor(studio, { reach = 40, target = [0, 0, 0], key = [-0.62, 0.95, 0.55], skies = SKIES, floor = true, soft = 0.09, fov = 24 } = {}) {
    this.studio = studio; this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(8, 8, 8); this.scene.environment = studio.env; this.soft = soft;
    this.camera = new THREE.PerspectiveCamera(fov, 1, 1, 600); this.target = new THREE.Vector3(...target); this.key = new THREE.Vector3(...key).normalize(); this.reach = reach; this.n = 0; this.skies = skies; this.lens = [0, 0];
    const lamp = (power, size) => { const l = new THREE.DirectionalLight("#ffffff", power); l.castShadow = true; l.shadow.mapSize.set(size, size); const c = l.shadow.camera; c.left = c.bottom = -reach; c.right = c.top = reach; c.near = 1; c.far = reach * 4; l.shadow.bias = -0.0004; l.shadow.normalBias = 0.0011 * reach; l.target.position.copy(this.target); this.scene.add(l, l.target); return l; };
    this.sun = lamp(KEY, studio.shadow * 2); this.sun.color.set("#fff6e8");
    this.dome = Array.from({ length: skies }, () => { const l = lamp(1, studio.shadow); l.color.set("#eef4ff"); return l; });
    this.scene.add(new THREE.HemisphereLight("#000000", "#ffffff", 0.7), new THREE.AmbientLight("#ffffff", FILL)); // light bounced off the white floor and walls
    if (floor) { const f = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshLambertMaterial({ color: "#ffffff" })); f.rotation.x = -Math.PI / 2; f.position.y = this.target.y - 0.001; f.receiveShadow = true; this.scene.add(f); this.floor = f; }
  }
  add(...o) { this.scene.add(...o); return this; }
  /** Exposure and white balance: the unshadowed floor becomes pure white. */
  expose(v) { const c = this.sun.color, d = this.dome[0].color, k = KEY * this.key.y; return v.set(k * c.r + SKY * d.r + FILL, k * c.g + SKY * d.g + FILL, k * c.b + SKY * d.b + FILL).multiplyScalar(1 / Math.PI / 1.17).set(1 / v.x, 1 / v.y, 1 / v.z); }
  aim(i, stable) {
    const d = this.reach * 2, a = i * GOLDEN, r = stable ? 0 : this.soft * Math.sqrt(((i * 0.6180339887) % 1)), u = new THREE.Vector3(0, 1, 0).cross(this.key).normalize(), v = u.clone().cross(this.key);
    this.sun.position.copy(this.key).addScaledVector(u, r * Math.cos(a)).addScaledVector(v, r * Math.sin(a)).multiplyScalar(d).add(this.target);
    // Cosine-weighted directions: each lamp's light on a level floor is the same, so the floor stays evenly white.
    this.dome.forEach((l, k) => { if (k >= this.skies) return; const j = i * this.skies + k, e = ((j * 0.7548776662) % 1) * 0.94 + 0.03, t = j * GOLDEN * 1.61 + 0.6, s = Math.sqrt(e), y = Math.sqrt(1 - e); l.position.set(s * Math.cos(t), y, s * Math.sin(t)).multiplyScalar(d).add(this.target); l.intensity = SKY / this.skies / y; });
  }
  blur(v) { this.sun.shadow.radius = v * 0.7; for (const l of this.dome) l.shadow.radius = v; }
  /** Free the buffers of a set that has scrolled away. */
  rest() { for (const t of this.targets || []) t.dispose(); this.targets = null; this.n = 0; }
  /** Smaller, fewer shadows for slower machines. */
  thrift(size, skies) { [this.sun, ...this.dome].forEach((l, i) => { l.shadow.mapSize.setScalar(i ? size : size * 2); l.shadow.map?.dispose(); l.shadow.map = null; }); this.dome.forEach((l, i) => { l.visible = i < skies; }); this.skies = skies; this.lit = false; this.n = 0; }
  /** Draw one more pass. `moved`: the shapes changed; `turned`: only the camera did. */
  render(w, h, { moved = false, turned = false, passes = 1, limit = 40 } = {}) {
    const S = this.studio, R = S.r; S.fit(w, h); if (!this.targets || this.targets[0].width !== w || this.targets[0].height !== h) { this.rest(); this.targets = S.buffers(w, h); }
    if (moved || turned) this.n = 0;
    if (this.n >= limit) return false;
    const c = this.camera; c.aspect = w / h;
    for (let p = 0; p < passes && this.n < limit; p++, this.n++) {
      const i = this.n, g = [(i * 0.7548776662) % 1, (i * 0.5698402910) % 1];
      c.setViewOffset(w, h, -this.lens[0] * w + (i ? g[0] - 0.5 : 0), -this.lens[1] * h + (i ? g[1] - 0.5 : 0), w, h); c.updateProjectionMatrix();
      if (i || moved || !this.lit) { this.aim(i, i === 0); this.blur(i === 0 && limit > passes ? 5 : 1.2); R.shadowMap.needsUpdate = true; this.lit = i === 0; }
      const [raw, a, b] = this.targets, [from, to] = i % 2 ? [a, b] : [b, a];
      R.setRenderTarget(raw); R.clear(); R.render(this.scene, c);
      S.mixer.u.a.value = from.texture; S.mixer.u.b.value = raw.texture; S.mixer.u.k.value = i ? 1 / (i + (S.live ? 5 : 1)) : 1; // live, the first pass counts for five so the picture settles without a jump
      R.setRenderTarget(to); R.render(S.mixer.s, flat); this.out = to;
    }
    S.final.u.a.value = this.out.texture; this.expose(S.final.u.e.value);
    R.setRenderTarget(null); R.setViewport(0, 0, w, h); R.render(S.final.s, flat); return true;
  }
  /** Look at `at` from `dist` away: turn and tilt in radians. */
  look(turn, tilt, dist, at = this.target.toArray()) { const c = this.camera; c.position.set(at[0] + dist * Math.sin(turn) * Math.cos(tilt), at[1] + dist * Math.sin(tilt), at[2] + dist * Math.cos(turn) * Math.cos(tilt)); c.lookAt(...at); c.updateMatrixWorld(); }
}
export { plastic };
