import SectionLabel from './SectionLabel';

export default function Footer() {
  return (
    <footer className="site-footer content-width" id="contact">
      <div className="footer-head">
        <SectionLabel index="04" title="CONTACT" />
        <a href="#top">BACK TO TOP <span aria-hidden="true">↑</span></a>
      </div>
      <div className="footer-contacts">
        <h2>LET’S WORK TOGETHER</h2>
        <div>
          <a href="mailto:allexefoto@gmail.com">allexefoto@gmail.com <span aria-hidden="true">↗</span></a>
          <a href="tel:+375293777990">+375 (29) 377-79-90</a>
        </div>
      </div>
    </footer>
  );
}
