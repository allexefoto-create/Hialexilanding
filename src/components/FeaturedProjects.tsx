import { featuredProjects } from '../data/content';
import SectionLabel from './SectionLabel';

export default function FeaturedProjects() {
  return (
    <section className="featured-section" id="projects">
      <div className="featured-top">
        <SectionLabel index="03" title="FEATURED PROJECTS" />
        <a href="#contact">EXPLORE SELECTED WORK ↗</a>
      </div>
      <div className="featured-list">
        {featuredProjects.map((project, index) => (
          <article className="project-row" key={project.name}>
            <div className="project-copy">
              <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{project.name}</h3>
                <p>{project.category}</p>
                <small>{project.meta}</small>
              </div>
            </div>
            <img className="project-art" src={project.image} alt="" loading="lazy" />
            <button type="button" className="play-button" aria-label={`Play ${project.name}`}>
              ▶
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
