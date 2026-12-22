import * as THREE from "three";

const vertex = /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const fragment = /* glsl */ `
  uniform sampler2D uMap; uniform float uAspect, uImage, uShow; varying vec2 vUv;
  void main() {
    vec2 uv = vUv; float r = uAspect / uImage;            // cover fit
    if (r < 1.0) uv.x = (uv.x - 0.5) * r + 0.5; else uv.y = (uv.y - 0.5) / r + 0.5;
    vec2 q = (abs(vUv - 0.5) - vec2(0.5 - 0.055 / uAspect, 0.445)) * vec2(uAspect, 1.0);
    float d = length(max(q, 0.0)) - 0.055, a = 1.0 - smoothstep(-0.004, 0.004, d);
    gl_FragColor = vec4(texture2D(uMap, uv).rgb, a * uShow);
    #include <colorspace_fragment>
  }`;

export type Shot = { src: string; width: number; height: number };

/** A ring of photographs seen from inside: small ahead, large at the edges. Drag, swipe or use turn(). */
export function mountPanorama(canvas: HTMLCanvasElement, shots: Shot[], onReady: () => void) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(70, 1, 0.1, 100), ring = new THREE.Group();
  scene.add(ring);
  const R = 10, H = 5.6, step = (Math.PI * 2) / shots.length, arc = step * 0.9, aspect = (arc * R) / H;
  // an arc of a cylinder, facing the centre
  const geo = new THREE.CylinderGeometry(R, R, H, 24, 1, true, -arc / 2, arc); geo.scale(-1, 1, 1);
  const loader = new THREE.TextureLoader(), mats: THREE.ShaderMaterial[] = [];
  let loaded = 0;
  shots.forEach((s, i) => {
    const mat = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, transparent: true, side: THREE.DoubleSide, uniforms: { uMap: { value: null }, uAspect: { value: aspect }, uImage: { value: s.width / s.height }, uShow: { value: 0 } } });
    loader.load(`/_next/image?url=${encodeURIComponent(s.src)}&w=828&q=60`, (t) => {
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; mat.uniforms.uMap.value = t; mat.uniforms.uShow.value = 1;
      if (++loaded === 1) onReady();
    });
    const m = new THREE.Mesh(geo, mat); m.rotation.y = i * step; ring.add(m); mats.push(mat);
  });

  const layout = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h > 1.2 ? 58 : 76; camera.position.set(0, 0, w / h > 1.2 ? 4.4 : 2); camera.updateProjectionMatrix(); };
  let raf = 0, visible = false, angle = 0, speed = 0.0011, target: number | null = null, dragging = false, x0 = 0;
  const loop = () => {
    raf = 0;
    if (target !== null) { angle += (target - angle) * 0.07; if (Math.abs(target - angle) < 0.001) target = null; speed = 0; }
    else if (!dragging) { speed += (0.0009 - speed) * 0.02; angle += speed; }
    ring.rotation.y = angle; ring.rotation.x = 0;
    renderer.render(scene, camera);
    if (visible) raf = requestAnimationFrame(loop);
  };
  const down = (e: PointerEvent) => { dragging = true; target = null; x0 = e.clientX; canvas.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => { if (!dragging) return; const d = (e.clientX - x0) / canvas.clientWidth; x0 = e.clientX; speed = d * 1.7; angle += speed; };
  const up = () => { dragging = false; speed = Math.max(-0.05, Math.min(0.05, speed)); };
  canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move); canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); });
  const size = new ResizeObserver(layout); layout(); size.observe(canvas); seen.observe(canvas);

  return {
    turn: (n: number) => { target = (target ?? angle) + n * step * 2; },
    destroy: () => { cancelAnimationFrame(raf); visible = false; seen.disconnect(); size.disconnect(); geo.dispose(); mats.forEach((m) => { (m.uniforms.uMap.value as THREE.Texture | null)?.dispose(); m.dispose(); }); renderer.dispose(); },
  };
}
