import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { useMangaLibrary } from '../hooks/useMangaLibrary';

export default function Manga() {
  const { lang, t } = useLanguage();
  const { series } = useMangaLibrary();
  const [genre, setGenre] = useState('all');
  const [status, setStatus] = useState('all');
  const [sortBy, setSortBy] = useState('updated');

  const genreOptions = [
    { key: 'all', label: t.manga.genreAll },
    { key: 'comedy', label: t.manga.genreComedy },
    { key: 'scifi', label: t.manga.genreScifi },
    { key: 'short', label: t.manga.genreShort },
  ];

  const statusOptions = [
    { key: 'all', label: t.manga.statusAll },
    { key: 'ongoing', label: t.manga.statusOngoing },
    { key: 'completed', label: t.manga.statusCompleted },
  ];

  const sortOptions = [
    { key: 'updated', label: t.manga.sortUpdated },
    { key: 'published', label: t.manga.sortPublished },
  ];

  const filteredSeries = useMemo(() => {
    return series
      .filter((s) => {
        if (genre !== 'all' && !s.genres.includes(genre)) return false;
        if (status !== 'all' && s.status !== status) return false;
        return true;
      })
      .sort((a, b) => {
        const key = sortBy === 'updated' ? 'updatedAt' : 'publishedAt';
        return String(b[key] || '').localeCompare(String(a[key] || ''));
      });
  }, [series, genre, status, sortBy]);

  return (
    <section className="section">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{t.manga.eyebrow}</p>
          <h1 className="hero-title" style={{ fontSize: 'var(--fs-2xl)' }}>
            {t.manga.title}
          </h1>
          <p className="t-lead">{t.manga.subtitle}</p>
        </header>

        {/* Tier 1: Compact Editorial Filter & Sort Panel */}
        <div className="ve-card manga-filter-panel">
          <div className="manga-filter-row">
            <span className="manga-filter-label">{t.manga.filterGenre}</span>
            <div className="manga-filter-pills" role="group" aria-label={t.manga.filterGenre}>
              {genreOptions.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  className={`manga-filter-btn${genre === opt.key ? ' active' : ''}`}
                  aria-pressed={genre === opt.key}
                  onClick={() => setGenre(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="manga-filter-row">
            <span className="manga-filter-label">{t.manga.filterStatus}</span>
            <div className="manga-filter-pills" role="group" aria-label={t.manga.filterStatus}>
              {statusOptions.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  className={`manga-filter-btn${status === opt.key ? ' active' : ''}`}
                  aria-pressed={status === opt.key}
                  onClick={() => setStatus(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="manga-sort-bar">
            <div className="manga-sort-tabs" role="group" aria-label={t.manga.sortLabel}>
              <span className="manga-filter-label">{t.manga.sortLabel}</span>
              {sortOptions.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  className={`manga-sort-tab${sortBy === opt.key ? ' active' : ''}`}
                  aria-pressed={sortBy === opt.key}
                  onClick={() => setSortBy(opt.key)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <span className="t-meta">
              {t.manga.seriesCount.replace('{n}', String(filteredSeries.length))}
            </span>
          </div>
        </div>

        {/* Tier 1: 3:4 Tankobon Portrait Bookshelf Grid */}
        {filteredSeries.length === 0 ? (
          <div className="ve-card manga-empty-state">
            <p className="t-lead" style={{ margin: '0 auto', textAlign: 'center' }}>
              {t.manga.emptyCatalog}
            </p>
          </div>
        ) : (
          <ul className="manga-shelf-grid" role="list">
            {filteredSeries.map((s) => {
              const title = s.title[lang] || s.title['zh-TW'];
              const subtitle = s.subtitle[lang] || s.subtitle['zh-TW'];
              const coverSrc =
                s.coverUrl || s.fallbackCover[lang] || s.fallbackCover['zh-TW'] || s.fallbackCover.en;
              const latestNum = s.latestChapter?.shortNum || '01';
              const statusText =
                s.status === 'completed' ? t.manga.statusCompleted : t.manga.statusOngoing;

              return (
                <li key={s.id} className="manga-shelf-item">
                  <Link to={`/manga/${s.id}`} className="ve-card manga-book-card">
                    <div className="manga-book-cover">
                      {coverSrc ? (
                        <img
                          src={coverSrc}
                          alt={title}
                          loading="lazy"
                          className="manga-book-img"
                        />
                      ) : (
                        <div className="lib-art-fallback" aria-hidden="true">
                          {title}
                        </div>
                      )}
                      <span className={`manga-status-ribbon is-${s.status}`}>{statusText}</span>
                      <div className="manga-book-overlay">
                        <span>{t.manga.updatedTo.replace('{n}', latestNum)}</span>
                      </div>
                    </div>

                    <div className="manga-book-meta">
                      <h2 className="manga-book-title">{title}</h2>
                      <p className="manga-book-sub">{subtitle}</p>
                      <p className="t-meta manga-book-date">
                        {t.manga.updatedAt.replace('{date}', s.updatedAt)}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <hr className="fleuron" />

        {/* Parchment Editorial Note */}
        <article className="paper comics-letter">
          <span className="wax-seal comics-seal" aria-hidden="true">
            <span>C.P.</span>
          </span>
          <p className="meta" style={{ marginBottom: '0.5rem' }}>
            {t.manga.noteEyebrow}
          </p>
          <h2 className="letterpress-on-paper" style={{ marginBottom: '0.85rem', paddingRight: '3.5rem' }}>
            {t.manga.noteTitle}
          </h2>
          <p className="dropcap" style={{ marginBottom: 0 }}>
            {t.manga.noteBody}
          </p>
        </article>
      </div>
    </section>
  );
}
