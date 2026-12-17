import React from 'react';
import { BookOpen, ExternalLink, Feather, Globe2, Moon, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { OFFICIAL_CHANNELS } from '../i18n/translations';

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="section" style={{ paddingTop: '2.2rem' }}>
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">{t.about.eyebrow}</div>
          <h1 className="section-title">{t.about.title}</h1>
          <p className="section-desc">{t.about.subtitle}</p>
        </div>

        {/* Creator Intro Letter */}
        <div className="letter-box" style={{ marginBottom: '2.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--gold-bright)', marginBottom: '0.9rem' }}>
            <Feather size={20} />
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.85rem' }}>
              {t.about.creatorTitle}
            </h2>
          </div>
          <p style={{ margin: '0 0 1rem', color: 'var(--parchment-soft)', lineHeight: 1.8 }}>
            {t.about.creatorP1}
          </p>
          <p style={{ margin: 0, color: 'var(--parchment-soft)', lineHeight: 1.8 }}>
            {t.about.creatorP2}
          </p>
        </div>

        {/* Worldview Dual-Layer Lore */}
        <div style={{ marginBottom: '2.8rem' }}>
          <div style={{ marginBottom: '1.4rem' }}>
            <h2 style={{ margin: '0 0 0.5rem', fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--gold-bright)' }}>
              {t.about.worldviewTitle}
            </h2>
            <p style={{ margin: 0, color: 'var(--parchment-muted)', fontSize: '1rem' }}>
              {t.about.worldviewLead}
            </p>
          </div>

          <div className="grid-2" style={{ marginBottom: '1.4rem' }}>
            <div className="ve-card feature-card">
              <div className="feature-icon">
                <Moon size={22} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--gold-bright)' }}>
                {t.about.layerRealTitle}
              </h3>
              <p style={{ margin: 0, color: 'var(--parchment-muted)', fontSize: '0.94rem', lineHeight: 1.75 }}>
                {t.about.layerRealDesc}
              </p>
            </div>

            <div className="ve-card feature-card">
              <div className="feature-icon">
                <Globe2 size={22} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--gold-bright)' }}>
                {t.about.layerVirtTitle}
              </h3>
              <p style={{ margin: 0, color: 'var(--parchment-muted)', fontSize: '0.94rem', lineHeight: 1.75 }}>
                {t.about.layerVirtDesc}
              </p>
            </div>
          </div>

          <div className="ve-card feature-card" style={{ borderColor: 'rgba(247, 223, 164, 0.42)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', color: 'var(--gold-bright)' }}>
              <Sparkles size={20} />
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.55rem' }}>
                {t.about.butterflyTitle}
              </h3>
            </div>
            <p style={{ margin: 0, color: 'var(--parchment-soft)', fontSize: '0.96rem', lineHeight: 1.75 }}>
              {t.about.butterflyDesc}
            </p>
          </div>
        </div>

        {/* Roadmap (including Games & Comics) */}
        <div style={{ marginBottom: '2.8rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--gold-bright)', marginBottom: '1.2rem' }}>
            <BookOpen size={20} />
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.9rem' }}>
              {t.about.roadmapTitle}
            </h2>
          </div>

          <div className="grid-2">
            {t.about.roadmapItems.map((item) => (
              <div key={item.phase} className="ve-card" style={{ padding: '1.5rem' }}>
                <div style={{ fontWeight: 700, color: 'var(--gold-bright)', fontSize: '1.02rem', marginBottom: '0.45rem' }}>
                  {item.phase}
                </div>
                <p style={{ margin: 0, color: 'var(--parchment-muted)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Official Channels */}
        <div>
          <h2 style={{ margin: '0 0 1rem', fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--gold-bright)' }}>
            {t.home.channelsTitle}
          </h2>
          <div className="channel-grid">
            {OFFICIAL_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-pill"
              >
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--gold-bright)' }}>{ch.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--parchment-muted)' }}>{ch.handle}</div>
                </div>
                <ExternalLink size={16} style={{ color: 'var(--gold)' }} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
