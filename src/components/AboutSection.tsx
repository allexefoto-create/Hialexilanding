import { useRef, useState } from 'react';
import SectionLabel from './SectionLabel';

export default function AboutSection() {
  const cvLinks = useRef<HTMLDivElement>(null);
  const [showLinks, setShowLinks] = useState(false);

  function downloadCVs() {
    setShowLinks(true);
    cvLinks.current?.querySelectorAll<HTMLAnchorElement>('a[download]').forEach(link => link.click());
  }

  return (
    <section className="about-section" id="about">
      <SectionLabel index="03" title="PROFILE" />
      <div className="about-grid">
        <div className="about-copy-block">
          <h2>ABOUT ME</h2>
          <div className="about-profile">
            <img className="profile-avatar" src="/assets/alexey-360.webp" alt="" loading="lazy" />
            <div>
              <strong>ALEXEY VIAZMITINOV</strong>
              <span>MOTION DESIGNER</span>
              <span>BASED IN EUROPE</span>
            </div>
          </div>
        </div>
        <div className="about-text">
          <p>
            I’m Alexey, a motion designer based in Europe. I make short ads for
            mobile apps, from footage cut to a beat to illustrated stories.
          </p>
          <p>
            I start with one thing worth showing about the app. Then I build
            the opening shot, timing and on-screen text around it so the idea
            comes through even with the sound off.
          </p>
          <div className="about-actions">
            <a href="#contact">GET IN TOUCH ↗</a>
            <button type="button" onClick={downloadCVs} aria-label="Download My CV in English and Russian (2 PDFs)">
              MY CV ↓
            </button>
          </div>
          <div className="cv-links" ref={cvLinks} hidden={!showLinks}>
            <a href="/Motion_Designer_Vyazmitinov_ENG.pdf" download>English (PDF)</a>
            <a href="/Motion_Designer_Vyazmitinov_RU.pdf" download lang="ru">Русский (PDF)</a>
          </div>
        </div>
      </div>
    </section>
  );
}
