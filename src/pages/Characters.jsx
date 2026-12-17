import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExternalLink, Search, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CHARACTER_CATEGORIES, CHARACTERS } from '../data/characters';

export default function Characters() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const base = import.meta.env.BASE_URL;

  useEffect(() => {
    const focusId = searchParams.get('focus');
    if (focusId) {
      const found = CHARACTERS.find((c) => c.id === focusId);
      if (found) setSelected(found);
    }
  }, [searchParams]);

  const closeModal = () => {
    setSelected(null);
    if (searchParams.has('focus')) {
      searchParams.delete('focus');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const categoryLabels = {
    all: t.characters.all,
    western: t.characters.western,
    eastern: t.characters.eastern,
    vtuber: t.characters.vtuber,
    hololive: t.characters.hololive,
    meme: t.characters.meme,
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHARACTERS.filter((c) => {
      if (category !== 'all' && c.category !== category) return false;
      if (!q) return true;
      const haystack = [
        c.id,
        c.name['zh-TW'],
        c.name.en,
        c.name.ja,
        c.faction['zh-TW'],
        c.faction.en,
        c.faction.ja,
        c.vendor,
        ...(c.aliases || []),
        c.bio[lang] || '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query, lang]);

  return (
    <section className="section" style={{ paddingTop: '2.2rem' }}>
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">{t.characters.eyebrow}</div>
          <h1 className="section-title">{t.characters.title}</h1>
          <p className="section-desc">{t.characters.subtitle}</p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              id="characters-search"
              name="characters-search"
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.characters.searchPlaceholder}
              aria-label={t.characters.searchPlaceholder}
            />
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Character Categories">
            {CHARACTER_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-tab${category === cat ? ' active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Context Note & Count */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1.4rem' }}>
          <span className="tag-pill gold">
            <Sparkles size={13} />
            {filtered.length} {t.characters.countLabel}
          </span>
          {category === 'hololive' && (
            <span style={{ fontSize: '0.84rem', color: 'var(--parchment-muted)' }}>{t.characters.hololiveNote}</span>
          )}
          {category === 'meme' && (
            <span style={{ fontSize: '0.84rem', color: 'var(--parchment-muted)' }}>{t.characters.memeNote}</span>
          )}
        </div>

        {/* Characters Grid */}
        {filtered.length === 0 ? (
          <div className="ve-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--parchment-muted)' }}>
            {t.characters.empty}
          </div>
        ) : (
          <div className="characters-grid">
            {filtered.map((char) => (
              <article
                key={char.id}
                className="ve-card char-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelected(char)}
              >
                <div className="char-portrait-wrap">
                  {char.image ? (
                    <img
                      src={`${base}${char.image}`}
                      alt={char.name[lang] || char.name['zh-TW']}
                      loading="lazy"
                      className="char-portrait"
                    />
                  ) : (
                    <div
                      className="char-monogram"
                      style={{
                        background: `radial-gradient(circle, ${char.palette?.[0] || '#8b5cf6'}33, rgba(16,10,30,0.92))`,
                      }}
                    >
                      <span>{char.monogram || '✦'}</span>
                    </div>
                  )}
                  <span
                    className="tag-pill gold"
                    style={{ position: 'absolute', top: '12px', left: '12px', backdropFilter: 'blur(8px)' }}
                  >
                    {categoryLabels[char.category]}
                  </span>
                  {char.voice && char.voice !== 'N/A' && (
                    <span
                      className="tag-pill"
                      style={{ position: 'absolute', top: '12px', right: '12px', backdropFilter: 'blur(8px)' }}
                    >
                      {char.voice}
                    </span>
                  )}
                </div>

                <div className="char-body">
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--gold)', fontWeight: 600 }}>
                      {char.faction[lang] || char.faction['zh-TW']}
                    </div>
                    <h2 style={{ margin: '0.2rem 0 0', fontFamily: 'var(--font-display)', fontSize: '1.45rem', color: 'var(--parchment)', lineHeight: 1.25 }}>
                      {char.name[lang] || char.name['zh-TW']}
                    </h2>
                  </div>

                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--parchment-muted)', lineHeight: 1.6 }}>
                    {char.bio[lang] || char.bio['zh-TW']}
                  </p>

                  {char.palette && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}>
                      {char.palette.map((hex) => (
                        <span
                          key={hex}
                          title={hex}
                          style={{
                            width: '14px',
                            height: '14px',
                            borderRadius: '50%',
                            background: hex,
                            border: '1px solid rgba(255,255,255,0.35)',
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Link Wall */}
                  <div className="char-links" onClick={(e) => e.stopPropagation()}>
                    {char.links.map((lk) => (
                      <a
                        key={lk.url}
                        href={lk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="char-link-chip"
                      >
                        <span>{lk.label}</span>
                        <ExternalLink size={11} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Character Dossier Modal */}
      {selected && (
        <div className="modal-backdrop" onClick={closeModal} role="dialog" aria-modal="true">
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ position: 'relative', padding: '1.75rem' }}>
              <button
                type="button"
                onClick={closeModal}
                aria-label={t.characters.closeModal}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  border: '1px solid var(--border-filigree)',
                  background: 'rgba(255,255,255,0.06)',
                  color: 'var(--gold-bright)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={18} />
              </button>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.4rem', alignItems: 'center' }}>
                <div
                  style={{
                    width: '150px',
                    height: '180px',
                    borderRadius: '16px',
                    border: '1px solid var(--border-filigree)',
                    background: 'radial-gradient(circle, rgba(167,139,250,0.22), rgba(15,10,28,0.9))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  {selected.image ? (
                    <img
                      src={`${base}${selected.image}`}
                      alt={selected.name[lang] || selected.name['zh-TW']}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '0.4rem' }}
                    />
                  ) : (
                    <div className="char-monogram" style={{ width: '96px', height: '96px', fontSize: '2rem' }}>
                      {selected.monogram || '✦'}
                    </div>
                  )}
                </div>

                <div style={{ flex: 1, minWidth: '220px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.5rem' }}>
                    <span className="tag-pill gold">{categoryLabels[selected.category]}</span>
                    <span className="tag-pill">{selected.faction[lang] || selected.faction['zh-TW']}</span>
                    {selected.voice && selected.voice !== 'N/A' && (
                      <span className="tag-pill rose">
                        {t.characters.voiceLabel}: {selected.voice}
                      </span>
                    )}
                  </div>
                  <h2 style={{ margin: '0 0 0.35rem', fontFamily: 'var(--font-display)', fontSize: '1.9rem', color: 'var(--gold-bright)' }}>
                    {selected.name[lang] || selected.name['zh-TW']}
                  </h2>
                  <div style={{ fontSize: '0.85rem', color: 'var(--parchment-muted)', marginBottom: '0.6rem' }}>
                    {selected.vendor}
                    {selected.aliases?.length ? ` · ${selected.aliases.join(' / ')}` : ''}
                  </div>
                  <p style={{ margin: 0, color: 'var(--parchment-soft)', fontSize: '0.96rem', lineHeight: 1.7 }}>
                    {selected.bio[lang] || selected.bio['zh-TW']}
                  </p>
                </div>
              </div>

              {selected.palette && (
                <div style={{ marginTop: '1.4rem' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--gold)', fontWeight: 600, marginBottom: '0.5rem' }}>
                    {t.characters.paletteLabel}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {selected.palette.map((hex) => (
                      <span key={hex} className="tag-pill" style={{ gap: '0.45rem' }}>
                        <span
                          style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            background: hex,
                            border: '1px solid rgba(255,255,255,0.4)',
                          }}
                        />
                        {hex}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ marginTop: '1.4rem' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--gold)', fontWeight: 600, marginBottom: '0.55rem' }}>
                  {t.characters.linksLabel}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                  {selected.links.map((lk) => (
                    <a
                      key={lk.url}
                      href={lk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ padding: '0.52rem 1.05rem', fontSize: '0.86rem' }}
                    >
                      <span>{lk.label}</span>
                      <ExternalLink size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
