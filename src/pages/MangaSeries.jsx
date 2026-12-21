import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowDownWideNarrow, ArrowUpNarrowWide, BookOpen, ChevronRight, List } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useMangaLibrary } from '../hooks/useMangaLibrary';

export default function MangaSeries() {
  const { seriesId } = useParams();
  const { lang, t } = useLanguage();
  const { series: allSeries } = useMangaLibrary();
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' (latest first) | 'asc'

  const series = useMemo(
    () => allSeries.find((s) => s.id === seriesId) || allSeries[0] || null,
    [allSeries, seriesId]
  );

  const orderedChapters = useMemo(() => {
    if (!series) return [];
    const list = [...series.chapters];
    return sortOrder === 'desc' ? list.reverse() : list;
  }, [series, sortOrder]);

  if (!series) {
    return (
      <section className="section">
        <div className="container">
          <Link to="/manga" className="btn-secondary">
            {t.manga.backToCatalog}
          </Link>
        </div>
      </section>
    );
  }

  const title = series.title[lang] || series.title['zh-TW'];
  const subtitle = series.subtitle[lang] || series.subtitle['zh-TW'];
  const author = series.author[lang] || series.author['zh-TW'];
  const desc = series.description[lang] || series.description['zh-TW'];
  const coverSrc =
    series.coverUrl ||
    series.fallbackCover[lang] ||
    series.fallbackCover['zh-TW'] ||
    series.fallbackCover.en;
  const firstChapter = series.chapters[0] || null;
  const latestChapter = series.latestChapter || firstChapter;
  const latestNum = latestChapter?.shortNum || '01';
  const statusText =
    series.status === 'completed' ? t.manga.statusCompleted : t.manga.statusOngoing;

  const genreLabelMap = {
    comedy: t.manga.genreComedy,
    scifi: t.manga.genreScifi,
    short: t.manga.genreShort,
  };

  return (
    <section className="section">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="manga-breadcrumb" aria-label="Breadcrumb">
          <Link to="/manga" className="ink-link">
            {t.manga.breadcrumbRoot}
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{title}</span>
        </nav>

        {/* Tier 2: Series Hero Card */}
        <article className="ve-card manga-series-hero">
          <div className="manga-series-cover-col">
            <div className="manga-book-cover is-detail">
              {coverSrc ? (
                <img src={coverSrc} alt={title} className="manga-book-img" />
              ) : (
                <div className="lib-art-fallback" aria-hidden="true">
                  {title}
                </div>
              )}
              <span className={`manga-status-ribbon is-${series.status}`}>{statusText}</span>
              <div className="manga-book-overlay">
                <span>{t.manga.updatedTo.replace('{n}', latestNum)}</span>
              </div>
            </div>
          </div>

          <div className="manga-series-info-col">
            <p className="eyebrow">{t.manga.eyebrow}</p>
            <h1 className="manga-series-title">{title}</h1>
            {subtitle && <p className="manga-series-subtitle">{subtitle}</p>}

            <dl className="manga-meta-grid">
              <div>
                <dt>{t.manga.metaYear}</dt>
                <dd>{series.year}</dd>
              </div>
              <div>
                <dt>{t.manga.metaAuthor}</dt>
                <dd>{author}</dd>
              </div>
              <div>
                <dt>{t.manga.metaGenre}</dt>
                <dd className="manga-meta-tags">
                  {series.genres.map((g) => (
                    <span key={g} className="tag-pill brass">
                      {genreLabelMap[g] || g}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>{t.manga.metaStatus}</dt>
                <dd>{t.manga.statusSummary.replace('{n}', latestNum)}</dd>
              </div>
            </dl>

            <p className="manga-series-desc">{desc}</p>

            <div className="hero-cta-row manga-series-actions">
              {firstChapter && (
                <Link
                  to={`/manga/${series.id}/${firstChapter.id}`}
                  className="btn-primary"
                >
                  <BookOpen size={15} aria-hidden="true" />
                  <span>
                    {t.manga.startReading} ({t.manga.chapterLabel.replace('{n}', firstChapter.shortNum)})
                  </span>
                </Link>
              )}

              {latestChapter && latestChapter.id !== firstChapter?.id && (
                <Link
                  to={`/manga/${series.id}/${latestChapter.id}`}
                  className="btn-secondary"
                >
                  <span>
                    {t.manga.readLatest} ({t.manga.chapterLabel.replace('{n}', latestChapter.shortNum)})
                  </span>
                </Link>
              )}

              <a href="#chapters" className="btn-secondary">
                <List size={15} aria-hidden="true" />
                <span>{t.manga.jumpToChapters}</span>
              </a>
            </div>
          </div>
        </article>

        {/* Tier 2: Chapter Collection Grid + Recent Updates */}
        <div id="chapters" className="manga-series-lower">
          <div className="ve-card manga-chapters-panel">
            <div className="manga-chapters-head">
              <div>
                <h2 className="section-title" style={{ fontSize: 'var(--fs-xl)', marginBottom: '0.2rem' }}>
                  {t.manga.chaptersHeading}
                </h2>
                <p className="t-meta" style={{ margin: 0 }}>
                  {t.manga.statusSummary.replace('{n}', latestNum)} · {series.updatedAt}
                </p>
              </div>

              <button
                type="button"
                className="btn-secondary manga-order-btn"
                onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
              >
                {sortOrder === 'desc' ? (
                  <ArrowDownWideNarrow size={14} aria-hidden="true" />
                ) : (
                  <ArrowUpNarrowWide size={14} aria-hidden="true" />
                )}
                <span>{sortOrder === 'desc' ? t.manga.sortDesc : t.manga.sortAsc}</span>
              </button>
            </div>

            <ul className="manga-chapter-grid" role="list">
              {orderedChapters.map((ch) => {
                const chTitle = ch.title[lang] || ch.title['zh-TW'];
                const slideCount = ch.mobilePages?.length || ch.pages?.length || 1;
                return (
                  <li key={ch.id}>
                    <Link
                      to={`/manga/${series.id}/${ch.id}`}
                      className="manga-chapter-tile"
                    >
                      <div className="manga-chapter-tile-top">
                        <span className="manga-chapter-num">
                          {t.manga.chapterLabel.replace('{n}', ch.shortNum)}
                        </span>
                        <span className="t-meta">{slideCount}p</span>
                      </div>
                      <span className="manga-chapter-name">{chTitle}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="ve-card manga-updates-aside" aria-label={t.manga.recentUpdates}>
            <h3 className="t-card-title" style={{ fontSize: 'var(--fs-lg)', marginBottom: '0.9rem' }}>
              {t.manga.recentUpdates}
            </h3>
            <ul className="manga-updates-list" role="list">
              {[...series.chapters].reverse().map((ch) => (
                <li key={ch.id} className="manga-update-item">
                  <Link to={`/manga/${series.id}/${ch.id}`} className="manga-update-link">
                    <span className="manga-update-title">
                      {t.manga.chapterLabel.replace('{n}', ch.shortNum)} · {ch.title[lang] || ch.title['zh-TW']}
                    </span>
                    <span className="t-meta">{ch.published}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
