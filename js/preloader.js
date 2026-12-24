/**
 * Image Preloader & Session Cache (relative paths for GitHub Pages compatibility)
 */
import { CAMPUS_IMAGES, PRINCIPAL_MESSAGE } from '../data/schoolData.js';

export const LOADED_IMAGE_CACHE = new Set();
const IN_FLIGHT_PRELOADS = new Map();

export function markImageLoaded(src) {
  if (src) {
    LOADED_IMAGE_CACHE.add(src);
  }
}

export function isImageCached(src) {
  return Boolean(src) && LOADED_IMAGE_CACHE.has(src);
}

export function preloadImage(src, highPriority = false) {
  if (!src || typeof window === 'undefined') return Promise.resolve();
  if (LOADED_IMAGE_CACHE.has(src)) return Promise.resolve();

  const existing = IN_FLIGHT_PRELOADS.get(src);
  if (existing) return existing;

  const promise = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    if ('fetchPriority' in img) {
      img.fetchPriority = highPriority ? 'high' : 'low';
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

function collectUniqueUrls(urls) {
  const seen = new Set();
  const result = [];
  for (const url of urls) {
    if (url && !seen.has(url)) {
      seen.add(url);
      result.push(url);
    }
  }
  return result;
}

export function startBackgroundImageWarmup() {
  if (typeof window === 'undefined') return;

  const criticalUrls = collectUniqueUrls([
    CAMPUS_IMAGES.heroBackground,
    './assets/aistudio/FB_IMG_1796411215699_676f8626.jpg',
    PRINCIPAL_MESSAGE.photoUrl,
  ]);

  const secondaryUrls = collectUniqueUrls([
    CAMPUS_IMAGES.campus,
    CAMPUS_IMAGES.classroom,
    CAMPUS_IMAGES.scienceComputerLab,
    CAMPUS_IMAGES.library,
    CAMPUS_IMAGES.sports,
    CAMPUS_IMAGES.cultural,
  ]).filter((url) => !criticalUrls.includes(url));

  criticalUrls.forEach((url) => {
    void preloadImage(url, true);
  });

  const scheduleIdle = (cb, timeoutMs, fallbackMs) => {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(cb, { timeout: timeoutMs });
    } else {
      window.setTimeout(cb, fallbackMs);
    }
  };

  const scheduleBatch = (startIndex) => {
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
