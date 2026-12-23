import {useEffect, useRef, useState, type CSSProperties} from 'react';
import * as THREE from 'three';
import {displayRolls, keyLight, setDetail, studio} from './bangles';
import {reducedMotion, startStage} from './stage';

/** The hero picture, live: bangles turn on their rolls as you scroll, and the view leans toward the pointer. */
export default function HeroStage({style}: {style?: CSSProperties}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (reducedMotion()) return;
    const aim = {x: 0, y: 0};
    const move = (e: PointerEvent) => {
      aim.x = e.clientX / innerWidth - 0.5;
      aim.y = e.clientY / innerHeight - 0.5;
    };
    addEventListener('pointermove', move, {passive: true});
    const stop = startStage(
      ref.current!,
      (renderer) => {
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x3a0409);
        scene.environment = studio(renderer, 0x1a0705);
        const key = keyLight(2048);
        scene.add(key, key.target);
        setDetail(0.4);
        const rolls = displayRolls(scene, 8.4);
        setDetail(1);
        const camera = new THREE.PerspectiveCamera(27, 1, 0.1, 80);
        const at = {x: 0, y: 0};
        let turned = scrollY;
        return {
          scene,
          camera,
          aspect: 2200 / 1240,
          frame(dt) {
            const ease = 1 - Math.exp(-dt * 4);
            at.x += (aim.x - at.x) * ease;
            at.y += (aim.y - at.y) * ease;
            const before = turned;
            turned += (scrollY - turned) * (1 - Math.exp(-dt * 7));
            const push = (turned - before) * 0.0035;
            rolls.forEach((bangles, r) =>
              bangles.forEach((b, i) => {
                b.rotation.x += (r % 2 ? -1 : 1) * (dt * (0.1 + (i % 4) * 0.035) + push);
              }),
            );
            camera.position.set(-3.6 + at.x * 1.5, 2.4 - at.y * 0.9, 11.5 - turned * 0.0012);
            camera.lookAt(0.2, 0.15, -0.6);
          },
        };
      },
      () => setReady(true),
      () => setReady(false),
    );
    return () => {
      removeEventListener('pointermove', move);
      stop?.();
    };
  }, []);
  return (
    <canvas ref={ref} aria-hidden="true" style={{...style, opacity: ready ? 1 : 0, transition: 'opacity var(--duration-slow) var(--ease-standard)'}} />
  );
}
