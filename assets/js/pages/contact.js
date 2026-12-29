/**
 * Contact page. Links can pre-select the event:
 *   contact.html#weddings              → event type "Weddings"
 *   contact.html#destination-weddings  → event type "Weddings" and the event named in the message
 */
import { site } from '../../../content/site.js';
import { getCategory } from '../../../content/categories.js';
import { getEvent } from '../../../content/events/index.js';
import { faqs } from '../../../content/faqs.js';
import { mountEnquiryForm } from '../components/enquiry-form.js';
import { renderFaq } from '../components/faq.js';
import { icon } from '../components/icons.js';
import { esc, $, hashId } from '../components/utils.js';

export function init() {
  const c = site.contact;
  const rows = [
    ['phone', 'Call us', `<a href="tel:${esc(c.phoneLink)}">${esc(c.phone)}</a>`],
    ['mail', 'Email', `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`],
    c.whatsapp ? ['whatsapp', 'WhatsApp', `<a href="https://wa.me/${esc(c.whatsapp)}" target="_blank" rel="noopener">Chat with a planner</a>`] : null,
    ['pin', 'Office', `<a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(c.address)}" target="_blank" rel="noopener">${esc(c.address)}</a><br><span class="muted">${esc(c.serviceArea)}</span>`],
  ].filter(Boolean);

  $('#contact-list').innerHTML = rows
    .map(([ic, label, value]) => `<li><span class="ic-ring">${icon(ic, { size: 20, color: '#e9a53b' })}</span><div><small>${label}</small>${value}</div></li>`)
    .join('');
  if (site.showPlaceholderNotice) $('#contact-note').hidden = false;

  const id = hashId();
  const event = getEvent(id);
  const category = getCategory(event ? event.category : id);
  mountEnquiryForm($('#enquiry'), {
    type: category?.name,
    message: event ? `I'm interested in: ${event.name}` : '',
  });

  renderFaq($('#faq'), faqs);
}
