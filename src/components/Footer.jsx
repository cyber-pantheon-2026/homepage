import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { OFFICIAL_CHANNELS } from '../i18n/translations';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <hr className="rule-chapter" />
        <div className="footer-grid">
          <div>
            <p className="t-meta" style={{ margin: '0 0 0.35rem' }}>
              {t.footer.colophon}
            </p>
            <p className="t-meta" style={{ margin: 0 }}>
              {t.footer.nonCommercial}
            </p>
          </div>

          <nav className="footer-links" aria-label="Official Channels">
            {OFFICIAL_CHANNELS.map((ch, idx) => (
              <React.Fragment key={ch.id}>
                {idx > 0 && <span aria-hidden="true">·</span>}
                <a
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-link"
                >
                  {ch.name}
                </a>
              </React.Fragment>
            ))}
          </nav>
        </div>

        <hr className="fleuron" />
        <div className="footer-colophon-center">
          <p className="t-meta" style={{ margin: 0 }}>
            {t.footer.note}
          </p>
        </div>
      </div>
    </footer>
  );
}
