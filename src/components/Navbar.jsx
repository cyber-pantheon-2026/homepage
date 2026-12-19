import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Github, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SUPPORTED_LANGS } from '../i18n/translations';

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const base = import.meta.env.BASE_URL;
  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/games', label: t.nav.games },
    { to: '/manga', label: t.nav.manga },
    { to: '/plugins', label: t.nav.plugins },
    { to: '/characters', label: t.nav.characters },
    { to: '/about', label: t.nav.about },
  ];

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="navbar-wrap">
      <nav className="navbar" aria-label="Primary Navigation">
        <NavLink to="/" className="nav-brand" onClick={() => setMenuOpen(false)}>
          <img
            src={`${base}images/branding/avatar.webp`}
            alt="Cyber Pantheon"
            className="nav-brand-avatar"
          />
          <span className="nav-brand-text">
            <span className="nav-brand-title">{t.brand.title}</span>
            <span className="nav-brand-sub">{t.brand.subtitle}</span>
          </span>
        </NavLink>

        <div className="nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <div className="lang-switcher" role="group" aria-label="Language Switcher">
            {SUPPORTED_LANGS.map((l, idx) => (
              <React.Fragment key={l.code}>
                {idx > 0 && (
                  <span className="lang-sep" aria-hidden="true">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  className={`lang-btn${lang === l.code ? ' active' : ''}`}
                  aria-pressed={lang === l.code}
                  aria-label={l.fullLabel}
                  title={l.fullLabel}
                  onClick={() => setLang(l.code)}
                >
                  {l.label}
                </button>
              </React.Fragment>
            ))}
          </div>

          <a
            href="https://github.com/cyber-pantheon-2026"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-icon-link"
            aria-label="Cyber Pantheon GitHub Organization"
            title="GitHub: cyber-pantheon-2026"
          >
            <Github size={16} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-drawer paper" role="dialog" aria-label="Navigation Menu">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
