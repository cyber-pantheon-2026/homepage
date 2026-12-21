import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, GitBranch, Package, Tag, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PLUGINS } from '../data/plugins';

export default function Plugins() {
  const { lang, t } = useLanguage();
  const base = import.meta.env.BASE_URL;
  const [lightbox, setLightbox] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightbox && !dialog.open) {
      dialog.showModal();
    } else if (!lightbox && dialog.open) {
      dialog.close();
    }
  }, [lightbox]);

  return (
    <section className="section">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{t.plugins.eyebrow}</p>
          <h1 className="hero-title" style={{ fontSize: 'var(--fs-2xl)' }}>
            {t.plugins.title}
          </h1>
          <p className="t-lead">{t.plugins.subtitle}</p>
        </header>

        <div className="plugins-stack">
          {PLUGINS.map((plugin) => {
            const name = plugin.name[lang] || plugin.name['zh-TW'];
            const tagline = plugin.tagline[lang] || plugin.tagline['zh-TW'];
            const summary = plugin.summary[lang] || plugin.summary['zh-TW'];
            const highlights = plugin.highlights[lang] || plugin.highlights['zh-TW'];

            return (
              <article key={plugin.id} className="ve-card plugin-card">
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
                  <p className="t-meta" style={{ margin: '0.55rem 0 0', textAlign: 'right' }}>
                    {plugin.platform} · {plugin.version}
                  </p>
                </div>

                <div className="plugin-info-col">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.5rem' }}>
                    <span className="tag-pill brass">
                      <Package size={12} aria-hidden="true" />
                      {plugin.version}
                    </span>
                    <span className="tag-pill">{plugin.platform}</span>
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
                  <p className="t-meta" style={{ color: 'var(--brass-300)', margin: '0.3rem 0 0.9rem' }}>
                    {tagline}
                  </p>

                  <p style={{ margin: '0 0 1rem', color: 'var(--text-2)', maxWidth: 'var(--measure)' }}>
                    {summary}
                  </p>

                  <p className="t-meta" style={{ margin: '0 0 0.45rem', color: 'var(--brass-400)' }}>
                    {t.plugins.featuresLabel}
                  </p>
                  <ul className="plugin-features">
                    {highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  {plugin.openVsxId && (
                    <p className="t-meta" style={{ margin: '1rem 0 1.2rem' }}>
                      Open VSX ID: <code>{plugin.openVsxId}</code>
                    </p>
                  )}

                  {plugin.storeStatus && (
                    <p className="t-meta plugin-store-status">
                      {plugin.storeStatus[lang] || plugin.storeStatus['zh-TW']}
                    </p>
                  )}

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
                          className="btn-primary"
                        >
                          <span>{t.plugins.downloadRelease}</span>
                          <ExternalLink size={14} aria-hidden="true" />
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
                </div>
              </article>
            );
          })}
        </div>

        <hr className="fleuron" />

        {/* Parchment Installation Dispatch */}
        <article className="paper comics-letter">
          <span className="wax-seal comics-seal" aria-hidden="true">
            <span>VSX</span>
          </span>
          <p className="meta" style={{ marginBottom: '0.5rem' }}>
            {t.plugins.installEyebrow}
          </p>
          <h2 className="letterpress-on-paper" style={{ marginBottom: '0.85rem', paddingRight: '3.5rem' }}>
            {t.plugins.installTitle}
          </h2>
          <p className="dropcap">{t.plugins.installBody}</p>
          <div className="meta" style={{ display: 'grid', gap: '0.35rem', marginTop: '1rem' }}>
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
