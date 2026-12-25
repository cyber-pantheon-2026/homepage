import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ExternalLink, GitBranch, Search, X } from 'lucide-react';
import gamesManifest from '../../games.json';
import { useLanguage } from '../i18n/LanguageContext';

export default function Games() {
  const { lang, t } = useLanguage();
  const base = import.meta.env.BASE_URL;
  const games = gamesManifest.games || [];

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('ALL');
  const [genre, setGenre] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [selectedGame, setSelectedGame] = useState(null);
  const dialogRef = useRef(null);

  const isToolItem = (g) => g.category === 'tool' || (g.tags || []).includes('Tools');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedGame && !dialog.open) {
      dialog.showModal();
    } else if (!selectedGame && dialog.open) {
      dialog.close();
    }
  }, [selectedGame]);

  const genreLabel = (tag) => t.games.genreNames?.[tag] || tag;

  const categoryCounts = useMemo(() => {
    const toolsCount = games.filter(isToolItem).length;
    return {
      ALL: games.length,
      game: games.length - toolsCount,
      tool: toolsCount,
    };
  }, [games]);

  const genreCounts = useMemo(() => {
    const m = new Map();
    games.forEach((g) => (g.tags || []).forEach((tag) => m.set(tag, (m.get(tag) || 0) + 1)));
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [games]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return games.filter((g) => {
      if (category === 'game' && isToolItem(g)) return false;
      if (category === 'tool' && !isToolItem(g)) return false;
      if (genre !== 'ALL' && !(g.tags || []).includes(genre)) return false;
      if (status !== 'ALL' && g.status !== status) return false;
      if (!q) return true;
      const haystack = [
        g.id,
        g.repo,
        g.title?.['zh-TW'],
        g.title?.en,
        g.title?.ja,
        g.description?.['zh-TW'],
        g.description?.en,
        g.description?.ja,
        ...(g.tags || []),
        ...(g.tags || []).map((tag) => genreLabel(tag)),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [games, query, category, genre, status, lang]);

  const FilterBtn = ({ active, onClick, label, count }) => (
    <li>
      <button type="button" className="lib-filter" aria-pressed={active} onClick={onClick}>
        <span>{label}</span>
        <span className="lib-count">{count}</span>
      </button>
    </li>
  );

  return (
    <section className="library container">
      {/* Steam Library-style Left Sidebar */}
      <aside className="lib-sidebar" aria-label={t.games.libraryLabel}>
        <label className="lib-search" htmlFor="games-search">
          <Search size={15} aria-hidden="true" />
          <input
            id="games-search"
            name="games-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.games.searchPlaceholder}
            aria-label={t.games.searchPlaceholder}
          />
        </label>

        <details className="lib-group" open>
          <summary>
            <span>{t.games.categories}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <ul role="list">
            <FilterBtn
              active={category === 'ALL'}
              onClick={() => setCategory('ALL')}
              label={t.games.allTags}
              count={categoryCounts.ALL}
            />
            <FilterBtn
              active={category === 'game'}
              onClick={() => setCategory('game')}
              label={t.games.categoryGames}
              count={categoryCounts.game}
            />
            <FilterBtn
              active={category === 'tool'}
              onClick={() => setCategory('tool')}
              label={t.games.categoryTools}
              count={categoryCounts.tool}
            />
          </ul>
        </details>

        <details className="lib-group" open>
          <summary>
            <span>{t.games.genres}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <ul role="list">
            <FilterBtn
              active={genre === 'ALL'}
              onClick={() => setGenre('ALL')}
              label={t.games.allTags}
              count={games.length}
            />
            {genreCounts.map(([tag, n]) => (
              <FilterBtn
                key={tag}
                active={genre === tag}
                onClick={() => setGenre(tag)}
                label={genreLabel(tag)}
                count={n}
              />
            ))}
          </ul>
        </details>

        <details className="lib-group" open>
          <summary>
            <span>{t.games.status}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <ul role="list">
            {['ALL', 'live', 'upcoming'].map((s) => (
              <FilterBtn
                key={s}
                active={status === s}
                onClick={() => setStatus(s)}
                label={
                  s === 'ALL'
                    ? t.games.allTags
                    : s === 'live'
                      ? t.games.statusLive
                      : t.games.statusUpcoming
                }
                count={
                  s === 'ALL' ? games.length : games.filter((g) => g.status === s).length
                }
              />
            ))}
          </ul>
        </details>
      </aside>

      {/* Main Shelf */}
      <div className="lib-main">
        <header className="lib-head">
          <p className="eyebrow">{t.games.eyebrow}</p>
          <h1 className="lib-title">{t.games.title}</h1>
          <p className="lib-meta" aria-live="polite">
            {t.games.resultCount.replace('{n}', String(filtered.length))} · {t.games.subtitle}
          </p>
        </header>

        {filtered.length === 0 ? (
          <p className="lib-empty">
            {category === 'tool' && !query.trim() && genre === 'ALL' && status === 'ALL'
              ? t.games.toolsEmpty
              : t.games.empty}
          </p>
        ) : (
          <ul className="lib-grid" role="list">
            {filtered.map((g) => {
              const title = g.title[lang] || g.title['zh-TW'];
              const live = g.status === 'live';
              const thumbPath = g.thumbnail || g.thumb;
              return (
                <li key={g.id} className="lib-card">
                  <figure className="lib-art">
                    {thumbPath ? (
                      <img
                        src={`${base}${thumbPath}`}
                        alt=""
                        loading="lazy"
                        width="1600"
                        height="900"
                      />
                    ) : (
                      <div className="lib-art-fallback" aria-hidden="true">
                        {title}
                      </div>
                    )}
                    <span className={`wax-seal lib-seal${live ? '' : ' is-draft'}`} aria-hidden="true">
                      <span>{live ? 'live' : 'soon'}</span>
                    </span>
                  </figure>

                  <div className="lib-body">
                    <h2 className="lib-card-title">
                      <button
                        type="button"
                        className="lib-card-trigger"
                        onClick={() => setSelectedGame(g)}
                      >
                        {title}
                      </button>
                    </h2>

                    <p className="lib-genres">
                      {(g.tags || []).map((tag) => genreLabel(tag)).join(' · ')}
                    </p>

                    <p className="lib-desc">{g.description[lang] || g.description['zh-TW']}</p>

                    <div className="lib-actions">
                      <a
                        href={g.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary lib-play-btn"
                      >
                        <span>{isToolItem(g) ? t.games.launchTool : t.games.playInBrowser}</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>

                      <a
                        className="lib-src"
                        href={`https://github.com/${gamesManifest.org}/${g.repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.games.viewSource}: ${title}`}
                        title={t.games.viewSource}
                      >
                        <GitBranch size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Parchment Companion Note for Comics / Manga */}
        <article className="paper lib-comics-note">
          <p className="meta" style={{ marginBottom: '0.4rem' }}>
            {t.home.comicsEyebrow}
          </p>
          <h2 className="letterpress-on-paper" style={{ fontSize: 'var(--fs-xl)', marginBottom: '0.6rem' }}>
            {t.games.comicsBannerTitle}
          </h2>
          <p style={{ marginBottom: 0 }}>{t.games.comicsBannerDesc}</p>
        </article>
      </div>

      {/* Native <dialog> Parchment Dossier Modal */}
      <dialog
        ref={dialogRef}
        className="dossier-dialog"
        aria-labelledby="game-dossier-title"
        onClose={() => setSelectedGame(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedGame(null);
        }}
      >
        {selectedGame && (
          <div className="paper dossier-frame">
            <div className="dossier-topbar">
              <span className="meta">
                {selectedGame.status === 'live' ? t.games.statusLive : t.games.statusUpcoming} ·{' '}
                {(selectedGame.tags || []).map((tag) => genreLabel(tag)).join(' · ')}
              </span>
              <button
                type="button"
                className="dossier-close-inline"
                onClick={() => setSelectedGame(null)}
                aria-label={t.games.closeModal}
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            <div className="dossier-scroll">
              {(selectedGame.thumbnail || selectedGame.thumb) && (
                <img
                  src={`${base}${selectedGame.thumbnail || selectedGame.thumb}`}
                  alt=""
                  className="dossier-game-thumb"
                />
              )}

              <h2
                id="game-dossier-title"
                className="letterpress-on-paper"
                style={{ marginBottom: '0.9rem' }}
              >
                {selectedGame.title[lang] || selectedGame.title['zh-TW']}
              </h2>

              <p className="dropcap">
                {selectedGame.longDescription?.[lang] ||
                  selectedGame.description[lang] ||
                  selectedGame.description['zh-TW']}
              </p>

              <div className="meta dossier-aliases" style={{ margin: '1.25rem 0 1.4rem', display: 'grid', gap: '0.35rem' }}>
                <div>
                  <strong>{t.games.repoLabel}: </strong>
                  https://github.com/{gamesManifest.org}/{selectedGame.repo}
                </div>
                <div>
                  <strong>{t.games.urlLabel}: </strong>
                  {selectedGame.url}
                </div>
              </div>

              <div className="hero-cta-row">
                <a
                  href={selectedGame.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>{t.games.openGame}</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <a
                  href={`https://github.com/${gamesManifest.org}/${selectedGame.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <GitBranch size={15} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
