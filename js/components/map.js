/**
 * Interactive Dhangadhi Google Maps embed with loading placeholder
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';

const GOOGLE_MAPS_SEARCH_URL =
  'https://www.google.com/maps/search/?api=1&query=Shaileshwori+English+Boarding+School+Dhangadhi-5+Kailali+Nepal';

const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Shaileshwori%20English%20Boarding%20School,%20Dhangadhi-5,%20Kailali,%20Nepal&t=&z=16&ie=UTF8&iwloc=&output=embed';

export function renderDhangadhiMap(data, ui) {
  return `<div data-map-card class="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
    <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
      <div class="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] dark:text-white">
        ${icon('map-pin', 'h-4 w-4 text-[#D97706] dark:text-amber-400')}
        <span>${esc(ui.map.guideTitle)}</span>
      </div>
      <a
        href="${GOOGLE_MAPS_SEARCH_URL}"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-amber-400"
      >
        <span>${esc(ui.map.openGoogleMaps)}</span>
        ${icon('external-link', 'h-3.5 w-3.5')}
      </a>
    </div>

    <div class="relative h-72 w-full bg-slate-100 sm:h-80 dark:bg-slate-950">
      <div data-map-placeholder class="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
        ${icon('map-pin', 'h-6 w-6 text-[#0B1F3A] dark:text-amber-400')}
        <p class="text-sm font-semibold text-[#0B1F3A] dark:text-white">${esc(data.schoolInfo.name)}</p>
        <p class="text-xs text-slate-500 dark:text-slate-400">${esc(data.schoolInfo.locationFull)}</p>
      </div>
      <iframe
        data-map-iframe
        title="${esc(ui.map.iframeTitle)}"
        src="${GOOGLE_MAPS_EMBED_URL}"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        class="relative z-10 h-full w-full border-0"
        allowfullscreen
      ></iframe>
    </div>

    <div class="border-t border-slate-200 p-5 dark:border-slate-800">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p class="font-serif text-base font-bold text-[#0B1F3A] dark:text-white">${esc(data.schoolInfo.name)}</p>
          <p class="mt-0.5 text-sm text-slate-600 dark:text-slate-300">${esc(ui.map.addressLine)}</p>
        </div>
        <a
          href="${GOOGLE_MAPS_SEARCH_URL}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
        >
          ${icon('navigation', 'h-4 w-4')}
          <span>${esc(ui.map.getDirections)}</span>
        </a>
      </div>
    </div>
  </div>`;
}

export function bindDhangadhiMap(root = document) {
  root.querySelectorAll('[data-map-card]').forEach((card) => {
    const iframe = card.querySelector('[data-map-iframe]');
    const placeholder = card.querySelector('[data-map-placeholder]');
    if (!iframe || !placeholder) return;
    iframe.addEventListener('load', () => {
      placeholder.classList.add('hidden');
    });
  });
}
