/**
 * FourPillarsSection: Four pillars of education cards
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';

const PILLAR_ICON_NAMES = ['wrench', 'heart-handshake', 'book-open', 'compass'];

export function renderFourPillarsSection(data, ui) {
  return `<section id="four-pillars" aria-labelledby="four-pillars-heading" class="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-900/50">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div data-reveal="fade">
        <div class="grid gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12 lg:gap-12 dark:border-slate-800">
          <div class="lg:col-span-5">
            <p class="text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase dark:text-amber-400">
              ${esc(ui.fourPillars.kicker)}
            </p>
            <h2 id="four-pillars-heading" class="mt-2 font-serif text-3xl font-bold tracking-tight text-balance text-[#0B1F3A] sm:text-4xl dark:text-white">
              ${esc(ui.fourPillars.title)}
            </h2>
            <div class="mt-4 h-0.5 w-16 bg-[#D97706] dark:bg-amber-400" aria-hidden="true"></div>
          </div>
          <div class="space-y-4 text-base leading-relaxed text-slate-600 lg:col-span-7 dark:text-slate-300">
            <p>${esc(ui.fourPillars.intro1)}</p>
            <p>${esc(ui.fourPillars.intro2)}</p>
          </div>
        </div>
      </div>

      <div class="mt-10 grid items-stretch gap-6 md:grid-cols-2">
        ${data.educationPillars
          .map((pillar, index) => {
            const iconName = PILLAR_ICON_NAMES[index] || 'book-open';
            const isRoyalAccent = index % 2 === 1;
            return `<div data-reveal="fade" data-reveal-delay="${(index % 2) * 80}" class="h-full">
              <article class="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8]/35 hover:shadow-md sm:p-7 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-400/40">
                <div class="flex items-center justify-between gap-4">
                  <div class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                    isRoyalAccent
                      ? 'bg-[#1D4ED8] text-white group-hover:bg-[#0B1F3A] dark:bg-[#1D4ED8] dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950'
                      : 'bg-[#0B1F3A] text-amber-400 group-hover:bg-[#1D4ED8] group-hover:text-white dark:bg-amber-500/15 dark:text-amber-400 dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950'
                  }">
                    ${icon(iconName, 'h-5 w-5')}
                  </div>
                  <span class="font-serif text-sm font-semibold tracking-wider text-[#D97706] tabular-nums uppercase dark:text-amber-400">
                    ${esc(ui.fourPillars.pillarLabel)} ${esc(pillar.number)}
                  </span>
                </div>
                <h3 class="mt-5 font-serif text-xl font-bold text-[#0B1F3A] sm:text-2xl dark:text-white">
                  ${esc(pillar.title)}
                </h3>
                <div class="mt-4 flex-1 space-y-3 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:border-slate-800 dark:text-slate-300">
                  ${pillar.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
                </div>
              </article>
            </div>`;
          })
          .join('')}
      </div>
    </div>
  </section>`;
}
