import React, { useState } from 'react';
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
    { to: '/characters', label: t.nav.characters },
    { to: '/about', label: t.nav.about },
  ];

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
            {SUPPORTED_LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                className={`lang-btn${lang === l.code ? ' active' : ''}`}
                onClick={() => setLang(l.code)}
              >
                {l.label}
              </button>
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
            <Github size={17} />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-drawer">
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
