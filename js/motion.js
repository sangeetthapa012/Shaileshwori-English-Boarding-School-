/**
 * Vanilla JS Animation Engine (replaces Framer Motion / MotionPrimitives)
 * Uses GPU-friendly transform, opacity, clip-path, IntersectionObserver,
 * and requestAnimationFrame with full prefers-reduced-motion support.
 */
import { esc, prefersReducedMotion } from './dom.js';

const NEPALI_DIGIT_MAP = {
  0: '०',
  1: '१',
  2: '२',
  3: '३',
  4: '४',
  5: '५',
  6: '६',
  7: '७',
  8: '८',
  9: '९',
};

function toNepaliDigits(input) {
  return String(input).replace(/[0-9]/g, (ch) => NEPALI_DIGIT_MAP[ch] ?? ch);
}

function parseNumericValue(value) {
  if (typeof value === 'number') {
    const str = String(value);
    const dec = str.includes('.') ? str.split('.')[1].length : 0;
    return { numeric: value, decimals: dec };
  }
  const vals = Object.values(NEPALI_DIGIT_MAP);
  const normalized = String(value).replace(/[०-९]/g, (d) => {
    const idx = vals.indexOf(d);
    return idx >= 0 ? String(idx) : d;
  });
  const parsed = Number.parseFloat(normalized);
  if (!Number.isFinite(parsed)) return null;
  const match = normalized.match(/\.(\d+)/);
  return { numeric: parsed, decimals: match ? match[1].length : 0 };
}

/**
 * Helper: renders a word-reveal manifesto paragraph markup
 */
export function renderWordReveal(text, className = '') {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  if (prefersReducedMotion()) {
    return `<p class="${className}">${esc(text)}</p>`;
  }
  const spans = words
    .map(
      (word, idx) =>
        `<span class="word-token inline-block mr-[0.26em]" data-word-index="${idx}">${esc(word)}</span>`
    )
    .join('');
  return `<p class="${className}" data-word-reveal="${words.length}">${spans}</p>`;
}

/**
 * Helper: renders an animated counter span markup
 */
export function renderAnimatedCounter({
  value,
  decimals,
  durationMs = 1100,
  className = '',
  nepaliDigits = false,
  prefix = '',
  suffix = '',
}) {
  const parsed = parseNumericValue(value);
  const fracDigits = decimals ?? parsed?.decimals ?? 0;
  const initialVal = parsed
    ? prefersReducedMotion()
      ? parsed.numeric.toFixed(fracDigits)
      : (0).toFixed(fracDigits)
    : String(value);
  const display = nepaliDigits ? toNepaliDigits(initialVal) : initialVal;

  return `<span class="tabular-nums ${className}" data-counter="${esc(value)}" data-decimals="${fracDigits}" data-duration="${durationMs}" data-nepali="${nepaliDigits ? '1' : '0'}" data-prefix="${esc(prefix)}" data-suffix="${esc(suffix)}">${esc(prefix)}${esc(display)}${esc(suffix)}</span>`;
}

let activeScrollCleanup = null;
let activeObservers = [];

export function cleanupMotion() {
  if (activeScrollCleanup) {
    activeScrollCleanup();
    activeScrollCleanup = null;
  }
  for (const obs of activeObservers) {
    obs.disconnect();
  }
  activeObservers = [];
}

/**
 * Initializes the scroll progress rail pinned under the sticky header.
 * Returns a cleanup function (called once on app boot).
 */
export function initGlobalScrollProgressRail() {
  const rail = document.getElementById('scroll-progress-rail');
  if (!rail) return;

  let rafId = 0;
  const update = () => {
    rafId = 0;
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(window.scrollY / maxScroll, 1));
    rail.style.transform = `scaleX(${ratio})`;
  };

  const onScroll = () => {
    if (!rafId) rafId = window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

/**
 * Initializes all page-level motion primitives inside `root`.
 */
export function initPageMotion(root) {
  cleanupMotion();
  if (!root) return;

  const reduced = prefersReducedMotion();

  // 1. One-shot reveal animations (FadeInBlock, MaskImageReveal, ScrollReveal)
  const revealEls = root.querySelectorAll('[data-reveal]');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            const el = entry.target;
            const delay = Number(el.getAttribute('data-reveal-delay') || 0);
            if (delay > 0) {
              el.style.transitionDelay = `${delay}ms`;
            }
            el.classList.add('is-visible');
            revealObserver.unobserve(el);
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 24px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
    activeObservers.push(revealObserver);
  }

  // 2. Animated numeric counters
  const counterEls = root.querySelectorAll('[data-counter]');
  if (counterEls.length > 0 && !reduced && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          counterObserver.unobserve(el);
          if (el.dataset.counted === '1') continue;
          el.dataset.counted = '1';

          const rawValue = el.dataset.counter || '0';
          const parsed = parseNumericValue(rawValue);
          if (!parsed) continue;

          const decimals = Number(el.dataset.decimals || parsed.decimals || 0);
          const durationMs = Number(el.dataset.duration || 1100);
          const useNepali = el.dataset.nepali === '1';
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const startTime = performance.now();

          const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = (parsed.numeric * eased).toFixed(decimals);
            el.textContent = `${prefix}${useNepali ? toNepaliDigits(current) : current}${suffix}`;
            if (progress < 1) {
              window.requestAnimationFrame(tick);
            }
          };
          window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
    activeObservers.push(counterObserver);
  }

  // 3. Scroll-linked animations: WordReveal, Hero parallax, LayeredPhotoStack parallax
  const wordBlocks = Array.from(root.querySelectorAll('[data-word-reveal]'));
  const heroBg = root.querySelector('[data-hero-parallax-bg]');
  const heroContent = root.querySelector('[data-hero-parallax-content]');
  const heroSection = root.querySelector('[data-hero-section]');
  const photoParallaxEls = Array.from(root.querySelectorAll('[data-photo-parallax]'));

  if (
    reduced ||
    (wordBlocks.length === 0 && !heroBg && !heroContent && photoParallaxEls.length === 0)
  ) {
    return;
  }

  let rafId = 0;

  const updateScrollEffects = () => {
    rafId = 0;
    const vh = window.innerHeight || 1;

    // Hero parallax
    if (heroSection && (heroBg || heroContent)) {
      const rect = heroSection.getBoundingClientRect();
      const total = Math.max(1, rect.height);
      const progress = Math.max(0, Math.min(-rect.top / total, 1));
      if (heroBg) {
        heroBg.style.transform = `translate3d(0, ${progress * 14}%, 0) scale(${1 + progress * 0.06})`;
      }
      if (heroContent) {
        const contentOpacity = Math.max(0.4, 1 - (progress / 0.85) * 0.6);
        heroContent.style.transform = `translate3d(0, ${progress * 18}%, 0)`;
        heroContent.style.opacity = String(contentOpacity);
      }
    }

    // Framed campus photo parallax
    for (const el of photoParallaxEls) {
      const parent = el.parentElement || el;
      const rect = parent.getBoundingClientRect();
      const total = vh + rect.height;
      const progress = Math.max(0, Math.min((vh - rect.top) / Math.max(1, total), 1));
      const y = 18 + (progress * -36);
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    }

    // Scroll-linked word-by-word highlight reveal
    for (const block of wordBlocks) {
      const rect = block.getBoundingClientRect();
      const startY = vh * 0.9;
      const endY = vh * 0.45 - rect.height;
      const span = Math.max(1, startY - endY);
      const progress = Math.max(0, Math.min((startY - rect.top) / span, 1));

      const tokens = block.querySelectorAll('.word-token');
      const count = Math.max(1, tokens.length);
      tokens.forEach((tok, idx) => {
        const s = (idx / count) * 0.85;
        const e = Math.min(((idx + 1.4) / count) * 0.85 + 0.12, 1);
        const local = Math.max(0, Math.min((progress - s) / Math.max(0.001, e - s), 1));
        tok.style.opacity = String(0.22 + local * 0.78);
      });
    }
  };

  const onScroll = () => {
    if (!rafId) rafId = window.requestAnimationFrame(updateScrollEffects);
  };

  updateScrollEffects();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  activeScrollCleanup = () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (rafId) window.cancelAnimationFrame(rafId);
  };
}
