import React, { useMemo, useState } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ChevronDown, ExternalLink, Layers, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  CHARACTER_CATEGORIES,
  PRIMARY_CHARACTERS,
  getCharacterVariants,
} from '../data/characters';

export default function Characters() {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const base = import.meta.env.BASE_URL;

  // Backward-compatible redirect from legacy /characters?focus=<id> URLs to Wiki subpage
  const focusId = searchParams.get('focus');
  if (focusId) {
    return <Navigate to={`/characters/${focusId}`} replace />;
  }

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
    const counts = { all: PRIMARY_CHARACTERS.length };
    CHARACTER_CATEGORIES.forEach((cat) => {
      if (cat !== 'all') {
        counts[cat] = PRIMARY_CHARACTERS.filter((c) => c.category === cat).length;
      }
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRIMARY_CHARACTERS.filter((c) => {
      if (category !== 'all' && c.category !== category) return false;
      if (!q) return true;
      const variants = getCharacterVariants(c.id);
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
        ...variants.flatMap((v) => [v.id, v.name['zh-TW'], v.name.en, v.name.ja, ...(v.aliases || [])]),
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
              const variants = getCharacterVariants(char.id);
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
                    {variants.length > 0 && (
                      <span className="char-forms-chip">
                        <Layers size={11} aria-hidden="true" />
                        <span>+{variants.length}</span>
                      </span>
                    )}
                  </div>

                  <div className="char-body">
                    <p className="t-meta" style={{ margin: 0 }}>
                      {categoryLabels[char.category]} · {char.faction[lang] || char.faction['zh-TW']}
                    </p>

                    <h2 style={{ margin: 0 }}>
                      <Link to={`/characters/${char.id}`} className="char-card-hit">
                        {charName}
                      </Link>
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
            {t.characters.eyebrow}
          </p>
          <p style={{ margin: 0 }}>
            {t.characters.hololiveNote} {t.characters.memeNote}
          </p>
        </article>
      </div>
    </section>
  );
}
