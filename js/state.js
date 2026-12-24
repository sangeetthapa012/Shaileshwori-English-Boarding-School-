/**
 * Centralized Reactive Application State (replaces React Context + useState)
 */
import { getSchoolData } from '../data/nepaliData.js';
import { getUiText } from '../data/translations.js';

export const VALID_PAGES = [
  'home',
  'about',
  'academics',
  'teachers',
  'facilities',
  'events',
  'gallery',
  'contact',
];

const LANG_KEY = 'sebs-language';
const THEME_KEY = 'sebs-theme';

function readStorage(key, fallback) {
  try {
    const val = window.localStorage.getItem(key);
    return val ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function parsePageFromHash() {
  const raw = (window.location.hash || '').replace(/^#/, '').split('/')[0];
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

const initialLanguage = readStorage(LANG_KEY, 'en') === 'ne' ? 'ne' : 'en';
const initialTheme = readStorage(THEME_KEY, 'light') === 'dark';

const state = {
  language: initialLanguage,
  isDark: initialTheme,
  currentPage: parsePageFromHash(),
  data: getSchoolData(initialLanguage),
  ui: getUiText(initialLanguage),
};

const listeners = new Set();

function notify(reason) {
  for (const fn of listeners) {
    fn(state, reason);
  }
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setLanguage(lang) {
  const next = lang === 'ne' ? 'ne' : 'en';
  if (state.language === next) return;
  state.language = next;
  state.data = getSchoolData(next);
  state.ui = getUiText(next);
  document.documentElement.lang = next;
  writeStorage(LANG_KEY, next);
  syncDocumentMeta();
  notify('language');
}

export function setTheme(dark) {
  state.isDark = Boolean(dark);
  document.documentElement.classList.toggle('dark', state.isDark);
  writeStorage(THEME_KEY, state.isDark ? 'dark' : 'light');
  notify('theme');
}

export function toggleTheme() {
  setTheme(!state.isDark);
}

export function syncDocumentMeta() {
  const meta = state.data.pageMeta[state.currentPage];
  if (!meta) return;
  document.title = meta.title;
  const descTag = document.querySelector('meta[name="description"]');
  if (descTag) {
    descTag.setAttribute('content', meta.description);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', meta.title);
  }
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', meta.description);
  }
}

export function navigate(page, sectionId = null, options = {}) {
  const targetPage = VALID_PAGES.includes(page) ? page : 'home';
  const changed = state.currentPage !== targetPage;
  state.currentPage = targetPage;

  if (!options.fromHash) {
    const nextHash = `#${targetPage}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }

  syncDocumentMeta();
  notify(changed ? 'page' : 'nav-same');

  if (sectionId) {
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 240);
  } else if (changed || !options.preserveScroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Apply initial DOM attributes immediately on module load
document.documentElement.lang = state.language;
document.documentElement.classList.toggle('dark', state.isDark);
syncDocumentMeta();
