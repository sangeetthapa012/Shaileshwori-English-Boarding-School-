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
  const state = getState();
  renderChrome(state);
  renderCurrentPage(state);
  startBackgroundImageWarmup();
  registerServiceWorker();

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
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
