/**
 * Sticky responsive Header with single-line desktop nav, mouse-hover + click dropdowns,
 * EN/NE language switcher, dark/light theme toggle, scroll progress rail, and mobile drawer.
 */
import { esc } from '../dom.js';
import { icon } from '../icons.js';
import { navigate, setLanguage, toggleTheme } from '../state.js';
import { renderSchoolCrest } from './crest.js';

const LANGUAGE_OPTIONS = [
  { code: 'en', flag: '🇬🇧', label: 'English', shortLabel: 'EN' },
  { code: 'ne', flag: '🇳🇵', label: 'नेपाली', shortLabel: 'ने' },
];

let openDropdown = null; // 'about' | 'academics' | 'language' | null
let mobileOpen = false;
let globalListenersBound = false;

function closeMenusAndSync() {
  const header = document.getElementById('site-header');
  if (!header) return;
  openDropdown = null;
  mobileOpen = false;
  syncHeaderMenus(header);
}

function syncHeaderMenus(header) {
  ['about', 'academics', 'language'].forEach((key) => {
    const isOpen = openDropdown === key;
    const panel = header.querySelector(`[data-dropdown-panel="${key}"]`);
    const trigger = header.querySelector(`[data-dropdown-trigger="${key}"]`);
    const chevron = header.querySelector(`[data-dropdown-chevron="${key}"]`);
    if (panel) {
      panel.classList.toggle('is-open', isOpen);
      panel.setAttribute('aria-hidden', String(!isOpen));
    }
    if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
    if (chevron) chevron.classList.toggle('rotate-180', isOpen);
  });

  const drawer = header.querySelector('[data-mobile-drawer]');
  const mobileBtn = header.querySelector('[data-mobile-toggle]');
  const menuIcon = header.querySelector('[data-mobile-icon-menu]');
  const closeIcon = header.querySelector('[data-mobile-icon-close]');
  if (drawer) {
    drawer.classList.toggle('is-open', mobileOpen);
    drawer.setAttribute('aria-hidden', String(!mobileOpen));
  }
  if (mobileBtn) mobileBtn.setAttribute('aria-expanded', String(mobileOpen));
  if (menuIcon) menuIcon.classList.toggle('hidden', mobileOpen);
  if (closeIcon) closeIcon.classList.toggle('hidden', !mobileOpen);
}

function navUnderline(active) {
  return active
    ? `<span class="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D97706] dark:bg-amber-400"></span>`
    : '';
}

function navLinkClass(active) {
  return `relative inline-flex items-center gap-1 py-1.5 text-[12.5px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
    active
      ? 'text-[#0B1F3A] dark:text-amber-400'
      : 'text-slate-600 hover:text-[#0B1F3A] dark:text-slate-300 dark:hover:text-white'
  }`;
}

export function renderHeader(state) {
  const { currentPage, isDark, language, data, ui } = state;
  const currentLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  const mobileNavItems = [
    { id: 'home', label: ui.nav.home },
    { id: 'about', label: ui.nav.about },
    { id: 'academics', label: ui.nav.academics },
    { id: 'teachers', label: ui.nav.teachers },
    { id: 'facilities', label: ui.nav.facilities },
    { id: 'events', label: ui.nav.events },
    { id: 'gallery', label: ui.nav.gallery },
    { id: 'contact', label: ui.nav.contact },
  ];

  const root = document.getElementById('app-header');
  if (!root) return;

  root.innerHTML = `<header id="site-header" class="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/95">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
      <button type="button" data-nav="home" class="flex min-w-0 items-center gap-2.5 text-left focus-visible:rounded-md">
        ${renderSchoolCrest({ size: 36, ui, className: 'shrink-0' })}
        <span class="truncate font-serif text-sm font-bold tracking-tight text-[#0B1F3A] sm:text-base xl:text-lg dark:text-white">
          ${esc(data.schoolInfo.name)}
        </span>
      </button>

      <nav aria-label="${esc(ui.header.primaryNavAria)}" class="hidden items-center gap-3 lg:flex xl:gap-5">
        <button type="button" data-nav="home" class="${navLinkClass(currentPage === 'home')}">
          <span>${esc(ui.nav.home)}</span>
          ${navUnderline(currentPage === 'home')}
        </button>

        <div class="relative" data-dropdown-hover="about">
          <button type="button" data-dropdown-trigger="about" aria-expanded="false" class="${navLinkClass(currentPage === 'about')}">
            <span>${esc(ui.nav.about)}</span>
            <span data-dropdown-chevron="about" class="inline-flex transition-transform duration-150">
              ${icon('chevron-down', 'h-3.5 w-3.5')}
            </span>
            ${navUnderline(currentPage === 'about')}
          </button>
          <div data-dropdown-panel="about" aria-hidden="true" class="header-dropdown-panel absolute top-full left-0 w-60 pt-2">
            <div class="rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <button type="button" data-nav="about" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800">${esc(ui.navDropdown.aboutOverview)}</button>
              <button type="button" data-nav="about" data-section="mission-vision" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800">${esc(ui.navDropdown.missionVision)}</button>
              <button type="button" data-nav="about" data-section="principal-message" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800">${esc(ui.navDropdown.principalMessage)}</button>
              <button type="button" data-nav="about" data-section="core-values" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800">${esc(ui.navDropdown.philosophyValues)}</button>
            </div>
          </div>
        </div>

        <div class="relative" data-dropdown-hover="academics">
          <button type="button" data-dropdown-trigger="academics" aria-expanded="false" class="${navLinkClass(currentPage === 'academics')}">
            <span>${esc(ui.nav.academics)}</span>
            <span data-dropdown-chevron="academics" class="inline-flex transition-transform duration-150">
              ${icon('chevron-down', 'h-3.5 w-3.5')}
            </span>
            ${navUnderline(currentPage === 'academics')}
          </button>
          <div data-dropdown-panel="academics" aria-hidden="true" class="header-dropdown-panel absolute top-full left-0 w-60 pt-2">
            <div class="rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <button type="button" data-nav="academics" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800">${esc(ui.navDropdown.academicPrograms)}</button>
              <button type="button" data-nav="academics" data-section="subjects-curriculum" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800">${esc(ui.navDropdown.subjectsCurriculum)}</button>
              <button type="button" data-nav="academics" data-section="teaching-methodology" class="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800">${esc(ui.navDropdown.teachingMethodology)}</button>
            </div>
          </div>
        </div>

        <button type="button" data-nav="teachers" class="${navLinkClass(currentPage === 'teachers')}">
          <span>${esc(ui.nav.teachers)}</span>
          ${navUnderline(currentPage === 'teachers')}
        </button>

        <button type="button" data-nav="facilities" class="${navLinkClass(currentPage === 'facilities')}">
          <span>${esc(ui.nav.facilities)}</span>
          ${navUnderline(currentPage === 'facilities')}
        </button>

        <button type="button" data-nav="events" class="${navLinkClass(currentPage === 'events')}">
          <span>${esc(ui.nav.events)}</span>
          ${navUnderline(currentPage === 'events')}
        </button>

        <button type="button" data-nav="gallery" class="${navLinkClass(currentPage === 'gallery')}">
          <span>${esc(ui.nav.gallery)}</span>
          ${navUnderline(currentPage === 'gallery')}
        </button>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <div class="relative">
          <button
            type="button"
            data-dropdown-trigger="language"
            aria-label="${esc(ui.header.languageSelectorAria)}"
            aria-expanded="false"
            aria-haspopup="menu"
            class="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/90 px-2.5 text-xs font-semibold whitespace-nowrap text-[#0B1F3A] transition-colors hover:border-[#1D4ED8]/40 hover:bg-slate-100 sm:px-3 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-amber-400/50 dark:hover:bg-slate-800"
          >
            <span aria-hidden="true" class="text-sm leading-none">${currentLangOption.flag}</span>
            <span class="sm:hidden">${esc(currentLangOption.shortLabel)}</span>
            <span class="hidden sm:inline">${esc(currentLangOption.label)}</span>
            <span data-dropdown-chevron="language" class="inline-flex text-slate-500 transition-transform duration-150 dark:text-slate-400">
              ${icon('chevron-down', 'h-3.5 w-3.5')}
            </span>
          </button>

          <div
            data-dropdown-panel="language"
            aria-hidden="true"
            role="menu"
            aria-label="${esc(ui.header.languageSelectorAria)}"
            class="header-dropdown-panel absolute top-full right-0 z-50 mt-2 w-44 rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900"
          >
            ${LANGUAGE_OPTIONS.map((opt) => {
              const selected = language === opt.code;
              return `<button
                type="button"
                role="menuitemradio"
                aria-checked="${selected}"
                data-lang-select="${opt.code}"
                class="flex min-h-[40px] w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm font-semibold transition-colors ${
                  selected
                    ? 'bg-[#0B1F3A] text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1F3A] dark:text-slate-200 dark:hover:bg-slate-800'
                }"
              >
                <span class="flex items-center gap-2">
                  <span aria-hidden="true" class="text-base leading-none">${opt.flag}</span>
                  <span>${esc(opt.label)}</span>
                </span>
                ${selected ? icon('check', 'h-4 w-4 shrink-0') : ''}
              </button>`;
            }).join('')}
          </div>
        </div>

        <button
          type="button"
          data-theme-toggle
          aria-label="${esc(isDark ? ui.header.switchToLight : ui.header.switchToDark)}"
          title="${esc(isDark ? ui.header.lightMode : ui.header.darkMode)}"
          class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
        >
          ${isDark ? icon('sun', 'h-4 w-4 text-amber-400') : icon('moon', 'h-4 w-4')}
        </button>

        <button
          type="button"
          data-nav="contact"
          class="hidden lg:inline-flex items-center justify-center rounded-lg px-3.5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
            currentPage === 'contact'
              ? 'bg-[#D97706] text-white'
              : 'bg-[#0B1F3A] text-white hover:bg-[#1D4ED8] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400'
          }"
        >
          ${esc(ui.nav.contact)}
        </button>

        <button
          type="button"
          data-mobile-toggle
          aria-label="${esc(ui.header.openMenu)}"
          aria-expanded="false"
          class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
        >
          <span data-mobile-icon-menu>${icon('menu', 'h-5 w-5')}</span>
          <span data-mobile-icon-close class="hidden">${icon('x', 'h-5 w-5')}</span>
        </button>
      </div>
    </div>

    <div id="scroll-progress-rail" aria-hidden="true"></div>

    <div data-mobile-drawer aria-hidden="true" class="mobile-drawer lg:hidden">
      <div class="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950">
        <div role="group" aria-label="${esc(ui.header.languageSelectorAria)}" class="mb-3 grid grid-cols-2 gap-2 rounded-lg border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-800 dark:bg-slate-900">
          ${LANGUAGE_OPTIONS.map((opt) => {
            const selected = language === opt.code;
            return `<button
              type="button"
              aria-pressed="${selected}"
              data-lang-select="${opt.code}"
              class="flex min-h-[40px] items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                selected
                  ? 'bg-[#0B1F3A] text-white shadow-xs dark:bg-amber-500 dark:text-slate-950'
                  : 'text-slate-700 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
              }"
            >
              <span aria-hidden="true">${opt.flag}</span>
              <span>${esc(opt.label)}</span>
            </button>`;
          }).join('')}
        </div>

        <nav aria-label="${esc(ui.header.mobileNavAria)}" class="flex flex-col gap-1">
          ${mobileNavItems
            .map((item) => {
              const active = currentPage === item.id;
              return `<button
                type="button"
                data-nav="${item.id}"
                class="flex min-h-[44px] w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#0B1F3A] text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900'
                }"
              >
                <span>${esc(item.label)}</span>
                ${active ? `<span class="text-xs font-semibold opacity-90">${esc(ui.header.current)}</span>` : ''}
              </button>`;
            })
            .join('')}
        </nav>
      </div>
    </div>
  </header>`;

  const header = document.getElementById('site-header');
  if (!header) return;

  // Bind hover dropdowns (mouse only)
  header.querySelectorAll('[data-dropdown-hover]').forEach((wrap) => {
    const key = wrap.getAttribute('data-dropdown-hover');
    wrap.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') {
        openDropdown = key;
        syncHeaderMenus(header);
      }
    });
    wrap.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && openDropdown === key) {
        openDropdown = null;
        syncHeaderMenus(header);
      }
    });
  });

  // Bind click dropdown triggers
  header.querySelectorAll('[data-dropdown-trigger]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.getAttribute('data-dropdown-trigger');
      openDropdown = openDropdown === key ? null : key;
      syncHeaderMenus(header);
    });
  });

  // Language select buttons
  header.querySelectorAll('[data-lang-select]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-select');
      openDropdown = null;
      mobileOpen = false;
      setLanguage(lang);
    });
  });

  // Theme toggle
  header.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    toggleTheme();
  });

  // Mobile drawer toggle
  header.querySelector('[data-mobile-toggle]')?.addEventListener('click', () => {
    mobileOpen = !mobileOpen;
    header.querySelector('[data-mobile-toggle]')?.setAttribute(
      'aria-label',
      mobileOpen ? ui.header.closeMenu : ui.header.openMenu
    );
    syncHeaderMenus(header);
  });

  // Header navigation buttons close menus before navigating
  header.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const page = el.getAttribute('data-nav');
      const section = el.getAttribute('data-section') || null;
      closeMenusAndSync();
      navigate(page, section);
    });
  });

  if (!globalListenersBound) {
    globalListenersBound = true;
    document.addEventListener('pointerdown', (e) => {
      const currentHeader = document.getElementById('site-header');
      if (currentHeader && !currentHeader.contains(e.target)) {
        if (openDropdown !== null) {
          openDropdown = null;
          syncHeaderMenus(currentHeader);
        }
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMenusAndSync();
      }
    });
  }
}
