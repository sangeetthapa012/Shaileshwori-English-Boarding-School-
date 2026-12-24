/**
 * LearningStagesSection: delegates to LayeredLearningDeck on 'home',
 * or renders 2-col stage cards with mask reveals on 'academics'.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderEditorialImage } from './editorialImage.js';
import { renderLayeredLearningDeck } from './layeredLearningDeck.js';

const STAGE_ICON_NAMES = ['layers', 'book-open', 'compass', 'graduation-cap'];

export function renderLearningStagesSection({ data, ui, variant = 'academics' }) {
  if (variant === 'home') {
    return renderLayeredLearningDeck(data.academicPrograms, ui, true);
  }

  return `<section id="structure-and-stages" aria-labelledby="structure-stages-heading" class="bg-white py-16 sm:py-20 dark:bg-slate-950">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div data-reveal="fade">
        <div class="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end dark:border-slate-800">
          <div class="max-w-3xl">
            <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              ${esc(ui.learningStages.kicker)}
            </p>
            <h2 id="structure-stages-heading" class="mt-2 font-serif text-3xl font-bold tracking-tight text-balance text-[#0B1F3A] sm:text-4xl dark:text-white">
              ${esc(ui.learningStages.title)}
            </h2>
            <p class="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              ${esc(ui.learningStages.intro)}
            </p>
          </div>
        </div>
      </div>

      <div class="mt-10 grid items-stretch gap-7 lg:grid-cols-2">
        ${data.academicPrograms
          .map((stage, index) => {
            const iconName = STAGE_ICON_NAMES[index] || 'book-open';
            const isSecondary = stage.id === 'secondary';
            const delay = (index % 2) * 80;

            return `<div data-reveal="fade" data-reveal-delay="${delay}" class="h-full">
              <article class="group flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:bg-slate-900 ${
                isSecondary
                  ? 'border-slate-200 border-t-2 border-t-[#D97706] hover:border-[#1D4ED8]/40 dark:border-slate-800 dark:border-t-amber-400 dark:hover:border-amber-400/40'
                  : 'border-slate-200 hover:border-[#1D4ED8]/35 dark:border-slate-800 dark:hover:border-amber-400/40'
              }">
                <div data-reveal="mask" data-reveal-delay="${delay}" class="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 dark:border-slate-800">
                  ${renderEditorialImage({
                    src: stage.image ?? '',
                    alt: stage.imageAlt,
                    loading: 'lazy',
                    containerClassName: 'h-full w-full',
                    className: 'h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]',
                    fallbackLabel: stage.level,
                  })}
                </div>

                <div class="flex flex-1 flex-col p-6 sm:p-7">
                  <div class="flex flex-wrap items-center justify-between gap-3">
                    <div class="inline-flex items-center gap-2.5">
                      <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isSecondary
                          ? 'bg-[#D97706] text-white dark:bg-amber-500 dark:text-slate-950'
                          : 'bg-[#0B1F3A] text-amber-400 dark:bg-amber-500/15 dark:text-amber-400'
                      }">
                        ${icon(iconName, 'h-4 w-4')}
                      </span>
                      <span class="text-xs font-semibold tracking-wider text-[#D97706] uppercase dark:text-amber-400">
                        ${esc(stage.stageCode)}
                      </span>
                    </div>
                    ${
                      isSecondary
                        ? `<span class="text-xs font-semibold text-[#1D4ED8] dark:text-amber-300">${esc(ui.learningStages.compulsoryOptionalStreams)}</span>`
                        : ''
                    }
                  </div>

                  <h3 class="mt-4 font-serif text-2xl font-bold text-[#0B1F3A] dark:text-white">
                    ${esc(stage.level)}
                  </h3>

                  <div class="mt-4">
                    <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                      ${esc(ui.learningStages.educationalFocus)}
                    </p>
                    <p class="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      ${esc(stage.educationalFocus)}
                    </p>
                  </div>

                  <div class="mt-5 flex-1 border-t border-slate-100 pt-5 dark:border-slate-800">
                    ${
                      stage.subjects
                        ? `<div>
                            <h4 class="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-slate-200">${esc(stage.subjectsLabel)}</h4>
                            <ol class="mt-3 grid gap-x-5 gap-y-2 sm:grid-cols-2">
                              ${stage.subjects
                                .map(
                                  (s) => `<li class="flex items-start gap-2 text-sm leading-snug text-slate-700 dark:text-slate-300">
                                    ${icon('check-circle-2', 'mt-0.5 h-4 w-4 shrink-0 text-[#D97706] dark:text-amber-400')}
                                    <span class="min-w-0 break-words">${esc(s.name)}</span>
                                  </li>`
                                )
                                .join('')}
                            </ol>
                          </div>`
                        : ''
                    }

                    ${
                      stage.compulsorySubjects && stage.optionalSubjects
                        ? `<div class="grid gap-6 sm:grid-cols-2 sm:divide-x sm:divide-slate-200 dark:sm:divide-slate-800">
                            <div class="sm:pr-2">
                              <h4 class="text-xs font-semibold tracking-wider text-[#0B1F3A] uppercase dark:text-amber-400">${esc(ui.learningStages.compulsorySubjectsTitle)}</h4>
                              <ol class="mt-3 space-y-2">
                                ${stage.compulsorySubjects
                                  .map(
                                    (s) => `<li class="flex items-start gap-2 text-sm leading-snug text-slate-700 dark:text-slate-300">
                                      ${icon('check-circle-2', 'mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-amber-400')}
                                      <span class="min-w-0 break-words">${esc(s.name)}</span>
                                    </li>`
                                  )
                                  .join('')}
                              </ol>
                            </div>
                            <div class="border-t border-slate-100 pt-5 sm:border-t-0 sm:pt-0 sm:pl-6 dark:border-slate-800">
                              <h4 class="text-xs font-semibold tracking-wider text-[#D97706] uppercase dark:text-amber-400">${esc(ui.learningStages.optionalSubjectsTitle)}</h4>
                              <ol class="mt-3 space-y-2">
                                ${stage.optionalSubjects
                                  .map(
                                    (s) => `<li class="flex items-start gap-2 text-sm leading-snug text-slate-700 dark:text-slate-300">
                                      ${icon('check-circle-2', 'mt-0.5 h-4 w-4 shrink-0 text-[#D97706] dark:text-amber-400')}
                                      <span class="min-w-0 break-words">${esc(s.name)}</span>
                                    </li>`
                                  )
                                  .join('')}
                              </ol>
                            </div>
                          </div>`
                        : ''
                    }
                  </div>
                </div>
              </article>
            </div>`;
          })
          .join('')}
      </div>
    </div>
  </section>`;
}
