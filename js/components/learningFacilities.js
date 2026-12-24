/**
 * LearningFacilitiesSection: 3-card lab/classroom showcase with lightbox preview
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderEditorialImage } from './editorialImage.js';
import { openLightbox } from './lightbox.js';

const FACILITY_ICON_NAMES = {
  'computer-lab': 'monitor',
  'smart-classroom': 'presentation',
  'science-lab': 'flask-conical',
};

export function renderLearningFacilitiesSection(data, ui) {
  return `<section id="our-learning-facilities" aria-labelledby="our-learning-facilities-heading" class="bg-white py-16 sm:py-20 dark:bg-slate-950">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl border-b border-slate-200 pb-8 dark:border-slate-800">
        <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
          ${esc(ui.learningFacilities.kicker)}
        </p>
        <h2 id="our-learning-facilities-heading" class="mt-2 font-serif text-3xl font-bold tracking-tight text-balance text-[#0B1F3A] sm:text-4xl dark:text-white">
          ${esc(ui.learningFacilities.title)}
        </h2>
        <p class="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          ${esc(ui.learningFacilities.intro)}
        </p>
      </div>

      <div class="mt-10 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
        ${data.learningFacilities
          .map((facility, idx) => {
            const iconName = FACILITY_ICON_NAMES[facility.id] || 'monitor';
            const isRoyalAccent = idx === 1;
            return `<div data-reveal="fade" data-reveal-delay="${idx * 80}" class="h-full">
              <article class="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#1D4ED8]/35 hover:shadow-md active:translate-y-0 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40">
                <button
                  type="button"
                  data-lf-open="${idx}"
                  aria-label="${esc(ui.learningFacilities.viewLargerAriaPrefix)} ${esc(facility.title)}"
                  class="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-200 text-left focus-visible:outline-none dark:border-slate-800"
                >
                  <div data-reveal="mask" data-reveal-delay="${idx * 80}" class="h-full w-full">
                    ${renderEditorialImage({
                      src: facility.image,
                      alt: facility.imageAlt,
                      loading: 'lazy',
                      containerClassName: 'h-full w-full',
                      className: 'h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]',
                      fallbackLabel: facility.title,
                    })}
                  </div>
                  <div class="absolute top-3 right-3 z-10 rounded-lg bg-black/55 p-2 text-white opacity-85 transition-opacity duration-200 lg:opacity-0 lg:group-hover:opacity-100">
                    ${icon('maximize-2', 'h-4 w-4')}
                  </div>
                </button>

                <div class="flex flex-1 flex-col p-6">
                  <div class="flex items-center gap-3">
                    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                      isRoyalAccent
                        ? 'bg-[#1D4ED8] text-white group-hover:bg-[#0B1F3A] dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950'
                        : 'bg-[#0B1F3A] text-amber-400 group-hover:bg-[#1D4ED8] group-hover:text-white dark:bg-amber-500/15 dark:text-amber-400 dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950'
                    }">
                      ${icon(iconName, 'h-5 w-5')}
                    </span>
                    <span class="text-xs font-semibold tracking-wider text-[#D97706] uppercase dark:text-amber-400">
                      ${esc(facility.subtitle)}
                    </span>
                  </div>
                  <h3 class="mt-4 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                    ${esc(facility.title)}
                  </h3>
                  <p class="mt-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                    ${esc(facility.description)}
                  </p>
                </div>
              </article>
            </div>`;
          })
          .join('')}
      </div>
    </div>
  </section>`;
}

export function bindLearningFacilitiesLightbox(root, data, ui) {
  const items = data.learningFacilities.map((f) => ({
    src: f.image,
    title: f.title,
    badge: f.subtitle,
    caption: f.description,
  }));

  root.querySelectorAll('[data-lf-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-lf-open') || 0);
      openLightbox(items, idx, {
        close: ui.learningFacilities.closePreviewAria,
        prev: ui.learningFacilities.prevPhotoAria,
        next: ui.learningFacilities.nextPhotoAria,
        error: ui.learningFacilities.imageErrorText,
      });
    });
  });
}
