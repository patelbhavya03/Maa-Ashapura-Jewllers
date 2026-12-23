import * as THREE from 'three';

export {reducedMotion} from '../motion/reducedMotion';

/**
 * Runs a renderer on a canvas only while it is on screen and the tab is visible.
 * Returns null when WebGL is missing, so the still picture stays.
 */
export function startStage(
  canvas: HTMLCanvasElement,
  setup: (renderer: THREE.WebGLRenderer) => {
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    frame: (dt: number, time: number) => void;
    aspect?: number;
  },
  onReady: () => void,
  /** Called when the device cannot keep up even at low resolution: show the still picture again. */
  onTooSlow?: () => void,
) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true, powerPreference: 'low-power'});
  } catch {
    return null;
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const {scene, camera, frame, aspect} = setup(renderer);

  let sharpness = Math.min(devicePixelRatio, 1.5);
  const size = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    const ratio = aspect ?? w / h;
    // With a fixed aspect the canvas is cropped like the still picture it replaces (object-fit: cover).
    const width = Math.max(w, h * ratio);
    renderer.setPixelRatio(sharpness);
    renderer.setSize(width, width / ratio, false);
    camera.aspect = ratio;
    camera.updateProjectionMatrix();
  };
  let raf = 0;
  let last = 0;
  let seen = false;
  let ready = false;
  let stopped = false;
  let frames = 0;
  let since = 0;
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    frame(dt, now / 1000);
    renderer.render(scene, camera);
    // After a warm-up, every 40 frames: under 32 a second, soften the picture a step; at the last step, stop.
    if (++frames === 60) since = now;
    if (frames === 100) {
      const fps = 40000 / (now - since);
      canvas.dataset.fps = `${Math.round(fps)} at ${sharpness}`;
      frames = 59;
      if (fps < 32 && sharpness > 0.75) {
        sharpness = Math.max(0.75, sharpness - 0.25);
        size();
      } else if (fps < 20 && onTooSlow) {
        stopped = true;
        cancelAnimationFrame(raf);
        onTooSlow();
      }
    }
    if (!ready) {
      ready = true;
      renderer.shadowMap.autoUpdate = false;
      onReady();
    }
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    frames = 0;
    if (seen && !document.hidden && !stopped) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    sync();
  });
  const ro = new ResizeObserver(size);
  size();
  io.observe(canvas);
  ro.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener('visibilitychange', sync);
    scene.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    });
    scene.environment?.dispose();
    renderer.dispose();
  };
}
