import { selectedWorks } from '../data/content';

export default function SelectedWorksStrip() {
  return (
    <section className="works-strip" aria-label="Tools I use">
      {selectedWorks.map((item) => (
        <article className="work-card" key={`${item.title}-${item.subtitle}`}>
          <div className="work-visual work-app-icon" aria-hidden="true">
            <span>{item.mark}</span>
          </div>
          <div className="work-copy">
            <strong>{item.title}</strong>
            <span>{item.subtitle}</span>
          </div>
        </article>
      ))}
    </section>
  );
}
