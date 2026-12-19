# Cyber Pantheon — Official Homepage (`cyber-pantheon-2026/homepage`)

> **星界萬神殿 / 電脳万神殿** — Virtual AI Talent Agency & Production Committee Portal

Live Portal: **https://cyber-pantheon-2026.github.io/homepage/**

## Features
- **Violet Evergarden Aesthetic**: Violet, champagne-gold, and parchment UI paired with an interactive Three.js particle & golden-butterfly canvas (`VioletCanvas.jsx`).
- **Multi-Language i18n**: Instant switching across Traditional Chinese (`繁體中文`), English (`EN`), and Japanese (`日本語`).
- **Routes**:
  - `/` — Observatory Hero, Core Cast Strip, Creative Pillars, Upcoming Comics/Manga Teaser & Official Channel Links.
  - `/games` — Steam Library-style Mini-Games showcase powered by root `games.json`, with parchment dossier modals and direct new-tab launch links.
  - `/manga` — Original Manga Archive & in-site vertical reader synced with `cyber-pantheon-2026/manga` (`chapters.json`), with instant `繁 / EN / 日` page switching.
  - `/plugins` — Published Antigravity IDE / VS Code extensions (`Cyber Pantheon Office v2.4.1`, `Cyber Pantheon Pet v1.3.1`) with Open VSX & GitHub links.
  - `/characters` — Categorized Character Archive (`AI 娘`, `歐美`, `亞洲`, `Vtuber`, `Hololive`, `Meme 人物`) with curated link walls (including Urban Dictionary for Meme legends).
  - `/about` — Production Committee introduction, *The Last Testament (千禧方舟與金蝶之海)* dual-layer worldview, and Video × Games × Comics roadmap.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & GitHub Pages

```bash
npm run build
```

Pushing to `main` triggers `.github/workflows/deploy.yml` to build and deploy `dist/` to GitHub Pages.
