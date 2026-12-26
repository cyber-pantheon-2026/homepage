import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  GitBranch,
  Globe,
  Image as ImageIcon,
  Monitor,
  Play,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import gamesManifest from '../../games.json';
import { useLanguage } from '../i18n/LanguageContext';

export default function GameDetail() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const base = import.meta.env.BASE_URL;
  const allGames = gamesManifest.games || [];

  const item = useMemo(() => allGames.find((g) => g.id === slug) || null, [allGames, slug]);
  const moreItems = useMemo(
    () => allGames.filter((g) => g.id !== slug).slice(0, 4),
    [allGames, slug]
  );

  if (!item) {
    return (
      <section className="section">
        <div className="container">
          <p className="t-lead">{t.games.empty}</p>
          <Link to="/games" className="btn-secondary" style={{ marginTop: 'var(--sp-4)' }}>
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{t.store.backToStore}</span>
          </Link>
        </div>
      </section>
    );
  }

  const isTool = item.category === 'tool' || (item.tags || []).includes('Tools');
  const title = item.title?.[lang] || item.title?.['zh-TW'] || item.id;
  const shortDesc = item.description?.[lang] || item.description?.['zh-TW'] || '';
  const longDesc = item.longDescription?.[lang] || item.longDescription?.['zh-TW'] || shortDesc;
  const features = item.features?.[lang] || item.features?.['zh-TW'] || [];
  const downloads = Array.isArray(item.downloads) ? item.downloads : [];
  const screenshots = Array.isArray(item.screenshots) ? item.screenshots : [];
  const [lightboxShot, setLightboxShot] = useState(null);
  const thumbPath = item.thumbnail || item.thumb;
  const repoUrl = `https://github.com/${gamesManifest.org}/${item.repo}`;
  const isLive = item.status === 'live';
  const isBeta = Boolean(item.beta);
  const betaLabel = lang === 'en' ? 'BETA' : lang === 'ja' ? 'ベータ版' : 'BETA 測試中';
  const betaNoticeText =
    lang === 'en'
      ? 'Public Beta — This title is actively being polished and expanded. You can launch and try it in your browser right now!'
      : lang === 'ja'
      ? '公開ベータ版 — 現在も積極的にブラッシュアップ・機能追加を行っています。ブラウザから今すぐ先行体験できます！'
      : '公開測試版 — 本作品目前正持續積極打磨與擴充內容，您仍可直接點擊上方按鈕立即搶先體驗！';
  const genreLabel = (tag) => t.games.genreNames?.[tag] || tag;

  const supportedLangRows = [
    { label: '繁體中文', ui: true, subs: true },
    { label: 'English', ui: true, subs: true },
    { label: '日本語', ui: true, subs: true },
  ];

  return (
    <section className="section">
      <div className="container">
        {/* Top Breadcrumb */}
        <nav className="manga-breadcrumb" aria-label="Breadcrumb">
          <Link to="/" className="ink-link">
            {t.nav.home}
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/games" className="ink-link">
            {t.store.breadcrumbStore}
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{title}</span>
        </nav>

        {/* Steam Store Title Row */}
        <header className="store-header">
          <div className="store-title-block">
            <p className="eyebrow">
              {isTool ? t.games.categoryTools : t.games.categoryGames} ·{' '}
              {isBeta ? betaLabel : isLive ? t.games.statusLive : t.games.statusUpcoming}
            </p>
            <h1 className="store-title" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <span>{title}</span>
              {isBeta && (
                <span className="beta-pill is-lg" data-testid="detail-beta-badge">
                  {betaLabel}
                </span>
              )}
            </h1>
          </div>
          <Link to="/games" className="btn-secondary store-back-btn">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>{t.store.backToStore}</span>
          </Link>
        </header>

        {/* Top Steam Hero 2-Column */}
        <div className="store-hero-grid">
          {/* Left: 16:9 Main Visual */}
          <div className="ve-card store-media-card">
            <figure className="store-hero-media">
              {thumbPath ? (
                <img
                  src={`${base}${thumbPath}`}
                  alt={title}
                  className="store-hero-img"
                />
              ) : (
                <div className="lib-art-fallback" aria-hidden="true">
                  {title}
                </div>
              )}
              {isBeta && (
                <span className="beta-ribbon-badge">
                  {betaLabel}
                </span>
              )}
              <span className={`wax-seal lib-seal${isLive ? '' : ' is-draft'}`} aria-hidden="true">
                <span>{isLive ? 'live' : 'soon'}</span>
              </span>
            </figure>
          </div>

          {/* Right: Steam Product Summary Card */}
          <aside className="ve-card store-summary-card">
            {thumbPath && (
              <div className="store-mini-header">
                <img src={`${base}${thumbPath}`} alt="" aria-hidden="true" className="store-mini-img" />
              </div>
            )}

            <p className="store-short-desc">{shortDesc}</p>

            <dl className="store-meta-dl">
              <div className="store-meta-row">
                <dt>{t.store.metaStatus}</dt>
                <dd>{isBeta ? betaLabel : isLive ? t.games.statusLive : t.games.statusUpcoming}</dd>
              </div>
              <div className="store-meta-row">
                <dt>{t.store.metaCategory}</dt>
                <dd>{isTool ? t.games.categoryTools : t.games.categoryGames}</dd>
              </div>
              {item.engine && (
                <div className="store-meta-row">
                  <dt>{t.store.metaEngine}</dt>
                  <dd>{item.engine}</dd>
                </div>
              )}
              {item.platforms?.length > 0 && (
                <div className="store-meta-row">
                  <dt>{t.store.metaPlatforms}</dt>
                  <dd>{item.platforms.join(' · ')}</dd>
                </div>
              )}
            </dl>

            <div className="store-tag-row">
              {(item.tags || []).map((tag) => (
                <span key={tag} className="tag-pill brass">
                  {genreLabel(tag)}
                </span>
              ))}
            </div>
          </aside>
        </div>

        {/* Steam-Style Action & Direct Downloads Box */}
        <section className="ve-card store-action-box" aria-label={t.store.actionBoxLabel}>
          <div className="store-launch-bar">
            <div className="store-launch-copy">
              <h2 className="store-launch-heading">
                {isTool ? (
                  <Wrench size={18} aria-hidden="true" />
                ) : (
                  <Play size={18} fill="currentColor" aria-hidden="true" />
                )}
                <span>{title}</span>
              </h2>
              <p className="t-meta" style={{ margin: 0 }}>
                {item.engine || 'Cyber Pantheon'} · {t.store.freeOpenSource}
              </p>
            </div>

            <div className="store-launch-actions">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary store-primary-cta"
              >
                <span>{isTool ? t.games.launchTool : t.games.playInBrowser}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>

              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <GitBranch size={14} aria-hidden="true" />
                <span>{t.store.githubRepo}</span>
              </a>

              {item.id === 'cyber-pantheon-remote' && (
                <Link
                  to="/privacy/remote"
                  className="btn-secondary"
                  data-testid="remote-privacy-link"
                >
                  <ShieldCheck size={14} aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Privacy Policy'
                      : lang === 'ja'
                      ? 'プライバシーポリシー'
                      : '隱私權政策'}
                  </span>
                </Link>
              )}
            </div>
          </div>

          {isBeta && (
            <div className="store-beta-notice" role="note" data-testid="detail-beta-notice">
              <span className="beta-pill">{betaLabel}</span>
              <span>{betaNoticeText}</span>
            </div>
          )}

          {downloads.length > 0 && (
            <div className="store-downloads-section">
              <p className="store-downloads-label">
                <Download size={14} aria-hidden="true" />
                <span>{t.store.directDownloads}</span>
              </p>
              <ul className="store-downloads-list" role="list">
                {downloads.map((dl, idx) => {
                  const dlLabel = dl.label?.[lang] || dl.label?.['zh-TW'] || dl.platform;
                  const dlNote = dl.note?.[lang] || dl.note?.['zh-TW'] || '';
                  return (
                    <li key={idx} className="store-download-row">
                      <div className="store-download-info">
                        <div className="store-download-head">
                          <strong>{dlLabel}</strong>
                          {dl.version && <span className="tag-pill brass">{dl.version}</span>}
                          {dl.platform && <span className="tag-pill">{dl.platform}</span>}
                        </div>
                        {dlNote && <p className="t-meta" style={{ margin: '0.25rem 0 0' }}>{dlNote}</p>}
                      </div>

                      <a
                        href={dl.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary store-download-btn"
                      >
                        <Download size={13} aria-hidden="true" />
                        <span>{t.store.downloadNow}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>

        {/* Lower Detail 2-Column */}
        <div className="store-lower-grid">
          {/* Left: About + UI Screenshots + Key Features + Quick Start */}
          <article className="store-detail-main">
            {screenshots.length > 0 && (
              <section className="ve-card store-detail-section">
                <h2 className="wiki-h2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ImageIcon size={18} aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Interface Previews'
                      : lang === 'ja'
                      ? '画面プレビュー'
                      : '介面實機預覽'}
                  </span>
                </h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: 'var(--sp-3)',
                    marginTop: '0.85rem',
                  }}
                >
                  {screenshots.map((shot, i) => {
                    const cap = shot.caption?.[lang] || shot.caption?.['zh-TW'] || '';
                    const fullSrc = `${base}${shot.src}`;
                    return (
                      <button
                        key={shot.src || i}
                        type="button"
                        onClick={() => setLightboxShot({ src: fullSrc, caption: cap })}
                        style={{
                          padding: 0,
                          border: '1px solid var(--rule)',
                          borderRadius: 'var(--radius-1)',
                          overflow: 'hidden',
                          background: 'rgba(10, 9, 18, 0.72)',
                          cursor: 'pointer',
                          textAlign: 'left',
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                      >
                        <img
                          src={fullSrc}
                          alt={cap || title}
                          loading="lazy"
                          style={{
                            width: '100%',
                            aspectRatio: '9 / 16',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                        {cap && (
                          <span
                            style={{
                              padding: '0.5rem 0.65rem',
                              fontSize: 'var(--fs-xs)',
                              color: 'var(--text-2)',
                              lineHeight: 1.4,
                            }}
                          >
                            {cap}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            <section className="ve-card store-detail-section">
              <h2 className="wiki-h2">
                {isTool ? t.store.aboutTool : t.store.aboutGame}
              </h2>
              <p className="wiki-body-p">{longDesc}</p>
            </section>

            {features.length > 0 && (
              <section className="ve-card store-detail-section">
                <h2 className="wiki-h2">{t.store.keyFeatures}</h2>
                <ul className="plugin-features store-features-list">
                  {features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </section>
            )}

            <section className="ve-card store-detail-section">
              <h2 className="wiki-h2">
                <Cpu size={18} aria-hidden="true" />
                <span>{t.store.systemReqTitle}</span>
              </h2>
              <p className="wiki-body-p">
                {isTool ? t.store.toolReqBody : t.store.gameReqBody}
              </p>
            </section>
          </article>

          {/* Right: Steam Supported Languages Table + More Titles */}
          <aside className="store-detail-aside">
            <div className="ve-card store-aside-card">
              <h3 className="store-aside-heading">
                <Globe size={15} aria-hidden="true" />
                <span>{t.store.languagesTitle}</span>
              </h3>
              <table className="store-lang-table">
                <thead>
                  <tr>
                    <th scope="col">{t.store.langCol}</th>
                    <th scope="col">{t.store.uiCol}</th>
                    <th scope="col">{t.store.subsCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {supportedLangRows.map((row) => (
                    <tr key={row.label}>
                      <td>{row.label}</td>
                      <td>
                        <Check size={14} className="store-check" aria-label="Yes" />
                      </td>
                      <td>
                        <Check size={14} className="store-check" aria-label="Yes" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="ve-card store-aside-card">
              <h3 className="store-aside-heading">
                <Monitor size={15} aria-hidden="true" />
                <span>{t.store.moreTitles}</span>
              </h3>
              <ul className="store-more-list" role="list">
                {moreItems.map((m) => {
                  const mTitle = m.title?.[lang] || m.title?.['zh-TW'];
                  const mThumb = m.thumbnail || m.thumb;
                  return (
                    <li key={m.id}>
                      <Link to={`/games/${m.id}`} className="store-more-item">
                        {mThumb && (
                          <img src={`${base}${mThumb}`} alt="" aria-hidden="true" className="store-more-thumb" />
                        )}
                        <div className="store-more-text">
                          <span className="store-more-name">{mTitle}</span>
                          <span className="t-meta">
                            {(m.tags || []).map((tg) => genreLabel(tg)).join(' · ')}
                          </span>
                        </div>
                        <ChevronRight size={14} aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {lightboxShot && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxShot(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1200,
            background: 'rgba(6, 5, 12, 0.88)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            gap: '0.75rem',
          }}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={() => setLightboxShot(null)}
            className="btn-secondary"
            style={{ position: 'absolute', top: '1rem', right: '1rem' }}
          >
            <X size={16} aria-hidden="true" />
          </button>
          <img
            src={lightboxShot.src}
            alt={lightboxShot.caption || title}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxHeight: '84dvh',
              maxWidth: '92vw',
              borderRadius: 'var(--radius-1)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.65)',
            }}
          />
          {lightboxShot.caption && (
            <p className="t-meta" style={{ color: 'var(--text-1)', margin: 0 }}>
              {lightboxShot.caption}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
