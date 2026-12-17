import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { OFFICIAL_CHANNELS } from '../i18n/translations';

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h1 className="hero-title" style={{ fontSize: 'var(--fs-2xl)' }}>
            {t.about.title}
          </h1>
          <p className="t-lead">{t.about.subtitle}</p>
        </header>

        {/* Parchment Manifesto Letter */}
        <div className="about-letter-wrap">
          <article className="paper">
            <p className="letter-salutation">{t.about.salutation}</p>
            <h2 className="letterpress-on-paper" style={{ fontSize: 'var(--fs-xl)', marginBottom: '1rem' }}>
              {t.about.creatorTitle}
            </h2>
            <p className="dropcap">{t.about.creatorP1}</p>
            <p>{t.about.creatorP2}</p>

            <div className="letter-signoff">
              <div>
                <div className="signature-script" lang="en">
                  Cyber Pantheon
                </div>
                <p className="meta" style={{ margin: '0.3rem 0 0' }}>
                  C.P. Production Committee · 2026
                </p>
              </div>
              <span className="wax-seal" aria-hidden="true">
                <span>C.P.</span>
              </span>
            </div>
          </article>

          <p className="tategaki" lang="zh-Hant" aria-hidden="true">
            {t.about.marginNote}
          </p>
        </div>

        <hr className="fleuron" />

        {/* Worldview Field Notes */}
        <section style={{ marginBottom: 'var(--sp-7)' }}>
          <div className="section-head">
            <h2 className="section-title">{t.about.worldviewTitle}</h2>
            <p className="t-lead">{t.about.worldviewLead}</p>
          </div>

          <div className="field-notes">
            <div className="field-note-col">
              <h3 className="t-card-title" style={{ marginBottom: '0.75rem' }}>
                {t.about.layerRealTitle}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-2)' }}>{t.about.layerRealDesc}</p>
            </div>

            <div className="field-note-col">
              <h3 className="t-card-title" style={{ marginBottom: '0.75rem' }}>
                {t.about.layerVirtTitle}
              </h3>
              <p style={{ margin: 0, color: 'var(--text-2)' }}>{t.about.layerVirtDesc}</p>
            </div>
          </div>

          <div className="ve-card field-note-wide">
            <h3 className="t-card-title" style={{ marginBottom: '0.65rem' }}>
              {t.about.butterflyTitle}
            </h3>
            <p style={{ margin: 0, color: 'var(--parchment-50)', maxWidth: 'var(--measure)' }}>
              {t.about.butterflyDesc}
            </p>
          </div>
        </section>

        {/* Horizontal Brass Timeline */}
        <section style={{ marginBottom: 'var(--sp-7)' }}>
          <h2 className="section-title">{t.about.roadmapTitle}</h2>
          <div className="timeline">
            {t.about.roadmapItems.map((item) => (
              <div key={item.phase} className="timeline-node">
                <span
                  className={`timeline-diamond${item.active ? '' : ' is-future'}`}
                  aria-hidden="true"
                >
                  {item.active ? '◆' : '◇'}
                </span>
                <p className="t-meta" style={{ margin: '0 0 0.35rem', color: 'var(--brass-400)' }}>
                  {item.date}
                </p>
                <h3 className="t-card-title" style={{ fontSize: 'var(--fs-lg)', marginBottom: '0.45rem' }}>
                  {item.phase}
                </h3>
                <p style={{ margin: 0, color: 'var(--text-2)', fontSize: 'var(--fs-sm)' }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Official Channels Ledger Table */}
        <section>
          <h2 className="section-title">{t.home.channelsTitle}</h2>
          <div className="ledger-table" role="list">
            {OFFICIAL_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ledger-row"
                role="listitem"
              >
                <span className="ledger-platform">{ch.name}</span>
                <span className="ledger-handle">{ch.handle}</span>
                <span className="ledger-badge">{ch.badge}</span>
                <span className="ledger-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
