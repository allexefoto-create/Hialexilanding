import { services } from '../data/content';
import SectionLabel from './SectionLabel';

export default function ServicesSection() {
  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <div className="content-width">
        <SectionLabel index="02" title="SERVICES" />
        <h2 id="services-title">WHAT I DO</h2>
        <div className="services-list">
          {services.map((service) => (
            <article className="service-row" key={service.id}>
              <span className="service-index">{service.id}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
