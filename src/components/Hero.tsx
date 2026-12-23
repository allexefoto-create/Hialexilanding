import { useParallax } from '../hooks/useParallax';
import ProfileCard from './ProfileCard';

export default function Hero() {
  const parallax = useParallax();

  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>
          HI, I&apos;M
          <br />
          ALEXEY
        </h1>
        <p>I design motion ads for mobile apps, from the first hook to the final call to action.</p>
        <a className="button-primary" href="#projects">
          <span>WATCH MY WORK</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="hero-art-shell">
        <div className="hero-art" ref={parallax}>
          <div className="hero-glow" />
          <ProfileCard
            className="hero-profile-card"
            avatarUrl="/assets/alexey-660.webp"
            avatarAlt="Portrait of Alexey Viazmitinov"
          />
        </div>
      </div>
    </section>
  );
}
