import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, ExternalLink, Search, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CHARACTER_CATEGORIES, CHARACTERS } from '../data/characters';

export default function Characters() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [dossierView, setDossierView] = useState('portrait');
  const dialogRef = useRef(null);
  const base = import.meta.env.BASE_URL;

  useEffect(() => {
    const focusId = searchParams.get('focus');
    if (focusId) {
      const found = CHARACTERS.find((c) => c.id === focusId);
      if (found) setSelected(found);
    }
  }, [searchParams]);

  useEffect(() => {
    setDossierView('portrait');
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) {
      dialog.showModal();
    } else if (!selected && dialog.open) {
      dialog.close();
    }
  }, [selected]);

  const closeModal = () => {
    setSelected(null);
    if (searchParams.has('focus')) {
      searchParams.delete('focus');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const categoryLabels = {
    all: t.characters.all,
    ai: t.characters.ai,
    western: t.characters.western,
    asian: t.characters.asian,
    vtuber: t.characters.vtuber,
    hololive: t.characters.hololive,
    meme: t.characters.meme,
  };

  const categoryCounts = useMemo(() => {
    const counts = { all: CHARACTERS.length };
    CHARACTER_CATEGORIES.forEach((cat) => {
      if (cat !== 'all') {
        counts[cat] = CHARACTERS.filter((c) => c.category === cat).length;
      }
    });
    return counts;
  }, []);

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

  const getSealGlyph = (char) => {
    const alias = char.aliases?.[0] || char.name.ja || char.name.en || 'C';
    return Array.from(alias)[0];
  };

  return (
    <section className="library container">
      {/* Left Ledger Sidebar */}
      <aside className="lib-sidebar" aria-label={t.characters.eyebrow}>
        <label className="lib-search" htmlFor="characters-search">
          <Search size={15} aria-hidden="true" />
          <input
            id="characters-search"
            name="characters-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.characters.searchPlaceholder}
            aria-label={t.characters.searchPlaceholder}
          />
        </label>

        <details className="lib-group" open>
          <summary>
            <span>{t.characters.eyebrow}</span>
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <ul role="list">
            {CHARACTER_CATEGORIES.map((cat) => (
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
      </aside>

      {/* Main Archive */}
      <div className="lib-main">
        <header className="lib-head">
          <p className="eyebrow">{t.characters.eyebrow}</p>
          <h1 className="lib-title">{t.characters.title}</h1>
          <p className="lib-meta" aria-live="polite">
            {filtered.length} {t.characters.countLabel} · {t.characters.subtitle}
          </p>
        </header>

        {(category === 'hololive' || category === 'meme') && (
          <div className="paper" style={{ padding: 'var(--sp-4) var(--sp-5)', marginBottom: 'var(--sp-5)' }}>
            <p className="meta" style={{ margin: 0 }}>
              {category === 'hololive' ? t.characters.hololiveNote : t.characters.memeNote}
            </p>
          </div>
        )}

        {filtered.length === 0 ? (
          <p className="lib-empty">{t.characters.empty}</p>
        ) : (
          <ul className="characters-grid" role="list">
            {filtered.map((char) => {
              const charName = char.name[lang] || char.name['zh-TW'];
              const accent = char.palette?.[0] || '#24395a';
              return (
                <li key={char.id} className="ve-card char-card">
                  <div className="char-portrait-wrap" style={{ '--char-accent': accent }}>
                    {char.image ? (
                      <img
                        src={`${base}${char.image}`}
                        alt={charName}
                        loading="lazy"
                        className="char-portrait"
                      />
                    ) : (
                      <div className="wax-seal" style={{ '--s': '5.5rem' }} aria-hidden="true">
                        <span>{getSealGlyph(char)}</span>
                      </div>
                    )}
                    {char.voice && char.voice !== 'N/A' && (
                      <span className="char-voice-chip">{char.voice}</span>
                    )}
                  </div>

                  <div className="char-body">
                    <p className="t-meta" style={{ margin: 0 }}>
                      {categoryLabels[char.category]} · {char.faction[lang] || char.faction['zh-TW']}
                    </p>

                    <h2 style={{ margin: 0 }}>
                      <button
                        type="button"
                        className="char-card-hit"
                        onClick={() => setSelected(char)}
                      >
                        {charName}
                      </button>
                    </h2>

                    <p className="char-bio">{char.bio[lang] || char.bio['zh-TW']}</p>

                    {char.palette && (
                      <div className="swatch-strip" aria-label={t.characters.paletteLabel}>
                        {char.palette.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            className="swatch-chip"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    )}

                    <div className="char-links">
                      {char.links.map((lk) => (
                        <a
                          key={lk.url}
                          href={lk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="char-link-chip"
                        >
                          <span>{lk.label}</span>
                          <ExternalLink size={11} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Parchment Archive Colophon */}
        <article className="paper lib-comics-note" style={{ padding: 'var(--sp-5) var(--sp-6)' }}>
          <p className="meta" style={{ marginBottom: '0.35rem' }}>
            {t.characters.eyebrow} · ARCHIVE NOTE
          </p>
          <p style={{ margin: 0 }}>
            {t.characters.hololiveNote} {t.characters.memeNote}
          </p>
        </article>
      </div>

      {/* Native <dialog> Parchment Character Dossier */}
      <dialog
        ref={dialogRef}
        className="dossier-dialog"
        aria-labelledby="char-dossier-title"
        onClose={closeModal}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        {selected && (
          <div className="paper dossier-frame">
            <div className="dossier-topbar">
              <span className="meta">
                {t.characters.dossierHeader} · {categoryLabels[selected.category]}
              </span>
              <button
                type="button"
                className="dossier-close-inline"
                onClick={closeModal}
                aria-label={t.characters.closeModal}
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            <div className="dossier-scroll">
              <div className={`dossier-grid${dossierView === 'turnaround' ? ' is-turnaround' : ''}`}>
                <div className="dossier-portrait-col">
                  <div
                    className={`dossier-portrait-frame${dossierView === 'turnaround' ? ' is-turnaround' : ''}`}
                    style={{ '--char-accent': selected.palette?.[0] || '#24395a' }}
                  >
                    {selected.image ? (
                      <img
                        src={`${base}${dossierView === 'turnaround' && selected.turnaround ? selected.turnaround : selected.image}`}
                        alt={selected.name[lang] || selected.name['zh-TW']}
                      />
                    ) : (
                      <div className="wax-seal" style={{ '--s': '5.5rem' }} aria-hidden="true">
                        <span>{getSealGlyph(selected)}</span>
                      </div>
                    )}
                  </div>

                  {selected.turnaround && (
                    <div className="dossier-view-toggle" role="group" aria-label={t.characters.dossierHeader}>
                      <button
                        type="button"
                        className="dossier-view-btn"
                        aria-pressed={dossierView === 'portrait'}
                        onClick={() => setDossierView('portrait')}
                      >
                        {t.characters.viewPortrait}
                      </button>
                      <button
                        type="button"
                        className="dossier-view-btn"
                        aria-pressed={dossierView === 'turnaround'}
                        onClick={() => setDossierView('turnaround')}
                      >
                        {t.characters.viewTurnaround}
                      </button>
                    </div>
                  )}

                  {selected.palette && (
                    <div className="dossier-palette-box">
                      <p className="meta" style={{ margin: '0 0 0.4rem' }}>
                        {t.characters.paletteLabel}
                      </p>
                      <div className="dossier-swatch-list">
                        {selected.palette.map((hex) => (
                          <span key={hex} className="tag-pill dossier-swatch-pill">
                            <span
                              className="swatch-chip"
                              style={{ backgroundColor: hex, width: '11px', height: '10px' }}
                            />
                            {hex}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="dossier-info-col">
                  <p className="meta" style={{ margin: '0 0 0.35rem' }}>
                    {selected.faction[lang] || selected.faction['zh-TW']}
                    {selected.voice && selected.voice !== 'N/A'
                      ? ` · ${t.characters.voiceLabel}：${selected.voice}`
                      : ''}
                  </p>

                  <h2
                    id="char-dossier-title"
                    className="letterpress-on-paper"
                    style={{ margin: '0 0 0.45rem' }}
                  >
                    {selected.name[lang] || selected.name['zh-TW']}
                  </h2>

                  <p className="meta dossier-aliases" style={{ margin: '0 0 1rem' }}>
                    {selected.vendor}
                    {selected.aliases?.length ? ` · ${selected.aliases.join(' / ')}` : ''}
                  </p>

                  <hr className="dossier-divider" />

                  <p className="dropcap dossier-bio-text">
                    {selected.bio[lang] || selected.bio['zh-TW']}
                  </p>

                  <div className="dossier-links-block">
                    <p className="meta" style={{ margin: '0 0 0.55rem' }}>
                      {t.characters.linksLabel}
                    </p>
                    <div className="dossier-links-row">
                      {selected.links.map((lk) => (
                        <a
                          key={lk.url}
                          href={lk.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary dossier-link-btn"
                        >
                          <span>{lk.label}</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
