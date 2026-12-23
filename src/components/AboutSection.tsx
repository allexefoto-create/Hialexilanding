import SectionLabel from './SectionLabel';

export default function AboutSection() {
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
            <a href="/cv.pdf">MY CV ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}
