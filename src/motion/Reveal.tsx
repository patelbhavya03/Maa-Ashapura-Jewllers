import {useEffect, useRef, type CSSProperties, type ReactNode} from 'react';
import {VStack} from '@astryxdesign/core/Layout';
import {reducedMotion} from './reducedMotion';

/** Content rises and settles into place the first time it scrolls into view. It is never hidden without motion. */
export function Reveal({children, delay = 0, style}: {children: ReactNode; delay?: number; style?: CSSProperties}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (reducedMotion() || el.getBoundingClientRect().top < innerHeight) return;
    const run = el.animate(
      [
        {opacity: 0, transform: 'perspective(1200px) translateY(56px) rotateX(-10deg) scale(0.97)'},
        {opacity: 1, transform: 'perspective(1200px) translateY(0) rotateX(0) scale(1)'},
      ],
      {duration: 850, delay, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards'},
    );
    run.pause();
    const io = new IntersectionObserver(
      ([e]) => {
        // Also play when a jump link has already passed it.
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          run.play();
          io.disconnect();
        }
      },
      {rootMargin: '0px 0px -8% 0px'},
    );
    io.observe(el);
    return () => {
      io.disconnect();
      run.cancel();
    };
  }, [delay]);
  return (
    <VStack ref={ref} style={style}>
      {children}
    </VStack>
  );
}
