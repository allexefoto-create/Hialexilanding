import { navItems } from '../data/content';
import { Theme } from '../hooks/useTheme';

type HeaderProps = {
  theme: Theme;
  toggleTheme: () => void;
};

export default function Header({ theme, toggleTheme }: HeaderProps) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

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
      <button
        className="theme-toggle"
        type="button"
        aria-label={`Switch to ${nextTheme} theme`}
        onClick={toggleTheme}
        aria-pressed={theme === 'light'}
      >
        <span className="theme-toggle-track" aria-hidden="true">
          <span className="theme-toggle-thumb" />
        </span>
        <span className="sr-only">{theme === 'dark' ? 'LIGHT' : 'DARK'}</span>
      </button>
    </header>
  );
}
