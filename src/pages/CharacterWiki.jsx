import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, ExternalLink, Film, Gamepad2, Layers } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  CHARACTERS,
  PRIMARY_CHARACTERS,
  getCharacterVariants,
} from '../data/characters';
import { CHARACTER_WIKI_LORE } from '../data/characterWikiLore';

export default function CharacterWiki() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const { lang, t } = useLanguage();
  const base = import.meta.env.BASE_URL;

  const rawChar = useMemo(() => CHARACTERS.find((c) => c.id === slug) || null, [slug]);

  // If someone visits a variant URL directly (e.g. /characters/gemini-neon), redirect to parent wiki with ?form=
  if (rawChar?.variantOf) {
    return <Navigate to={`/characters/${rawChar.variantOf}?form=${rawChar.id}`} replace />;
  }

  const char = rawChar;
  const variants = useMemo(() => (char ? getCharacterVariants(char.id) : []), [char]);
  const lore = char ? CHARACTER_WIKI_LORE[char.id] || null : null;

  const initialForm = searchParams.get('form');
  const [activeFormId, setActiveFormId] = useState(() =>
    initialForm && variants.some((v) => v.id === initialForm) ? initialForm : 'main'
  );
  const [showTurnaround, setShowTurnaround] = useState(false);

  useEffect(() => {
    const reqForm = searchParams.get('form');
    setActiveFormId(reqForm && variants.some((v) => v.id === reqForm) ? reqForm : 'main');
    setShowTurnaround(false);
  }, [slug, searchParams, variants]);

  if (!char) {
    return (
      <section className="section">
        <div className="container">
          <p className="t-lead">{t.characters.empty}</p>
          <Link to="/characters" className="btn-secondary" style={{ marginTop: 'var(--sp-4)' }}>
            <ArrowLeft size={15} aria-hidden="true" />
            <span>{t.wiki.backToArchive}</span>
          </Link>
        </div>
      </section>
    );
  }

  const categoryLabels = {
    ai: t.characters.ai,
    western: t.characters.western,
    asian: t.characters.asian,
    vtuber: t.characters.vtuber,
    hololive: t.characters.hololive,
    meme: t.characters.meme,
  };

  const activeForm =
    activeFormId === 'main' ? char : variants.find((v) => v.id === activeFormId) || char;
  const activeImgSrc =
    showTurnaround && activeForm.turnaround
      ? `${base}${activeForm.turnaround}`
      : activeForm.image
        ? `${base}${activeForm.image}`
        : '';

  const charName = char.name[lang] || char.name['zh-TW'];
  const accent = activeForm.palette?.[0] || char.palette?.[0] || '#24395a';

  const primaryIdx = PRIMARY_CHARACTERS.findIndex((c) => c.id === char.id);
  const prevChar = primaryIdx > 0 ? PRIMARY_CHARACTERS[primaryIdx - 1] : null;
  const nextChar =
    primaryIdx >= 0 && primaryIdx < PRIMARY_CHARACTERS.length - 1
      ? PRIMARY_CHARACTERS[primaryIdx + 1]
      : null;

  const tocItems = [
    { id: 'overview', label: t.wiki.secOverview },
    ...(lore?.appearance ? [{ id: 'appearance', label: t.wiki.secAppearance }] : []),
    ...(lore?.personality ? [{ id: 'personality', label: t.wiki.secPersonality }] : []),
    ...(variants.length > 0 ? [{ id: 'flavors', label: t.wiki.secFlavors }] : []),
    ...(lore?.quotes ? [{ id: 'quotes', label: t.wiki.secQuotes }] : []),
    ...(lore?.relations?.length ? [{ id: 'relations', label: t.wiki.secRelations }] : []),
    ...(lore?.appearances?.length ? [{ id: 'appearances', label: t.wiki.secAppearances }] : []),
    ...(char.turnaround || variants.length > 0 ? [{ id: 'gallery', label: t.wiki.secGallery }] : []),
    ...(char.links?.length ? [{ id: 'links', label: t.wiki.secLinks }] : []),
  ];

  const getSealGlyph = (c) => {
    const alias = c.aliases?.[0] || c.name.ja || c.name.en || 'C';
    return Array.from(alias)[0];
  };

  const appearanceIcon = (type) => {
    if (type === 'game') return <Gamepad2 size={14} aria-hidden="true" />;
    if (type === 'manga') return <BookOpen size={14} aria-hidden="true" />;
    return <Film size={14} aria-hidden="true" />;
  };

  return (
    <section className="section">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="manga-breadcrumb" aria-label="Breadcrumb">
          <Link to="/" className="ink-link">
            {t.nav.home}
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/characters" className="ink-link">
            {t.wiki.breadcrumbWiki}
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{charName}</span>
        </nav>

        {/* THBWiki 2-Column Layout: Left Article + Right Infobox */}
        <div className="wiki-layout">
          {/* Right Infobox (rendered first in DOM? No—styled on right on desktop, order -1 on mobile via CSS!) */}
          <aside className="ve-card wiki-infobox" aria-label={t.wiki.infoboxLabel}>
            <div className="wiki-infobox-head">
              <p className="t-meta" style={{ margin: 0, color: 'var(--brass-300)' }}>
                {categoryLabels[char.category]} · {char.faction[lang] || char.faction['zh-TW']}
              </p>
              <h2 className="wiki-infobox-title">{charName}</h2>
            </div>

            {/* Form / Flavor & Turnaround Switcher Tabs */}
            {(variants.length > 0 || activeForm.turnaround) && (
              <div className="wiki-form-tabs" role="tablist" aria-label={t.wiki.formSwitcher}>
                {variants.length > 0 && (
                  <>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeFormId === 'main' && !showTurnaround}
                      className={`wiki-tab-btn${activeFormId === 'main' && !showTurnaround ? ' active' : ''}`}
                      onClick={() => {
                        setActiveFormId('main');
                        setShowTurnaround(false);
                      }}
                    >
                      {t.wiki.mainForm}
                    </button>
                    {variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        role="tab"
                        aria-selected={activeFormId === v.id && !showTurnaround}
                        className={`wiki-tab-btn${activeFormId === v.id && !showTurnaround ? ' active' : ''}`}
                        onClick={() => {
                          setActiveFormId(v.id);
                          setShowTurnaround(false);
                        }}
                      >
                        {v.name[lang] || v.name['zh-TW']}
                      </button>
                    ))}
                  </>
                )}

                {activeForm.turnaround && (
                  <button
                    type="button"
                    className={`wiki-tab-btn${showTurnaround ? ' active' : ''}`}
                    aria-pressed={showTurnaround}
                    onClick={() => setShowTurnaround((prev) => !prev)}
                  >
                    {showTurnaround ? t.characters.viewPortrait : t.characters.viewTurnaround}
                  </button>
                )}
              </div>
            )}

            {/* Infobox Portrait Frame */}
            <div
              className={`wiki-infobox-art${showTurnaround ? ' is-turnaround' : ''}`}
              style={{ '--char-accent': accent }}
            >
              {activeImgSrc ? (
                <img
                  src={activeImgSrc}
                  alt={activeForm.name[lang] || charName}
                  className="wiki-infobox-img"
                />
              ) : (
                <div className="wax-seal" style={{ '--s': '6rem' }} aria-hidden="true">
                  <span>{getSealGlyph(char)}</span>
                </div>
              )}
            </div>

            {/* Structured Infobox Attribute Table */}
            <dl className="wiki-infobox-dl">
              <div className="wiki-infobox-row">
                <dt>{t.wiki.attrCategory}</dt>
                <dd>{categoryLabels[char.category]}</dd>
              </div>
              <div className="wiki-infobox-row">
                <dt>{t.wiki.attrFaction}</dt>
                <dd>{char.faction[lang] || char.faction['zh-TW']}</dd>
              </div>
              {char.vendor && (
                <div className="wiki-infobox-row">
                  <dt>{t.wiki.attrVendor}</dt>
                  <dd>{char.vendor}</dd>
                </div>
              )}
              {char.voice && char.voice !== 'N/A' && (
                <div className="wiki-infobox-row">
                  <dt>{t.wiki.attrVoice}</dt>
                  <dd>{char.voice}</dd>
                </div>
              )}
              {char.aliases?.length > 0 && (
                <div className="wiki-infobox-row">
                  <dt>{t.wiki.attrAliases}</dt>
                  <dd>{char.aliases.join(' · ')}</dd>
                </div>
              )}
              {(activeForm.palette || char.palette)?.length > 0 && (
                <div className="wiki-infobox-row">
                  <dt>{t.characters.paletteLabel}</dt>
                  <dd className="wiki-palette-list">
                    {(activeForm.palette || char.palette).map((hex) => (
                      <span key={hex} className="wiki-swatch-pill">
                        <span className="wiki-swatch-dot" style={{ backgroundColor: hex }} />
                        <span>{hex}</span>
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </aside>

          {/* Left Structured Wiki Article */}
          <article className="wiki-article">
            <header className="wiki-article-head">
              <p className="eyebrow">{t.wiki.breadcrumbWiki}</p>
              <h1 className="wiki-title">{charName}</h1>
              <p className="wiki-lead">{char.bio[lang] || char.bio['zh-TW']}</p>
            </header>

            {/* Auto-Generated Table of Contents */}
            <nav className="ve-card wiki-toc" aria-label={t.wiki.tocTitle}>
              <p className="wiki-toc-title">{t.wiki.tocTitle}</p>
              <ol className="wiki-toc-list">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="ink-link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Section: Overview */}
            <section id="overview" className="wiki-section">
              <h2 className="wiki-h2">{t.wiki.secOverview}</h2>
              <p className="wiki-body-p">{char.bio[lang] || char.bio['zh-TW']}</p>
            </section>

            {/* Section: Appearance */}
            {lore?.appearance && (
              <section id="appearance" className="wiki-section">
                <h2 className="wiki-h2">{t.wiki.secAppearance}</h2>
                <p className="wiki-body-p">{lore.appearance[lang] || lore.appearance['zh-TW']}</p>
              </section>
            )}

            {/* Section: Personality */}
            {lore?.personality && (
              <section id="personality" className="wiki-section">
                <h2 className="wiki-h2">{t.wiki.secPersonality}</h2>
                <p className="wiki-body-p">{lore.personality[lang] || lore.personality['zh-TW']}</p>
              </section>
            )}

            {/* Section: Sub-Forms / Flavors */}
            {variants.length > 0 && (
              <section id="flavors" className="wiki-section">
                <h2 className="wiki-h2">
                  <Layers size={18} aria-hidden="true" />
                  <span>{t.wiki.secFlavors}</span>
                </h2>
                <p className="wiki-body-p" style={{ marginBottom: 'var(--sp-4)' }}>
                  {t.wiki.flavorsIntro}
                </p>
                <div className="wiki-flavors-grid">
                  {variants.map((v) => {
                    const vName = v.name[lang] || v.name['zh-TW'];
                    const vAccent = v.palette?.[0] || '#24395a';
                    return (
                      <div key={v.id} className="ve-card wiki-flavor-card">
                        <div className="wiki-flavor-art" style={{ '--char-accent': vAccent }}>
                          {v.image && (
                            <img
                              src={`${base}${v.image}`}
                              alt={vName}
                              loading="lazy"
                              className="wiki-flavor-img"
                            />
                          )}
                        </div>
                        <div className="wiki-flavor-body">
                          <h3 className="wiki-flavor-name">{vName}</h3>
                          {v.aliases?.length > 0 && (
                            <p className="t-meta" style={{ margin: '0 0 0.45rem' }}>
                              {v.aliases.join(' · ')}
                            </p>
                          )}
                          <p className="wiki-flavor-bio">{v.bio[lang] || v.bio['zh-TW']}</p>
                          {v.palette && (
                            <div className="swatch-strip" style={{ marginTop: '0.5rem' }}>
                              {v.palette.map((hex) => (
                                <span
                                  key={hex}
                                  title={hex}
                                  className="swatch-chip"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                          )}
                          <button
                            type="button"
                            className="btn-secondary wiki-flavor-preview-btn"
                            onClick={() => {
                              setActiveFormId(v.id);
                              setShowTurnaround(false);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                          >
                            {t.wiki.previewInInfobox}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Section: Quotes */}
            {lore?.quotes && (
              <section id="quotes" className="wiki-section">
                <h2 className="wiki-h2">{t.wiki.secQuotes}</h2>
                <div className="wiki-quotes-stack">
                  {(lore.quotes[lang] || lore.quotes['zh-TW']).map((q) => (
                    <blockquote key={q} className="paper wiki-quote-card">
                      <p style={{ margin: 0 }}>{q}</p>
                    </blockquote>
                  ))}
                </div>
              </section>
            )}

            {/* Section: Relations */}
            {lore?.relations?.length > 0 && (
              <section id="relations" className="wiki-section">
                <h2 className="wiki-h2">{t.wiki.secRelations}</h2>
                <ul className="wiki-relations-list" role="list">
                  {lore.relations.map((rel) => {
                    const target = CHARACTERS.find((c) => c.id === rel.id);
                    if (!target) return null;
                    return (
                      <li key={rel.id} className="ve-card wiki-relation-item">
                        <Link to={`/characters/${target.id}`} className="wiki-relation-link">
                          <strong>{target.name[lang] || target.name['zh-TW']}</strong>
                          <ChevronRight size={14} aria-hidden="true" />
                        </Link>
                        <p className="wiki-relation-note">{rel.note[lang] || rel.note['zh-TW']}</p>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            {/* Section: Featured Appearances */}
            {lore?.appearances?.length > 0 && (
              <section id="appearances" className="wiki-section">
                <h2 className="wiki-h2">{t.wiki.secAppearances}</h2>
                <ul className="wiki-appearances-grid" role="list">
                  {lore.appearances.map((ap, i) => (
                    <li key={i}>
                      <Link to={ap.to} className="ve-card wiki-appearance-card">
                        {appearanceIcon(ap.type)}
                        <span>{ap.label[lang] || ap.label['zh-TW']}</span>
                        <ChevronRight size={14} aria-hidden="true" style={{ marginLeft: 'auto' }} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Section: Gallery & Turnarounds */}
            {(char.turnaround || variants.length > 0) && (
              <section id="gallery" className="wiki-section">
                <h2 className="wiki-h2">{t.wiki.secGallery}</h2>
                <div className="wiki-gallery-grid">
                  {char.turnaround && (
                    <figure className="ve-card wiki-gallery-card">
                      <img
                        src={`${base}${char.turnaround}`}
                        alt={`${charName} - ${t.characters.viewTurnaround}`}
                        loading="lazy"
                        className="wiki-gallery-img"
                      />
                      <figcaption className="t-meta wiki-gallery-cap">
                        {charName} · {t.characters.viewTurnaround}
                      </figcaption>
                    </figure>
                  )}
                  {variants
                    .filter((v) => v.turnaround)
                    .map((v) => (
                      <figure key={v.id} className="ve-card wiki-gallery-card">
                        <img
                          src={`${base}${v.turnaround}`}
                          alt={`${v.name[lang] || v.name['zh-TW']} - ${t.characters.viewTurnaround}`}
                          loading="lazy"
                          className="wiki-gallery-img"
                        />
                        <figcaption className="t-meta wiki-gallery-cap">
                          {v.name[lang] || v.name['zh-TW']} · {t.characters.viewTurnaround}
                        </figcaption>
                      </figure>
                    ))}
                </div>
              </section>
            )}

            {/* Section: External Links */}
            {char.links?.length > 0 && (
              <section id="links" className="wiki-section">
                <h2 className="wiki-h2">{t.wiki.secLinks}</h2>
                <div className="dossier-links-row">
                  {char.links.map((lk) => (
                    <a
                      key={lk.url}
                      href={lk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      <span>{lk.label}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Wiki Bottom Prev / Archive / Next Navigation */}
            <nav className="manga-bottom-nav wiki-bottom-nav" aria-label="Character Wiki Navigation">
              {prevChar ? (
                <Link to={`/characters/${prevChar.id}`} className="btn-secondary manga-bottom-btn">
                  <ChevronLeft size={15} aria-hidden="true" />
                  <span>{prevChar.name[lang] || prevChar.name['zh-TW']}</span>
                </Link>
              ) : (
                <span />
              )}

              <Link to="/characters" className="btn-secondary manga-bottom-btn">
                <ArrowLeft size={14} aria-hidden="true" />
                <span>{t.wiki.backToArchive}</span>
              </Link>

              {nextChar ? (
                <Link to={`/characters/${nextChar.id}`} className="btn-secondary manga-bottom-btn">
                  <span>{nextChar.name[lang] || nextChar.name['zh-TW']}</span>
                  <ChevronRight size={15} aria-hidden="true" />
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </article>
        </div>
      </div>
    </section>
  );
}
