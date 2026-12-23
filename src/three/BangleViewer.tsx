import {useEffect, useRef, useState, type CSSProperties} from 'react';
import * as THREE from 'three';
import {make, studio, type BangleStyle} from './bangles';
import {reducedMotion, startStage} from './stage';

/** One bangle in the chosen style and size. Drag sideways to turn it. */
export default function BangleViewer({kind, scale, style, onReady}: {kind: BangleStyle; scale: number; style?: CSSProperties; onReady: () => void}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const want = useRef({kind, scale});
  want.current = {kind, scale};
  useEffect(() => {
    const canvas = ref.current!;
    const still = reducedMotion();
    const spin = {yaw: 0.75, speed: 0, held: false, x: 0};
    const down = (e: PointerEvent) => {
      spin.held = true;
      spin.x = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!spin.held) return;
      const d = (e.clientX - spin.x) * 0.01;
      spin.x = e.clientX;
      spin.yaw += d;
      spin.speed = still ? 0 : d * 60;
    };
    const up = () => (spin.held = false);
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    const stop = startStage(
      canvas,
      (renderer) => {
        const scene = new THREE.Scene();
        scene.environment = studio(renderer, 0x3d2110);
        const light = new THREE.DirectionalLight(0xffe2b8, 2);
        light.position.set(-3, 5, 6);
        scene.add(light);
        const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 40);
        camera.position.set(0, 0.9, 7);
        camera.lookAt(0, 0, 0);
        const pivot = new THREE.Group();
        pivot.rotation.z = 0.12;
        scene.add(pivot);
        const made: Partial<Record<BangleStyle, THREE.Group>> = {};
        let shown = want.current.kind;
        let size = want.current.scale;
        let pop = 1;
        const show = (k: BangleStyle) => {
          made[k] ??= make[k](1);
          pivot.clear();
          pivot.add(made[k]!);
        };
        show(shown);
        return {
          scene,
          camera,
          frame(dt) {
            const next = want.current;
            size += (next.scale - size) * (still ? 1 : 1 - Math.exp(-dt * 9));
            // A new style swaps in at the thinnest point of a quick turn.
            const leaving = next.kind !== shown;
            pop += ((leaving ? 0 : 1) - pop) * (still ? 1 : 1 - Math.exp(-dt * (leaving ? 16 : 7)));
            if (leaving && pop < 0.06) show((shown = next.kind));
            if (!spin.held) {
              spin.speed += ((still ? 0 : 0.45) - spin.speed) * (1 - Math.exp(-dt * 1.6));
              spin.yaw += spin.speed * dt;
            }
            pivot.rotation.y = spin.yaw + (1 - pop) * 2.2;
            pivot.scale.setScalar(Math.max(size * pop, 0.001));
          },
        };
      },
      () => {
        setReady(true);
        onReady();
      },
    );
    return () => {
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      stop?.();
    };
    // The stage reads style and size from `want`, so it is built once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{...style, cursor: 'grab', touchAction: 'pan-y', opacity: ready ? 1 : 0, transition: 'opacity var(--duration-medium) var(--ease-standard)'}}
    />
  );
}
