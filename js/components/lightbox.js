/**
 * Reusable accessible Lightbox Modal with keyboard nav, touch swipe, and scroll lock.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';

let activeCleanup = null;

export function closeLightbox() {
  const root = document.getElementById('lightbox-root');
  if (root) {
    root.innerHTML = '';
  }
  document.body.style.overflow = '';
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
}

/**
 * Opens a full-screen lightbox for a list of items:
 *   item: { src, title, subtitle?, badge?, caption?, fallbackSrc? }
 */
export function openLightbox(items, startIndex = 0, labels = {}) {
  closeLightbox();
  if (!Array.isArray(items) || items.length === 0) return;

  const root = document.getElementById('lightbox-root');
  if (!root) return;

  let index = Math.max(0, Math.min(startIndex, items.length - 1));
  let touchStartX = null;

  const closeLabel = labels.close || 'Close preview';
  const prevLabel = labels.prev || 'Previous photo';
  const nextLabel = labels.next || 'Next photo';
  const fallbackError = labels.error || 'Image unavailable';

  const render = () => {
    const item = items[index];
    const hasMany = items.length > 1;
    const captionLine = [item.subtitle, item.caption].filter(Boolean).join(' · ');

    root.innerHTML = `<div
      data-lightbox-backdrop
      role="dialog"
      aria-modal="true"
      aria-label="${esc(item.title || 'Image preview')}"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-xs sm:p-8 lightbox-fade-enter"
    >
      <button
        type="button"
        data-lightbox-close
        aria-label="${esc(closeLabel)}"
        class="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white transition-colors hover:bg-slate-800"
      >
        ${icon('x', 'h-5 w-5')}
      </button>

      ${
        hasMany
          ? `<button
              type="button"
              data-lightbox-prev
              aria-label="${esc(prevLabel)}"
              class="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white transition-colors hover:bg-slate-800 sm:left-6"
            >
              ${icon('chevron-left', 'h-5 w-5')}
            </button>
            <button
              type="button"
              data-lightbox-next
              aria-label="${esc(nextLabel)}"
              class="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white transition-colors hover:bg-slate-800 sm:right-6"
            >
              ${icon('chevron-right', 'h-5 w-5')}
            </button>`
          : ''
      }

      <div data-lightbox-dialog class="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/15 bg-slate-900 shadow-2xl lightbox-reveal-enter">
        <div class="relative flex min-h-[240px] flex-1 items-center justify-center overflow-hidden bg-slate-950" data-lightbox-media>
          <img
            src="${esc(item.src)}"
            alt="${esc(item.title || '')}"
            referrerpolicy="no-referrer"
            class="max-h-[70vh] w-auto max-w-full object-contain"
          />
        </div>
        <div class="flex flex-col gap-1 border-t border-white/10 bg-slate-900 px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            ${
              item.badge
                ? `<span class="inline-block text-[11px] font-semibold tracking-wider text-amber-400 uppercase">${esc(item.badge)}</span>`
                : ''
            }
            <h3 class="font-serif text-lg font-bold text-white">${esc(item.title || '')}</h3>
            ${captionLine ? `<p class="mt-0.5 text-sm text-slate-300">${esc(captionLine)}</p>` : ''}
          </div>
          ${
            hasMany
              ? `<span class="shrink-0 text-xs font-medium text-slate-400 tabular-nums">${index + 1} / ${items.length}</span>`
              : ''
          }
        </div>
      </div>
    </div>`;

    const img = root.querySelector('[data-lightbox-media] img');
    if (img) {
      img.addEventListener('error', () => {
        if (item.fallbackSrc && img.dataset.usedFallback !== '1') {
          img.dataset.usedFallback = '1';
          img.src = item.fallbackSrc;
          return;
        }
        const media = root.querySelector('[data-lightbox-media]');
        if (media) {
          media.innerHTML = `<div class="flex h-64 w-full flex-col items-center justify-center gap-2 text-slate-400">
            ${icon('image', 'h-8 w-8')}
            <p class="text-sm">${esc(fallbackError)}</p>
          </div>`;
        }
      });
    }

    root.querySelector('[data-lightbox-close]')?.addEventListener('click', closeLightbox);
    root.querySelector('[data-lightbox-prev]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      index = (index - 1 + items.length) % items.length;
      render();
    });
    root.querySelector('[data-lightbox-next]')?.addEventListener('click', (e) => {
      e.stopPropagation();
      index = (index + 1) % items.length;
      render();
    });
    root.querySelector('[data-lightbox-backdrop]')?.addEventListener('click', (e) => {
      if (e.target.hasAttribute('data-lightbox-backdrop')) {
        closeLightbox();
      }
    });

    const dialog = root.querySelector('[data-lightbox-dialog]');
    if (dialog) {
      dialog.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.touches[0]?.clientX ?? null;
        },
        { passive: true }
      );
      dialog.addEventListener(
        'touchend',
        (e) => {
          if (touchStartX === null || !hasMany) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX;
          const delta = touchStartX - endX;
          touchStartX = null;
          if (delta > 50) {
            index = (index + 1) % items.length;
            render();
          } else if (delta < -50) {
            index = (index - 1 + items.length) % items.length;
            render();
          }
        },
        { passive: true }
      );
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (items.length > 1 && e.key === 'ArrowLeft') {
      index = (index - 1 + items.length) % items.length;
      render();
    } else if (items.length > 1 && e.key === 'ArrowRight') {
      index = (index + 1) % items.length;
      render();
    }
  };

  document.body.style.overflow = 'hidden';
  document.addEventListener('keydown', onKeyDown);
  activeCleanup = () => document.removeEventListener('keydown', onKeyDown);
  render();
}
