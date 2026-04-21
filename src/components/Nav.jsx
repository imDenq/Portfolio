import { NavLink, Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const PAGES = {
  '/': 'index',
  '/about': 'about',
  '/work': 'work',
  '/cv': 'cv',
  '/skills': 'skills',
};

export default function Nav({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const { toggle } = useTheme();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const pageLabel =
    PAGES[pathname] ||
    (pathname.startsWith('/project/') ? 'project' : 'index');

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`} id="nav">
      <div className="shell nav-inner">
        <Link to="/" className="brand">
          <span className="brand-name">Théo Kaszak</span>
          <span className="brand-slash">/</span>
          <span className="brand-page mono">{pageLabel}</span>
        </Link>
        <nav className="nav-links">
          {[
            ['/', '01', 'Index'],
            ['/about', '02', 'À propos'],
            ['/work', '03', 'Projets'],
            ['/cv', '04', 'CV'],
            ['/skills', '05', 'Compétences'],
          ].map(([to, num, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <span className="nav-link-num">{num}</span>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="cmdk-pill" onClick={onOpenPalette} aria-label="Open command palette">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span>Search</span>
          </button>
          <button className="icon-btn" onClick={toggle} title="Changer de thème">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
