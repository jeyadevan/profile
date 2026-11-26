import { useEffect, useState } from 'react';
import { navItems, profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { MoonIcon, SunIcon } from './Icons';
import type { Theme } from '../hooks/useTheme';

const ids = navItems.map((n) => n.id);
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent);

type Props = { theme: Theme; onToggleTheme: () => void; onOpenPalette: () => void };

export function Nav({ theme, onToggleTheme, onOpenPalette }: Props) {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <a href="#top" className="nav__brand" aria-label={`${profile.name}, back to top`}>
          <span className="nav__mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="nav__name">
            {profile.shortName}
            <span className="nav__role">{profile.tagline}</span>
          </span>
        </a>

        <nav aria-label="Primary" className="nav__links">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? 'is-active' : undefined}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <button type="button" className="kbd-btn" onClick={onOpenPalette} aria-label="Open command menu">
            <span className="kbd-btn__label">Menu</span>
            <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
            <kbd>K</kbd>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
