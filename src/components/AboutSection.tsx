import { useRef } from 'react';
import SectionLabel from './SectionLabel';

export default function AboutSection() {
  const cvDialog = useRef<HTMLDialogElement>(null);
  const closeDialog = () => cvDialog.current?.close();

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
            <button type="button" aria-haspopup="dialog" onClick={() => cvDialog.current?.showModal()}>
              MY CV ↓
            </button>
          </div>
          <dialog
            className="cv-dialog"
            ref={cvDialog}
            aria-labelledby="cv-title"
            onClick={event => {
              if (event.target === event.currentTarget) closeDialog();
            }}
          >
            <div className="cv-panel">
              <div className="cv-heading">
                <h3 id="cv-title">CHOOSE CV LANGUAGE</h3>
                <button type="button" aria-label="Close" onClick={closeDialog}>×</button>
              </div>
              <a href="/Motion_Designer_Vyazmitinov_ENG.pdf" download onClick={closeDialog}>
                English (PDF) <span aria-hidden="true">↓</span>
              </a>
              <a href="/Motion_Designer_Vyazmitinov_RU.pdf" download lang="ru" onClick={closeDialog}>
                Русский (PDF) <span aria-hidden="true">↓</span>
              </a>
            </div>
          </dialog>
        </div>
      </div>
    </section>
  );
}
