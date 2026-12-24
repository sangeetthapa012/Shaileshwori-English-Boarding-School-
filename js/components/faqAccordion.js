/**
 * Smooth FAQ Accordion using CSS grid-template-rows animation
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';

export function renderFaqAccordion(data, accordionId = 'faq-main') {
  const firstId = data.faqs[0]?.id ?? null;

  return `<div data-faq-accordion="${esc(accordionId)}" class="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-xs dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
    ${data.faqs
      .map((faq) => {
        const isOpen = faq.id === firstId;
        return `<div data-faq-item="${esc(faq.id)}" class="${isOpen ? 'is-open' : ''}">
          <button
            type="button"
            data-faq-trigger="${esc(faq.id)}"
            aria-expanded="${isOpen}"
            class="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 sm:px-6 dark:hover:bg-slate-800/50"
          >
            <span class="text-sm font-semibold text-[#0B1F3A] sm:text-base dark:text-white">${esc(faq.question)}</span>
            <span data-faq-chevron class="shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#1D4ED8] dark:text-amber-400' : 'text-slate-500 dark:text-slate-400'}">
              ${icon('chevron-down', 'h-4 w-4')}
            </span>
          </button>
          <div class="faq-panel ${isOpen ? 'is-open' : ''}">
            <div class="faq-panel-inner">
              <div class="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 dark:text-slate-300">
                ${esc(faq.answer)}
              </div>
            </div>
          </div>
        </div>`;
      })
      .join('')}
  </div>`;
}

export function bindFaqAccordions(root = document) {
  root.querySelectorAll('[data-faq-accordion]').forEach((container) => {
    container.querySelectorAll('[data-faq-trigger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-faq-trigger');
        const currentItem = btn.closest('[data-faq-item]');
        const willOpen = !currentItem.classList.contains('is-open');

        container.querySelectorAll('[data-faq-item]').forEach((item) => {
          const trigger = item.querySelector('[data-faq-trigger]');
          const panel = item.querySelector('.faq-panel');
          const chevron = item.querySelector('[data-faq-chevron]');
          const open = item.getAttribute('data-faq-item') === id && willOpen;

          item.classList.toggle('is-open', open);
          if (trigger) trigger.setAttribute('aria-expanded', String(open));
          if (panel) panel.classList.toggle('is-open', open);
          if (chevron) {
            chevron.classList.toggle('rotate-180', open);
            chevron.classList.toggle('text-[#1D4ED8]', open);
            chevron.classList.toggle('dark:text-amber-400', open);
            chevron.classList.toggle('text-slate-500', !open);
            chevron.classList.toggle('dark:text-slate-400', !open);
          }
        });
      });
    });
  });
}
