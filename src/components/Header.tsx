import { navItems } from '../data/content';

export default function Header() {
  return (
    <header className="site-header" role="banner">
      <a className="brand" href="#top" aria-label="Alexey Viazmitinov home">
        <span className="brand-mark" aria-hidden="true">
          A
        </span>
        <span className="brand-copy">
          <strong>ALEXEY VIAZMITINOV</strong>
          <small>MOTION DESIGNER</small>
        </span>
      </a>
      <nav className="site-nav" aria-label="Primary">
        {navItems.map((item) => (
          <a href={`#${item.toLowerCase()}`} key={item}>
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
}
