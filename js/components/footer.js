/**
 * Global site Footer
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { renderSchoolCrest } from './crest.js';

export function renderFooter(state) {
  const { data, ui } = state;
  const year = new Date().getFullYear();

  const quickLinks = [
    { id: 'home', label: ui.nav.home },
    { id: 'about', label: ui.nav.about },
    { id: 'academics', label: ui.nav.academics },
    { id: 'teachers', label: ui.nav.teachers },
    { id: 'facilities', label: ui.nav.facilities },
    { id: 'events', label: ui.nav.events },
    { id: 'gallery', label: ui.nav.gallery },
    { id: 'contact', label: ui.nav.contact },
  ];

  const root = document.getElementById('app-footer');
  if (!root) return;

  root.innerHTML = `<footer class="border-t border-slate-200 bg-[#061326] text-slate-200 dark:border-slate-800">
    <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <div class="flex items-center gap-3">
            ${renderSchoolCrest({ size: 42, ui })}
            <div>
              <h2 class="font-serif text-lg font-bold text-white">${esc(data.schoolInfo.name)}</h2>
              <p class="text-xs text-amber-400">${esc(data.schoolInfo.locationShort)}</p>
            </div>
          </div>
          <p class="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
            ${esc(data.schoolInfo.heroDescription)}
          </p>
          <div class="mt-6 flex items-center gap-3">
            <a
              href="https://www.facebook.com/share/1A3WHCk4VC/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="${esc(ui.footer.facebookAria)}"
              class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-amber-400 hover:text-amber-400"
            >
              ${icon('facebook', 'h-4 w-4')}
            </a>
            <a
              href="#contact"
              data-nav="contact"
              aria-label="${esc(ui.footer.mailAria)}"
              class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-colors hover:border-amber-400 hover:text-amber-400"
            >
              ${icon('mail', 'h-4 w-4')}
            </a>
          </div>
        </div>

        <div class="lg:col-span-3">
          <h3 class="font-sans text-xs font-semibold tracking-wider text-amber-400 uppercase">
            ${esc(ui.footer.quickNav)}
          </h3>
          <ul class="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            ${quickLinks
              .map(
                (item) => `<li>
                  <button type="button" data-nav="${item.id}" class="text-left text-slate-300 transition-colors hover:text-white">
                    ${esc(item.label)}
                  </button>
                </li>`
              )
              .join('')}
          </ul>
        </div>

        <div class="lg:col-span-4">
          <h3 class="font-sans text-xs font-semibold tracking-wider text-amber-400 uppercase">
            ${esc(ui.footer.schoolAndContact)}
          </h3>
          <ul class="mt-4 space-y-3 text-sm text-slate-300">
            <li class="flex items-start gap-2.5">
              ${icon('map-pin', 'mt-0.5 h-4 w-4 shrink-0 text-amber-400')}
              <span>${esc(data.schoolInfo.locationFull)}</span>
            </li>
            <li class="flex items-start gap-2.5">
              ${icon('phone', 'mt-0.5 h-4 w-4 shrink-0 text-amber-400')}
              <span>${esc(data.schoolInfo.phonePlaceholder)}, ${esc(data.schoolInfo.secondaryPhonePlaceholder)}</span>
            </li>
            <li class="flex items-start gap-2.5">
              ${icon('mail', 'mt-0.5 h-4 w-4 shrink-0 text-amber-400')}
              <span>${esc(data.schoolInfo.emailPlaceholder)}</span>
            </li>
          </ul>
          <p class="mt-4 text-xs text-slate-400">${esc(data.schoolInfo.officeHours)}</p>
        </div>
      </div>

      <div class="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
        <p>© ${year} ${esc(data.schoolInfo.name)}. ${esc(ui.footer.copyrightSuffix)}</p>
        <p>${esc(ui.footer.locationLine)}</p>
      </div>
    </div>
  </footer>`;
}
