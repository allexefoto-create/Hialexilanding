import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './ProfileCard.css';

type ProfileCardProps = {
  avatarUrl: string;
  avatarAlt: string;
  className?: string;
};

export default function ProfileCard({
  avatarUrl,
  avatarAlt,
  className = '',
}: ProfileCardProps) {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const stateRef = useRef({
    currentX: 50,
    currentY: 50,
    targetX: 50,
    targetY: 50,
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const shell = shellRef.current;

    if (reduced || !wrap || !shell) {
      return;
    }

    const setVars = (x: number, y: number) => {
      const rect = shell.getBoundingClientRect();
      const width = rect.width || 1;
      const height = rect.height || 1;
      const centerX = x - 50;
      const centerY = y - 50;

      wrap.style.setProperty('--pointer-x', `${x}%`);
      wrap.style.setProperty('--pointer-y', `${y}%`);
      wrap.style.setProperty('--rotate-x', `${centerY / 10}deg`);
      wrap.style.setProperty('--rotate-y', `${-(centerX / 12)}deg`);
      wrap.style.setProperty('--shift-x', `${((x - 50) / width) * 16}px`);
      wrap.style.setProperty('--shift-y', `${((y - 50) / height) * 16}px`);
    };

    const tick = () => {
      const state = stateRef.current;
      state.currentX += (state.targetX - state.currentX) * 0.08;
      state.currentY += (state.targetY - state.currentY) * 0.08;
      setVars(state.currentX, state.currentY);

      const dx = Math.abs(state.targetX - state.currentX);
      const dy = Math.abs(state.targetY - state.currentY);

      if (dx > 0.05 || dy > 0.05) {
        frameRef.current = window.requestAnimationFrame(tick);
      } else {
        frameRef.current = null;
      }
    };

    const ensureFrame = () => {
      if (frameRef.current == null) {
        frameRef.current = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = shell.getBoundingClientRect();
      stateRef.current.targetX = ((event.clientX - rect.left) / rect.width) * 100;
      stateRef.current.targetY = ((event.clientY - rect.top) / rect.height) * 100;
      shell.classList.add('is-active');
      ensureFrame();
    };

    const onPointerLeave = () => {
      stateRef.current.targetX = 50;
      stateRef.current.targetY = 50;
      shell.classList.remove('is-active');
      ensureFrame();
    };

    setVars(50, 50);
    shell.addEventListener('pointermove', onPointerMove);
    shell.addEventListener('pointerleave', onPointerLeave);

    return () => {
      shell.removeEventListener('pointermove', onPointerMove);
      shell.removeEventListener('pointerleave', onPointerLeave);

      if (frameRef.current != null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      shell.classList.remove('is-active');
      stateRef.current = { currentX: 50, currentY: 50, targetX: 50, targetY: 50 };
      setVars(50, 50);
    };
  }, [reduced]);

  return (
    <div
      ref={wrapRef}
      className={`profile-card-wrap ${className}`.trim()}
      data-testid="hero-portrait-frame"
    >
      <div className="profile-card-backglow" aria-hidden="true" />
      <div ref={shellRef} className="profile-card-shell">
        <div className="profile-card-surface">
          <div className="profile-card-shine" aria-hidden="true" />
          <div className="profile-card-glare" aria-hidden="true" />
          <div className="profile-card-grid" aria-hidden="true" />
          <img
            className="profile-card-avatar"
            src={avatarUrl}
            srcSet={`/assets/alexey-360.webp 360w, ${avatarUrl} 660w`}
            sizes="(max-width: 760px) min(90vw, 360px), min(43vw, 54svh, 474px)"
            width="660"
            height="941"
            alt={avatarAlt}
            fetchPriority="high"
          />
        </div>
      </div>
    </div>
  );
}
