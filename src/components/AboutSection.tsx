import SectionLabel from './SectionLabel';

export default function AboutSection() {
  return (
    <section className="about-section" id="about">
      <SectionLabel index="01" />
      <div className="about-grid reveal-up is-visible">
        <div className="about-copy-block">
          <h2>ABOUT ME</h2>
          <div className="about-profile">
            <div className="profile-avatar" aria-hidden="true" />
            <div>
              <strong>ALEXEY VIAZMITINOV</strong>
              <span>MOTION DESIGNER</span>
              <span>BASED IN EUROPE</span>
            </div>
          </div>
        </div>
        <div className="about-text">
          <p>
            I create high-performing mobile ad creatives that stop the scroll
            and drive results.
          </p>
          <p>
            Specializing in motion design for app marketing, I help brands
            increase installs, improve ROAS, and stand out in competitive
            markets.
          </p>
          <p>
            Every animation is built with one goal: turning attention into
            action.
          </p>
          <div className="about-actions">
            <a href="#contact">MORE ABOUT ME ↗</a>
            <a href="/cv.pdf">MY CV ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
