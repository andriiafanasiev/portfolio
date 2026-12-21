// The opening wall: screens of every demo on an endless grid that curves around the viewer.
// Drag it in any direction, it keeps drifting on its own. One unit in the scene is one CSS pixel.
import { Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, LinearFilter, TextureLoader, Vector2, WebGLRenderer } from 'three';

const DIST = 1200; // camera distance, so perspective stays the same on every screen
const COLS = 5;
const ROWS = 5;

const vertex = `
uniform vec2 uView; uniform float uBend; uniform vec2 uLag; varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 p = modelMatrix * vec4(position, 1.0);
  vec2 n = p.xy / uView.y;
  p.z += dot(n, n) * uBend;
  p.xy += uLag * dot(n, n);
  gl_Position = projectionMatrix * viewMatrix * p;
}`;
const fragment = `
uniform sampler2D uMap; uniform vec2 uSize; uniform float uIn; uniform float uLight; varying vec2 vUv;
void main() {
  vec2 q = abs(vUv - 0.5) * uSize - uSize * 0.5 + 14.0;
  float d = length(max(q, 0.0)) - 14.0;
  float a = 1.0 - smoothstep(-0.75, 0.75, d);
  vec2 uv = (vUv - 0.5) / (1.0 + (1.0 - uIn) * 0.18) + 0.5;
  gl_FragColor = vec4(texture2D(uMap, uv).rgb * uLight, a * uIn);
}`;

const mod = (a, n) => ((a % n) + n) % n;

export function mountGallery(root, { sites, src, onPick, onHover }) {
  const canvas = root.querySelector('canvas');
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const camera = new PerspectiveCamera(40, 1, 10, 6000);
  camera.position.z = DIST;
  const scene = new Scene();
  const loader = new TextureLoader();
  const geometry = new PlaneGeometry(1, 1, 24, 24);

  let W = 0;
  let H = 0;
  let small = null;
  let tw = 0;
  let th = 0;
  let gap = 0;
  const view = new Vector2();
  const lag = new Vector2();
  const bend = { value: 0 };
  const tiles = [];
  const textures = new Map();

  const texture = (url, tile) => {
    if (!textures.has(url))
      textures.set(
        url,
        new Promise((done) =>
          loader.load(url, (tx) => {
            tx.generateMipmaps = true;
            tx.minFilter = 1008; // trilinear
            tx.magFilter = LinearFilter;
            tx.anisotropy = 4;
            done(tx);
          }),
        ),
      );
    textures.get(url).then((tx) => {
      tile.mat.uniforms.uMap.value = tx;
      tile.ready = true;
    });
  };

  for (let c = 0; c < COLS; c++)
    for (let r = 0; r < ROWS; r++) {
      const mat = new ShaderMaterial({
        vertexShader: vertex, fragmentShader: fragment, transparent: true, depthTest: false,
        uniforms: { uView: { value: view }, uBend: bend, uLag: { value: lag }, uMap: { value: null }, uSize: { value: new Vector2() }, uIn: { value: 0 }, uLight: { value: 1 } },
      });
      const mesh = new Mesh(geometry, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);
      tiles.push({ mesh, mat, c, r, site: sites[(c + r * 2) % sites.length], shot: c, ready: false, x: 0, y: 0, light: 1 });
    }

  const resize = () => {
    W = root.clientWidth;
    H = root.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.fov = (2 * Math.atan(H / 2 / DIST) * 180) / Math.PI;
    camera.updateProjectionMatrix();
    view.set(W, H);
    bend.value = W < 768 ? 260 : 420;
    const s = W < 768;
    tw = s ? W * 0.47 : Math.min(640, Math.max(340, W * 0.35));
    th = s ? tw * (844 / 390) : tw * 0.625;
    gap = s ? 10 : tw * 0.035;
    if (s !== small) {
      small = s;
      tiles.forEach((t) => {
        const list = t.site[s ? 'mobile' : 'desktop'];
        t.ready = false;
        t.mat.uniforms.uIn.value = 0;
        texture(src(list[t.shot % list.length]), t);
      });
    }
    tiles.forEach((t) => {
      t.mesh.scale.set(tw, th, 1);
      t.mat.uniforms.uSize.value.set(tw, th);
    });
  };
  resize();
  new ResizeObserver(resize).observe(root);

  // movement
  const pos = { x: 0, y: 0 };
  const vel = { x: 0, y: 26 };
  const drift = { x: -0.34, y: 0.2 };
  let hold = null;
  let moved = 0;
  let hover = null;

  // screen point -> flat wall coordinates (the bend is undone by iterating)
  const flat = (cx, cy) => {
    const r = canvas.getBoundingClientRect();
    const sx = cx - r.left - W / 2;
    const sy = -(cy - r.top - H / 2);
    let x = sx;
    let y = sy;
    for (let i = 0; i < 8; i++) {
      const k = DIST / (DIST - ((x * x + y * y) / (H * H)) * bend.value);
      x = sx / k;
      y = sy / k;
    }
    return tiles.find((t) => Math.abs(t.x - x) < tw / 2 && Math.abs(t.y - y) < th / 2);
  };

  root.addEventListener('pointerdown', (e) => {
    if (e.button || e.target.closest('a, button')) return;
    hold = { x: e.clientX, y: e.clientY };
    moved = 0;
    root.classList.add('is-held');
  });
  addEventListener('pointermove', (e) => {
    if (hold) {
      const dx = e.clientX - hold.x;
      const dy = e.clientY - hold.y;
      hold = { x: e.clientX, y: e.clientY };
      moved += Math.abs(dx) + Math.abs(dy);
      pos.x += dx;
      vel.x = dx;
      if (e.pointerType === 'mouse') {
        pos.y -= dy;
        vel.y = -dy;
      }
    }
    if (e.pointerType !== 'mouse') return;
    const over = !hold && root.contains(e.target) && !e.target.closest('a, button') ? flat(e.clientX, e.clientY) : null;
    if ((over?.site || null) !== hover || over) {
      hover = over?.site || null;
      onHover(hover, e.clientX, e.clientY);
    }
  });
  const drop = (e) => {
    if (!hold) return;
    hold = null;
    root.classList.remove('is-held');
    if (moved < 8 && e.type === 'pointerup') {
      const t = flat(e.clientX, e.clientY);
      if (t) onPick(t.site, e);
    }
  };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);
  root.addEventListener('pointerleave', () => onHover(null));

  let on = true;
  let last = performance.now();
  const frame = (now) => {
    if (!on) return;
    requestAnimationFrame(frame);
    const dt = Math.min(3, (now - last) / 16.67);
    last = now;
    if (!hold) {
      const rest = hover ? 0.15 : 1;
      vel.x += (drift.x * rest - vel.x) * 0.045 * dt;
      vel.y += (drift.y * rest - vel.y) * 0.045 * dt;
      pos.x += vel.x * dt;
      pos.y += vel.y * dt;
    } else {
      vel.x *= 0.9;
      vel.y *= 0.9;
    }
    lag.x += (Math.max(-60, Math.min(60, vel.x * 2.4)) - lag.x) * 0.12;
    lag.y += (Math.max(-60, Math.min(60, vel.y * 2.4)) - lag.y) * 0.12;
    const fullW = COLS * (tw + gap);
    const fullH = ROWS * (th + gap);
    tiles.forEach((t) => {
      t.x = mod(t.c * (tw + gap) + pos.x + fullW / 2, fullW) - fullW / 2;
      t.y = mod(t.r * (th + gap) + (t.c % 2 ? (th + gap) / 2 : 0) + pos.y + fullH / 2, fullH) - fullH / 2;
      t.mesh.position.set(t.x, t.y, 0);
      const u = t.mat.uniforms;
      if (t.ready) u.uIn.value += (1 - u.uIn.value) * 0.07 * dt;
      t.light += ((hover && hover !== t.site ? 0.42 : 1) - t.light) * 0.1 * dt;
      u.uLight.value = t.light;
      t.mesh.visible = t.ready;
    });
    renderer.render(scene, camera);
  };
  new IntersectionObserver(([e]) => {
    const was = on;
    on = e.isIntersecting;
    if (on && !was) {
      last = performance.now();
      requestAnimationFrame(frame);
    }
  }).observe(root);
  requestAnimationFrame(frame);
}
