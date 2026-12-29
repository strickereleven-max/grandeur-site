/** Site header with the Events dropdown, plus the full-screen mobile menu. */
import { categories } from '../../../content/categories.js';
import { site } from '../../../content/site.js';
import { brand } from './logo.js';
import { icon, arrow } from './icons.js';
import { esc } from './utils.js';

const LINKS = [
  { page: 'services', label: 'Services', href: 'services.html' },
  { page: 'about', label: 'About', href: 'about.html' },
  { page: 'contact', label: 'Contact', href: 'contact.html' },
];
const EVENT_PAGES = ['events', 'category', 'event'];

export function renderHeader(page) {
  const host = document.getElementById('site-header');
  if (!host) return;

  const current = (p) => (p === page ? ' aria-current="page"' : '');
  const eventsCurrent = EVENT_PAGES.includes(page) ? ' aria-current="page"' : '';

  const dropLinks = categories
    .map((c) => `<a href="category.html#${c.id}"><span class="ic">${icon(c.icon, { size: 20, color: '#e9a53b' })}</span><span><b>${esc(c.name)}</b><small>${esc(c.short)}</small></span></a>`)
    .join('');

  host.outerHTML = `
<header class="site-header" id="header">
  <div class="wrap">
    ${brand()}
    <nav class="nav" aria-label="Main">
      <a href="index.html"${current('home')}>Home</a>
      <div class="nav-drop">
        <button type="button" aria-expanded="false" aria-haspopup="true"${eventsCurrent}>Events ${icon('chevron', { size: 16 })}</button>
        <div class="drop">${dropLinks}<a class="all" href="events.html">View all events ${arrow}</a></div>
      </div>
      ${LINKS.map((l) => `<a href="${l.href}"${current(l.page)}>${l.label}</a>`).join('')}
    </nav>
    <a class="btn btn-gold header-cta" href="contact.html">Plan with us</a>
    <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span></button>
  </div>
</header>
<nav class="mobile-menu" id="mobile-menu" aria-label="Mobile">
  <div class="mm-inner">
    <a class="mm-big" href="index.html"${current('home')}>Home</a>
    <p class="mm-label">Events</p>
    <div class="mm-cats">
      ${categories.map((c) => `<a href="category.html#${c.id}">${esc(c.name)}</a>`).join('')}
      <a href="events.html">All events</a>
    </div>
    ${LINKS.map((l) => `<a class="mm-big" href="${l.href}"${current(l.page)}>${l.label}</a>`).join('')}
    <a class="btn btn-gold" href="contact.html">Plan with us ${arrow}</a>
    <div class="mm-contact"><a href="tel:${esc(site.contact.phoneLink)}">${esc(site.contact.phone)}</a><a href="mailto:${esc(site.contact.email)}">${esc(site.contact.email)}</a></div>
  </div>
</nav>`;

  bindHeader();
}

function bindHeader() {
  const header = document.getElementById('header');
  const burger = header.querySelector('.burger');
  const menu = document.getElementById('mobile-menu');
  const drop = header.querySelector('.nav-drop');
  const dropBtn = drop.querySelector('button');

  // Solid background once the page scrolls
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) header.classList.add('is-solid'); else onScroll();
  };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => { if (window.innerWidth > 1020) setMenu(false); });

  // Events dropdown: hover on desktop, tap/keyboard everywhere
  const setDrop = (open) => { drop.classList.toggle('open', open); dropBtn.setAttribute('aria-expanded', String(open)); };
  dropBtn.addEventListener('click', (e) => { e.stopPropagation(); setDrop(!drop.classList.contains('open')); });
  drop.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrop(false)));
  document.addEventListener('click', (e) => { if (!drop.contains(e.target)) setDrop(false); });

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMenu(false); setDrop(false); } });
}
