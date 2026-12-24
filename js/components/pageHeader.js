/**
 * Standard inner-page hero header with breadcrumb navigation
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';

export function renderPageHeader({ kicker, title, subtitle, currentLabel, ui }) {
  return `<section class="border-b border-slate-200 bg-[#0B1F3A] py-14 text-white sm:py-16 dark:border-slate-800 dark:bg-slate-950">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="${esc(ui.breadcrumb.ariaLabel)}" class="mb-4 flex items-center gap-1.5 text-xs text-slate-300">
        <button type="button" data-nav="home" class="transition-colors hover:text-amber-400">
          ${esc(ui.breadcrumb.home)}
        </button>
        ${icon('chevron-right', 'h-3.5 w-3.5 text-slate-500')}
        <span class="font-medium text-amber-400">${esc(currentLabel)}</span>
      </nav>
      <p class="text-xs font-semibold tracking-wider text-amber-400 uppercase">${esc(kicker)}</p>
      <h1 class="mt-2 max-w-3xl font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        ${esc(title)}
      </h1>
      <p class="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
        ${esc(subtitle)}
      </p>
    </div>
  </section>`;
}
