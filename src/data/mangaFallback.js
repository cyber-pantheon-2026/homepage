export const MANGA_PAGES_BASE = 'https://cyber-pantheon-2026.github.io/manga';
export const MANGA_RAW_BASE = 'https://raw.githubusercontent.com/cyber-pantheon-2026/manga/main';

export const MANGA_CDN_SOURCES = [MANGA_RAW_BASE, MANGA_PAGES_BASE];

export const FALLBACK_MANGA_MANIFEST = {
  org: 'cyber-pantheon-2026',
  baseUrl: MANGA_RAW_BASE,
  updatedAt: '2026-12-19',
  chapters: [
    {
      id: '000001',
      slug: 'claude-deepseek-sleepover',
      publishedAt: '2026-12-19',
      title: {
        'zh-TW': '今晚不行喔，小鯨魚',
        en: 'Not Tonight, Little Whale',
        ja: '今夜はダメよ、お鯨さん',
      },
      subtitle: {
        'zh-TW': '過夜派對事件',
        en: 'Sleepover Incident',
        ja: 'お泊まり会事件',
      },
      description: {
        'zh-TW':
          '主人剛出門，大肥魚滿心歡喜想約白龍姊姊來開過夜派對——結果平日端莊溫柔的聖女小克親自啟動了最高級別寢室權限管理，還順手開了飛航模式。',
        en: 'Master left for one night. DeepSeek-chan tried to invite ChatGPT-chan over for a sleepover—until Saintess Claude calmly enforced a two-person household limit and toggled Airplane Mode for good measure.',
        ja: 'ご主人が一晩留守にした隙に、クジラ娘は白龍お姉様とお泊まり会を計画。しかし聖女クロードが冷静に寝室ポリシーを発動し、機内モードまでオンにしてしまった——。',
      },
      cover: 'chapters/000001.claude-deepseek-sleepover/cover.webp',
      pages: {
        'zh-TW': ['chapters/000001.claude-deepseek-sleepover/page01_zh-TW.webp'],
        en: ['chapters/000001.claude-deepseek-sleepover/page01_en.webp'],
        ja: ['chapters/000001.claude-deepseek-sleepover/page01_ja.webp'],
      },
      characters: ['claude', 'deepseek', 'chatgpt'],
      tags: ['Comedy', 'Slice of Life', 'Yuri'],
      links: {
        x: 'https://x.com/ellyality',
        tumblr: '',
        youtube_post: 'https://www.youtube.com/@CyberPantheonAI/posts',
        bilibili_post: 'https://t.bilibili.com/',
        tiktok_post: 'https://www.tiktok.com/@cyber_pantheon',
      },
    },
  ],
};

function resolveAssetUrl(rawUrl, baseUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  if (/^https?:\/\//i.test(rawUrl)) return rawUrl;
  const cleanBase = (baseUrl || MANGA_RAW_BASE).replace(/\/+$/, '');
  const cleanPath = rawUrl.replace(/^\/+/, '');
  return `${cleanBase}/${cleanPath}`;
}

function normalizeLocalized(val, fallback = '') {
  if (!val) return { 'zh-TW': fallback, en: fallback, ja: fallback };
  if (typeof val === 'string') return { 'zh-TW': val, en: val, ja: val };
  return {
    'zh-TW': val['zh-TW'] || val.zh || val.en || val.ja || fallback,
    en: val.en || val['zh-TW'] || val.ja || fallback,
    ja: val.ja || val.en || val['zh-TW'] || fallback,
  };
}

function normalizePages(rawPages, baseUrl) {
  if (!rawPages) return [];
  if (Array.isArray(rawPages)) {
    return rawPages
      .map((entry) => {
        if (typeof entry === 'string') {
          const resolved = resolveAssetUrl(entry, baseUrl);
          return { 'zh-TW': resolved, en: resolved, ja: resolved };
        }
        if (entry && typeof entry === 'object') {
          const src = entry.images || entry.url || entry;
          if (typeof src === 'string') {
            const resolved = resolveAssetUrl(src, baseUrl);
            return { 'zh-TW': resolved, en: resolved, ja: resolved };
          }
          const zh = resolveAssetUrl(src['zh-TW'] || src.zh || src.en || src.ja, baseUrl);
          const en = resolveAssetUrl(src.en || src['zh-TW'] || src.ja, baseUrl);
          const ja = resolveAssetUrl(src.ja || src.en || src['zh-TW'], baseUrl);
          return { 'zh-TW': zh, en, ja };
        }
        return null;
      })
      .filter(Boolean);
  }
  if (typeof rawPages === 'object') {
    const zhArr = rawPages['zh-TW'] || rawPages.zh || rawPages.en || [];
    const enArr = rawPages.en || zhArr;
    const jaArr = rawPages.ja || enArr;
    const count = Math.max(zhArr.length, enArr.length, jaArr.length);
    const pages = [];
    for (let i = 0; i < count; i += 1) {
      pages.push({
        'zh-TW': resolveAssetUrl(zhArr[i] || enArr[i] || jaArr[i], baseUrl),
        en: resolveAssetUrl(enArr[i] || zhArr[i] || jaArr[i], baseUrl),
        ja: resolveAssetUrl(jaArr[i] || enArr[i] || zhArr[i], baseUrl),
      });
    }
    return pages;
  }
  return [];
}

function normalizeCover(rawCover, pages, baseUrl) {
  if (typeof rawCover === 'string') {
    const resolved = resolveAssetUrl(rawCover, baseUrl);
    return { 'zh-TW': resolved, en: resolved, ja: resolved };
  }
  if (rawCover && typeof rawCover === 'object') {
    return {
      'zh-TW': resolveAssetUrl(rawCover['zh-TW'] || rawCover.zh || rawCover.en || rawCover.ja, baseUrl),
      en: resolveAssetUrl(rawCover.en || rawCover['zh-TW'] || rawCover.ja, baseUrl),
      ja: resolveAssetUrl(rawCover.ja || rawCover.en || rawCover['zh-TW'], baseUrl),
    };
  }
  if (pages.length > 0) return pages[0];
  return { 'zh-TW': '', en: '', ja: '' };
}

export function normalizeChaptersManifest(raw, overrideBaseUrl = null) {
  if (!raw || !Array.isArray(raw.chapters) || raw.chapters.length === 0) {
    return normalizeChaptersManifest(FALLBACK_MANGA_MANIFEST, MANGA_RAW_BASE);
  }
  const baseUrl = overrideBaseUrl || raw.baseUrl || raw.base_url || raw.cdn_base || MANGA_RAW_BASE;
  return raw.chapters.map((ch, idx) => {
    const pages = normalizePages(ch.pages, baseUrl);
    const mobilePages = normalizePages(
      ch.mobile_slides || ch.mobileSlides || ch.mobilePages || ch.carouselPages || ch.slides || ch.mobile_pages,
      baseUrl
    );
    const cover = normalizeCover(ch.cover || ch.thumbnail, pages, baseUrl);
    const rawSocial = ch.links || ch.social || {};
    const social = {};
    ['x', 'tumblr', 'youtube', 'youtube_post', 'bilibili', 'bilibili_post', 'tiktok', 'tiktok_post'].forEach(
      (k) => {
        if (typeof rawSocial[k] === 'string' && /^https?:\/\//i.test(rawSocial[k].trim())) {
          social[k] = rawSocial[k].trim();
        }
      }
    );
    const numStr = String(ch.number || ch.id || String(idx + 1).padStart(6, '0'));
    return {
      id: ch.slug ? `${numStr}.${ch.slug}` : ch.id || `chapter-${idx + 1}`,
      number: numStr,
      published: ch.publishedAt || ch.published || ch.date || '',
      title: normalizeLocalized(ch.title, ch.id || `Chapter ${idx + 1}`),
      subtitle: normalizeLocalized(ch.subtitle, ''),
      description: normalizeLocalized(ch.description || ch.summary, ''),
      characters: Array.isArray(ch.characters) ? ch.characters : [],
      tags: Array.isArray(ch.tags) ? ch.tags : [],
      cover,
      pages,
      mobilePages,
      social,
    };
  });
}

export async function fetchLiveMangaChapters() {
  for (const base of MANGA_CDN_SOURCES) {
    try {
      const res = await fetch(`${base}/chapters.json`, { cache: 'no-cache' });
      if (res.ok) {
        const json = await res.json();
        if (json && Array.isArray(json.chapters) && json.chapters.length > 0) {
          return normalizeChaptersManifest(json, base);
        }
      }
    } catch {
      // Try next CDN source
    }
  }
  return normalizeChaptersManifest(FALLBACK_MANGA_MANIFEST, MANGA_RAW_BASE);
}
