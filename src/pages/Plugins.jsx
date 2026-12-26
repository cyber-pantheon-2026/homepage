import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ExternalLink, GitBranch, LayoutGrid, LayoutList, Package, Search, Tag, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PLUGIN_CATEGORIES, PLUGIN_PLATFORMS, PLUGINS } from '../data/plugins';

const VIEW_STORAGE_KEY = 'cp-plugins-view-mode';

function readInitialViewMode() {
  try {
    const saved = localStorage.getItem(VIEW_STORAGE_KEY);
    if (saved === 'wide' || saved === 'compact') return saved;
  } catch {
    // ignore storage restrictions
  }
  return 'wide';
}

export default function Plugins() {
  const { lang, t } = useLanguage();
  const base = import.meta.env.BASE_URL;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [platform, setPlatform] = useState('all');
  const [viewMode, setViewMode] = useState(readInitialViewMode);
  const [lightbox, setLightbox] = useState(null);
  const dialogRef = useRef(null);

  const changeViewMode = (next) => {
    setViewMode(next);
    try {
      localStorage.setItem(VIEW_STORAGE_KEY, next);
    } catch {
      // ignore storage restrictions
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightbox && !dialog.open) {
      dialog.showModal();
    } else if (!lightbox && dialog.open) {
      dialog.close();
    }
  }, [lightbox]);

  const categoryLabels = {
    all: t.plugins.catAll,
    ide: t.plugins.catIde,
    browser: t.plugins.catBrowser,
    desktop: t.plugins.catDesktop,
  };

  const platformLabels = {
    all: t.plugins.catAll,
    'Open VSX': 'Open VSX',
    'VS Code': 'VS Code / Antigravity',
    'Chrome Web Store': 'Chrome Web Store',
  };

  const categoryCounts = useMemo(() => {
    const counts = { all: PLUGINS.length };
    PLUGIN_CATEGORIES.forEach((cat) => {
      if (cat !== 'all') {
        counts[cat] = PLUGINS.filter((p) => p.category === cat).length;
      }
    });
    return counts;
  }, []);

  const platformCounts = useMemo(() => {
    const counts = { all: PLUGINS.length };
    PLUGIN_PLATFORMS.forEach((pf) => {
      if (pf !== 'all') {
        counts[pf] = PLUGINS.filter((p) => (p.platformTags || []).includes(pf)).length;
      }
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLUGINS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (platform !== 'all' && !(p.platformTags || []).includes(platform)) return false;
      if (!q) return true;
      const haystack = [
        p.id,
        p.version,
        p.platform,
        p.openVsxId || '',
        ...(p.platformTags || []),
        p.name['zh-TW'],
        p.name.en,
        p.name.ja,
        p.tagline['zh-TW'],
        p.tagline.en,
        p.tagline.ja,
        p.summary[lang] || '',
        ...(p.highlights[lang] || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category, platform, lang]);

  return (
    <section className="library container">
      {/* Steam Browser-Style Left Filter Sidebar */}
      <aside className="lib-sidebar" aria-label={t.plugins.sidebarLabel}>
        <label className="lib-search" htmlFor="plugins-search">
          <Search size={15} aria-hidden="true" />
          <input
            id="plugins-search"
            name="plugins-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.plugins.searchPlaceholder}
            aria-label={t.plugins.searchPlaceholder}
          />
        </label>

        <div className="lib-view-block">
          <p className="lib-view-label">{t.plugins.viewModeLabel}</p>
          <div className="plugin-view-toggle" role="group" aria-label={t.plugins.viewModeLabel}>
            <button
              type="button"
              className={`plugin-view-btn${viewMode === 'wide' ? ' active' : ''}`}
              aria-pressed={viewMode === 'wide'}
              onClick={() => changeViewMode('wide')}
              data-testid="plugins-view-wide"
            >
              <LayoutList size={14} aria-hidden="true" />
              <span>{t.plugins.viewWide}</span>
            </button>
            <button
              type="button"
              className={`plugin-view-btn${viewMode === 'compact' ? ' active' : ''}`}
              aria-pressed={viewMode === 'compact'}
              onClick={() => changeViewMode('compact')}
              data-testid="plugins-view-compact"
            >
              <LayoutGrid size={14} aria-hidden="true" />
              <span>{t.plugins.viewCompact}</span>
            </button>
          </div>
        </div>

        <details className="lib-group" open>
          <summary>
            <span>{t.plugins.categoryLabel}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <ul role="list">
            {PLUGIN_CATEGORIES.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  className="lib-filter"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  <span>{categoryLabels[cat]}</span>
                  <span className="lib-count">{categoryCounts[cat]}</span>
                </button>
              </li>
            ))}
          </ul>
        </details>

        <details className="lib-group" open>
          <summary>
            <span>{t.plugins.platformLabel}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <ul role="list">
            {PLUGIN_PLATFORMS.map((pf) => (
              <li key={pf}>
                <button
                  type="button"
                  className="lib-filter"
                  aria-pressed={platform === pf}
                  onClick={() => setPlatform(pf)}
                >
                  <span>{platformLabels[pf] || pf}</span>
                  <span className="lib-count">{platformCounts[pf]}</span>
                </button>
              </li>
            ))}
          </ul>
        </details>
      </aside>

      {/* Main Steam-Style Categorized Listing */}
      <div className="lib-main">
        <header className="lib-head">
          <p className="eyebrow">{t.plugins.eyebrow}</p>
          <h1 className="lib-title">{t.plugins.title}</h1>
          <p className="lib-meta" aria-live="polite">
            {t.plugins.resultCount.replace('{n}', String(filtered.length))} · {t.plugins.subtitle}
          </p>
        </header>

        {filtered.length === 0 ? (
          <p className="lib-empty">{t.plugins.empty}</p>
        ) : viewMode === 'compact' ? (
          <ul className="plugins-compact-grid" role="list" data-testid="plugins-compact-list">
            {filtered.map((plugin) => {
              const name = plugin.name[lang] || plugin.name['zh-TW'];
              const tagline = plugin.tagline[lang] || plugin.tagline['zh-TW'];
              const primaryHref = plugin.links.openVsx || plugin.links.release || plugin.links.repo;
              const primaryLabel = plugin.links.openVsx ? t.plugins.openVsx : t.plugins.downloadRelease;
              const thumbSrc = `${base}${plugin.logo || plugin.preview}`;
              return (
                <li key={plugin.id} className="ve-card plugin-compact-card">
                  <img
                    src={thumbSrc}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className={`plugin-compact-icon${plugin.logo ? ' is-pixel' : ''}`}
                  />
                  <div className="plugin-compact-text">
                    <h2 className="plugin-compact-title">{name}</h2>
                    <p className="plugin-compact-sub">{tagline}</p>
                  </div>
                  <div className="plugin-compact-actions">
                    <a
                      href={primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-icon-link"
                      aria-label={`${primaryLabel}: ${name}`}
                      title={primaryLabel}
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                    <a
                      href={plugin.links.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-icon-link"
                      aria-label={`${t.plugins.githubRepo}: ${name}`}
                      title={t.plugins.githubRepo}
                    >
                      <GitBranch size={14} aria-hidden="true" />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="plugins-stack" data-testid="plugins-wide-list">
            {filtered.map((plugin) => {
              const name = plugin.name[lang] || plugin.name['zh-TW'];
              const tagline = plugin.tagline[lang] || plugin.tagline['zh-TW'];
              const summary = plugin.summary[lang] || plugin.summary['zh-TW'];
              const highlights = plugin.highlights[lang] || plugin.highlights['zh-TW'];

              return (
                <article key={plugin.id} className="ve-card plugin-card is-steam-row">
                  <div className="plugin-preview-col">
                    <button
                      type="button"
                      className="plugin-preview-btn"
                      onClick={() => setLightbox({ src: `${base}${plugin.preview}`, title: name })}
                      aria-label={`${t.plugins.inspectPreview}: ${name}`}
                    >
                      <img
                        src={`${base}${plugin.preview}`}
                        alt={name}
                        loading="lazy"
                        className="plugin-preview-img"
                      />
                      <span className="wax-seal lib-seal" aria-hidden="true">
                        <span>{plugin.sealText}</span>
                      </span>
                    </button>
                    <p className="t-meta" style={{ margin: '0.5rem 0 0', textAlign: 'right' }}>
                      {plugin.platform} · {plugin.version}
                    </p>
                  </div>

                  <div className="plugin-info-col">
                    <div className="plugin-badge-row">
                      <span className="tag-pill brass">
                        <Package size={12} aria-hidden="true" />
                        {plugin.version}
                      </span>
                      <span className="tag-pill">{categoryLabels[plugin.category]}</span>
                      {(plugin.platformTags || []).map((pf) => (
                        <span key={pf} className="tag-pill">
                          {pf}
                        </span>
                      ))}
                    </div>

                    <div className="plugin-title-row">
                      {plugin.logo && (
                        <img
                          src={`${base}${plugin.logo}`}
                          alt=""
                          aria-hidden="true"
                          className="plugin-emblem"
                        />
                      )}
                      <h2 className="section-title" style={{ fontSize: 'var(--fs-xl)', marginBottom: 0 }}>
                        {name}
                      </h2>
                    </div>

                    <p className="t-meta" style={{ color: 'var(--brass-300)', margin: '0.28rem 0 0.75rem' }}>
                      {tagline}
                    </p>

                    <p style={{ margin: '0 0 0.85rem', color: 'var(--text-2)', fontSize: 'var(--fs-sm)' }}>
                      {summary}
                    </p>

                    <ul className="plugin-features">
                      {highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    {plugin.openVsxId && (
                      <p className="t-meta" style={{ margin: '0.85rem 0 1rem' }}>
                        Open VSX ID: <code>{plugin.openVsxId}</code>
                      </p>
                    )}

                    {plugin.storeStatus && (
                      <p className="t-meta plugin-store-status">
                        {plugin.storeStatus[lang] || plugin.storeStatus['zh-TW']}
                      </p>
                    )}

                    <div className="plugin-cta-group">
                      <div className="hero-cta-row">
                        {plugin.links.openVsx ? (
                          <a
                            href={plugin.links.openVsx}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                          >
                            <span>{t.plugins.openVsx}</span>
                            <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        ) : (
                          plugin.links.release && (
                            <a
                              href={plugin.links.release}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={plugin.links.chromeWebStore ? 'btn-secondary' : 'btn-primary'}
                            >
                              {plugin.links.chromeWebStore ? (
                                <>
                                  <Tag size={14} aria-hidden="true" />
                                  <span>{t.plugins.downloadRelease}</span>
                                </>
                              ) : (
                                <>
                                  <span>{t.plugins.downloadRelease}</span>
                                  <ExternalLink size={14} aria-hidden="true" />
                                </>
                              )}
                            </a>
                          )
                        )}

                        {plugin.links.openVsx && plugin.links.release && (
                          <a
                            href={plugin.links.release}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary"
                          >
                            <Tag size={14} aria-hidden="true" />
                            <span>{t.plugins.githubRelease}</span>
                          </a>
                        )}

                        <a
                          href={plugin.links.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                        >
                          <GitBranch size={14} aria-hidden="true" />
                          <span>{t.plugins.githubRepo}</span>
                        </a>
                      </div>

                      {plugin.links.chromeWebStore && (
                        <div className="hero-cta-row">
                          <a
                            href={plugin.links.chromeWebStore}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                          >
                            <span>{t.plugins.chromeWebStore}</span>
                            <ExternalLink size={14} aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Parchment Installation Dispatch */}
        <article className="paper lib-comics-note" style={{ marginTop: 'var(--sp-6)' }}>
          <p className="meta" style={{ marginBottom: '0.4rem' }}>
            {t.plugins.installEyebrow}
          </p>
          <h2 className="letterpress-on-paper" style={{ fontSize: 'var(--fs-xl)', marginBottom: '0.6rem' }}>
            {t.plugins.installTitle}
          </h2>
          <p style={{ marginBottom: '0.75rem' }}>{t.plugins.installBody}</p>
          <div className="meta" style={{ display: 'grid', gap: '0.3rem' }}>
            <div>
              <strong>Office:</strong> <code>cyber-pantheon-2026.cyber-pantheon-office</code>
            </div>
            <div>
              <strong>Pet:</strong> <code>cyber-pantheon-2026.cyber-pantheon-pet</code>
            </div>
          </div>
        </article>
      </div>

      {/* Full Screenshot Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        className="dossier-dialog plugin-lightbox-dialog"
        aria-labelledby="plugin-lightbox-title"
        onClose={() => setLightbox(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setLightbox(null);
        }}
      >
        {lightbox && (
          <div className="paper plugin-lightbox-sheet">
            <button
              type="button"
              className="dossier-close"
              onClick={() => setLightbox(null)}
              aria-label={t.games.closeModal}
            >
              <X size={18} aria-hidden="true" />
            </button>
            <h2
              id="plugin-lightbox-title"
              className="letterpress-on-paper"
              style={{ fontSize: 'var(--fs-xl)', margin: '0 0 0.85rem', alignSelf: 'flex-start', paddingRight: '2.5rem' }}
            >
              {lightbox.title}
            </h2>
            <div className="plugin-lightbox-stage">
              <img src={lightbox.src} alt={lightbox.title} className="plugin-lightbox-img" />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
