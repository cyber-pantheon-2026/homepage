import React, { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Gamepad2, GitBranch, Search, Sparkles, X } from 'lucide-react';
import gamesManifest from '../../games.json';
import { useLanguage } from '../i18n/LanguageContext';

export default function Games() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('ALL');
  const [selectedGame, setSelectedGame] = useState(null);

  const games = gamesManifest.games || [];

  const allTags = useMemo(() => {
    const set = new Set();
    games.forEach((g) => (g.tags || []).forEach((tag) => set.add(tag)));
    return ['ALL', ...Array.from(set)];
  }, [games]);

  const filteredGames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return games.filter((g) => {
      if (activeTag !== 'ALL' && !(g.tags || []).includes(activeTag)) return false;
      if (!q) return true;
      const haystack = [
        g.id,
        g.repo,
        g.title['zh-TW'],
        g.title.en,
        g.title.ja,
        g.description['zh-TW'],
        g.description.en,
        g.description.ja,
        ...(g.tags || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [games, query, activeTag]);

  return (
    <section className="section" style={{ paddingTop: '2.2rem' }}>
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">{t.games.eyebrow}</div>
          <h1 className="section-title">{t.games.title}</h1>
          <p className="section-desc">{t.games.subtitle}</p>
        </div>

        {/* Search & Tag Filter */}
        <div className="toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              id="games-search"
              name="games-search"
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.games.searchPlaceholder}
              aria-label={t.games.searchPlaceholder}
            />
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Game Tag Filters">
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={activeTag === tag}
                className={`filter-tab${activeTag === tag ? ' active' : ''}`}
                onClick={() => setActiveTag(tag)}
              >
                {tag === 'ALL' ? t.games.allTags : tag}
              </button>
            ))}
          </div>
        </div>

        {/* Games Grid */}
        {filteredGames.length === 0 ? (
          <div className="ve-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--parchment-muted)' }}>
            {t.games.empty}
          </div>
        ) : (
          <div className="games-grid">
            {filteredGames.map((game, idx) => {
              const isLive = game.status === 'live';
              const bannerGradients = [
                'linear-gradient(135deg, rgba(109,40,217,0.48), rgba(223,192,123,0.22))',
                'linear-gradient(135deg, rgba(79,172,254,0.34), rgba(139,92,246,0.45))',
                'linear-gradient(135deg, rgba(243,184,208,0.28), rgba(49,28,92,0.75))',
                'linear-gradient(135deg, rgba(223,192,123,0.32), rgba(28,18,54,0.8))',
              ];
              return (
                <article
                  key={game.id}
                  className="ve-card game-card"
                  onClick={() => setSelectedGame(game)}
                >
                  <div
                    className="game-card-banner"
                    style={{ background: bannerGradients[idx % bannerGradients.length] }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <span className={`tag-pill ${isLive ? 'gold' : 'rose'}`}>
                        <Sparkles size={12} />
                        {isLive ? t.games.statusLive : t.games.statusUpcoming}
                      </span>
                      <Gamepad2 size={22} style={{ color: 'var(--gold-bright)', opacity: 0.85 }} />
                    </div>

                    <div>
                      <div style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: 'var(--parchment-muted)', textTransform: 'uppercase' }}>
                        {gamesManifest.org}/{game.repo}
                      </div>
                      <h2 style={{ margin: '0.2rem 0 0', fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--parchment)', lineHeight: 1.2 }}>
                        {game.title[lang] || game.title['zh-TW']}
                      </h2>
                    </div>
                  </div>

                  <div className="game-card-body">
                    <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--parchment-muted)', lineHeight: 1.65 }}>
                      {game.description[lang] || game.description['zh-TW']}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {(game.tags || []).map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="game-card-footer">
                      <button
                        type="button"
                        className="btn-secondary"
                        style={{ padding: '0.48rem 0.95rem', fontSize: '0.82rem' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedGame(game);
                        }}
                      >
                        {t.games.detailsBtn}
                      </button>

                      <a
                        href={game.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{ padding: '0.5rem 1.05rem', fontSize: '0.82rem' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{isLive ? t.games.openGame : t.games.upcomingBtn}</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Comics / Manga Companion Banner */}
        <div className="ve-card" style={{ marginTop: '2.8rem', padding: '1.8rem 2rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.2rem' }}>
          <div style={{ maxWidth: '720px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-bright)', fontWeight: 700, marginBottom: '0.4rem' }}>
              <BookOpen size={18} />
              <span>{t.games.comicsBannerTitle}</span>
            </div>
            <p style={{ margin: 0, color: 'var(--parchment-muted)', fontSize: '0.93rem' }}>
              {t.games.comicsBannerDesc}
            </p>
          </div>
          <span className="tag-pill gold">{t.home.comicsTag2}</span>
        </div>
      </div>

      {/* Detailed Popup Modal */}
      {selectedGame && (
        <div className="modal-backdrop" onClick={() => setSelectedGame(null)} role="dialog" aria-modal="true">
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ padding: '1.85rem', position: 'relative' }}>
              <button
                type="button"
                onClick={() => setSelectedGame(null)}
                aria-label={t.games.closeModal}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: '1px solid var(--border-filigree)',
                  background: 'rgba(255,255,255,0.06)',
                  color: 'var(--gold-bright)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} />
              </button>

              <span className={`tag-pill ${selectedGame.status === 'live' ? 'gold' : 'rose'}`} style={{ marginBottom: '0.75rem' }}>
                <Sparkles size={12} />
                {selectedGame.status === 'live' ? t.games.statusLive : t.games.statusUpcoming}
              </span>

              <h2 style={{ margin: '0 0 0.75rem', fontFamily: 'var(--font-display)', fontSize: '2.1rem', color: 'var(--gold-bright)', lineHeight: 1.2 }}>
                {selectedGame.title[lang] || selectedGame.title['zh-TW']}
              </h2>

              <p style={{ margin: '0 0 1.25rem', color: 'var(--parchment-soft)', fontSize: '0.98rem', lineHeight: 1.75 }}>
                {selectedGame.longDescription?.[lang] || selectedGame.description[lang] || selectedGame.description['zh-TW']}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.4rem' }}>
                {(selectedGame.tags || []).map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>

              <div
                style={{
                  padding: '1rem 1.2rem',
                  borderRadius: '14px',
                  background: 'rgba(12, 8, 24, 0.7)',
                  border: '1px solid var(--border-filigree)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                  fontSize: '0.86rem',
                  marginBottom: '1.5rem',
                }}
              >
                <div>
                  <strong style={{ color: 'var(--gold)' }}>{t.games.repoLabel}: </strong>
                  <span style={{ color: 'var(--parchment-muted)' }}>
                    https://github.com/{gamesManifest.org}/{selectedGame.repo}
                  </span>
                </div>
                <div>
                  <strong style={{ color: 'var(--gold)' }}>{t.games.urlLabel}: </strong>
                  <span style={{ color: 'var(--parchment-muted)' }}>{selectedGame.url}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', justifyContent: 'flex-end' }}>
                <a
                  href={`https://github.com/${gamesManifest.org}/${selectedGame.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <GitBranch size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={selectedGame.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>{selectedGame.status === 'live' ? t.games.openGame : t.games.upcomingBtn}</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
