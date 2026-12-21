import React, { useMemo, useState } from 'react';
import { ArrowDownWideNarrow, ArrowUpNarrowWide, ExternalLink, Film, Play, Smartphone } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { VIDEOS } from '../data/videos';

function VideoCard({ video, lang, t, isPlaying, onPlay }) {
  const title = video.title[lang] || video.title['zh-TW'];
  const desc = video.description[lang] || video.description['zh-TW'];
  const isShort = video.type === 'short';
  const thumbUrl = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`;

  return (
    <article className={`ve-card video-card${isShort ? ' is-short' : ' is-mv'}`}>
      <div className={`video-frame${isShort ? ' is-short' : ' is-mv'}`}>
        {isPlaying ? (
          <iframe
            src={embedUrl}
            title={title}
            className="video-iframe"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            className="video-poster-btn"
            onClick={onPlay}
            aria-label={`${t.videos.playInline}: ${title}`}
          >
            <img
              src={thumbUrl}
              alt={title}
              loading="lazy"
              className="video-poster-img"
            />
            <span className="video-play-medallion" aria-hidden="true">
              <Play size={isShort ? 22 : 28} fill="currentColor" />
            </span>
            <span className="video-work-badge">#{video.workNumber}</span>
          </button>
        )}
      </div>

      <div className="video-card-body">
        <div className="video-card-meta-row">
          <span className={`tag-pill${isShort ? '' : ' brass'}`}>
            {isShort ? t.videos.badgeShort : t.videos.badgeMv}
          </span>
          <span className="t-meta">#{video.workNumber}</span>
        </div>

        <h3 className="video-card-title">{title}</h3>
        <p className="video-card-desc">{desc}</p>

        <div className="video-card-footer">
          {!isPlaying && (
            <button type="button" className="btn-primary video-play-cta" onClick={onPlay}>
              <Play size={13} fill="currentColor" aria-hidden="true" />
              <span>{t.videos.playInline}</span>
            </button>
          )}
          <a
            href={video.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary video-yt-link"
          >
            <span>{t.videos.openYoutube}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Videos() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState('all'); // 'all' | 'mv' | 'short'
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' | 'asc'
  const [playingIds, setPlayingIds] = useState(() => new Set());

  const playVideo = (id) => {
    setPlayingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const sortedVideos = useMemo(() => {
    const list = [...VIDEOS];
    list.sort((a, b) => (sortOrder === 'desc' ? b.order - a.order : a.order - b.order));
    return list;
  }, [sortOrder]);

  const mvList = useMemo(() => sortedVideos.filter((v) => v.type === 'mv'), [sortedVideos]);
  const shortList = useMemo(() => sortedVideos.filter((v) => v.type === 'short'), [sortedVideos]);

  const filterTabs = [
    { key: 'all', label: `${t.videos.filterAll} (${VIDEOS.length})` },
    { key: 'mv', label: `${t.videos.filterMv} (${mvList.length})` },
    { key: 'short', label: `${t.videos.filterShort} (${shortList.length})` },
  ];

  return (
    <section className="section">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{t.videos.eyebrow}</p>
          <h1 className="hero-title" style={{ fontSize: 'var(--fs-2xl)' }}>
            {t.videos.title}
          </h1>
          <p className="t-lead">{t.videos.subtitle}</p>
        </header>

        {/* Filter & Sort Bar */}
        <div className="ve-card video-toolbar">
          <div className="manga-filter-pills" role="group" aria-label={t.videos.filterLabel}>
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`manga-filter-btn${filter === tab.key ? ' active' : ''}`}
                aria-pressed={filter === tab.key}
                onClick={() => setFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn-secondary manga-order-btn"
            onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
          >
            {sortOrder === 'desc' ? (
              <ArrowDownWideNarrow size={14} aria-hidden="true" />
            ) : (
              <ArrowUpNarrowWide size={14} aria-hidden="true" />
            )}
            <span>{sortOrder === 'desc' ? t.videos.sortNewest : t.videos.sortOldest}</span>
          </button>
        </div>

        {/* Section 1: 16:9 Long-Form Music MVs */}
        {(filter === 'all' || filter === 'mv') && (
          <div className="video-section-block">
            <div className="video-section-head">
              <h2 className="section-title video-section-title">
                <Film size={20} aria-hidden="true" />
                <span>{t.videos.sectionMv}</span>
              </h2>
              <span className="t-meta">16:9 · {mvList.length}</span>
            </div>
            <div className="video-mv-grid">
              {mvList.map((v) => (
                <VideoCard
                  key={v.id}
                  video={v}
                  lang={lang}
                  t={t}
                  isPlaying={playingIds.has(v.id)}
                  onPlay={() => playVideo(v.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Section 2: 9:16 Vertical Shorts */}
        {(filter === 'all' || filter === 'short') && (
          <div className="video-section-block">
            <div className="video-section-head">
              <h2 className="section-title video-section-title">
                <Smartphone size={20} aria-hidden="true" />
                <span>{t.videos.sectionShorts}</span>
              </h2>
              <span className="t-meta">9:16 · {shortList.length}</span>
            </div>
            <div className="video-shorts-grid">
              {shortList.map((v) => (
                <VideoCard
                  key={v.id}
                  video={v}
                  lang={lang}
                  t={t}
                  isPlaying={playingIds.has(v.id)}
                  onPlay={() => playVideo(v.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
