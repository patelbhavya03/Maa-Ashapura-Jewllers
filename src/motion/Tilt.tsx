import {useEffect, useRef, type CSSProperties, type ReactNode} from 'react';
import {VStack} from '@astryxdesign/core/Layout';
import {reducedMotion} from './reducedMotion';

/**
 * A tile that leans toward the mouse in 3D. Children can use translateZ to stand off it.
 * `scroll` also tips it as it passes through the screen, so it moves on phones too.
 */
export function Tilt({children, max = 6, scroll = 0, style}: {children: ReactNode; max?: number; scroll?: number; style?: CSSProperties}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (reducedMotion()) return;
    const aim = {x: 0, y: 0};
    const at = {x: 0, y: 0, s: 0};
    let raf = 0;
    let last = 0;
    const lean = () => {
      if (!scroll) return 0;
      const r = el.parentElement!.getBoundingClientRect();
      return Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
    };
    const tick = (now: number) => {
      const k = 1 - Math.exp(-Math.min((now - last) / 1000, 0.05) * 8);
      last = now;
      const s = lean();
      at.x += (aim.x - at.x) * k;
      at.y += (aim.y - at.y) * k;
      at.s += (s - at.s) * k;
      el.style.transform = `perspective(1100px) rotateX(${-at.y * max - at.s * scroll}deg) rotateY(${at.x * max + at.s * scroll * 0.8}deg)`;
      const left = Math.abs(aim.x - at.x) + Math.abs(aim.y - at.y) + Math.abs(s - at.s);
      raf = left > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      aim.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      aim.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      wake();
    };
    const leave = () => {
      aim.x = aim.y = 0;
      wake();
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    if (scroll) {
      addEventListener('scroll', wake, {passive: true});
      wake();
    }
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      removeEventListener('scroll', wake);
    };
  }, [max, scroll]);
  return (
    <VStack ref={ref} style={{transformStyle: 'preserve-3d', ...style}}>
      {children}
    </VStack>
  );
}
