/**
 * HorizontalShowcase: drag/swipe horizontal image carousel with circular nav buttons,
 * numbered index badges, animated spotlight caption bar, and segmented indicators.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderEditorialImage } from './editorialImage.js';

const SHOWCASE_REGISTRY = new Map();

export function renderHorizontalShowcase({
  id = '',
  instanceId,
  kicker,
  title,
  subtitle = '',
  items = [],
  actionLabel = '',
  actionNav = '',
  prevAriaLabel = 'Previous',
  nextAriaLabel = 'Next',
  slideHintLabel = '',
  darkSurface = false,
  aspectClass = 'aspect-[4/3]',
  cardWidthClass = 'w-[84%] sm:w-[58%] md:w-[44%] lg:w-[34%] xl:w-[31%]',
}) {
  if (!items.length) return '';
  const key = instanceId || id || `hs-${Math.random().toString(36).slice(2, 9)}`;
  SHOWCASE_REGISTRY.set(key, items);

  const headingColor = darkSurface ? 'text-white' : 'text-[#0B1F3A] dark:text-white';
  const bodyColor = darkSurface ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300';
  const kickerColor = darkSurface ? 'text-amber-400' : 'text-[#1D4ED8] dark:text-amber-400';
  const borderColor = darkSurface ? 'border-white/15' : 'border-slate-200 dark:border-slate-800';
  const activeItem = items[0];

  return `<div ${id ? `id="${esc(id)}"` : ''} data-horizontal-showcase="${esc(key)}" data-dark="${darkSurface ? '1' : '0'}" class="w-full">
    <div data-reveal="fade">
      <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold tracking-wider uppercase ${kickerColor}">${esc(kicker)}</p>
          <h2 class="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl ${headingColor}">${esc(title)}</h2>
          ${subtitle ? `<p class="mt-3 text-sm leading-relaxed sm:text-base ${bodyColor}">${esc(subtitle)}</p>` : ''}
        </div>
        <div class="flex shrink-0 items-center gap-3 self-start sm:self-end">
          ${
            actionLabel && actionNav
              ? `<button
                  type="button"
                  data-nav="${esc(actionNav)}"
                  class="mr-1 inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-200 sm:text-sm ${
                    darkSurface
                      ? 'bg-white/10 text-white hover:bg-white/20'
                      : 'bg-[#0B1F3A] text-white hover:bg-[#1D4ED8] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400'
                  }"
                >
                  <span>${esc(actionLabel)}</span>
                  ${icon('arrow-right', 'h-4 w-4')}
                </button>`
              : ''
          }
          <button
            type="button"
            data-hs-prev
            disabled
            aria-label="${esc(prevAriaLabel)}"
            class="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-35 ${
              darkSurface
                ? 'border-white/25 bg-white/5 text-white hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950'
                : 'border-slate-300 bg-white text-[#0B1F3A] hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-amber-400 dark:hover:bg-amber-400 dark:hover:text-slate-950'
            }"
          >
            ${icon('chevron-left', 'h-5 w-5')}
          </button>
          <button
            type="button"
            data-hs-next
            ${items.length <= 1 ? 'disabled' : ''}
            aria-label="${esc(nextAriaLabel)}"
            class="inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-35 ${
              darkSurface
                ? 'border-amber-400 bg-amber-400 text-slate-950 hover:bg-amber-300'
                : 'border-[#0B1F3A] bg-[#0B1F3A] text-white hover:bg-[#1D4ED8] dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400'
            }"
          >
            ${icon('chevron-right', 'h-5 w-5')}
          </button>
        </div>
      </div>
    </div>

    <div
      data-hs-track
      class="no-scrollbar mt-9 flex items-stretch gap-5 overflow-x-auto overscroll-x-contain pb-3 select-none cursor-grab snap-x snap-mandatory scroll-smooth"
    >
      ${items
        .map((item, idx) => {
          const isActive = idx === 0;
          const cardStateClasses = isActive
            ? darkSurface
              ? 'border-amber-400/80 shadow-xl'
              : 'border-[#D97706]/80 shadow-lg dark:border-amber-400/80'
            : darkSurface
              ? 'border-white/15 opacity-85 hover:opacity-100'
              : 'border-slate-200 opacity-90 hover:border-[#1D4ED8]/40 hover:opacity-100 hover:shadow-md dark:border-slate-800';

          return `<article data-reveal="fade" data-reveal-delay="${Math.min(idx * 60, 300)}" class="group relative shrink-0 snap-start ${cardWidthClass}">
            <button
              type="button"
              data-hs-card="${idx}"
              class="block w-full overflow-hidden rounded-xl border text-left transition-all duration-300 focus-visible:outline-none ${cardStateClasses}"
            >
              <div class="relative w-full overflow-hidden ${aspectClass}">
                ${renderEditorialImage({
                  src: item.image,
                  alt: item.imageAlt || item.title,
                  loading: idx < 3 ? 'eager' : 'lazy',
                  containerClassName: 'h-full w-full',
                  className: `h-full w-full object-cover ${item.imageObjectPosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.05]`,
                  fallbackLabel: item.title,
                })}
                <span class="pointer-events-none absolute top-3 left-3 rounded-md bg-black/55 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-amber-300 backdrop-blur-xs" aria-hidden="true">
                  ${String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            </button>
          </article>`;
        })
        .join('')}
    </div>

    <div class="mt-4 flex flex-col justify-between gap-4 border-t pt-5 sm:flex-row sm:items-end ${borderColor}">
      <div class="min-h-[60px] flex-1" data-hs-spotlight>
        <div class="hs-spotlight-inner">
          <div class="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span class="${kickerColor}" data-hs-cat>${esc(activeItem.category)}</span>
            <span data-hs-meta-sep aria-hidden="true" class="text-slate-400 ${activeItem.meta ? '' : 'hidden'}">·</span>
            <span class="${bodyColor}" data-hs-meta>${esc(activeItem.meta || '')}</span>
          </div>
          <h3 class="mt-1 font-serif text-xl font-bold sm:text-2xl ${headingColor}" data-hs-title>${esc(activeItem.title)}</h3>
          <p class="mt-1 max-w-2xl text-sm ${bodyColor} ${activeItem.caption ? '' : 'hidden'}" data-hs-caption>${esc(activeItem.caption || '')}</p>
        </div>
      </div>

      <div class="flex shrink-0 flex-col items-start gap-2 sm:items-end">
        <div class="flex items-center gap-1.5">
          ${items
            .map(
              (item, idx) => `<button
                type="button"
                data-hs-dot="${idx}"
                aria-label="${idx + 1}: ${esc(item.title)}"
                class="h-1.5 rounded-full transition-all duration-300 ${
                  idx === 0
                    ? darkSurface
                      ? 'w-7 bg-amber-400'
                      : 'w-7 bg-[#0B1F3A] dark:bg-amber-400'
                    : darkSurface
                      ? 'w-2 bg-white/25 hover:bg-white/45'
                      : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700'
                }"
              ></button>`
            )
            .join('')}
        </div>
        <p class="text-xs tabular-nums ${bodyColor}" data-hs-counter>
          ${slideHintLabel ? `${esc(slideHintLabel)} · ` : ''}01 / ${String(items.length).padStart(2, '0')}
        </p>
      </div>
    </div>
  </div>`;
}

export function bindHorizontalShowcases(root = document, clickHandlers = {}) {
  root.querySelectorAll('[data-horizontal-showcase]').forEach((el) => {
    const key = el.getAttribute('data-horizontal-showcase');
    const items = SHOWCASE_REGISTRY.get(key) || [];
    const darkSurface = el.getAttribute('data-dark') === '1';
    const track = el.querySelector('[data-hs-track]');
    const prevBtn = el.querySelector('[data-hs-prev]');
    const nextBtn = el.querySelector('[data-hs-next]');
    const dots = Array.from(el.querySelectorAll('[data-hs-dot]'));
    const cards = Array.from(el.querySelectorAll('[data-hs-card]'));
    const spotlightInner = el.querySelector('.hs-spotlight-inner');
    const catEl = el.querySelector('[data-hs-cat]');
    const metaSep = el.querySelector('[data-hs-meta-sep]');
    const metaEl = el.querySelector('[data-hs-meta]');
    const titleEl = el.querySelector('[data-hs-title]');
    const captionEl = el.querySelector('[data-hs-caption]');
    const counterEl = el.querySelector('[data-hs-counter]');
    const count = items.length;
    if (!track || count === 0) return;

    const hintMatch = counterEl?.textContent?.includes('·')
      ? counterEl.textContent.split('·')[0].trim() + ' · '
      : '';

    let activeIndex = 0;
    let dragActive = false;
    let moved = false;
    let startX = 0;
    let startScrollLeft = 0;

    const updateSpotlight = (idx) => {
      const item = items[idx];
      if (!item) return;
      if (spotlightInner) {
        spotlightInner.classList.remove('hs-spotlight-anim');
        // trigger reflow for clean cross-fade
        void spotlightInner.offsetWidth;
        spotlightInner.classList.add('hs-spotlight-anim');
      }
      if (catEl) catEl.textContent = item.category || '';
      if (metaEl) metaEl.textContent = item.meta || '';
      if (metaSep) metaSep.classList.toggle('hidden', !item.meta);
      if (titleEl) titleEl.textContent = item.title || '';
      if (captionEl) {
        captionEl.textContent = item.caption || '';
        captionEl.classList.toggle('hidden', !item.caption);
      }
    };

    const syncUI = (idx, animateSpotlight = true) => {
      const changed = idx !== activeIndex;
      activeIndex = idx;
      if (prevBtn) prevBtn.disabled = activeIndex === 0;
      if (nextBtn) nextBtn.disabled = activeIndex === count - 1;
      if (counterEl) {
        counterEl.textContent = `${hintMatch}${String(activeIndex + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
      }

      dots.forEach((dot, i) => {
        const active = i === activeIndex;
        dot.classList.toggle('w-7', active);
        dot.classList.toggle('w-2', !active);
        if (darkSurface) {
          dot.classList.toggle('bg-amber-400', active);
          dot.classList.toggle('bg-white/25', !active);
        } else {
          dot.classList.toggle('bg-[#0B1F3A]', active);
          dot.classList.toggle('dark:bg-amber-400', active);
          dot.classList.toggle('bg-slate-300', !active);
          dot.classList.toggle('dark:bg-slate-700', !active);
        }
      });

      cards.forEach((card, i) => {
        const active = i === activeIndex;
        if (darkSurface) {
          card.classList.toggle('border-amber-400/80', active);
          card.classList.toggle('shadow-xl', active);
          card.classList.toggle('border-white/15', !active);
          card.classList.toggle('opacity-85', !active);
        } else {
          card.classList.toggle('border-[#D97706]/80', active);
          card.classList.toggle('shadow-lg', active);
          card.classList.toggle('dark:border-amber-400/80', active);
          card.classList.toggle('border-slate-200', !active);
          card.classList.toggle('opacity-90', !active);
          card.classList.toggle('dark:border-slate-800', !active);
        }
      });

      if (changed && animateSpotlight) {
        updateSpotlight(activeIndex);
      }
    };

    const scrollToIndex = (index) => {
      const clamped = Math.max(0, Math.min(index, count - 1));
      syncUI(clamped, true);
      const card = track.children[clamped];
      if (!card) return;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft = clamped === count - 1 ? maxScroll : Math.min(card.offsetLeft, maxScroll);
      track.scrollTo({ left: targetLeft, behavior: 'smooth' });
    };

    prevBtn?.addEventListener('click', () => scrollToIndex(activeIndex - 1));
    nextBtn?.addEventListener('click', () => scrollToIndex(activeIndex + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => scrollToIndex(i)));

    cards.forEach((card, i) => {
      card.addEventListener('click', () => {
        if (moved) return;
        if (i !== activeIndex) scrollToIndex(i);
        const handler = clickHandlers[key];
        if (typeof handler === 'function') {
          handler(items[i], i, items);
        }
      });
    });

    track.addEventListener('scroll', () => {
      if (dragActive) return;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll > 0 && track.scrollLeft >= maxScroll - 10) {
        if (activeIndex !== count - 1) syncUI(count - 1, true);
        return;
      }
      let closest = 0;
      let minDist = Infinity;
      for (let i = 0; i < track.children.length; i++) {
        const dist = Math.abs(track.children[i].offsetLeft - track.scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      }
      if (closest !== activeIndex) syncUI(closest, true);
    });

    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      dragActive = true;
      moved = false;
      startX = e.clientX;
      startScrollLeft = track.scrollLeft;
      track.classList.add('cursor-grabbing', 'snap-none');
      track.classList.remove('cursor-grab', 'snap-x', 'snap-mandatory', 'scroll-smooth');
    });
    track.addEventListener('pointermove', (e) => {
      if (!dragActive) return;
      const delta = e.clientX - startX;
      if (Math.abs(delta) > 6) moved = true;
      track.scrollLeft = startScrollLeft - delta;
    });
    const endDrag = () => {
      if (!dragActive) return;
      dragActive = false;
      track.classList.remove('cursor-grabbing', 'snap-none');
      track.classList.add('cursor-grab', 'snap-x', 'snap-mandatory', 'scroll-smooth');
      window.setTimeout(() => { moved = false; }, 50);
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointerleave', endDrag);
  });
}
