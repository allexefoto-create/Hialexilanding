import { services } from '../data/content';
import SectionLabel from './SectionLabel';

export default function ServicesSection() {
  return (
    <section className="services-section" id="price">
      <div className="services-head">
        <SectionLabel index="02" title="WHAT I DO" />
        <p>CLEAR PROCESS. STRONG IMPACT.</p>
      </div>
      <div className="services-list">
        {services.map((service) => (
          <article className="service-row" key={service.id}>
            <span className="service-index">{service.id}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="service-plus" aria-hidden="true">
              +
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
