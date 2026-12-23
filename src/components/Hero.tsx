import { lazy, Suspense, useState } from 'react';

import TechText from './TechText';
import { useReducedMotion } from '../hooks/useReducedMotion';

const Lanyard = lazy(() => import('./Lanyard'));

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
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  const animated = !reduced && typeof WebGL2RenderingContext !== 'undefined';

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

      <div className="badge-stage" data-testid="hero-portrait-frame" data-ready={animated && ready}>
        <div className="hero-glow" />
        <img className="badge-fallback" src="/assets/alexey-660.webp"
          alt="Portrait of Alexey Viazmitinov" fetchPriority="high" />
        {animated && (
          <Suspense fallback={null}>
            <Lanyard
              frontImage="/assets/alexey-660.webp"
              backImage="/assets/badge-back.svg"
              strapImage="/assets/strap.svg"
              strapColor="#353941"
              cardColor="#17191e"
              size={0.72}
              strapLength={0.27}
              breeze={0.23}
              onReady={() => setReady(true)}
            />
          </Suspense>
        )}
      </div>
    </section>
  );
}
