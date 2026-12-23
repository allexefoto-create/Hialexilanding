import { services } from '../data/content';
import SectionLabel from './SectionLabel';

import { useReducedMotion } from '../hooks/useReducedMotion';
import TechText from './TechText';

function ServiceType({ text, heading = false }: { text: string; heading?: boolean }) {
  const reduced = useReducedMotion();
  if (reduced || typeof CanvasRenderingContext2D === 'undefined') return <>{text}</>;

  return (
    <span className="service-type">
      <span className="sr-only">{text}</span>
      <TechText text={text} fontWeight={400} letterSpacing={0.005} align="left"
        sweep={false} labels={heading} />
    </span>
  );
}

export default function ServicesSection() {
  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <div className="content-width">
        <SectionLabel index="02" title="SERVICES" />
        <h2 id="services-title"><ServiceType text="WHAT I DO" heading /></h2>
        <div className="services-list">
          {services.map((service) => (
            <article className="service-row" key={service.id}>
              <span className="service-index"><ServiceType text={service.id} /></span>
              <h3><ServiceType text={service.title} /></h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
