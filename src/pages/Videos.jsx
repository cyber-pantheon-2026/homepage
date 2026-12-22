import React, { useMemo, useState } from 'react';
import { ArrowDownWideNarrow, ArrowUpNarrowWide, ExternalLink, Film, Play } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { VIDEOS } from '../data/videos';

function VideoCard({ video, lang, t, isPlaying, onPlay }) {
  const title = video.title[lang] || video.title['zh-TW'];
  const desc = video.description[lang] || video.description['zh-TW'];
  const thumbUrl = `https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`;
  const fallbackThumb = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`;

  return (
    <article className="ve-card video-card is-mv">
      <div className="video-frame is-mv">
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
              onError={(e) => {
                if (e.currentTarget.src !== fallbackThumb) {
                  e.currentTarget.src = fallbackThumb;
                }
              }}
            />
            <span className="video-play-medallion" aria-hidden="true">
              <Play size={28} fill="currentColor" />
            </span>
            <span className="video-work-badge">#{video.workNumber}</span>
          </button>
        )}
      </div>

      <div className="video-card-body">
        <div className="video-card-meta-row">
          <span className="tag-pill brass">{t.videos.badgeMv}</span>
          <span className="t-meta">16:9 HD · #{video.workNumber}</span>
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
  const [sortOrder, setSortOrder] = useState('desc');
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

        {/* Clean High-Res Theater Bar */}
        <div className="ve-card video-toolbar">
          <div className="video-section-title" style={{ fontSize: 'var(--fs-md)' }}>
            <Film size={18} aria-hidden="true" />
            <span>{t.videos.sectionMv}</span>
            <span className="t-meta" style={{ marginLeft: '0.4rem' }}>
              {t.videos.countLabel.replace('{n}', String(sortedVideos.length))}
            </span>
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

        {/* High-Definition 16:9 Official MVs */}
        <div className="video-mv-grid">
          {sortedVideos.map((v) => (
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
    </section>
  );
}
