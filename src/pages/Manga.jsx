import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  ScrollText,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { SUPPORTED_LANGS } from '../i18n/translations';
import { CHARACTERS } from '../data/characters';
import {
  FALLBACK_MANGA_MANIFEST,
  MANGA_RAW_BASE,
  fetchLiveMangaChapters,
  normalizeChaptersManifest,
} from '../data/mangaFallback';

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

export default function Manga() {
  const { lang, t } = useLanguage();
  const [chapters, setChapters] = useState(() =>
    normalizeChaptersManifest(FALLBACK_MANGA_MANIFEST, MANGA_RAW_BASE)
  );
  const [activeChapter, setActiveChapter] = useState(null);
  const [readerLang, setReaderLang] = useState(lang);
  const [readMode, setReadMode] = useState('full'); // 'full' | 'slides'
  const [pageIdx, setPageIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const touchStartRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    fetchLiveMangaChapters().then((loaded) => {
      if (!cancelled && loaded.length > 0) {
        setChapters(loaded);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeChapter && !dialog.open) {
      dialog.showModal();
    } else if (!activeChapter && dialog.open) {
      dialog.close();
    }
  }, [activeChapter]);

  const hasSeparateMobileSlides = Boolean(activeChapter?.mobilePages?.length > 1);
  const hasMultiPages = Boolean(
    hasSeparateMobileSlides || (activeChapter?.pages?.length || 0) > 1
  );

  // Active list of pages based on reading mode
  const activePages = useMemo(() => {
    if (!activeChapter) return [];
    if (readMode === 'slides' && activeChapter.mobilePages?.length > 0) {
      return activeChapter.mobilePages;
    }
    return activeChapter.pages || [];
  }, [activeChapter, readMode]);

  const totalPages = activePages.length;
  const safePageIdx = Math.min(pageIdx, Math.max(0, totalPages - 1));
  const currentPageObj = activePages[safePageIdx] || null;
  const currentPageSrc = currentPageObj
    ? currentPageObj[readerLang] || currentPageObj['zh-TW'] || currentPageObj.en
    : '';

  const openChapter = (ch) => {
    const isMobileViewport = typeof window !== 'undefined' && window.innerWidth <= 780;
    const canSlide = (ch.mobilePages?.length || 0) > 1 || (ch.pages?.length || 0) > 1;
    setReaderLang(lang);
    setReadMode(isMobileViewport && canSlide ? 'slides' : 'full');
    setPageIdx(0);
    setIsZoomed(false);
    setActiveChapter(ch);
  };

  const closeReader = () => {
    setIsZoomed(false);
    setActiveChapter(null);
  };

  const goPage = (nextIdx) => {
    if (nextIdx < 0 || nextIdx >= totalPages) return;
    setPageIdx(nextIdx);
    setIsZoomed(false);
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchReadMode = (nextMode) => {
    setReadMode(nextMode);
    setPageIdx(0);
    setIsZoomed(false);
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Keyboard arrow navigation when reader is open
  useEffect(() => {
    if (!activeChapter || totalPages <= 1) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setPageIdx((p) => (p < totalPages - 1 ? p + 1 : p));
        setIsZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setPageIdx((p) => (p > 0 ? p - 1 : p));
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeChapter, totalPages]);

  const handleTouchStart = (e) => {
    if (isZoomed || totalPages <= 1 || e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || isZoomed || totalPages <= 1) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0 && safePageIdx < totalPages - 1) {
        goPage(safePageIdx + 1);
      } else if (dx > 0 && safePageIdx > 0) {
        goPage(safePageIdx - 1);
      }
    }
  };

  const charNameMap = useMemo(() => {
    const map = {};
    CHARACTERS.forEach((c) => {
      map[c.id] = c.name[lang] || c.name['zh-TW'];
    });
    return map;
  }, [lang]);

  const activeSocialLinks = useMemo(() => {
    if (!activeChapter?.social) return [];
    const seen = new Set();
    return Object.entries(activeChapter.social)
      .filter(([, url]) => typeof url === 'string' && /^https?:\/\//i.test(url))
      .map(([key, url]) => ({
        key,
        label: SOCIAL_LABELS[key] || key,
        url,
      }))
      .filter((item) => {
        const dedupeKey = `${item.label}:${item.url}`;
        if (seen.has(dedupeKey)) return false;
        seen.add(dedupeKey);
        return true;
      });
  }, [activeChapter]);

  const formatPageCount = (count) => {
    const n = count || 1;
    const tpl = n > 1 && t.manga.pagesPlural ? t.manga.pagesPlural : t.manga.pageCount;
    return tpl.replace('{n}', String(n));
  };

  const showVerticalStack = readMode === 'full' && !hasSeparateMobileSlides && totalPages > 1;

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

        <ul className="manga-grid" role="list">
          {chapters.map((ch) => {
            const title = ch.title[lang] || ch.title['zh-TW'];
            const subtitle = ch.subtitle[lang] || ch.subtitle['zh-TW'];
            const desc = ch.description[lang] || ch.description['zh-TW'];
            const coverSrc = ch.cover[lang] || ch.cover['zh-TW'] || ch.cover.en;
            const shortNum = ch.number.replace(/^0+/, '') || ch.number;
            const displayCount = Math.max(ch.pages.length || 1, ch.mobilePages?.length || 0);

            return (
              <li key={ch.id} className="ve-card manga-card">
                <figure className="manga-cover-wrap">
                  {coverSrc ? (
                    <img
                      src={coverSrc}
                      alt={title}
                      loading="lazy"
                      className="manga-cover-img"
                    />
                  ) : (
                    <div className="lib-art-fallback" aria-hidden="true">
                      {title}
                    </div>
                  )}
                  <span className="wax-seal lib-seal" aria-hidden="true">
                    <span>#{shortNum}</span>
                  </span>
                </figure>

                <div className="manga-card-body">
                  <p className="t-meta" style={{ margin: 0 }}>
                    #{ch.number}
                    {ch.published ? ` · ${ch.published}` : ''}
                    {subtitle ? ` · ${subtitle}` : ''}
                  </p>

                  <h2 className="manga-card-title">
                    <button
                      type="button"
                      className="lib-card-trigger"
                      onClick={() => openChapter(ch)}
                    >
                      {title}
                    </button>
                  </h2>

                  <p className="manga-card-desc">{desc}</p>

                  {ch.characters.length > 0 && (
                    <div className="manga-chip-row">
                      {ch.characters.map((cid) => (
                        <span key={cid} className="tag-pill brass">
                          {charNameMap[cid] || cid}
                        </span>
                      ))}
                      {ch.tags.map((tag) => (
                        <span key={tag} className="tag-pill">
                          {t.manga.tagNames?.[tag] || tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="manga-card-footer">
                    <span className="t-meta">{formatPageCount(displayCount)}</span>
                    <button
                      type="button"
                      className="btn-primary lib-play-btn"
                      onClick={() => openChapter(ch)}
                    >
                      <BookOpen size={14} aria-hidden="true" />
                      <span>{t.manga.readChapter}</span>
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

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

      {/* In-Site Manga Reader Modal (Zero Horizontal Scrollbar + Swipe + Tap-to-Zoom) */}
      <dialog
        ref={dialogRef}
        className="dossier-dialog manga-reader-dialog"
        aria-labelledby="manga-reader-title"
        onClose={closeReader}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeReader();
        }}
      >
        {activeChapter && (
          <div className="paper dossier-frame manga-reader-frame">
            <div className="dossier-topbar manga-reader-topbar">
              <div className="manga-reader-head-row">
                <div className="manga-reader-head-info">
                  <span className="meta">#{activeChapter.number}</span>
                  <h2 id="manga-reader-title" className="manga-reader-heading">
                    {activeChapter.title[readerLang] || activeChapter.title[lang] || activeChapter.title['zh-TW']}
                  </h2>
                </div>

                <button
                  type="button"
                  className="dossier-close-inline"
                  onClick={closeReader}
                  aria-label={t.manga.closeReader}
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </div>

              <div className="manga-reader-toolbar">
                {hasMultiPages && (
                  <div className="manga-mode-group" role="group" aria-label="Reading Mode">
                    <button
                      type="button"
                      className="dossier-view-btn manga-mode-btn"
                      aria-pressed={readMode === 'slides'}
                      onClick={() => switchReadMode('slides')}
                    >
                      <Layers size={13} aria-hidden="true" />
                      <span>{t.manga.modeSlides}</span>
                    </button>
                    <button
                      type="button"
                      className="dossier-view-btn manga-mode-btn"
                      aria-pressed={readMode === 'full'}
                      onClick={() => switchReadMode('full')}
                    >
                      <ScrollText size={13} aria-hidden="true" />
                      <span>{t.manga.modeFull}</span>
                    </button>
                  </div>
                )}

                <div className="manga-reader-controls">
                  <div className="manga-lang-group" role="group" aria-label={t.manga.pageLangLabel}>
                    {SUPPORTED_LANGS.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        className="dossier-view-btn manga-lang-btn"
                        aria-pressed={readerLang === l.code}
                        onClick={() => {
                          setReaderLang(l.code);
                          setIsZoomed(false);
                        }}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>

                  {!showVerticalStack && (
                    <button
                      type="button"
                      className="dossier-view-btn manga-zoom-btn"
                      aria-pressed={isZoomed}
                      onClick={() => setIsZoomed((z) => !z)}
                      title={isZoomed ? t.manga.zoomOut : t.manga.zoomIn}
                    >
                      {isZoomed ? (
                        <ZoomOut size={14} aria-hidden="true" />
                      ) : (
                        <ZoomIn size={14} aria-hidden="true" />
                      )}
                      <span>{isZoomed ? t.manga.zoomOut : t.manga.zoomIn}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div ref={scrollRef} className="dossier-scroll manga-reader-scroll">
              {showVerticalStack ? (
                <div className="manga-vertical-stack">
                  {activePages.map((pg, idx) => {
                    const src = pg[readerLang] || pg['zh-TW'] || pg.en;
                    if (!src) return null;
                    return (
                      <div key={idx} className="manga-page-stage">
                        <img
                          src={src}
                          alt={`${activeChapter.title[readerLang] || activeChapter.title['zh-TW']} - ${idx + 1}`}
                          className="manga-page-img"
                          loading={idx === 0 ? 'eager' : 'lazy'}
                        />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <>
                  {currentPageSrc && (
                    <div
                      className={`manga-page-stage${isZoomed ? ' is-zoomed' : ''}`}
                      onTouchStart={handleTouchStart}
                      onTouchEnd={handleTouchEnd}
                    >
                      <img
                        src={currentPageSrc}
                        alt={`${activeChapter.title[readerLang] || activeChapter.title['zh-TW']} - ${safePageIdx + 1}`}
                        className={`manga-page-img${isZoomed ? ' is-zoomed' : ''}`}
                        onClick={() => setIsZoomed((z) => !z)}
                      />

                      {totalPages > 1 && !isZoomed && (
                        <>
                          <button
                            type="button"
                            className="manga-edge-nav is-prev"
                            disabled={safePageIdx <= 0}
                            onClick={(e) => {
                              e.stopPropagation();
                              goPage(safePageIdx - 1);
                            }}
                            aria-label={t.manga.prevPage}
                          >
                            <ChevronLeft size={20} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            className="manga-edge-nav is-next"
                            disabled={safePageIdx >= totalPages - 1}
                            onClick={(e) => {
                              e.stopPropagation();
                              goPage(safePageIdx + 1);
                            }}
                            aria-label={t.manga.nextPage}
                          >
                            <ChevronRight size={20} aria-hidden="true" />
                          </button>
                        </>
                      )}
                    </div>
                  )}

                  <p className="meta manga-reader-hint">
                    {totalPages > 1 ? t.manga.swipeHint : t.manga.tapZoomHint}
                  </p>

                  {totalPages > 1 && (
                    <div className="manga-pager">
                      <button
                        type="button"
                        className="btn-secondary manga-pager-btn"
                        disabled={safePageIdx <= 0}
                        onClick={() => goPage(safePageIdx - 1)}
                      >
                        <ChevronLeft size={15} aria-hidden="true" />
                        <span>{t.manga.prevPage}</span>
                      </button>

                      <div className="manga-page-indicator" aria-live="polite">
                        <span className="meta manga-page-counter">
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
                              className={`manga-page-dot${idx === safePageIdx ? ' active' : ''}`}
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
                </>
              )}

              {/* End-of-Chapter Social Link Wall */}
              <div className="manga-end-wall">
                <p className="meta" style={{ margin: '0 0 0.4rem' }}>
                  {t.manga.endOfChapter}
                </p>
                <p style={{ margin: '0 0 1rem', fontSize: 'var(--fs-sm)' }}>
                  {activeChapter.description[readerLang] || activeChapter.description[lang]}
                </p>
                {activeSocialLinks.length > 0 && (
                  <div className="dossier-links-row">
                    {activeSocialLinks.map((lk) => (
                      <a
                        key={lk.key}
                        href={lk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary dossier-link-btn"
                      >
                        <span>{lk.label}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
