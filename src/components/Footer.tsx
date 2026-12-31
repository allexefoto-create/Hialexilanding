import { useEffect, useState } from 'react';
import SectionLabel from './SectionLabel';

const contacts = [
  { label: 'email address', scheme: 'mailto', value: 'allexefoto@gmail.com' },
  { label: 'phone number', scheme: 'tel', value: '+375293777990', display: '+375 (29) 377-79-90' },
];

export default function Footer() {
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(''), 2500);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copyContact(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setFeedback(label === 'email address' ? 'Email copied!' : 'Phone number copied!');
    } catch {
      window.prompt(`Copy ${label}`, value);
    }
  }

  return (
    <footer className="site-footer content-width" id="contact">
      <div className="footer-head">
        <SectionLabel index="04" title="CONTACT" />
        <a href="#top">BACK TO TOP <span aria-hidden="true">↑</span></a>
      </div>
      <div className="footer-contacts">
        <h2>LET’S WORK TOGETHER</h2>
        <div className="contact-links">
          <span role="status">{feedback}</span>
          {contacts.map(({ label, scheme, value, display }) => (
            <div className="contact-row" key={scheme}>
              <button
                type="button"
                onClick={() => copyContact(value, label)}
                aria-label={`Copy ${label}`}
                title={`Copy ${label}`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <rect x="8" y="8" width="13" height="13" rx="2" />
                  <path d="M16 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1" />
                </svg>
              </button>
              <a href={`${scheme}:${value}`}>{display ?? value}</a>
            </div>
          ))}
          <div className="social-links">
            <a href="https://www.linkedin.com/in/aliaksei-viazmitsinau-85a14292" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href="https://t.me/alexprostoo" target="_blank" rel="noopener noreferrer">Telegram <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
