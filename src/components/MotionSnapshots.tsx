import { useLayoutEffect, useRef, useState } from 'react';
import { snapshots } from '../data/content';
import SectionLabel from './SectionLabel';
import VideoPlayer from './VideoPlayer';

const number = (value: number) => String(value).padStart(2, '0');

export default function MotionSnapshots() {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [range, setRange] = useState({ first: 0, last: 0 });

  useLayoutEffect(() => {
    const node = rail.current!;
    const measure = () => {
      const firstCard = node.children[0] as HTMLElement;
      const step = (node.children[1] as HTMLElement).offsetLeft - firstCard.offsetLeft;
      if (!step) return;
      const visible = Math.round((node.clientWidth - firstCard.offsetWidth) / step) + 1;
      const first = Math.max(0, Math.min(Math.round(node.scrollLeft / step), snapshots.length - visible));
      const last = Math.min(first + visible - 1, snapshots.length - 1);
      setRange(prev => prev.first === first && prev.last === last ? prev : { first, last });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    node.addEventListener('scroll', measure);
    return () => {
      observer.disconnect();
      node.removeEventListener('scroll', measure);
    };
  }, []);

  const move = (offset: number) => {
    const node = rail.current!;
    const target = node.children[range.first + offset] as HTMLElement;
    node.scrollTo({ left: target.offsetLeft });
  };

  return (
    <section className="snapshots-section content-width" id="projects" aria-labelledby="projects-title">
      <SectionLabel index="01" title="PROJECTS" />
      <div className="gallery-head">
        <h2 id="projects-title">MOTION SNAPSHOTS</h2>
        <div className="gallery-controls">
          <span className="gallery-count" aria-live="polite">
            {number(range.first + 1)}
            {range.last > range.first && '–' + number(range.last + 1)} / {number(snapshots.length)}
          </span>
          <button type="button" className="circle" aria-label="Scroll to previous work"
            disabled={range.first === 0} onClick={() => move(-1)}>←</button>
          <button type="button" className="circle" aria-label="Scroll to next work"
            disabled={range.last === snapshots.length - 1} onClick={() => move(1)}>→</button>
        </div>
      </div>
      <div className="snapshots-rail" ref={rail}>
        {snapshots.map((item, index) => (
          <button type="button" className="snapshot-card" key={item.name}
            aria-haspopup="dialog"
            onClick={() => setActive(index)}>
            <span className="sr-only">Play</span>
            <span className="snapshot-media">
              <img src={item.poster} alt="" width="360" height="640" loading="lazy" />
              <span className="snapshot-play" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M5 3.8Q5 2 6.6 3L17 9.1q1.5.9 0 1.8L6.6 17Q5 18 5 16.2Z" />
                </svg>
              </span>
            </span>
            <span className="card-caption">{item.title} <span>{item.duration}</span></span>
            <span className="sr-only">video</span>
          </button>
        ))}
      </div>
      {active !== null && (
        <VideoPlayer index={active} onSelect={setActive} onClose={() => setActive(null)} />
      )}
    </section>
  );
}
