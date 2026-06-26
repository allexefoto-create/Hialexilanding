import { useParallax } from '../hooks/useParallax';
import ProfileCard from './ProfileCard';

export default function Hero() {
  const parallax = useParallax();

  return (
    <section className="hero" id="top">
      <div className="hero-copy reveal-up is-visible">
        <h1>
          HI, I&apos;M
          <br />
          ALEXEY
        </h1>
        <p>
          I create bold visuals,
          <br />
          rhythmic storytelling,
          <br />
          and memorable brand motion.
        </p>
        <a className="button-primary" href="#projects">
          <span>VIEW PROJECTS</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="hero-art-shell">
        <div className="hero-art" style={parallax.style}>
          <div className="hero-glow" />
          <ProfileCard
            className="hero-profile-card"
            avatarUrl="/assets/hero-art.png"
            avatarAlt="Portrait of Alexey Viazmitinov"
          />
        </div>
      </div>
    </section>
  );
}
