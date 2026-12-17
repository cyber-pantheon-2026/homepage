import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ExternalLink, Gamepad2, Sparkles, Users } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { OFFICIAL_CHANNELS } from '../i18n/translations';
import { CHARACTERS } from '../data/characters';

const FEATURED_CAST_IDS = ['gemini', 'claude', 'chatgpt', 'deepseek'];

export default function Home() {
  const { lang, t } = useLanguage();
  const base = import.meta.env.BASE_URL;
  const featuredCast = FEATURED_CAST_IDS.map((id) => CHARACTERS.find((c) => c.id === id)).filter(Boolean);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="eyebrow">{t.hero.eyebrow}</div>
              <h1 className="hero-title">{t.hero.title}</h1>
              <p className="hero-subtitle">{t.hero.subtitle}</p>

              <div className="hero-cta-row">
                <Link to="/characters" className="btn-primary">
                  <Users size={17} />
                  <span>{t.hero.ctaCharacters}</span>
                </Link>
                <Link to="/games" className="btn-secondary">
                  <Gamepad2 size={17} />
                  <span>{t.hero.ctaGames}</span>
                </Link>
                <Link to="/about" className="btn-secondary">
                  <BookOpen size={17} />
                  <span>{t.hero.ctaAbout}</span>
                </Link>
              </div>
            </div>

            <div className="hero-showcase">
              <img
                src={`${base}images/branding/hero_cover.webp`}
                alt="Cyber Pantheon Observatory"
                className="hero-showcase-img"
              />
              <div className="hero-showcase-caption">
                <div>
                  <span className="tag-pill gold" style={{ marginBottom: '0.45rem' }}>
                    <Sparkles size={12} />
                    {t.hero.showcaseBadge}
                  </span>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--parchment)' }}>
                    {t.hero.showcaseTitle}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--parchment-muted)' }}>
                    {t.hero.showcaseDesc}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Cast Strip */}
          <div style={{ marginTop: '2.6rem' }}>
            <div style={{ fontSize: '0.82rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '0.8rem', fontWeight: 600 }}>
              ✦ {t.hero.castTitle}
            </div>
            <div className="hero-cast-strip">
              {featuredCast.map((char) => (
                <Link key={char.id} to={`/characters?focus=${char.id}`} className="ve-card cast-mini-card">
                  <img
                    src={`${base}${char.image}`}
                    alt={char.name[lang] || char.name['zh-TW']}
                    className="cast-mini-avatar"
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--gold-bright)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {char.name[lang] || char.name['zh-TW']}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--parchment-muted)' }}>
                      {char.faction[lang] || char.faction['zh-TW']}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="eyebrow">{t.home.pillarsEyebrow}</div>
            <h2 className="section-title">{t.home.pillarsTitle}</h2>
            <p className="section-desc">{t.home.pillarsDesc}</p>
          </div>

          <div className="grid-3">
            <Link to="/games" className="ve-card feature-card">
              <div className="feature-icon">
                <Gamepad2 size={22} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.55rem', color: 'var(--gold-bright)' }}>
                {t.home.pillarGamesTitle}
              </h3>
              <p style={{ margin: 0, color: 'var(--parchment-muted)', fontSize: '0.94rem', flex: 1 }}>
                {t.home.pillarGamesDesc}
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold)', fontWeight: 600, fontSize: '0.9rem' }}>
                <span>{t.home.pillarGamesLink}</span>
                <ArrowRight size={15} />
              </div>
            </Link>

            <Link to="/characters" className="ve-card feature-card">
              <div className="feature-icon">
                <Users size={22} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.55rem', color: 'var(--gold-bright)' }}>
                {t.home.pillarCharsTitle}
              </h3>
              <p style={{ margin: 0, color: 'var(--parchment-muted)', fontSize: '0.94rem', flex: 1 }}>
                {t.home.pillarCharsDesc}
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold)', fontWeight: 600, fontSize: '0.9rem' }}>
                <span>{t.home.pillarCharsLink}</span>
                <ArrowRight size={15} />
              </div>
            </Link>

            <Link to="/about" className="ve-card feature-card">
              <div className="feature-icon">
                <BookOpen size={22} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.55rem', color: 'var(--gold-bright)' }}>
                {t.home.pillarAboutTitle}
              </h3>
              <p style={{ margin: 0, color: 'var(--parchment-muted)', fontSize: '0.94rem', flex: 1 }}>
                {t.home.pillarAboutDesc}
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gold)', fontWeight: 600, fontSize: '0.9rem' }}>
                <span>{t.home.pillarAboutLink}</span>
                <ArrowRight size={15} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Comics / Manga & Mini-Games Teaser */}
      <section className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <div className="ve-card comics-banner">
            <div>
              <div className="eyebrow" style={{ marginBottom: '0.5rem' }}>{t.home.comicsEyebrow}</div>
              <h2 style={{ margin: '0 0 0.85rem', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', color: 'var(--gold-bright)', lineHeight: 1.2 }}>
                {t.home.comicsTitle}
              </h2>
              <p style={{ margin: '0 0 1.35rem', color: 'var(--parchment-soft)', fontSize: '0.98rem' }}>
                {t.home.comicsDesc}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                <span className="tag-pill gold">{t.home.comicsTag1}</span>
                <span className="tag-pill">{t.home.comicsTag2}</span>
                <span className="tag-pill rose">{t.home.comicsTag3}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', alignItems: 'flex-start' }}>
              <Link to="/about" className="btn-primary" style={{ width: '100%' }}>
                <BookOpen size={17} />
                <span>{t.hero.ctaAbout}</span>
              </Link>
              <Link to="/games" className="btn-secondary" style={{ width: '100%' }}>
                <Gamepad2 size={17} />
                <span>{t.hero.ctaGames}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Official Channels */}
      <section className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <div className="section-header">
            <div className="eyebrow">{t.home.channelsEyebrow}</div>
            <h2 className="section-title">{t.home.channelsTitle}</h2>
            <p className="section-desc">{t.home.channelsDesc}</p>
          </div>

          <div className="channel-grid">
            {OFFICIAL_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-pill"
              >
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--gold-bright)', fontSize: '1rem' }}>
                    {ch.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--parchment-muted)' }}>
                    {ch.handle}
                  </div>
                  <span className="tag-pill" style={{ marginTop: '0.45rem', fontSize: '0.7rem' }}>
                    {ch.badge}
                  </span>
                </div>
                <ExternalLink size={17} style={{ color: 'var(--gold)', flexShrink: 0 }} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
