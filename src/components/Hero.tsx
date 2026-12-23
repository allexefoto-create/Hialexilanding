import { useParallax } from '../hooks/useParallax';
import ProfileCard from './ProfileCard';

import TechText from './TechText';
import { useReducedMotion } from '../hooks/useReducedMotion';

function HeroLine({ text }: { text: string }) {
  const reduced = useReducedMotion();
  return (
    <span className="hero-line">
      {reduced || typeof CanvasRenderingContext2D === 'undefined' ? text : (
        <>
          <TechText text={text} fontWeight={400} letterSpacing={0.005} align="left" sweep={false} labels={false} />
        </>
      )}
    </span>
  );
}

export default function Hero() {
  const parallax = useParallax();

  return (
    <section className="hero">
      <div className="hero-copy">
        <h1 aria-label="HI, I'M ALEXEY">
          <HeroLine text="HI, I'M" />
          <HeroLine text="ALEXEY" />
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
