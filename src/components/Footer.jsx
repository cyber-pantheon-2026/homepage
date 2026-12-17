import React from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { OFFICIAL_CHANNELS } from '../i18n/translations';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gold-bright)', fontWeight: 700 }}>
            <Sparkles size={16} />
            <span>{t.footer.note}</span>
          </div>
          <p style={{ margin: '0.35rem 0 0', fontSize: '0.84rem', color: 'var(--parchment-muted)' }}>
            {t.footer.nonCommercial}
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {OFFICIAL_CHANNELS.map((ch) => (
            <a
              key={ch.id}
              href={ch.url}
              target="_blank"
              rel="noopener noreferrer"
              className="char-link-chip"
            >
              <span>{ch.name}</span>
              <ExternalLink size={12} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
