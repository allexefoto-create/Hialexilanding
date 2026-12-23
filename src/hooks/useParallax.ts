import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;

    const onScroll = () => {
      const offset = Math.min(16, Math.max(window.scrollY, 0) * 0.035);
      node.style.transform = `translateY(${offset}px)`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      node.style.removeProperty('transform');
    };
  }, [reduced]);

  return ref;
}
