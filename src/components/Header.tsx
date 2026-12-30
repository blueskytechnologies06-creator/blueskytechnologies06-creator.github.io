import { useState, useEffect } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import { STUDIO } from '../data/apps';
import { Logo } from './Logo';

const NAV_LINKS = [
  { label: 'Apps', href: '#apps' },
  { label: 'Spotlight', href: '#spotlight' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Privacy & Ads', href: '#privacy' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 820) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand-link" onClick={() => setMenuOpen(false)}>
          <Logo size={34} />
          <span className="brand-text">
            <strong>{STUDIO.name}</strong>
            <small>Mobile App Studio</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={`mailto:${STUDIO.email}`} className="btn btn-primary btn-sm header-cta">
            <Mail size={15} />
            <span>Contact Us</span>
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <nav className="container mobile-drawer-nav" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${STUDIO.email}`}
              className="btn btn-primary mobile-drawer-cta"
              onClick={() => setMenuOpen(false)}
            >
              <Mail size={16} />
              <span>{STUDIO.email}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
