// The hero's glass blob: a sphere whose surface flows with 3D noise, rendered with three.js.
// Loaded lazily, only when WebGL works and the visitor has not asked for reduced motion.
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  IcosahedronGeometry,
  MeshPhysicalMaterial,
  Mesh,
  PointLight,
  AmbientLight,
  PMREMGenerator,
  Color,
  SRGBColorSpace,
  ACESFilmicToneMapping,
  SphereGeometry,
  PlaneGeometry,
  ShaderMaterial,
  MeshBasicMaterial,
  BackSide,
} from 'three';

// 3D simplex noise by Ashima Arts / Stefan Gustavson (MIT)
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float shape(vec3 p){ return snoise(p*0.95+vec3(0.0,uTime*0.18,0.0))*0.14 + snoise(p*2.1-uTime*0.12)*0.025; }
vec3 displace(vec3 p){ return p + normalize(p)*shape(normalize(p)); }
`;

export function mountBlob(canvas) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 7.2);

  // A small studio of coloured light that the surface reflects: a blue-violet-pink gradient dome
  // with a few bright strips, baked once into an environment map
  const studio = new Scene();
  studio.add(
    new Mesh(
      new SphereGeometry(10, 48, 24),
      new ShaderMaterial({
        side: BackSide,
        vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `varying vec3 vP;
          void main(){
            float y = vP.y * 0.5 + 0.5;
            vec3 low = vec3(0.02, 0.02, 0.08);
            vec3 blue = vec3(0.12, 0.2, 1.0);
            vec3 violet = vec3(0.5, 0.3, 1.0);
            vec3 pink = vec3(1.0, 0.42, 0.85);
            vec3 c = mix(low, blue, smoothstep(0.2, 0.5, y));
            c = mix(c, violet, smoothstep(0.4, 0.7, y));
            c = mix(c, pink, smoothstep(0.65, 1.0, y) * (0.6 + 0.4 * vP.x));
            gl_FragColor = vec4(c, 1.0);
          }`,
      }),
    ),
  );
  [
    [[-4, 3, 4], [6, 1.2], '#ffffff'],
    [[5, -1, 3], [1.4, 6], '#c9b8ff'],
    [[0, 6, -2], [8, 1], '#ffc6ee'],
  ].forEach(([pos, size, color]) => {
    const strip = new Mesh(new PlaneGeometry(...size), new MeshBasicMaterial({ color, side: 2 }));
    strip.position.set(...pos);
    strip.lookAt(0, 0, 0);
    studio.add(strip);
  });
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio, 0.02).texture;

  const uniforms = { uTime: { value: 0 } };
  const material = new MeshPhysicalMaterial({
    color: new Color('#e6e1ff'),
    metalness: 0.95,
    roughness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    iridescence: 1,
    iridescenceIOR: 1.45,
    iridescenceThicknessMinimum: 180,
    iridescenceThicknessMaximum: 820,
    sheen: 0.25,
    sheenColor: new Color('#8b5cff'),
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nuniform float uTime;\n${NOISE}`)
      .replace(
        '#include <beginnormal_vertex>',
        `vec3 p0 = displace(position);
         vec3 axis = abs(normal.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
         vec3 tg = normalize(cross(normal, axis));
         vec3 bt = normalize(cross(normal, tg));
         vec3 p1 = displace(position + tg * 0.01);
         vec3 p2 = displace(position + bt * 0.01);
         vec3 objectNormal = normalize(cross(p1 - p0, p2 - p0));
         if (dot(objectNormal, normal) < 0.0) objectNormal = -objectNormal;
         #ifdef USE_TANGENT
           vec3 objectTangent = vec3(tangent.xyz);
         #endif`,
      )
      .replace('#include <begin_vertex>', 'vec3 transformed = p0;');
  };

  const mesh = new Mesh(new IcosahedronGeometry(1.25, 96), material);
  scene.add(mesh);

  const lights = [
    ['#3048ff', 14, [-3, 2, 3]],
    ['#8b5cff', 12, [3, -1.5, 2.5]],
    ['#ff6ad5', 10, [0.5, 3, -2]],
  ].map(([c, i, p]) => {
    const l = new PointLight(c, i, 20, 1.6);
    l.position.set(...p);
    scene.add(l);
    return l;
  });
  scene.add(new AmbientLight('#ffffff', 0.15));

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(canvas);

  // the blob leans a little towards the pointer
  const target = { x: 0, y: 0 };
  window.addEventListener('pointermove', (e) => {
    target.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
    target.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
  });

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);

  const start = performance.now();
  const frame = () => {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    const t = (performance.now() - start) / 1000;
    uniforms.uTime.value = t;
    mesh.rotation.y += (target.x + t * 0.12 - mesh.rotation.y) * 0.04;
    mesh.rotation.x += (target.y - mesh.rotation.x) * 0.04;
    lights[0].position.x = -3 + Math.sin(t * 0.5) * 1.2;
    lights[1].position.y = -1.5 + Math.cos(t * 0.4) * 1.2;
    renderer.render(scene, camera);
  };
  frame();
  canvas.classList.add('is-live');
  return { renderer };
}
