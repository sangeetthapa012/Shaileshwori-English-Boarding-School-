/**
 * About Page (mirrors src/pages/AboutPage.tsx)
 */
import { CAMPUS_IMAGES } from '../../data/schoolData.js';
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderEditorialImage } from '../components/editorialImage.js';
import { renderPageHeader } from '../components/pageHeader.js';
import { renderPrincipalPortrait } from '../components/visualPlaceholders.js';
import { renderFramedCampusPhoto } from './home.js';

export function render(state) {
  const { data, ui } = state;

  return `<div>
    ${renderPageHeader({
      kicker: ui.about.kicker,
      title: ui.about.title,
      subtitle: `${ui.about.subtitlePrefix}${data.schoolInfo.locationFull}${ui.about.subtitleSuffix}`,
      currentLabel: ui.about.currentLabel,
      ui,
    })}

    <section class="bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-reveal="fade" class="lg:col-span-6">
            <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.about.overviewKicker)}</p>
            <h2 class="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.about.overviewTitle)}</h2>
            <div class="mt-5 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              <p>${esc(data.schoolInfo.name)}${esc(ui.about.overviewP1Suffix)}</p>
              <p>${esc(ui.about.overviewP2)}</p>
              <p class="text-sm text-slate-500 dark:text-slate-400">${esc(ui.about.overviewNote)}</p>
            </div>
          </div>
          <div class="lg:col-span-6">
            ${renderFramedCampusPhoto(CAMPUS_IMAGES.campus, ui.about.courtyardAlt)}
          </div>
        </div>
      </div>
    </section>

    <section id="mission-vision" class="border-y border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-8 md:grid-cols-2">
          <div data-reveal="fade" class="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <div class="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1F3A] text-amber-400">
              ${icon('compass', 'h-5 w-5')}
            </div>
            <h2 class="mt-5 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.about.visionTitle)}</h2>
            <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">${esc(ui.about.visionBody)}</p>
          </div>
          <div data-reveal="fade" data-reveal-delay="80" class="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <div class="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#1D4ED8] text-white">
              ${icon('book-open', 'h-5 w-5')}
            </div>
            <h2 class="mt-5 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.about.missionTitle)}</h2>
            <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">${esc(ui.about.missionBody)}</p>
          </div>
        </div>
      </div>
    </section>

    <section id="core-values" class="bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl" data-reveal="fade">
          <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.about.valuesKicker)}</p>
          <h2 class="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.about.valuesTitle)}</h2>
          <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">${esc(ui.about.valuesSubtitle)}</p>
        </div>
        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          ${data.coreValues
            .map(
              (val, idx) => `<div data-reveal="fade" data-reveal-delay="${idx * 80}" class="h-full">
                <div class="h-full rounded-xl border border-slate-200 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/35 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40">
                  <span class="font-serif text-2xl font-bold tabular-nums text-[#D97706] dark:text-amber-400">${esc(val.number)}</span>
                  <h3 class="mt-3 font-serif text-xl font-bold text-[#0B1F3A] dark:text-white">${esc(val.title)}</h3>
                  <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${esc(val.description)}</p>
                </div>
              </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-10 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <div data-reveal="mask" class="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              ${renderEditorialImage({
                src: CAMPUS_IMAGES.library,
                alt: ui.about.cultureImageAlt,
                containerClassName: 'aspect-[4/3] w-full',
              })}
            </div>
          </div>
          <div data-reveal="fade" class="lg:col-span-7">
            <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.about.cultureKicker)}</p>
            <h2 class="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.about.cultureTitle)}</h2>
            <p class="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">${esc(ui.about.cultureBody)}</p>
            <div class="mt-6 grid gap-4 sm:grid-cols-2">
              <div class="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                ${icon('shield', 'mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8] dark:text-amber-400')}
                <div>
                  <h3 class="text-sm font-semibold text-[#0B1F3A] dark:text-white">${esc(ui.about.safeRoutinesTitle)}</h3>
                  <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">${esc(ui.about.safeRoutinesBody)}</p>
                </div>
              </div>
              <div class="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                ${icon('heart-handshake', 'mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8] dark:text-amber-400')}
                <div>
                  <h3 class="text-sm font-semibold text-[#0B1F3A] dark:text-white">${esc(ui.about.familyPartnershipTitle)}</h3>
                  <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">${esc(ui.about.familyPartnershipBody)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="principal-message" class="bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal="fade" class="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
          <div class="grid items-start gap-8 lg:grid-cols-12">
            <div class="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
              ${renderPrincipalPortrait(data, ui)}
            </div>
            <div class="lg:col-span-8">
              <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.about.principalKicker)}</p>
              <h2 class="mt-2 font-serif text-2xl font-bold text-[#0B1F3A] sm:text-3xl dark:text-white">${esc(data.principalMessage.namePlaceholder)}</h2>
              <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">${esc(data.principalMessage.designation)}</p>
              <div class="mt-6 space-y-4 border-t border-slate-200 pt-6 text-base leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                <p class="font-medium text-[#0B1F3A] dark:text-white">${esc(data.principalMessage.greeting)}</p>
                ${data.principalMessage.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
              </div>
              <div class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                <span class="text-xs font-medium text-slate-500 dark:text-slate-400">${esc(data.principalMessage.signatureLabel)}</span>
                <button type="button" data-nav="contact" class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline dark:text-amber-400">
                  <span>${esc(ui.about.scheduleVisit)}</span>
                  ${icon('arrow-right', 'h-4 w-4')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>`;
}

export function mount() {}
