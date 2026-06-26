import { useState } from 'react';

import { snapshots } from '../data/content';

export default function MotionSnapshots() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section className="snapshots-section" id="projects">
      <div className="snapshots-side">
        <strong>MOTION SNAPSHOTS</strong>
        <a href="#top">↗</a>
      </div>
      <div className="snapshots-rail" aria-label="Motion snapshots">
        {snapshots.map((item) => (
          <article className="snapshot-card" key={item.name}>
            <div className="snapshot-media">
              {activeVideo === item.name ? (
                <video
                  className="snapshot-visual"
                  src={item.video}
                  aria-label={`${item.name} video`}
                  autoPlay
                  playsInline
                  muted
                  loop
                  controls
                />
              ) : (
                <>
                  <img
                    className="snapshot-visual"
                    src={item.poster}
                    alt={`${item.name} poster`}
                    loading="lazy"
                  />
                  <button
                    className="snapshot-play"
                    type="button"
                    aria-label={`Play ${item.name} video`}
                    onClick={() => setActiveVideo(item.name)}
                  >
                    <span aria-hidden="true">▶</span>
                  </button>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
