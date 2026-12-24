/**
 * FacilitiesAccordionShowcase: Desktop expanding horizontal flex accordion
 * + Tablet/Mobile HorizontalShowcase swipe carousel.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderEditorialImage } from './editorialImage.js';
import { renderHorizontalShowcase } from './horizontalShowcase.js';
import { renderFacilityVisualGraphic } from './visualPlaceholders.js';

export function renderFacilitiesAccordion(facilities, ui) {
  const mobileItems = facilities.map((facility) => ({
    id: facility.id,
    image: facility.image ?? '',
    imageAlt: facility.imageAlt || facility.name,
    category: facility.category,
    title: facility.name,
    caption: facility.description,
  }));

  return `<div>
    <div class="hidden lg:block" data-flex-accordion="facilities">
      <div data-reveal="fade">
        <div class="flex items-end justify-between gap-6 border-b border-slate-200 pb-8 dark:border-slate-800">
          <div class="max-w-2xl">
            <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              ${esc(ui.home.facilitiesKicker)}
            </p>
            <h2 class="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] sm:text-4xl dark:text-white">
              ${esc(ui.home.facilitiesTitle)}
            </h2>
          </div>
          <button type="button" data-nav="facilities" class="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline dark:text-amber-400">
            <span>${esc(ui.home.viewAllFacilities)}</span>
            ${icon('arrow-right', 'h-4 w-4')}
          </button>
        </div>
      </div>

      <div class="mt-9 flex h-[470px] gap-3">
        ${facilities
          .map((facility, idx) => {
            const isActive = idx === 0;
            const numLabel = String(idx + 1).padStart(2, '0');
            return `<article
              data-accordion-panel="${idx}"
              class="accordion-flex-panel group relative overflow-hidden rounded-xl border ${
                isActive
                  ? 'is-active border-[#0B1F3A]/25 shadow-lg dark:border-amber-400/40'
                  : 'cursor-pointer border-slate-200 hover:border-[#1D4ED8]/40 dark:border-slate-800 dark:hover:border-amber-400/40'
              }"
            >
              ${
                facility.image
                  ? `<div class="absolute inset-0">
                      ${renderEditorialImage({
                        src: facility.image,
                        alt: facility.imageAlt || facility.name,
                        loading: 'lazy',
                        containerClassName: 'h-full w-full',
                        className: `accordion-bg-img h-full w-full object-cover ${facility.imageObjectPosition || 'object-center'}`,
                        fallbackLabel: facility.name,
                      })}
                    </div>`
                  : `<div class="absolute inset-0">${renderFacilityVisualGraphic('sanitation', ui)}</div>`
              }

              <div aria-hidden="true" class="accordion-scrim pointer-events-none absolute inset-0"></div>

              <div class="accordion-open-content relative z-10 flex h-full flex-col justify-between p-8 text-white">
                <div class="flex items-center justify-between gap-4">
                  <span class="text-xs font-semibold tracking-wider text-amber-300 uppercase">${esc(facility.category)}</span>
                  <span class="font-serif text-sm font-semibold tabular-nums text-white/75">${numLabel}</span>
                </div>
                <div class="max-w-lg">
                  <h3 class="font-serif text-3xl font-bold tracking-tight text-white">${esc(facility.name)}</h3>
                  <p class="mt-3 text-sm leading-relaxed text-slate-200">${esc(facility.description)}</p>
                  <ul class="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-amber-100">
                    ${facility.highlights
                      .map(
                        (h) => `<li class="inline-flex items-center gap-1.5">
                          ${icon('check-circle-2', 'h-3.5 w-3.5 text-amber-400')}
                          <span>${esc(h)}</span>
                        </li>`
                      )
                      .join('')}
                  </ul>
                  <button
                    type="button"
                    data-nav="facilities"
                    class="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#D97706] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#b45309]"
                  >
                    <span>${esc(ui.home.viewAllFacilities)}</span>
                    ${icon('arrow-right', 'h-4 w-4')}
                  </button>
                </div>
              </div>

              <button
                type="button"
                data-accordion-trigger="${idx}"
                aria-label="${esc(facility.name)}"
                aria-expanded="${isActive}"
                class="accordion-collapsed-content absolute inset-0 z-10 flex h-full w-full flex-col items-center justify-between py-6 text-white focus-visible:outline-none"
              >
                <span class="font-serif text-sm font-semibold tabular-nums text-amber-300">${numLabel}</span>
                <span class="accordion-panel-vertical max-h-[300px] truncate font-serif text-base font-semibold tracking-wide text-white/95">${esc(facility.name)}</span>
                <span class="h-1.5 w-1.5 rounded-full bg-white/45" aria-hidden="true"></span>
              </button>
            </article>`;
          })
          .join('')}
      </div>
    </div>

    <div class="lg:hidden">
      ${renderHorizontalShowcase({
        instanceId: 'home-facilities-mobile',
        kicker: ui.home.facilitiesKicker,
        title: ui.home.facilitiesTitle,
        items: mobileItems,
        actionLabel: ui.home.viewAllFacilities,
        actionNav: 'facilities',
        prevAriaLabel: ui.learningFacilities.prevPhotoAria,
        nextAriaLabel: ui.learningFacilities.nextPhotoAria,
        slideHintLabel: ui.testimonials.slideHint,
        aspectClass: 'aspect-[4/3]',
        cardWidthClass: 'w-[84%] sm:w-[60%]',
      })}
    </div>
  </div>`;
}

export function bindFlexAccordions(root = document) {
  root.querySelectorAll('[data-flex-accordion]').forEach((group) => {
    const panels = Array.from(group.querySelectorAll('[data-accordion-panel]'));
    const setActive = (targetIdx) => {
      panels.forEach((panel, idx) => {
        const active = idx === targetIdx;
        panel.classList.toggle('is-active', active);
        panel.classList.toggle('border-[#0B1F3A]/25', active);
        panel.classList.toggle('shadow-lg', active);
        panel.classList.toggle('cursor-pointer', !active);
        panel.classList.toggle('border-slate-200', !active);
        const trig = panel.querySelector('[data-accordion-trigger]');
        if (trig) trig.setAttribute('aria-expanded', String(active));
      });
    };

    panels.forEach((panel, idx) => {
      panel.addEventListener('click', () => setActive(idx));
      panel.addEventListener('mouseenter', () => setActive(idx));
      panel.querySelector('[data-accordion-trigger]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        setActive(idx);
      });
    });
  });
}
