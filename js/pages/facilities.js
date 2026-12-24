/**
 * Facilities Page (mirrors src/pages/FacilitiesPage.tsx)
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderEditorialImage } from '../components/editorialImage.js';
import {
  bindLearningFacilitiesLightbox,
  renderLearningFacilitiesSection,
} from '../components/learningFacilities.js';
import { renderPageHeader } from '../components/pageHeader.js';
import { renderFacilityVisualGraphic } from '../components/visualPlaceholders.js';

const FEATURED_LEARNING_IDS = new Set(['computer-lab', 'smart-classroom', 'science-lab']);

export function render(state) {
  const { data, ui } = state;
  const additionalFacilities = data.facilities.filter(
    (item) => !FEATURED_LEARNING_IDS.has(item.id)
  );

  return `<div>
    ${renderPageHeader({
      kicker: ui.facilitiesPage.kicker,
      title: ui.facilitiesPage.title,
      subtitle: ui.facilitiesPage.subtitle,
      currentLabel: ui.facilitiesPage.currentLabel,
      ui,
    })}

    ${renderLearningFacilitiesSection(data, ui)}

    <section class="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal="fade" class="max-w-2xl">
          <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.facilitiesPage.additionalKicker)}</p>
          <h2 class="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.facilitiesPage.additionalTitle)}</h2>
        </div>

        <div class="mt-10 grid gap-8 md:grid-cols-2">
          ${additionalFacilities
            .map(
              (facility, idx) => `<div data-reveal="fade" data-reveal-delay="${Math.min(idx * 80, 240)}" class="h-full">
                <article class="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#1D4ED8]/35 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40">
                  ${
                    facility.image
                      ? `<div data-reveal="mask" data-reveal-delay="${Math.min(idx * 60, 180)}" class="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 dark:border-slate-800">
                          ${renderEditorialImage({
                            src: facility.image,
                            alt: facility.imageAlt || facility.name,
                            loading: 'lazy',
                            containerClassName: 'h-full w-full',
                            className: `h-full w-full object-cover ${facility.imageObjectPosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`,
                            fallbackLabel: facility.name,
                          })}
                        </div>`
                      : `<div class="aspect-[16/10] w-full overflow-hidden">
                          ${renderFacilityVisualGraphic('sanitation', ui)}
                        </div>`
                  }
                  <div class="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p class="text-xs font-medium text-slate-500 dark:text-slate-400">${esc(facility.category)}</p>
                      <h3 class="mt-1 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">${esc(facility.name)}</h3>
                      <p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${esc(facility.description)}</p>
                    </div>
                    <ul class="mt-5 grid gap-2 border-t border-slate-100 pt-4 text-sm text-slate-700 sm:grid-cols-2 dark:border-slate-800 dark:text-slate-300">
                      ${facility.highlights
                        .map(
                          (h) => `<li class="flex items-center gap-2">
                            ${icon('check-circle-2', 'h-4 w-4 shrink-0 text-[#D97706] dark:text-amber-400')}
                            <span>${esc(h)}</span>
                          </li>`
                        )
                        .join('')}
                    </ul>
                  </div>
                </article>
              </div>`
            )
            .join('')}
        </div>
      </div>
    </section>
  </div>`;
}

export function mount(root, state) {
  bindLearningFacilitiesLightbox(root, state.data, state.ui);
}
