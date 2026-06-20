import { snapshots } from '../data/content';

export default function MotionSnapshots() {
  return (
    <section className="snapshots-section" id="contact">
      <div className="snapshots-side">
        <strong>MOTION SNAPSHOTS</strong>
        <span>9:16 PREVIEWS</span>
        <a href="#top">↗</a>
      </div>
      <div className="snapshots-rail" aria-label="Motion snapshots">
        {snapshots.map((item) => (
          <article className="snapshot-card" key={item.name}>
            <img className="snapshot-visual" src={item.image} alt="" loading="lazy" />
            <strong>{item.name}</strong>
            <span>{item.duration}</span>
          </article>
        ))}
      </div>
      <div className="snapshots-controls" aria-hidden="true">
        <button type="button">‹</button>
        <div className="snapshots-dots">
          <span className="is-active" />
          <span />
          <span />
          <span />
          <span />
        </div>
        <button type="button">›</button>
      </div>
    </section>
  );
}
