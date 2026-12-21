import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Image,
  Layers,
  Lightbulb,
  List,
  ScrollText,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SUPPORTED_LANGS } from '../i18n/translations';
import { useMangaLibrary } from '../hooks/useMangaLibrary';

const SOCIAL_LABELS = {
  x: 'X',
  tumblr: 'Tumblr',
  youtube: 'YouTube',
  youtube_post: 'YouTube',
  bilibili: 'BiliBili',
  bilibili_post: 'BiliBili',
  tiktok: 'TikTok',
  tiktok_post: 'TikTok',
};

export default function MangaReader() {
  const { seriesId, chapterId } = useParams();
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const { series: allSeries } = useMangaLibrary();

  const [readerLang, setReaderLang] = useState(lang);
  const [readMode, setReadMode] = useState('flip'); // 'flip' | 'strip'
  const [edition, setEdition] = useState('slides'); // 'slides' (5p large font) | 'poster' (1p full)
  const [pageIdx, setPageIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [lightsOff, setLightsOff] = useState(false);

  const touchStartRef = useRef(null);
  const stripImgRefs = useRef([]);

  const series = useMemo(
    () => allSeries.find((s) => s.id === seriesId) || allSeries[0] || null,
    [allSeries, seriesId]
  );

  const chapterIndex = useMemo(() => {
    if (!series) return -1;
    const idx = series.chapters.findIndex(
      (c) => c.id === chapterId || c.number === chapterId || c.shortNum === chapterId
    );
    return idx >= 0 ? idx : 0;
  }, [series, chapterId]);

  const chapter = series && chapterIndex >= 0 ? series.chapters[chapterIndex] : null;
  const prevChapter = series && chapterIndex > 0 ? series.chapters[chapterIndex - 1] : null;
  const nextChapter =
    series && chapterIndex >= 0 && chapterIndex < series.chapters.length - 1
      ? series.chapters[chapterIndex + 1]
      : null;

  // Sync reader language when global language changes
  useEffect(() => {
    setReaderLang(lang);
  }, [lang]);

  // Reset page index & zoom when switching chapters
  useEffect(() => {
    setPageIdx(0);
    setIsZoomed(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [seriesId, chapterId]);

  const hasSlides = Boolean(chapter?.mobilePages?.length > 0);
  const hasPoster = Boolean(chapter?.pages?.length > 0);
  const activeEdition = edition === 'slides' && hasSlides ? 'slides' : hasPoster ? 'poster' : 'slides';

  const activePages = useMemo(() => {
    if (!chapter) return [];
    if (activeEdition === 'slides' && chapter.mobilePages?.length > 0) {
      return chapter.mobilePages;
    }
    return chapter.pages || [];
  }, [chapter, activeEdition]);

  const totalPages = activePages.length;
  const safePageIdx = Math.min(pageIdx, Math.max(0, totalPages - 1));
  const currentPageObj = activePages[safePageIdx] || null;
  const currentPageSrc = currentPageObj
    ? currentPageObj[readerLang] || currentPageObj['zh-TW'] || currentPageObj.en
    : '';

  const goPage = (nextIdx) => {
    if (nextIdx < 0 || nextIdx >= totalPages) return;
    setPageIdx(nextIdx);
    setIsZoomed(false);
    if (readMode === 'strip') {
      const target = stripImgRefs.current[nextIdx];
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Keyboard navigation in flip mode
  useEffect(() => {
    if (readMode !== 'flip' || totalPages <= 1) return undefined;
    const onKeyDown = (e) => {
      if (e.target && ['SELECT', 'INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') {
        if (safePageIdx < totalPages - 1) {
          goPage(safePageIdx + 1);
        } else if (nextChapter && series) {
          navigate(`/manga/${series.id}/${nextChapter.id}`);
        }
      } else if (e.key === 'ArrowLeft') {
        if (safePageIdx > 0) {
          goPage(safePageIdx - 1);
        } else if (prevChapter && series) {
          navigate(`/manga/${series.id}/${prevChapter.id}`);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readMode, safePageIdx, totalPages, nextChapter, prevChapter, series, navigate]);

  const handleTouchStart = (e) => {
    if (readMode !== 'flip' || isZoomed || totalPages <= 1 || e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || readMode !== 'flip' || isZoomed || totalPages <= 1) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0 && safePageIdx < totalPages - 1) goPage(safePageIdx + 1);
      else if (dx > 0 && safePageIdx > 0) goPage(safePageIdx - 1);
    }
  };

  const handleImageClick = (e) => {
    if (readMode !== 'flip' || totalPages <= 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    if (relX < 0.35 && safePageIdx > 0) {
      goPage(safePageIdx - 1);
    } else if (relX > 0.65 && safePageIdx < totalPages - 1) {
      goPage(safePageIdx + 1);
    }
  };

  const activeSocialLinks = useMemo(() => {
    if (!chapter?.social) return [];
    const seen = new Set();
    return Object.entries(chapter.social)
      .filter(([, url]) => typeof url === 'string' && /^https?:\/\//i.test(url))
      .map(([key, url]) => ({ key, label: SOCIAL_LABELS[key] || key, url }))
      .filter((item) => {
        const dedupeKey = `${item.label}:${item.url}`;
        if (seen.has(dedupeKey)) return false;
        seen.add(dedupeKey);
        return true;
      });
  }, [chapter]);

  if (!series || !chapter) {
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

  const seriesTitle = series.title[lang] || series.title['zh-TW'];
  const chTitle = chapter.title[readerLang] || chapter.title[lang] || chapter.title['zh-TW'];
  const chLabel = t.manga.chapterLabel.replace('{n}', chapter.shortNum);

  return (
    <section className={`manga-reader-page${lightsOff ? ' is-lights-off' : ''}`}>
      <div className="container manga-reader-container">
        {/* Top Title + Live Page Counter + Lights Toggle */}
        <header className="manga-reader-header">
          <div className="manga-reader-crumbs">
            <Link to={`/manga/${series.id}`} className="ink-link manga-reader-series-link">
              {seriesTitle}
            </Link>
            <span className="manga-reader-sep" aria-hidden="true">/</span>
            <h1 className="manga-reader-ch-title">
              {chLabel} · {chTitle}
            </h1>
            <span className="t-meta manga-reader-counter">
              ({safePageIdx + 1} / {totalPages || 1})
            </span>
          </div>

          <button
            type="button"
            className={`manga-light-btn${lightsOff ? ' active' : ''}`}
            aria-pressed={lightsOff}
            onClick={() => setLightsOff((prev) => !prev)}
          >
            <Lightbulb size={14} aria-hidden="true" />
            <span>{lightsOff ? t.manga.lightsOn : t.manga.lightsOff}</span>
          </button>
        </header>

        {/* Primary Chapter & Page Navigation Bar */}
        <nav className="ve-card manga-chapter-nav" aria-label="Chapter Navigation">
          <Link to={`/manga/${series.id}`} className="btn-secondary manga-nav-btn">
            <List size={14} aria-hidden="true" />
            <span>{t.manga.backToChapters}</span>
          </Link>

          {prevChapter ? (
            <Link
              to={`/manga/${series.id}/${prevChapter.id}`}
              className="btn-secondary manga-nav-btn"
            >
              <ChevronLeft size={15} aria-hidden="true" />
              <span>{t.manga.prevChapter}</span>
            </Link>
          ) : (
            <button type="button" className="btn-secondary manga-nav-btn" disabled title={t.manga.noPrevChapter}>
              <ChevronLeft size={15} aria-hidden="true" />
              <span>{t.manga.prevChapter}</span>
            </button>
          )}

          <label className="manga-page-select-wrap">
            <span className="visually-hidden">{t.manga.pageSelectOption.replace('{n}', String(safePageIdx + 1))}</span>
            <select
              className="manga-page-select"
              value={safePageIdx}
              onChange={(e) => goPage(Number(e.target.value))}
              aria-label="Jump to page"
            >
              {activePages.map((_, idx) => (
                <option key={idx} value={idx}>
                  {t.manga.pageSelectOption.replace('{n}', String(idx + 1))}
                </option>
              ))}
            </select>
          </label>

          {nextChapter ? (
            <Link
              to={`/manga/${series.id}/${nextChapter.id}`}
              className="btn-primary manga-nav-btn"
            >
              <span>{t.manga.nextChapter}</span>
              <ChevronRight size={15} aria-hidden="true" />
            </Link>
          ) : (
            <button type="button" className="btn-secondary manga-nav-btn" disabled title={t.manga.noNextChapter}>
              <span>{t.manga.nextChapter}</span>
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          )}
        </nav>

        {/* Reading Tools Bar */}
        <div className="manga-tools-bar">
          {/* Flip vs Vertical Webtoon Strip */}
          <div className="manga-tool-group" role="group" aria-label="Reading Mode">
            <button
              type="button"
              className={`manga-tool-btn${readMode === 'flip' ? ' active' : ''}`}
              aria-pressed={readMode === 'flip'}
              onClick={() => setReadMode('flip')}
            >
              <Layers size={13} aria-hidden="true" />
              <span>{t.manga.modeFlip}</span>
            </button>
            <button
              type="button"
              className={`manga-tool-btn${readMode === 'strip' ? ' active' : ''}`}
              aria-pressed={readMode === 'strip'}
              onClick={() => setReadMode('strip')}
            >
              <ScrollText size={13} aria-hidden="true" />
              <span>{t.manga.modeStrip}</span>
            </button>
          </div>

          {/* 5-Page Cut vs Full Poster */}
          {hasSlides && hasPoster && (
            <div className="manga-tool-group" role="group" aria-label="Edition">
              <button
                type="button"
                className={`manga-tool-btn${activeEdition === 'slides' ? ' active' : ''}`}
                aria-pressed={activeEdition === 'slides'}
                onClick={() => {
                  setEdition('slides');
                  setPageIdx(0);
                  setIsZoomed(false);
                }}
              >
                <span>{t.manga.editionSlides}</span>
              </button>
              <button
                type="button"
                className={`manga-tool-btn${activeEdition === 'poster' ? ' active' : ''}`}
                aria-pressed={activeEdition === 'poster'}
                onClick={() => {
                  setEdition('poster');
                  setPageIdx(0);
                  setIsZoomed(false);
                }}
              >
                <Image size={13} aria-hidden="true" />
                <span>{t.manga.editionPoster}</span>
              </button>
            </div>
          )}

          {/* Fit Width vs Zoom */}
          <button
            type="button"
            className={`manga-tool-btn${isZoomed ? ' active' : ''}`}
            aria-pressed={isZoomed}
            onClick={() => setIsZoomed((z) => !z)}
          >
            {isZoomed ? <ZoomOut size={13} aria-hidden="true" /> : <ZoomIn size={13} aria-hidden="true" />}
            <span>{isZoomed ? t.manga.zoomOut : t.manga.zoomIn}</span>
          </button>

          {/* Tri-lingual Page Language Switcher */}
          <div className="manga-tool-group manga-tool-lang" role="group" aria-label={t.manga.pageLangLabel}>
            {SUPPORTED_LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                className={`manga-tool-btn${readerLang === l.code ? ' active' : ''}`}
                aria-pressed={readerLang === l.code}
                onClick={() => setReaderLang(l.code)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Full-Page Reading Canvas */}
        {readMode === 'strip' ? (
          <div className={`manga-strip-canvas${isZoomed ? ' is-zoomed' : ''}`}>
            {activePages.map((pg, idx) => {
              const src = pg[readerLang] || pg['zh-TW'] || pg.en;
              if (!src) return null;
              return (
                <figure
                  key={idx}
                  ref={(el) => {
                    stripImgRefs.current[idx] = el;
                  }}
                  className="manga-strip-frame"
                >
                  <img
                    src={src}
                    alt={`${chTitle} - ${idx + 1}`}
                    className="manga-canvas-img"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                  <figcaption className="t-meta manga-strip-num">
                    {idx + 1} / {totalPages}
                  </figcaption>
                </figure>
              );
            })}
            <p className="t-meta manga-canvas-hint">{t.manga.stripHint}</p>
          </div>
        ) : (
          <div className="manga-flip-canvas">
            {currentPageSrc && (
              <div
                className={`manga-page-stage is-fullpage${isZoomed ? ' is-zoomed' : ''}`}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <img
                  src={currentPageSrc}
                  alt={`${chTitle} - ${safePageIdx + 1}`}
                  className={`manga-canvas-img${isZoomed ? ' is-zoomed' : ''}`}
                  onClick={handleImageClick}
                />

                {totalPages > 1 && !isZoomed && (
                  <>
                    <button
                      type="button"
                      className="manga-edge-nav is-prev"
                      disabled={safePageIdx <= 0}
                      onClick={() => goPage(safePageIdx - 1)}
                      aria-label={t.manga.prevPage}
                    >
                      <ChevronLeft size={22} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="manga-edge-nav is-next"
                      disabled={safePageIdx >= totalPages - 1}
                      onClick={() => goPage(safePageIdx + 1)}
                      aria-label={t.manga.nextPage}
                    >
                      <ChevronRight size={22} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            )}

            {totalPages > 1 && (
              <div className="manga-flip-pager">
                <button
                  type="button"
                  className="btn-secondary manga-pager-btn"
                  disabled={safePageIdx <= 0}
                  onClick={() => goPage(safePageIdx - 1)}
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                  <span>{t.manga.prevPage}</span>
                </button>

                <div className="manga-page-indicator">
                  <span className="t-meta manga-flip-counter">
                    {safePageIdx + 1} / {totalPages}
                  </span>
                  <div className="manga-page-dots" role="tablist" aria-label="Pages">
                    {activePages.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        role="tab"
                        aria-selected={idx === safePageIdx}
                        aria-label={`${idx + 1} / ${totalPages}`}
                        className={`manga-page-dot is-dark${idx === safePageIdx ? ' active' : ''}`}
                        onClick={() => goPage(idx)}
                      />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-secondary manga-pager-btn"
                  disabled={safePageIdx >= totalPages - 1}
                  onClick={() => goPage(safePageIdx + 1)}
                >
                  <span>{t.manga.nextPage}</span>
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
            )}

            <p className="t-meta manga-canvas-hint">{t.manga.swipeHint}</p>
          </div>
        )}

        {/* Bottom Seamless Chapter Continuation & Social Discussion */}
        <footer className="ve-card manga-reader-footer">
          <p className="t-meta" style={{ margin: '0 0 0.45rem', color: 'var(--brass-300)' }}>
            {t.manga.endOfChapter}
          </p>
          <p className="manga-reader-footer-desc">
            {chapter.description[readerLang] || chapter.description[lang]}
          </p>

          <div className="manga-bottom-nav">
            {prevChapter ? (
              <Link
                to={`/manga/${series.id}/${prevChapter.id}`}
                className="btn-secondary manga-bottom-btn"
              >
                <ChevronLeft size={15} aria-hidden="true" />
                <span>{t.manga.prevChapter}</span>
              </Link>
            ) : (
              <button type="button" className="btn-secondary manga-bottom-btn" disabled>
                <ChevronLeft size={15} aria-hidden="true" />
                <span>{t.manga.noPrevChapter}</span>
              </button>
            )}

            <Link to={`/manga/${series.id}`} className="btn-secondary manga-bottom-btn">
              <List size={15} aria-hidden="true" />
              <span>{t.manga.backToChapters}</span>
            </Link>

            {nextChapter ? (
              <Link
                to={`/manga/${series.id}/${nextChapter.id}`}
                className="btn-primary manga-bottom-btn"
              >
                <span>{t.manga.nextChapter}</span>
                <ChevronRight size={15} aria-hidden="true" />
              </Link>
            ) : (
              <button type="button" className="btn-secondary manga-bottom-btn" disabled>
                <span>{t.manga.noNextChapter}</span>
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          {activeSocialLinks.length > 0 && (
            <div className="manga-social-row">
              {activeSocialLinks.map((lk) => (
                <a
                  key={lk.key}
                  href={lk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="char-link-chip"
                >
                  <span>{lk.label}</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </footer>
      </div>
    </section>
  );
}
