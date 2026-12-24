/**
 * Main Application Entrypoint (pure Vanilla ES6+ JavaScript — zero React/Vite/TS)
 * Handles client-side hash routing (GitHub Pages compatible), theme/language re-rendering,
 * smooth page transitions, image caching/hydration, motion engine, and service worker setup.
 */
import { getState, navigate, parsePageFromHash, subscribe } from './state.js';
import { initGlobalScrollProgressRail, initPageMotion } from './motion.js';
import { startBackgroundImageWarmup } from './preloader.js';
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { hydrateEditorialImages } from './components/editorialImage.js';
import { closeLightbox } from './components/lightbox.js';

import * as homePage from './pages/home.js';
import * as aboutPage from './pages/about.js';
import * as academicsPage from './pages/academics.js';
import * as teachersPage from './pages/teachers.js';
import * as facilitiesPage from './pages/facilities.js';
import * as eventsPage from './pages/events.js';
import * as galleryPage from './pages/gallery.js';
import * as contactPage from './pages/contact.js';

const PAGES = {
  home: homePage,
  about: aboutPage,
  academics: academicsPage,
  teachers: teachersPage,
  facilities: facilitiesPage,
  events: eventsPage,
  gallery: galleryPage,
  contact: contactPage,
};

let activePageCleanup = null;
let appBooted = false;

function showErrorFallback(error, context = 'initialization') {
  console.error(`[Shaileshwori School] Error during ${context}:`, error);
  const main = document.getElementById('main-content');
  const target = main || document.body;
  if (!target || target.querySelector('[data-sebs-error-fallback]')) return;

  target.innerHTML = `<section
    data-sebs-error-fallback
    role="alert"
    class="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center"
    style="font-family: system-ui, -apple-system, sans-serif;"
  >
    <div style="width: 56px; height: 56px; border-radius: 9999px; background: #0B1F3A; color: #F59E0B; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 20px; margin-bottom: 16px;">
      S
    </div>
    <h1 style="font-size: 1.5rem; font-weight: 700; color: #0B1F3A; margin: 0 0 8px;">
      Shaileshwori English Boarding School
    </h1>
    <p style="font-size: 0.95rem; line-height: 1.6; color: #475569; margin: 0 0 24px;">
      We could not load this page properly right now. Please refresh your browser to try again.
    </p>
    <button
      type="button"
      data-sebs-reload
      style="background: #0B1F3A; color: #ffffff; border: none; border-radius: 8px; padding: 10px 22px; font-size: 0.9rem; font-weight: 600; cursor: pointer;"
    >
      Reload Page
    </button>
  </section>`;

  target.querySelector('[data-sebs-reload]')?.addEventListener('click', () => {
    window.location.reload();
  });
}

function bindDelegatedNavigation(container) {
  if (!container) return;
  container.querySelectorAll('[data-nav]').forEach((el) => {
    if (el.dataset.navBound === '1') return;
    el.dataset.navBound = '1';
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const page = el.getAttribute('data-nav');
      const section = el.getAttribute('data-section') || null;
      navigate(page, section);
    });
  });
}

function renderCurrentPage(state) {
  const main = document.getElementById('main-content');
  if (!main) return;

  try {
    closeLightbox();
    if (typeof activePageCleanup === 'function') {
      activePageCleanup();
      activePageCleanup = null;
    }

    const pageModule = PAGES[state.currentPage] || PAGES.home;
    main.innerHTML = `<div class="page-transition-enter">${pageModule.render(state)}</div>`;

    const maybeCleanup = pageModule.mount?.(main, state);
    if (typeof maybeCleanup === 'function') {
      activePageCleanup = maybeCleanup;
    }

    hydrateEditorialImages(main);
    bindDelegatedNavigation(main);
    initPageMotion(main);
  } catch (err) {
    showErrorFallback(err, `render:${state.currentPage}`);
  }
}

function renderChrome(state) {
  renderHeader(state);
  renderFooter(state);
  const footer = document.getElementById('app-footer');
  bindDelegatedNavigation(footer);
  initGlobalScrollProgressRail();
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener(
    'load',
    () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
        // Ignore SW errors in restricted or file:// environments
      });
    },
    { once: true }
  );
}

function bootstrap() {
  try {
    const state = getState();
    renderChrome(state);
    renderCurrentPage(state);
    startBackgroundImageWarmup();
    registerServiceWorker();
    appBooted = true;
    window.__sebsAppBooted = true;

    subscribe((nextState, reason) => {
      if (reason === 'theme') {
        renderHeader(nextState);
        initGlobalScrollProgressRail();
        return;
      }
      if (reason === 'language') {
        renderChrome(nextState);
        renderCurrentPage(nextState);
        return;
      }
      if (reason === 'page') {
        renderHeader(nextState);
        renderCurrentPage(nextState);
        initGlobalScrollProgressRail();
      }
    });

    window.addEventListener('hashchange', () => {
      const page = parsePageFromHash();
      navigate(page, null, { fromHash: true });
    });
  } catch (err) {
    showErrorFallback(err, 'bootstrap');
  }
}

window.addEventListener('error', (event) => {
  if (!appBooted) {
    showErrorFallback(event.error || event.message, 'startup-error');
  }
});

window.addEventListener('unhandledrejection', (event) => {
  if (!appBooted) {
    showErrorFallback(event.reason, 'startup-rejection');
  }
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
