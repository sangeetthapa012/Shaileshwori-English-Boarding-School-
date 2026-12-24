/**
 * Gallery Page (mirrors src/pages/GalleryPage.tsx)
 * Includes horizontal showcase, category filter tabs, masonry grid, and lightbox viewer.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { hydrateEditorialImages, renderEditorialImage } from '../components/editorialImage.js';
import { bindHorizontalShowcases, renderHorizontalShowcase } from '../components/horizontalShowcase.js';
import { openLightbox } from '../components/lightbox.js';
import { renderPageHeader } from '../components/pageHeader.js';

const GALLERY_CATEGORIES = ['All', 'School Building', 'School Moments'];

function renderMasonryItems(items, ui) {
  return items
    .map(
      (item, idx) => `<figure data-reveal="fade" data-reveal-delay="${Math.min((idx % 3) * 60, 180)}" class="is-visible break-inside-avoid overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          data-gallery-item="${idx}"
          aria-label="${esc(ui.galleryPage.openViewerAriaPrefix)} ${esc(item.title)}"
          class="group relative block w-full text-left focus-visible:outline-none"
        >
          ${renderEditorialImage({
            src: item.image,
            alt: item.title,
            loading: idx < 3 ? 'eager' : 'lazy',
            fetchPriority: idx < 3 ? 'high' : 'auto',
            containerClassName: 'min-h-[200px] w-full',
            className: 'h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]',
            fallbackLabel: item.title,
          })}
          <div class="absolute top-3 right-3 z-10 rounded-lg bg-black/55 p-2 text-white opacity-85 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100">
            ${icon('maximize-2', 'h-4 w-4')}
          </div>
        </button>
        <figcaption class="p-4">
          <p class="text-[11px] font-medium text-[#1D4ED8] dark:text-amber-400">${esc(ui.galleryPage.filterLabels[item.category])}</p>
          <p class="mt-0.5 font-serif text-base font-bold text-[#0B1F3A] dark:text-white">${esc(item.title)}</p>
          <p class="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">${esc(item.caption)}</p>
        </figcaption>
      </figure>`
    )
    .join('');
}

export function render(state) {
  const { data, ui } = state;
  const showcaseItems = data.galleryItems.map((item) => ({
    id: item.id,
    image: item.image,
    imageAlt: item.title,
    category: ui.galleryPage.filterLabels[item.category],
    title: item.title,
    caption: item.caption,
  }));

  return `<div>
    ${renderPageHeader({
      kicker: ui.galleryPage.kicker,
      title: ui.galleryPage.title,
      subtitle: ui.galleryPage.subtitle,
      currentLabel: ui.galleryPage.currentLabel,
      ui,
    })}

    <section class="border-b border-slate-200 bg-slate-50 py-14 sm:py-16 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        ${renderHorizontalShowcase({
          instanceId: 'gallery-featured',
          kicker: ui.galleryPage.kicker,
          title: ui.galleryPage.title,
          subtitle: ui.galleryPage.subtitle,
          items: showcaseItems,
          prevAriaLabel: ui.galleryPage.prevAria,
          nextAriaLabel: ui.galleryPage.nextAria,
          slideHintLabel: ui.testimonials.slideHint,
          aspectClass: 'aspect-[4/3]',
        })}
      </div>
    </section>

    <section class="bg-white py-14 sm:py-16 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
          <div class="flex flex-wrap items-center gap-2">
            ${GALLERY_CATEGORIES.map((category, i) => {
              const active = i === 0;
              return `<button
                type="button"
                data-gallery-filter="${esc(category)}"
                class="min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#0B1F3A] text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }"
              >${esc(ui.galleryPage.filterLabels[category])}</button>`;
            }).join('')}
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            ${esc(ui.galleryPage.showingPrefix)}
            <strong data-gallery-count class="tabular-nums">${data.galleryItems.length}</strong>
            ${esc(ui.galleryPage.showingSuffix)}
          </p>
        </div>

        <div data-gallery-grid class="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          ${renderMasonryItems(data.galleryItems, ui)}
        </div>
      </div>
    </section>
  </div>`;
}

export function mount(root, state) {
  const { data, ui } = state;
  const filterBtns = Array.from(root.querySelectorAll('[data-gallery-filter]'));
  const grid = root.querySelector('[data-gallery-grid]');
  const countEl = root.querySelector('[data-gallery-count]');

  const lightboxLabels = {
    close: ui.galleryPage.closeViewerAria,
    prev: ui.galleryPage.prevAria,
    next: ui.galleryPage.nextAria,
    error: ui.galleryPage.loadError,
  };

  let filteredItems = data.galleryItems;

  const toLightboxItems = (items) =>
    items.map((item) => ({
      src: item.image,
      title: item.title,
      badge: ui.galleryPage.filterLabels[item.category],
      caption: item.caption,
    }));

  const bindItemButtons = () => {
    grid?.querySelectorAll('[data-gallery-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-gallery-item') || 0);
        openLightbox(toLightboxItems(filteredItems), idx, lightboxLabels);
      });
    });
  };

  bindItemButtons();

  bindHorizontalShowcases(root, {
    'gallery-featured': (_item, idx) => {
      openLightbox(toLightboxItems(data.galleryItems), idx, lightboxLabels);
    },
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-gallery-filter') || 'All';
      filteredItems =
        selected === 'All'
          ? data.galleryItems
          : data.galleryItems.filter((item) => item.category === selected);

      if (grid) {
        grid.innerHTML = renderMasonryItems(filteredItems, ui);
        hydrateEditorialImages(grid);
        bindItemButtons();
      }
      if (countEl) countEl.textContent = String(filteredItems.length);

      filterBtns.forEach((b) => {
        const active = b.getAttribute('data-gallery-filter') === selected;
        b.classList.toggle('bg-[#0B1F3A]', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('dark:bg-amber-500', active);
        b.classList.toggle('dark:text-slate-950', active);
        b.classList.toggle('bg-slate-100', !active);
        b.classList.toggle('text-slate-700', !active);
        b.classList.toggle('hover:bg-slate-200', !active);
        b.classList.toggle('dark:bg-slate-900', !active);
        b.classList.toggle('dark:text-slate-300', !active);
      });
    });
  });
}
