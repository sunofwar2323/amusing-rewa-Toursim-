import * as THREE from "three";

/* Prayer flags hang in a fixed order: blue, white, red, green, yellow. */
const COLORS = ["#2257b8", "#f3f3ee", "#c3202c", "#1f8a4c", "#f5bd26"];

const vertex = /* glsl */ `
  attribute vec3 aAnchor; attribute vec2 aDir; attribute vec3 aColor; attribute float aSeed;
  uniform float uTime, uGust;
  varying vec2 vUv; varying vec3 vColor; varying float vShade; varying float vSeed;
  float wave(vec2 p) {
    float free = 1.0 - p.y;
    float t = uTime * (1.25 + uGust * 0.55) + aSeed * 6.283;
    return free * (0.13 + uGust * 0.09) * (sin(p.x * 4.6 - t * 2.3 + free * 1.8) + 0.45 * sin(p.x * 9.0 - t * 3.7 - free * 3.0)) + free * free * (0.12 + uGust * 0.26) * sin(t * 0.55);
  }
  void main() {
    vUv = uv; vColor = aColor; vSeed = aSeed;
    float free = 1.0 - uv.y;
    float w = wave(uv);
    float dx = wave(uv + vec2(0.04, 0.0)) - w;
    float dy = wave(uv - vec2(0.0, 0.04)) - w;
    vec3 p = aAnchor + vec3(aDir * position.x, 0.0);
    p.y += position.y - free * free * 0.02;
    p.x += free * free * (0.10 + uGust * 0.22) * (1.0 + 0.35 * sin(uTime * 1.4 + aSeed * 9.0));
    p.y += free * free * uGust * 0.12;
    p.z += w;
    vShade = 0.90 + dx * 5.0 - dy * 2.6;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;

const fragment = /* glsl */ `
  varying vec2 vUv; varying vec3 vColor; varying float vShade; varying float vSeed;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
  void main() {
    // rows of short marks and a central block, like a worn woodblock print
    vec2 g = vec2(vUv.x * 26.0, vUv.y * 19.0);
    float inside = step(0.1, vUv.x) * step(vUv.x, 0.9) * step(0.09, vUv.y) * step(vUv.y, 0.9);
    float mark = step(0.30, hash(floor(g) + floor(vSeed * 40.0))) * smoothstep(0.18, 0.34, fract(g.y)) * smoothstep(0.92, 0.72, fract(g.y));
    vec2 c = abs(vUv - vec2(0.5, 0.5));
    float frame = step(max(c.x * 1.1, c.y), 0.17) - step(max(c.x * 1.1, c.y), 0.145);
    float clear = step(max(c.x * 1.1, c.y), 0.19);
    float knot = step(abs(length(c) - 0.085), 0.014) + step(abs(c.x - c.y), 0.012) * step(length(c), 0.12);
    float ink = inside * max(mark * (1.0 - clear) * 0.55, clear * max(frame, knot) * 0.7);
    float weave = 0.975 + 0.025 * sin(vUv.x * 420.0) * sin(vUv.y * 420.0);
    vec3 col = mix(vColor, vColor * 0.36, ink * 0.62) * clamp(vShade, 0.52, 1.24) * weave;
    float hem = smoothstep(0.955, 0.965, vUv.y);
    gl_FragColor = vec4(mix(col, vec3(0.93, 0.91, 0.85), hem * 0.7), 1.0);
    #include <colorspace_fragment>
  }`;

type Line = { from: [number, number, number]; to: [number, number, number]; sag: number; flag: number };

/** Draws strings of prayer flags on a transparent canvas. Returns a cleanup function. */
export function mountFlags(canvas: HTMLCanvasElement, { still = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.z = 14;
  const uniforms = { uTime: { value: 3 }, uGust: { value: 0.25 } };
  const material = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, side: THREE.DoubleSide });
  const cord = new THREE.LineBasicMaterial({ color: "#4a4a42" });
  let made: THREE.Object3D[] = [];

  const string = ({ from, to, sag, flag }: Line) => {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to), span = a.distanceTo(b);
    const at = (t: number) => a.clone().lerp(b, t).setY(a.y + (b.y - a.y) * t - sag * 4 * t * (1 - t));
    const pitch = flag * 1.12, n = Math.floor(span / pitch);
    const plane = new THREE.PlaneGeometry(flag, flag * 1.08, 12, 12).translate(0, -flag * 0.54, 0);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = plane.index; geo.setAttribute("position", plane.attributes.position); geo.setAttribute("uv", plane.attributes.uv);
    const anchor: number[] = [], dir: number[] = [], color: number[] = [], seed: number[] = [];
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, p = at(t), d = at(Math.min(1, t + 0.01)).sub(at(Math.max(0, t - 0.01))).normalize(), c = new THREE.Color(COLORS[i % 5]);
      anchor.push(p.x, p.y, p.z); dir.push(d.x, d.y); color.push(c.r, c.g, c.b); seed.push((i * 0.137) % 1);
    }
    const attr = (name: string, data: number[], size: number) => geo.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(data), size));
    attr("aAnchor", anchor, 3); attr("aDir", dir, 2); attr("aColor", color, 3); attr("aSeed", seed, 1);
    geo.instanceCount = n;
    const mesh = new THREE.Mesh(geo, material); mesh.frustumCulled = false;
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 80 }, (_, i) => at(i / 79))), cord);
    scene.add(mesh, line); made.push(mesh, line);
  };
  const clear = () => { made.forEach((o) => { (o as THREE.Mesh).geometry.dispose(); scene.remove(o); }); made = []; };

  const layout = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const top = Math.tan((16 * Math.PI) / 180) * 14, side = top * camera.aspect;
    clear();
    if (camera.aspect > 1) {
      string({ from: [side * 0.4, top * 1.16, -1.6], to: [side * 1.14, top * 0.3, 0.6], sag: 0.5, flag: 0.52 });
      string({ from: [side * 0.72, top * 1.24, 0.8], to: [side * 1.15, top * -0.12, 2.4], sag: 0.5, flag: 0.74 });
    } else {
      string({ from: [side * -1.15, top * 0.07, -0.3], to: [side * 1.15, top * 0.13, 0.6], sag: 0.16, flag: 0.36 });
    }
    render();
  };
  const render = () => renderer.render(scene, camera);

  let raf = 0, visible = true, lastY = window.scrollY, gust = 0.25, px = 0, last = performance.now();
  const loop = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const y = window.scrollY, speed = Math.min(1, Math.abs(y - lastY) / 60); lastY = y;
    gust += (0.25 + speed - gust) * 0.05;
    uniforms.uGust.value = gust; uniforms.uTime.value += dt * (0.8 + gust);
    camera.position.x += (px * 0.35 - camera.position.x) * 0.04;
    render();
    if (visible) raf = requestAnimationFrame(loop);
  };
  const onMove = (e: PointerEvent) => { px = (e.clientX / window.innerWidth) * 2 - 1; };
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !still) { last = performance.now(); raf = requestAnimationFrame(loop); } });
  const size = new ResizeObserver(layout);
  layout(); size.observe(canvas); seen.observe(canvas);
  if (!still) window.addEventListener("pointermove", onMove, { passive: true });

  return () => { cancelAnimationFrame(raf); visible = false; seen.disconnect(); size.disconnect(); window.removeEventListener("pointermove", onMove); clear(); material.dispose(); cord.dispose(); renderer.dispose(); };
}
