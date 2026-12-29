/** Call-to-action band (every page except Contact), footer and WhatsApp button. */
import { categories } from '../../../content/categories.js';
import { site } from '../../../content/site.js';
import { brand } from './logo.js';
import { icon, arrow } from './icons.js';
import { esc } from './utils.js';

export function renderFooter(page) {
  const host = document.getElementById('site-footer');
  if (!host) return;
  const c = site.contact;

  const cta = page === 'contact' ? '' : `
<section class="cta-band" data-bg="rangoli-gold">
  <div class="wrap cta-inner reveal">
    <div>
      <p class="eyebrow dark">Begin your occasion</p>
      <h2 class="h2">Let’s make your occasion grand</h2>
      <p class="lead">Share a few details and a planner will come back within one working day with ideas, a rough budget and available dates.</p>
    </div>
    <div class="cta-actions">
      <a class="btn btn-dark" href="contact.html">Start an enquiry ${arrow}</a>
      <a class="btn btn-dark-line" href="tel:${esc(c.phoneLink)}">Call ${esc(c.phone)}</a>
    </div>
  </div>
</section>`;

  const socials = Object.entries(site.social)
    .filter(([, url]) => url)
    .map(([name, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(name)}">${icon(name, { size: 19 })}</a>`)
    .join('');

  const whatsapp = c.whatsapp
    ? `<a class="wa-float" href="https://wa.me/${esc(c.whatsapp)}?text=${encodeURIComponent('Hello Grandeur, I would like to plan an event.')}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${icon('whatsapp', { size: 28 })}</a>`
    : '';

  host.outerHTML = `${cta}
<footer class="site-footer" data-bg="stars">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-brand">
        ${brand()}
        <p>${esc(site.description)}</p>
        ${socials ? `<div class="socials">${socials}</div>` : ''}
      </div>
      <div class="footer-col">
        <h4>Events</h4>
        <ul>${categories.map((cat) => `<li><a href="category.html#${cat.id}">${esc(cat.name)}</a></li>`).join('')}</ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="events.html">All events</a></li>
          <li><a href="services.html">Services</a></li>
          <li><a href="about.html">About us</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="privacy.html">Privacy policy</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="tel:${esc(c.phoneLink)}">${esc(c.phone)}</a></li>
          <li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>
          ${c.whatsapp ? `<li><a href="https://wa.me/${esc(c.whatsapp)}" target="_blank" rel="noopener">WhatsApp us</a></li>` : ''}
          <li><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(c.address)}" target="_blank" rel="noopener">${esc(c.address)}</a></li>
          <li>${esc(c.serviceArea)}</li>
        </ul>
      </div>
    </div>
    <p class="footer-mark" aria-hidden="true">Grandeur</p>
    <div class="footer-base">
      <span>© ${new Date().getFullYear()} ${esc(site.name)}. All rights reserved.</span>
      <span><a href="privacy.html">Privacy policy</a>${site.showPlaceholderNotice ? ' · Contact details shown are placeholders.' : ''}</span>
    </div>
  </div>
</footer>${whatsapp}`;
}
