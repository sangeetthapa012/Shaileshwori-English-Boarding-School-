/**
 * SeeAchievementsSection: SEE board exam toppers with animated counters
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderAnimatedCounter } from '../motion.js';
import { renderEditorialImage } from './editorialImage.js';

export function renderSeeAchievementsSection({ data, ui, variant = 'home' }) {
  const sectionClassName =
    variant === 'home'
      ? 'border-t border-b border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-950'
      : 'border-t border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-950';

  return `<section id="see-achievements" aria-labelledby="see-achievements-heading" class="${sectionClassName}">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div data-reveal="fade">
        <div class="max-w-2xl border-b border-slate-200 pb-8 dark:border-slate-800">
          <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
            ${esc(ui.seeAchievements.kicker)}
          </p>
          <h2 id="see-achievements-heading" class="mt-2 font-serif text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl dark:text-white">
            ${esc(ui.seeAchievements.title)}
          </h2>
          <p class="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            ${esc(ui.seeAchievements.subtitle)}
          </p>
        </div>
      </div>

      <div class="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:pb-0">
        ${data.seeAchievements
          .map(
            (item, idx) => `<div data-reveal="fade" data-reveal-delay="${idx * 120}" class="w-[88%] shrink-0 snap-start sm:w-[78%] md:w-auto">
              <article class="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 border-t-2 border-t-[#D97706] bg-slate-50 shadow-xs transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#1D4ED8]/40 hover:shadow-md dark:border-slate-800 dark:border-t-amber-400 dark:bg-slate-900 dark:hover:border-amber-400/40">
                <div data-reveal="mask" data-reveal-delay="${idx * 120}" class="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
                  ${renderEditorialImage({
                    src: item.image,
                    alt: item.imageAlt,
                    loading: 'lazy',
                    containerClassName: 'h-full w-full',
                    className: 'h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]',
                    fallbackLabel: item.batchTitle,
                  })}
                </div>
                <div class="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div class="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
                      ${icon('award', 'h-4 w-4 shrink-0 text-[#D97706] dark:text-amber-400')}
                      <span>${esc(ui.seeAchievements.schoolLabel)}</span>
                    </div>
                    <h3 class="mt-3 font-serif text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
                      ${esc(item.batchTitle)}
                    </h3>
                  </div>
                  <div class="mt-6 flex items-center justify-between gap-4 rounded-xl border border-amber-200 bg-white px-5 py-4 transition-colors duration-200 group-hover:border-[#D97706]/60 dark:border-amber-500/30 dark:bg-slate-950/70">
                    <div>
                      <p class="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        ${esc(ui.seeAchievements.highestGpaLabel)}
                      </p>
                      <p class="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                        ${esc(data.schoolInfo.shortName)}
                      </p>
                    </div>
                    <p class="font-serif text-3xl font-bold tracking-tight text-[#D97706] sm:text-4xl dark:text-amber-400">
                      ${renderAnimatedCounter({ value: item.highestGpa, durationMs: 1150 })}
                    </p>
                  </div>
                </div>
              </article>
            </div>`
          )
          .join('')}
      </div>
    </div>
  </section>`;
}
