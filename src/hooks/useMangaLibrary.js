import { useEffect, useState } from 'react';
import {
  FALLBACK_MANGA_MANIFEST,
  MANGA_RAW_BASE,
  buildMangaSeriesList,
  fetchLiveMangaData,
  normalizeChaptersManifest,
} from '../data/mangaFallback';

const INITIAL_CHAPTERS = normalizeChaptersManifest(FALLBACK_MANGA_MANIFEST, MANGA_RAW_BASE);
const INITIAL_DATA = {
  updatedAt: FALLBACK_MANGA_MANIFEST.updatedAt,
  chapters: INITIAL_CHAPTERS,
  series: buildMangaSeriesList(INITIAL_CHAPTERS, FALLBACK_MANGA_MANIFEST.updatedAt),
};

export function useMangaLibrary() {
  const [data, setData] = useState(INITIAL_DATA);

  useEffect(() => {
    let cancelled = false;
    fetchLiveMangaData().then((loaded) => {
      if (!cancelled && loaded?.series?.length > 0) {
        setData(loaded);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return data;
}
