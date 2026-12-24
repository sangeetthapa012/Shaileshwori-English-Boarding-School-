/**
 * Events & Activities Page (mirrors src/pages/EventsPage.tsx)
 * Includes featured horizontal showcase, category filter tabs, categorized grids, and lightbox viewer.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { hydrateEditorialImages, renderEditorialImage } from '../components/editorialImage.js';
import { bindHorizontalShowcases, renderHorizontalShowcase } from '../components/horizontalShowcase.js';
import { openLightbox } from '../components/lightbox.js';
import { renderPageHeader } from '../components/pageHeader.js';

const FILTER_OPTIONS = [
  'All Activities',
  'Annual Sports',
  'Cultural Heritage & National Days',
  'Field Visits',
  'Reading Week & Classroom Learning',
];

function renderGroupsMarkup(groups, photoIndexById, ui) {
  return groups
    .map(
      (group, groupIndex) => `<div class="space-y-6">
        <div data-reveal="fade" class="max-w-2xl is-visible">
          <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
            ${esc(ui.eventsPage.categoryPrefix)} · 0${groupIndex + 1}
          </p>
          <h3 class="mt-1.5 font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">${esc(group.title)}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">${esc(group.description)}</p>
        </div>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${group.photos
            .map((photo, idx) => {
              const globalIdx = photoIndexById.get(photo.id) ?? 0;
              const isAboveFold = globalIdx < 3;
              return `<article data-reveal="fade" data-reveal-delay="${Math.min((idx % 3) * 60, 180)}" class="group is-visible flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  data-event-photo="${globalIdx}"
                  aria-label="${esc(ui.eventsPage.openViewerAriaPrefix)} ${esc(photo.title)}"
                  class="relative block w-full overflow-hidden text-left focus-visible:outline-none"
                >
                  <div class="aspect-[4/3] w-full overflow-hidden">
                    ${renderEditorialImage({
                      src: photo.image,
                      alt: photo.title,
                      loading: isAboveFold ? 'eager' : 'lazy',
                      fetchPriority: isAboveFold ? 'high' : 'auto',
                      containerClassName: 'h-full w-full',
                      className: 'h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]',
                      fallbackLabel: photo.title,
                    })}
                  </div>
                  <div class="absolute top-3 right-3 z-10 rounded-lg bg-black/55 p-2 text-white opacity-85 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100">
                    ${icon('maximize-2', 'h-4 w-4')}
                  </div>
                </button>
                <div class="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p class="text-xs font-semibold text-[#1D4ED8] dark:text-amber-400">${esc(photo.categoryLabel)}</p>
                    <h4 class="mt-1 font-serif text-lg font-bold text-[#0B1F3A] dark:text-white">${esc(photo.title)}</h4>
                    <p class="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${esc(photo.caption)}</p>
                  </div>
                </div>
              </article>`;
            })
            .join('')}
        </div>
      </div>`
    )
    .join('');
}

export function render(state) {
  const { data, ui } = state;
  const showcaseItems = data.allActivityPhotos.map((photo) => ({
    id: photo.id,
    image: photo.image,
    imageAlt: photo.title,
    category: photo.categoryLabel,
    title: photo.title,
    caption: photo.caption,
  }));

  const indexMap = new Map();
  data.allActivityPhotos.forEach((p, idx) => indexMap.set(p.id, idx));

  return `<div>
    ${renderPageHeader({
      kicker: ui.eventsPage.kicker,
      title: ui.eventsPage.title,
      subtitle: ui.eventsPage.subtitle,
      currentLabel: ui.eventsPage.currentLabel,
      ui,
    })}

    <section class="border-b border-slate-200 bg-slate-50 py-14 sm:py-16 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        ${renderHorizontalShowcase({
          instanceId: 'events-featured',
          kicker: ui.eventsPage.kicker,
          title: ui.eventsPage.introTitle,
          subtitle: ui.eventsPage.introBody,
          items: showcaseItems,
          prevAriaLabel: ui.eventsPage.prevAria,
          nextAriaLabel: ui.eventsPage.nextAria,
          slideHintLabel: ui.testimonials.slideHint,
          aspectClass: 'aspect-[4/3]',
        })}
      </div>
    </section>

    <section class="bg-white py-12 sm:py-16 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div role="tablist" aria-label="${esc(ui.eventsPage.filterAria)}" class="flex flex-wrap items-center gap-2">
            ${FILTER_OPTIONS.map((filter, i) => {
              const active = i === 0;
              return `<button
                type="button"
                role="tab"
                data-event-filter="${esc(filter)}"
                aria-selected="${active}"
                class="min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#0B1F3A] text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }"
              >${esc(ui.eventsPage.filterLabels[filter])}</button>`;
            }).join('')}
          </div>
          <p class="shrink-0 text-xs text-slate-500 dark:text-slate-400">
            ${esc(ui.eventsPage.showingPrefix)}
            <strong data-event-count class="tabular-nums">${data.allActivityPhotos.length}</strong>
            <span data-event-unit>${esc(data.allActivityPhotos.length === 1 ? ui.eventsPage.photoSingular : ui.eventsPage.photoPlural)}</span>
          </p>
        </div>

        <div data-event-groups class="mt-12 space-y-14">
          ${renderGroupsMarkup(data.activityCategories, indexMap, ui)}
        </div>
      </div>
    </section>
  </div>`;
}

export function mount(root, state) {
  const { data, ui } = state;
  const filterBtns = Array.from(root.querySelectorAll('[data-event-filter]'));
  const groupsContainer = root.querySelector('[data-event-groups]');
  const countEl = root.querySelector('[data-event-count]');
  const unitEl = root.querySelector('[data-event-unit]');

  const lightboxLabels = {
    close: ui.eventsPage.closeViewerAria,
    prev: ui.eventsPage.prevAria,
    next: ui.eventsPage.nextAria,
    error: ui.eventsPage.loadError,
  };

  let visiblePhotos = data.allActivityPhotos;

  const toLightboxItems = (photos) =>
    photos.map((p) => ({
      src: p.image,
      title: p.title,
      badge: p.categoryLabel,
      caption: p.caption,
    }));

  const bindPhotoButtons = () => {
    groupsContainer?.querySelectorAll('[data-event-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-event-photo') || 0);
        openLightbox(toLightboxItems(visiblePhotos), idx, lightboxLabels);
      });
    });
  };

  bindPhotoButtons();

  bindHorizontalShowcases(root, {
    'events-featured': (_item, idx) => {
      openLightbox(toLightboxItems(data.allActivityPhotos), idx, lightboxLabels);
    },
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-event-filter') || 'All Activities';
      const groups =
        selected === 'All Activities'
          ? data.activityCategories
          : data.activityCategories.filter((g) => g.filterKey === selected);
      visiblePhotos =
        selected === 'All Activities'
          ? data.allActivityPhotos
          : data.allActivityPhotos.filter((p) => p.categoryFilter === selected);

      const indexMap = new Map();
      visiblePhotos.forEach((p, idx) => indexMap.set(p.id, idx));

      if (groupsContainer) {
        groupsContainer.innerHTML = renderGroupsMarkup(groups, indexMap, ui);
        hydrateEditorialImages(groupsContainer);
        bindPhotoButtons();
      }
      if (countEl) countEl.textContent = String(visiblePhotos.length);
      if (unitEl) {
        unitEl.textContent =
          visiblePhotos.length === 1 ? ui.eventsPage.photoSingular : ui.eventsPage.photoPlural;
      }

      filterBtns.forEach((b) => {
        const active = b.getAttribute('data-event-filter') === selected;
        b.setAttribute('aria-selected', String(active));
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
