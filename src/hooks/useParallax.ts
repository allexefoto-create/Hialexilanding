import { CSSProperties, useEffect, useState } from 'react';

export function useParallax(speed = 0.045) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setOffset(window.scrollY * speed);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, [speed]);

  return {
    style: {
      transform: `translate3d(0, ${offset}px, 0)`,
    } satisfies CSSProperties,
  };
}
