import {
  ACADEMIC_PROGRAMS,
  ACTIVITY_CATEGORIES,
  CAMPUS_IMAGES,
  FACILITIES,
  GALLERY_ITEMS,
  LEADERSHIP_STAFF,
  LEARNING_FACILITIES,
  PRINCIPAL_MESSAGE,
} from '../data/schoolData';

/**
 * Tracks image URLs that have completed loading in the current session so
 * remounted components render immediately without flashing a loading state.
 */
export const LOADED_IMAGE_CACHE = new Set<string>();

const IN_FLIGHT_PRELOADS = new Map<string, Promise<void>>();

export function markImageLoaded(src: string): void {
  if (src) {
    LOADED_IMAGE_CACHE.add(src);
  }
}

export function isImageCached(src: string): boolean {
  return Boolean(src) && LOADED_IMAGE_CACHE.has(src);
}

export function preloadImage(src: string, highPriority = false): Promise<void> {
  if (!src || typeof window === 'undefined') return Promise.resolve();
  if (LOADED_IMAGE_CACHE.has(src)) return Promise.resolve();

  const existing = IN_FLIGHT_PRELOADS.get(src);
  if (existing) return existing;

  const promise = new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    if ('fetchPriority' in img) {
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = highPriority
        ? 'high'
        : 'low';
    }

    const done = () => {
      IN_FLIGHT_PRELOADS.delete(src);
      resolve();
    };

    img.onload = () => {
      LOADED_IMAGE_CACHE.add(src);
      done();
    };
    img.onerror = done;
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      LOADED_IMAGE_CACHE.add(src);
      done();
    }
  });

  IN_FLIGHT_PRELOADS.set(src, promise);
  return promise;
}

function collectUniqueUrls(urls: (string | undefined)[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const url of urls) {
    if (url && !seen.has(url)) {
      seen.add(url);
      result.push(url);
    }
  }
  return result;
}

/**
 * Warms the browser & service-worker cache for school photos in two priority waves
 * so initial paint stays fast while subsequent scrolls and page switches feel instant.
 */
export function startBackgroundImageWarmup(): void {
  if (typeof window === 'undefined') return;

  const criticalUrls = collectUniqueUrls([
    CAMPUS_IMAGES.heroBackground,
    '/assets/aistudio/FB_IMG_1796411215699_676f8626.jpg',
    PRINCIPAL_MESSAGE.photoUrl,
  ]);

  const secondaryUrls = collectUniqueUrls([
    ...ACADEMIC_PROGRAMS.map((item) => item.image),
    ...LEADERSHIP_STAFF.map((item) => item.image),
    ...LEARNING_FACILITIES.map((item) => item.image),
    ...FACILITIES.map((item) => item.image),
    ...ACTIVITY_CATEGORIES.flatMap((group) => group.photos.map((p) => p.image)),
    ...GALLERY_ITEMS.map((item) => item.image),
    CAMPUS_IMAGES.campus,
    CAMPUS_IMAGES.scienceComputerLab,
    CAMPUS_IMAGES.library,
    CAMPUS_IMAGES.sports,
    CAMPUS_IMAGES.cultural,
  ]).filter((url) => !criticalUrls.includes(url));

  // Wave 1: High-priority above-the-fold images immediately
  criticalUrls.forEach((url) => {
    void preloadImage(url, true);
  });

  // Wave 2: Warm remaining school photos during browser idle time in small batches
  const scheduleIdle = (cb: () => void, timeoutMs: number, fallbackMs: number) => {
    const win = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
    };
    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(cb, { timeout: timeoutMs });
    } else {
      window.setTimeout(cb, fallbackMs);
    }
  };

  const scheduleBatch = (startIndex: number) => {
    if (startIndex >= secondaryUrls.length) return;
    const batch = secondaryUrls.slice(startIndex, startIndex + 3);
    Promise.all(batch.map((url) => preloadImage(url, false))).then(() => {
      if (startIndex + 3 < secondaryUrls.length) {
        scheduleIdle(() => scheduleBatch(startIndex + 3), 1200, 120);
      }
    });
  };

  const kickOffSecondary = () => {
    scheduleIdle(() => scheduleBatch(0), 1000, 400);
  };

  if (document.readyState === 'complete') {
    kickOffSecondary();
  } else {
    window.addEventListener('load', kickOffSecondary, { once: true });
  }
}
