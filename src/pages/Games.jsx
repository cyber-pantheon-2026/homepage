import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ExternalLink, GitBranch, Search } from 'lucide-react';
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
  const [showBeta, setShowBeta] = useState(false);

  const isToolItem = (g) => g.category === 'tool' || (g.tags || []).includes('Tools');
  const genreLabel = (tag) => t.games.genreNames?.[tag] || tag;
  const betaToggleLabel =
    lang === 'en' ? 'Show Beta Games' : lang === 'ja' ? 'ベータ版を表示' : '顯示 Beta 測試中作品';

  const betaTotalCount = useMemo(() => games.filter((g) => Boolean(g.beta)).length, [games]);
  const visibleGames = useMemo(
    () => (showBeta ? games : games.filter((g) => !g.beta)),
    [games, showBeta]
  );

  const categoryCounts = useMemo(() => {
    const toolsCount = visibleGames.filter(isToolItem).length;
    return {
      ALL: visibleGames.length,
      game: visibleGames.length - toolsCount,
      tool: toolsCount,
    };
  }, [visibleGames]);

  const genreCounts = useMemo(() => {
    const m = new Map();
    visibleGames.forEach((g) => (g.tags || []).forEach((tag) => m.set(tag, (m.get(tag) || 0) + 1)));
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [visibleGames]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visibleGames.filter((g) => {
      if (category === 'game' && isToolItem(g)) return false;
      if (category === 'tool' && !isToolItem(g)) return false;
      if (genre !== 'ALL' && !(g.tags || []).includes(genre)) return false;
      if (status !== 'ALL' && g.status !== status) return false;
      if (!q) return true;
      const haystack = [
        g.id,
        g.repo,
        g.engine || '',
        ...(g.platforms || []),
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
  }, [visibleGames, query, category, genre, status, lang]);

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

        {betaTotalCount > 0 && (
          <label className="lib-beta-toggle" htmlFor="toggle-beta-games">
            <input
              id="toggle-beta-games"
              type="checkbox"
              checked={showBeta}
              onChange={(e) => setShowBeta(e.target.checked)}
              data-testid="toggle-beta-games"
            />
            <span className="lib-beta-toggle-text">{betaToggleLabel}</span>
            <span className="lib-count">{betaTotalCount}</span>
          </label>
        )}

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
              count={visibleGames.length}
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
                  s === 'ALL' ? visibleGames.length : visibleGames.filter((g) => g.status === s).length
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
              const isBeta = Boolean(g.beta);
              const betaLabel = lang === 'en' ? 'BETA' : lang === 'ja' ? 'ベータ版' : 'BETA 測試中';
              const thumbPath = g.thumbnail || g.thumb;
              return (
                <li key={g.id} className="lib-card" data-beta={isBeta ? 'true' : undefined}>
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
                    {isBeta && (
                      <span className="beta-ribbon-badge" data-testid={`beta-badge-${g.id}`}>
                        {betaLabel}
                      </span>
                    )}
                    <span className={`wax-seal lib-seal${live ? '' : ' is-draft'}`} aria-hidden="true">
                      <span>{live ? 'live' : 'soon'}</span>
                    </span>
                  </figure>

                  <div className="lib-body">
                    <h2 className="lib-card-title">
                      <Link to={`/games/${g.id}`} className="lib-card-trigger">
                        {title}
                      </Link>
                      {isBeta && <span className="beta-pill">{betaLabel}</span>}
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
    </section>
  );
}
