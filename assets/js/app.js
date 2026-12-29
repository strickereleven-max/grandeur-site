/**
 * Entry point for every page.
 * Each HTML page sets <body data-page="..."> and this file loads the matching module from ./pages/.
 */
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { initReveal } from './components/reveal.js';
import { initBackgrounds } from './components/background.js';

document.documentElement.classList.add('js');

const PAGES = {
  home: () => import('./pages/home.js'),
  events: () => import('./pages/events.js'),
  category: () => import('./pages/category.js'),
  event: () => import('./pages/event.js'),
  services: () => import('./pages/services.js'),
  about: () => import('./pages/about.js'),
  contact: () => import('./pages/contact.js'),
};

const page = document.body.dataset.page;
renderHeader(page);
renderFooter(page);

async function start() {
  try {
    const mod = await PAGES[page]?.();
    await mod?.init?.();
  } catch (err) {
    console.error('[grandeur] page failed to load', err);
  } finally {
    initBackgrounds();
    initReveal();
  }
}

start();
