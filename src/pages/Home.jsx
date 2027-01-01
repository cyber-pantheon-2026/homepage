import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import gamesManifest from '../../games.json';
import { useLanguage } from '../i18n/LanguageContext';
import { OFFICIAL_CHANNELS } from '../i18n/translations';
import { CHARACTERS } from '../data/characters';
import { PLUGINS } from '../data/plugins';

const FEATURED_CAST_IDS = ['gemini', 'claude', 'chatgpt', 'deepseek'];
const FEATURED_GAME_ID = 'pantheon-survivors';
const FEATURED_GAME_ART = 'images/games/pantheon-survivors-keyart.webp';

/** Per-heroine aura tint for the luxury waist-up cast cards */
const CAST_AURA = {
  gemini: '#a78bfa',
  claude: '#ea580c',
  chatgpt: '#e2e8f0',
  deepseek: '#3b82f6',
};

export default function Home() {
  const { lang, t } = useLanguage();
  const base = import.meta.env.BASE_URL;
  const featuredCast = FEATURED_CAST_IDS.map((id) => CHARACTERS.find((c) => c.id === id)).filter(Boolean);
  // Homepage strictly excludes every BETA title (BETA games live only in /games)
  const nonBetaLive = (gamesManifest.games || []).filter((g) => !g.beta && g.status === 'live');
  const featuredGame = nonBetaLive.find((g) => g.id === FEATURED_GAME_ID) || nonBetaLive[0];
  const isSurvivorsFeatured = featuredGame?.id === FEATURED_GAME_ID;

  const chapters = [
    {
      num: 'I.',
      to: '/games',
      title: t.home.pillarGamesTitle,
      desc: t.home.pillarGamesDesc,
    },
    {
      num: 'II.',
      to: '/manga',
      title: t.home.pillarMangaTitle,
      desc: t.home.pillarMangaDesc,
    },
    {
      num: 'III.',
      to: '/plugins',
      title: t.home.pillarPluginsTitle,
      desc: t.home.pillarPluginsDesc,
    },
    {
      num: 'IV.',
      to: '/characters',
      title: t.home.pillarCharsTitle,
      desc: t.home.pillarCharsDesc,
    },
    {
      num: 'V.',
      to: '/about',
      title: t.home.pillarAboutTitle,
      desc: t.home.pillarAboutDesc,
    },
  ];

  return (
    <div>
      {/* Asymmetric Editorial Hero */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">{t.hero.eyebrow}</p>
              <h1 className="hero-title">
                {t.hero.titleLead}
                <em className="display-em">{t.hero.titleEm}</em>
                {t.hero.titleTail}
              </h1>
              <p className="hero-subtitle">{t.hero.subtitle}</p>

              <div className="hero-cta-row">
                <Link to="/games" className="btn-primary">
                  {t.hero.ctaGames}
                </Link>
                <Link to="/characters" className="btn-secondary">
                  {t.hero.ctaCharacters}
                </Link>
                <Link to="/about" className="btn-secondary">
                  {t.hero.ctaAbout}
                </Link>
              </div>
            </div>

            <div className="hero-figure-wrap">
              <p className="tategaki" lang="zh-Hant" aria-hidden="true">
                星界萬神殿・製作委員會 <span className="tcy">2026</span>
              </p>
              <figure className="hero-figure">
                <div className="hero-photo-frame">
                  <img
                    src={`${base}images/branding/hero_cover.webp`}
                    alt="Cyber Pantheon Night Palace — 7-Character Cast"
                    width="1600"
                    height="900"
                  />
                </div>
                <figcaption className="t-meta hero-figcaption">{t.hero.figCaption}</figcaption>
              </figure>
            </div>
          </div>

          {/* Dramatis Personae — Luxury 4:5 Waist-Up Cast Cards */}
          <div className="dramatis-wrap">
            <p className="eyebrow">{t.hero.castTitle}</p>
            <div className="cast-card-grid" data-testid="home-cast-grid">
              {featuredCast.map((char, idx) => {
                const name = char.name[lang] || char.name['zh-TW'];
                return (
                  <Link
                    key={char.id}
                    to={`/characters/${char.id}`}
                    className={`cast-card cast-card--${char.id}`}
                    style={{ '--cast-aura': CAST_AURA[char.id] || '#dcbd7e' }}
                    data-testid={`home-cast-${char.id}`}
                  >
                    <span className="cast-card-index" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="cast-card-aura" aria-hidden="true" />
                    <img
                      src={`${base}images/cast_waistup_${char.id}.webp`}
                      alt={name}
                      className="cast-card-portrait"
                      loading="lazy"
                      width="1024"
                      height="1280"
                    />
                    <span className="cast-card-footer">
                      <span className="cast-card-name">{name}</span>
                      <span className="cast-card-role">{char.faction[lang] || char.faction['zh-TW']}</span>
                      <span className="cast-card-cta">{t.home.castCta} →</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Live Game Spotlight */}
      {featuredGame && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">{t.home.featuredEyebrow}</p>
              <h2 className="section-title">{t.home.featuredTitle}</h2>
            </div>

            <div className="ve-card featured-game">
              <figure className="featured-game-art">
                <img
                  src={`${base}${isSurvivorsFeatured ? FEATURED_GAME_ART : featuredGame.thumbnail || featuredGame.thumb}`}
                  alt={isSurvivorsFeatured ? t.home.featuredGameTitle : ''}
                  data-testid="home-featured-art"
                  loading="lazy"
                  width="1600"
                  height="900"
                />
                <span className="wax-seal lib-seal" aria-hidden="true">
                  <span>live</span>
                </span>
              </figure>

              <div>
                <p className="t-meta" style={{ margin: '0 0 0.4rem' }}>
                  {isSurvivorsFeatured
                    ? t.home.featuredGameGenre
                    : (featuredGame.tags || [])
                        .map((tag) => t.games.genreNames?.[tag] || tag)
                        .join(' · ')}
                </p>
                <h3 className="t-card-title" style={{ marginBottom: '0.75rem' }} data-testid="home-featured-title">
                  {isSurvivorsFeatured
                    ? t.home.featuredGameTitle
                    : featuredGame.title[lang] || featuredGame.title['zh-TW']}
                </h3>
                <p className="t-lead" style={{ fontSize: 'var(--fs-md)', marginBottom: '1.35rem' }}>
                  {isSurvivorsFeatured
                    ? t.home.featuredGameDesc
                    : featuredGame.description[lang] || featuredGame.description['zh-TW']}
                </p>
                <div className="hero-cta-row">
                  <a
                    href={featuredGame.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <span>{t.games.playInBrowser}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <Link to="/games" className="btn-secondary">
                    {t.hero.ctaGames}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Published IDE Plugins Highlight */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{t.home.pluginsEyebrow}</p>
            <h2 className="section-title">{t.home.pluginsTitle}</h2>
            <p className="t-lead">{t.home.pluginsDesc}</p>
          </div>

          <div className="home-plugins-grid">
            {PLUGINS.map((plugin) => {
              const name = plugin.name[lang] || plugin.name['zh-TW'];
              return (
                <article key={plugin.id} className="ve-card home-plugin-card">
                  <figure className="home-plugin-art">
                    <img
                      src={`${base}${plugin.preview}`}
                      alt={name}
                      loading="lazy"
                    />
                    <span className="wax-seal lib-seal" aria-hidden="true">
                      <span>{plugin.sealText}</span>
                    </span>
                  </figure>
                  <div className="home-plugin-body">
                    <p className="t-meta" style={{ margin: '0 0 0.25rem' }}>
                      {plugin.version} · {plugin.platform}
                    </p>
                    <h3 className="t-card-title" style={{ marginBottom: '0.45rem' }}>
                      {name}
                    </h3>
                    <p style={{ margin: '0 0 1.1rem', color: 'var(--text-2)', fontSize: 'var(--fs-sm)', flex: 1 }}>
                      {plugin.tagline[lang] || plugin.tagline['zh-TW']}
                    </p>
                    <div className="hero-cta-row">
                      <a
                        href={plugin.links.openVsx || plugin.links.chromeWebStore || plugin.links.release}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary lib-play-btn"
                      >
                        <span>
                          {plugin.links.openVsx
                            ? t.plugins.openVsx
                            : plugin.links.chromeWebStore
                              ? t.plugins.chromeWebStore
                              : t.plugins.downloadRelease}
                        </span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                      <Link to="/plugins" className="btn-secondary lib-play-btn">
                        {t.home.pluginsViewAll}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Table of Contents Pillars */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{t.home.pillarsEyebrow}</p>
            <h2 className="section-title">{t.home.pillarsTitle}</h2>
            <p className="t-lead">{t.home.pillarsDesc}</p>
          </div>

          <ul className="toc-list">
            {chapters.map((ch) => (
              <li key={ch.to}>
                <Link to={ch.to} className="toc-row">
                  <span className="toc-num" aria-hidden="true">
                    {ch.num}
                  </span>
                  <span className="toc-body">
                    <span className="toc-title-line">
                      <span className="toc-title">{ch.title}</span>
                      <span className="toc-leader" aria-hidden="true" />
                    </span>
                    <span className="toc-desc">{ch.desc}</span>
                  </span>
                  <span className="toc-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <hr className="fleuron" />

      {/* Comics / Manga Parchment Letter */}
      <section className="section" style={{ paddingTop: 'var(--sp-4)' }}>
        <div className="container">
          <article className="paper comics-letter">
            <span className="wax-seal comics-seal" aria-hidden="true">
              <span>C.P.</span>
            </span>
            <p className="meta" style={{ marginBottom: '0.6rem' }}>
              {t.home.comicsEyebrow}
            </p>
            <h2 className="letterpress-on-paper" style={{ marginBottom: '1rem', paddingRight: '3.5rem' }}>
              {t.home.comicsTitle}
            </h2>
            <p className="dropcap">{t.home.comicsDesc}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '1.25rem 0 1.4rem' }}>
              <span className="tag-pill">{t.home.comicsTag1}</span>
              <span className="tag-pill">{t.home.comicsTag2}</span>
              <span className="tag-pill">{t.home.comicsTag3}</span>
            </div>
            <div className="hero-cta-row" style={{ alignItems: 'center' }}>
              <Link to="/manga" className="btn-primary">
                {t.home.comicsOpenManga}
              </Link>
              <Link to="/about" className="ink-link">
                {t.home.comicsReadMore} →
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Official Channels Ledger Table */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{t.home.channelsEyebrow}</p>
            <h2 className="section-title">{t.home.channelsTitle}</h2>
            <p className="t-lead">{t.home.channelsDesc}</p>
          </div>

          <div className="ledger-table" role="list">
            {OFFICIAL_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ledger-row"
                role="listitem"
              >
                <span className="ledger-platform">{ch.name}</span>
                <span className="ledger-handle">{ch.handle}</span>
                <span className="ledger-badge">{ch.badge}</span>
                <span className="ledger-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
