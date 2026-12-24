/**
 * Academics Page (mirrors src/pages/AcademicsPage.tsx)
 */
import { CAMPUS_IMAGES } from '../../data/schoolData.js';
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderEditorialImage } from '../components/editorialImage.js';
import { renderFourPillarsSection } from '../components/fourPillars.js';
import { renderLearningStagesSection } from '../components/learningStages.js';
import { renderPageHeader } from '../components/pageHeader.js';
import { renderSeeAchievementsSection } from '../components/seeAchievements.js';

const METHODOLOGY_ICONS = ['lightbulb', 'layers', 'compass'];

export function render(state) {
  const { data, ui } = state;

  return `<div>
    ${renderPageHeader({
      kicker: ui.academics.kicker,
      title: ui.academics.title,
      subtitle: ui.academics.subtitle,
      currentLabel: ui.academics.currentLabel,
      ui,
    })}

    ${renderLearningStagesSection({ data, ui, variant: 'academics' })}

    <section id="subjects-curriculum" class="border-y border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal="fade" class="max-w-2xl">
          <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.academics.subjectsKicker)}</p>
          <h2 class="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.academics.subjectsTitle)}</h2>
          <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">${esc(ui.academics.subjectsSubtitle)}</p>
        </div>

        <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          ${data.subjectAreas
            .map(
              (subject, idx) => `<div data-reveal="fade" data-reveal-delay="${Math.min((idx % 3) * 60, 180)}" class="h-full">
                <div class="h-full rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1D4ED8]/35 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40">
                  <span class="font-serif text-lg font-bold tabular-nums text-[#D97706] dark:text-amber-400">${esc(subject.code)}</span>
                  <h3 class="mt-2 font-serif text-xl font-bold text-[#0B1F3A] dark:text-white">${esc(subject.title)}</h3>
                  <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${esc(subject.description)}</p>
                </div>
              </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section id="teaching-methodology" class="bg-white py-16 sm:py-20 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-10 lg:grid-cols-12">
          <div class="lg:col-span-6">
            <div data-reveal="fade">
              <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">${esc(ui.academics.methodologyKicker)}</p>
              <h2 class="mt-2 font-serif text-3xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.academics.methodologyTitle)}</h2>
            </div>
            <div class="mt-6 space-y-5">
              ${ui.academics.methodologyPillars
                .map((pillar, idx) => {
                  const iconName = METHODOLOGY_ICONS[idx] || 'lightbulb';
                  return `<div data-reveal="fade" data-reveal-delay="${Math.min(idx * 80, 240)}">
                    <div class="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:border-[#1D4ED8]/30 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/35">
                      <div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1F3A] text-amber-400">
                        ${icon(iconName, 'h-5 w-5')}
                      </div>
                      <div>
                        <h3 class="font-serif text-lg font-bold text-[#0B1F3A] dark:text-white">${esc(pillar.title)}</h3>
                        <p class="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">${esc(pillar.description)}</p>
                      </div>
                    </div>
                  </div>`;
                })
                .join('')}
            </div>
          </div>

          <div class="lg:col-span-6">
            <div data-reveal="mask" class="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
              ${renderEditorialImage({
                src: CAMPUS_IMAGES.scienceComputerLab,
                alt: ui.academics.labImageAlt,
                containerClassName: 'aspect-[4/3] w-full',
              })}
            </div>
            <div data-reveal="fade" data-reveal-delay="120" class="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 class="font-serif text-xl font-bold text-[#0B1F3A] dark:text-white">${esc(ui.academics.holisticTitle)}</h3>
              <ul class="mt-4 grid gap-2.5 sm:grid-cols-2">
                ${ui.academics.developmentAreas
                  .map(
                    (item) => `<li class="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                      ${icon('check-circle-2', 'mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-amber-400')}
                      <span>${esc(item)}</span>
                    </li>`
                  )
                  .join('')}
              </ul>
              <div class="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                <button type="button" data-nav="contact" class="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:underline dark:text-amber-400">
                  <span>${esc(ui.academics.inquirePrograms)}</span>
                  ${icon('arrow-right', 'h-4 w-4')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    ${renderFourPillarsSection(data, ui)}
    ${renderSeeAchievementsSection({ data, ui, variant: 'academics' })}
  </div>`;
}

export function mount() {}
