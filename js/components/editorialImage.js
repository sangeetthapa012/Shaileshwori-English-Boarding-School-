/**
 * EditorialImage component with skeleton shimmer, session cache awareness,
 * automatic fallback/retry on transient errors, and accessible error state.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { isImageCached, markImageLoaded } from '../preloader.js';

export function renderEditorialImage({
  src = '',
  fallbackSrc = '',
  alt = '',
  className = 'h-full w-full object-cover',
  containerClassName = '',
  fallbackLabel = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}) {
  const label = fallbackLabel || alt;
  if (!src) {
    return `<div class="relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${containerClassName}">
      <div class="flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 px-6 text-center dark:from-slate-800 dark:to-slate-900">
        ${icon('image', 'h-7 w-7 text-slate-400 dark:text-slate-500')}
        <p class="text-xs font-medium text-slate-600 dark:text-slate-300">${esc(label)}</p>
      </div>
    </div>`;
  }

  const cached = isImageCached(src);
  const shimmerHtml = cached
    ? ''
    : `<div data-img-shimmer aria-hidden="true" class="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800"></div>`;

  return `<div data-editorial-img class="relative overflow-hidden bg-slate-100 dark:bg-slate-800 ${containerClassName}">
    ${shimmerHtml}
    <img
      src="${esc(src)}"
      data-original-src="${esc(src)}"
      data-fallback-src="${esc(fallbackSrc)}"
      data-fallback-label="${esc(label)}"
      alt="${esc(alt)}"
      loading="${esc(loading)}"
      fetchpriority="${esc(fetchPriority)}"
      decoding="async"
      referrerpolicy="no-referrer"
      class="relative z-0 ${className} ${cached ? 'transition-none opacity-100' : 'transition-opacity duration-150 ease-out opacity-0'}"
    />
  </div>`;
}

function showErrorState(wrapper, label) {
  wrapper.innerHTML = `<div class="flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 px-6 text-center dark:from-slate-800 dark:to-slate-900">
    ${icon('image', 'h-7 w-7 text-slate-400 dark:text-slate-500')}
    <p class="text-xs font-medium text-slate-600 dark:text-slate-300">${esc(label)}</p>
  </div>`;
}

export function hydrateEditorialImages(root = document) {
  const wrappers = root.querySelectorAll('[data-editorial-img]');
  wrappers.forEach((wrapper) => {
    const img = wrapper.querySelector('img');
    if (!img || img.dataset.hydrated === '1') return;
    img.dataset.hydrated = '1';

    const originalSrc = img.dataset.originalSrc || img.getAttribute('src') || '';
    const fallbackSrc = img.dataset.fallbackSrc || '';
    const fallbackLabel = img.dataset.fallbackLabel || img.alt || '';
    let retried = false;

    const markLoaded = () => {
      markImageLoaded(originalSrc);
      const shimmer = wrapper.querySelector('[data-img-shimmer]');
      if (shimmer) shimmer.remove();
      img.classList.remove('opacity-0');
      img.classList.add('opacity-100');
    };

    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
      return;
    }

    img.addEventListener('load', markLoaded);
    img.addEventListener('error', () => {
      const current = img.getAttribute('src') || '';
      if (fallbackSrc && current !== fallbackSrc && img.dataset.usedFallback !== '1') {
        img.dataset.usedFallback = '1';
        img.src = fallbackSrc;
        return;
      }
      if (!retried && originalSrc.startsWith('http')) {
        retried = true;
        window.setTimeout(() => {
          if (!img.isConnected) return;
          const sep = originalSrc.includes('?') ? '&' : '?';
          img.src = `${originalSrc}${sep}_r=1`;
        }, 1800);
        return;
      }
      showErrorState(wrapper, fallbackLabel);
    });
  });
}
