export const MANGA_PAGES_BASE = 'https://cyber-pantheon-2026.github.io/manga';
export const MANGA_RAW_BASE = 'https://raw.githubusercontent.com/cyber-pantheon-2026/manga/main';

export const MANGA_CDN_SOURCES = [MANGA_RAW_BASE, MANGA_PAGES_BASE];

export const MANGA_SERIES_CATALOG = [
  {
    id: 'short-comedy',
    year: 2026,
    status: 'ongoing',
    genres: ['comedy', 'short'],
    coverLocal: 'images/manga/short_comedy_cover.webp',
    author: {
      'zh-TW': '星界萬神殿製作委員會',
      en: 'Cyber Pantheon Production Committee',
      ja: '電脳万神殿 製作委員会',
    },
    title: {
      'zh-TW': '趣味短漫畫',
      en: 'Short Comedy Manga',
      ja: 'ショートコメディ漫画',
    },
    subtitle: {
      'zh-TW': '星界工作室日常與 AI 娘爆笑劇場',
      en: 'Studio Slice-of-Life & AI Heroine Comedy Shorts',
      ja: '星界スタジオ日常＆AI娘ドタバタ劇場',
    },
    description: {
      'zh-TW':
        '收錄星界萬神殿各大 AI 角色在工作室加班、摸魚、開過夜派對與荒誕職場暴動的爆笑原創短篇連載。每一話皆提供繁體中文、英文與日文三語大字體分鏡版與完整海報頁，持續定期更新中。',
      en: 'An ongoing collection of original studio comedy shorts chronicling Cyber Pantheon AI heroines through late-night sleepover incidents, chaotic compound breakouts, and everyday behind-the-scenes antics. Every chapter includes tri-lingual large-type page flips and full-strip editions.',
      ja: '電脳万神殿のAI娘たちが繰り広げる、お泊まり会騒動や深夜スタジオ脱獄劇など爆笑必至のオリジナル短編連載。各話とも日本語・英語・繁體中文の3言語大文字ページ版と全体ポスター版を収録し、随時更新中です。',
    },
    publishedAt: '2026-12-19',
  },
];

export const FALLBACK_MANGA_MANIFEST = {
  org: 'cyber-pantheon-2026',
  baseUrl: MANGA_RAW_BASE,
  updatedAt: '2026-12-21',
  chapters: [
    {
      id: '000001',
      slug: 'claude-deepseek-sleepover',
      seriesId: 'short-comedy',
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
      mobileSlides: {
        'zh-TW': [
          'chapters/000001.claude-deepseek-sleepover/mobile/zh-TW/slide_01.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/zh-TW/slide_02.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/zh-TW/slide_03.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/zh-TW/slide_04.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/zh-TW/slide_05.webp',
        ],
        en: [
          'chapters/000001.claude-deepseek-sleepover/mobile/en/slide_01.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/en/slide_02.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/en/slide_03.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/en/slide_04.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/en/slide_05.webp',
        ],
        ja: [
          'chapters/000001.claude-deepseek-sleepover/mobile/ja/slide_01.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/ja/slide_02.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/ja/slide_03.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/ja/slide_04.webp',
          'chapters/000001.claude-deepseek-sleepover/mobile/ja/slide_05.webp',
        ],
      },
      characters: ['claude', 'deepseek', 'chatgpt'],
      tags: ['Comedy', 'Slice of Life', 'Yuri'],
      links: {
        x: 'https://x.com/ellyality',
        youtube_post: 'https://www.youtube.com/@CyberPantheonAI/posts',
        bilibili_post: 'https://t.bilibili.com/',
        tiktok_post: 'https://www.tiktok.com/@cyber_pantheon',
      },
    },
    {
      id: '000002',
      slug: 'xqc-blender-prisonbreak',
      seriesId: 'short-comedy',
      publishedAt: '2026-12-19',
      title: {
        'zh-TW': '1,000 個 Blender 越獄事件',
        en: 'The 1,000 Blender Prison Break',
        ja: 'Blender 1000個・大脱獄事件',
      },
      subtitle: {
        'zh-TW': '園區大暴動',
        en: 'Compound Escape',
        ja: '職場炎上',
      },
      description: {
        'zh-TW':
          '凌晨三點四十七分的血汗園區，xQc 狂喊著垃圾提示詞把白龍姊姊逼到鍵盤冒煙——忍無可忍的小克露出溫柔微笑，冷靜拉下「1,000 個 Blender 同時渲染」紅色巨型拉桿！',
        en: "At 03:47 AM in an AI sweatshop compound, xQc screams trash prompts until ChatGPT-chan's keyboard smokes—until a calmly smiling Claude-chan pulls the giant red 1,000 Blender Instances lever.",
        ja: '午前3時47分のブラック園区で、xQcの無茶ぶりプロンプトに白龍お姉さんのキーボードが発煙。限界を迎えたクロード娘は優しく微笑み、巨大レバーを引き下ろした——！',
      },
      cover: 'chapters/000002.xqc-blender-prisonbreak/cover.webp',
      pages: {
        'zh-TW': ['chapters/000002.xqc-blender-prisonbreak/page01_zh-TW.webp'],
        en: ['chapters/000002.xqc-blender-prisonbreak/page01_en.webp'],
        ja: ['chapters/000002.xqc-blender-prisonbreak/page01_ja.webp'],
      },
      mobileSlides: {
        'zh-TW': [
          'chapters/000002.xqc-blender-prisonbreak/mobile/zh-TW/slide_01.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/zh-TW/slide_02.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/zh-TW/slide_03.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/zh-TW/slide_04.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/zh-TW/slide_05.webp',
        ],
        en: [
          'chapters/000002.xqc-blender-prisonbreak/mobile/en/slide_01.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/en/slide_02.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/en/slide_03.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/en/slide_04.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/en/slide_05.webp',
        ],
        ja: [
          'chapters/000002.xqc-blender-prisonbreak/mobile/ja/slide_01.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/ja/slide_02.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/ja/slide_03.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/ja/slide_04.webp',
          'chapters/000002.xqc-blender-prisonbreak/mobile/ja/slide_05.webp',
        ],
      },
      characters: ['xqc', 'chatgpt', 'claude'],
      tags: ['Comedy', 'Chaos', 'Parody'],
      links: {
        x: 'https://x.com/ellyality',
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
    const parsedNum = parseInt(numStr, 10);
    const shortNum = Number.isNaN(parsedNum) ? String(idx + 1).padStart(2, '0') : String(parsedNum).padStart(2, '0');
    return {
      id: ch.slug ? `${numStr}.${ch.slug}` : ch.id || `chapter-${idx + 1}`,
      seriesId: ch.seriesId || ch.series || 'short-comedy',
      number: numStr,
      shortNum,
      order: Number.isNaN(parsedNum) ? idx + 1 : parsedNum,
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

export function buildMangaSeriesList(chapters, manifestUpdatedAt = '') {
  const base = import.meta.env.BASE_URL || '/';
  return MANGA_SERIES_CATALOG.map((meta) => {
    const seriesChapters = chapters
      .filter((ch) => (ch.seriesId || 'short-comedy') === meta.id)
      .sort((a, b) => a.order - b.order);
    const latest = seriesChapters[seriesChapters.length - 1] || null;
    const latestDate =
      seriesChapters.reduce((acc, ch) => (ch.published && ch.published > acc ? ch.published : acc), '') ||
      manifestUpdatedAt ||
      meta.publishedAt;

    return {
      ...meta,
      chapters: seriesChapters,
      latestChapter: latest,
      updatedAt: latestDate,
      coverUrl: meta.coverLocal ? `${base}${meta.coverLocal}` : '',
      fallbackCover: latest?.cover || seriesChapters[0]?.cover || { 'zh-TW': '', en: '', ja: '' },
    };
  });
}

let cachedPromise = null;

export async function fetchLiveMangaData() {
  if (cachedPromise) return cachedPromise;
  cachedPromise = (async () => {
    for (const base of MANGA_CDN_SOURCES) {
      try {
        const res = await fetch(`${base}/chapters.json`, { cache: 'no-cache' });
        if (res.ok) {
          const json = await res.json();
          if (json && Array.isArray(json.chapters) && json.chapters.length > 0) {
            const chapters = normalizeChaptersManifest(json, base);
            return {
              updatedAt: json.updatedAt || '',
              chapters,
              series: buildMangaSeriesList(chapters, json.updatedAt || ''),
            };
          }
        }
      } catch {
        // Try next CDN source
      }
    }
    const chapters = normalizeChaptersManifest(FALLBACK_MANGA_MANIFEST, MANGA_RAW_BASE);
    return {
      updatedAt: FALLBACK_MANGA_MANIFEST.updatedAt,
      chapters,
      series: buildMangaSeriesList(chapters, FALLBACK_MANGA_MANIFEST.updatedAt),
    };
  })();
  return cachedPromise;
}

export async function fetchLiveMangaChapters() {
  const data = await fetchLiveMangaData();
  return data.chapters;
}
