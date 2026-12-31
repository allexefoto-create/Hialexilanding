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
            I’m a motion designer specializing in performance creatives for mobile apps.
            My work combines 2D and 3D animation, video editing and AI-generated visuals.
          </p>
          <p>
            I develop advertising concepts, explore different hooks and create multiple
            ad variations for Meta and TikTok, with a focus on clear storytelling and
            audience attention.
          </p>
          <button className="cv-trigger" type="button" aria-haspopup="dialog" onClick={() => cvDialog.current?.showModal()}>
            MY CV <span aria-hidden="true">←</span>
          </button>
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
              <a href="/Motion_Designer_Viazmitinov_ENG.pdf" download onClick={closeDialog}>
                English (PDF) <span aria-hidden="true">↓</span>
              </a>
              <a href="/Motion_Designer_Viazmitinov_RU.pdf" download lang="ru" onClick={closeDialog}>
                Русский (PDF) <span aria-hidden="true">↓</span>
              </a>
            </div>
          </dialog>
        </div>
      </div>
    </section>
  );
}
