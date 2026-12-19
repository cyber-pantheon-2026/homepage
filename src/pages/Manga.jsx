import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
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
  const [pageIdx, setPageIdx] = useState(0);
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);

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

  const openChapter = (ch) => {
    setReaderLang(lang);
    setPageIdx(0);
    setActiveChapter(ch);
  };

  const closeReader = () => {
    setActiveChapter(null);
  };

  const goPage = (nextIdx) => {
    setPageIdx(nextIdx);
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const charNameMap = useMemo(() => {
    const map = {};
    CHARACTERS.forEach((c) => {
      map[c.id] = c.name[lang] || c.name['zh-TW'];
    });
    return map;
  }, [lang]);

  const currentPageObj = activeChapter?.pages?.[pageIdx] || null;
  const currentPageSrc = currentPageObj
    ? currentPageObj[readerLang] || currentPageObj['zh-TW'] || currentPageObj.en
    : '';
  const totalPages = activeChapter?.pages?.length || 0;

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
                    <span className="t-meta">
                      {t.manga.pageCount.replace('{n}', String(ch.pages.length || 1))}
                    </span>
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

      {/* In-Site Manga Reader Modal (Zero Horizontal Scrollbar) */}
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
              <div className="manga-reader-head-info">
                <span className="meta">#{activeChapter.number}</span>
                <h2 id="manga-reader-title" className="manga-reader-heading">
                  {activeChapter.title[readerLang] || activeChapter.title[lang] || activeChapter.title['zh-TW']}
                </h2>
              </div>

              <div className="manga-reader-controls">
                <div className="manga-lang-group" role="group" aria-label={t.manga.pageLangLabel}>
                  {SUPPORTED_LANGS.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      className="dossier-view-btn manga-lang-btn"
                      aria-pressed={readerLang === l.code}
                      onClick={() => setReaderLang(l.code)}
                    >
                      {l.label}
                    </button>
                  ))}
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
            </div>

            <div ref={scrollRef} className="dossier-scroll manga-reader-scroll">
              {currentPageSrc && (
                <div className="manga-page-stage">
                  <img
                    src={currentPageSrc}
                    alt={`${activeChapter.title[readerLang] || activeChapter.title['zh-TW']} - ${pageIdx + 1}`}
                    className="manga-page-img"
                  />
                </div>
              )}

              {totalPages > 1 && (
                <div className="manga-pager">
                  <button
                    type="button"
                    className="btn-secondary"
                    disabled={pageIdx <= 0}
                    onClick={() => goPage(pageIdx - 1)}
                  >
                    <ChevronLeft size={15} aria-hidden="true" />
                    <span>{t.manga.prevPage}</span>
                  </button>
                  <span className="meta">
                    {pageIdx + 1} / {totalPages}
                  </span>
                  <button
                    type="button"
                    className="btn-secondary"
                    disabled={pageIdx >= totalPages - 1}
                    onClick={() => goPage(pageIdx + 1)}
                  >
                    <span>{t.manga.nextPage}</span>
                    <ChevronRight size={15} aria-hidden="true" />
                  </button>
                </div>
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
