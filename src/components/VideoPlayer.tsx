import { useLayoutEffect, useRef, useState } from 'react';
import { snapshots } from '../data/content';

type PlayerProps = {
  index: number;
  onSelect: (index: number) => void;
  onClose: () => void;
};

export default function VideoPlayer({ index, onSelect, onClose }: PlayerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [muted, setMuted] = useState(true);
  const [error, setError] = useState(false);
  const item = snapshots[index];

  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);

  useLayoutEffect(() => {
    video.current?.focus({ preventScroll: true });
  }, [index]);

  const step = (offset: number) => {
    setError(false);
    onSelect((index + offset + snapshots.length) % snapshots.length);
  };

  return (
    <dialog
      className="player" aria-labelledby="player-title" ref={dialog}
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || document.fullscreenElement) return;
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          step(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onTouchStart={event => {
        const point = event.touches[0];
        const rect = video.current!.getBoundingClientRect();
        // Leave the native seek and volume controls to the browser.
        touch.current = event.touches.length === 1 && point.clientY < rect.bottom - 64
          ? { x: point.clientX, y: point.clientY } : null;
      }}
      onTouchEnd={event => {
        if (!touch.current) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - touch.current.x;
        const dy = point.clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
      }}
    >
      <div className="player-head">
        <button type="button" className="sound" onClick={() => {
          const player = video.current!;
          player.muted = !player.muted;
          setMuted(player.muted);
        }}>{muted ? 'Unmute' : 'Mute'}</button>
        <span aria-live="polite">{index + 1} / {snapshots.length}</span>
        <button type="button" className="circle" aria-label="Close video" onClick={onClose}>×</button>
      </div>
      <div className="player-screen">
        <video
          key={item.video} ref={video} src={item.video} poster={item.poster}
          tabIndex={0} aria-label={`${item.title} video`} aria-describedby="player-detail"
          autoPlay playsInline muted={muted} loop controls
          onVolumeChange={event => setMuted(event.currentTarget.muted)}
          onError={() => setError(true)}
        />
        {error && <p role="alert">Video unavailable. <button onClick={() => {
          setError(false);
          video.current?.load();
        }}>Try again</button></p>}
      </div>
      <div className="player-foot">
        <button type="button" className="circle" aria-label="Previous video" onClick={() => step(-1)}>←</button>
        <div>
          <h3 id="player-title">{item.title}</h3>
          <p id="player-detail">{item.detail}</p>
        </div>
        <button type="button" className="circle" aria-label="Next video" onClick={() => step(1)}>→</button>
      </div>
    </dialog>
  );
}
