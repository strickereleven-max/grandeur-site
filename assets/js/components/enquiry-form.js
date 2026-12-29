/**
 * Enquiry form. Sends to site.formEndpoint when it is set; otherwise it runs in preview mode and sends nothing.
 * Supported endpoints:
 *   • Google Apps Script web app (…/exec) — saves to a Google Sheet and emails you. See integrations/google-apps-script/.
 *   • JSON form services such as Formspree.
 */
import { site } from '../../../content/site.js';
import { categories } from '../../../content/categories.js';
import { icon, arrow } from './icons.js';
import { esc } from './utils.js';

const TYPES = [...categories.map((c) => c.name), 'Something else'];

/** Send the enquiry. Returns true when it was accepted. */
async function sendEnquiry(endpoint, data) {
  if (/script\.google(usercontent)?\.com/.test(endpoint)) {
    // Google Apps Script: a simple form post (no preflight), then read its JSON reply.
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new URLSearchParams(data) });
      if (!res.ok) return false;
      const reply = await res.json().catch(() => ({ ok: true }));
      return reply.ok !== false;
    } catch {
      // Some browsers block reading Google's reply. Send without reading it; the script ignores exact repeats.
      try {
        await fetch(endpoint, { method: 'POST', body: new URLSearchParams(data), mode: 'no-cors' });
        return true;
      } catch {
        return false;
      }
    }
  }
  const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
  return res.ok;
}

export function mountEnquiryForm(host, { type = TYPES[0], message = '' } = {}) {
  if (!host) return;
  let selected = TYPES.includes(type) ? type : TYPES[0];

  host.innerHTML = `
<form class="form" novalidate>
  <div class="field" role="group" aria-labelledby="type-label">
    <span id="type-label">Type of event</span>
    <div class="type-pills">${TYPES.map((t) => `<button type="button" data-type="${esc(t)}" aria-pressed="${t === selected}">${esc(t)}</button>`).join('')}</div>
  </div>
  <div class="form-grid">
    <label class="field" for="f-name">Your name *<input class="input" id="f-name" name="name" autocomplete="name" required></label>
    <label class="field" for="f-phone">Phone *<input class="input" id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
    <label class="field" for="f-email">Email<input class="input" id="f-email" name="email" type="email" inputmode="email" autocomplete="email"></label>
    <label class="field" for="f-date">Event date<input class="input" id="f-date" name="date" type="date"></label>
    <label class="field" for="f-city">City or venue<input class="input" id="f-city" name="city" autocomplete="address-level2"></label>
    <label class="field" for="f-budget">Budget range
      <select class="input" id="f-budget" name="budget">
        <option>Under ₹5 lakh</option><option>₹5–15 lakh</option><option>₹15–50 lakh</option><option>₹50 lakh+</option><option selected>Not sure yet</option>
      </select>
    </label>
  </div>
  <label class="field" for="f-guests"><span style="display:flex;justify-content:space-between"><span>Expected guests</span><b class="gval" style="color:var(--saffron)">300</b></span>
    <input id="f-guests" name="guests" type="range" min="20" max="5000" step="10" value="300">
  </label>
  <label class="field" for="f-msg">Anything else we should know?<textarea class="input" id="f-msg" name="message" rows="4">${esc(message)}</textarea></label>
  <div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label></div>
  <p class="form-error" role="alert" hidden></p>
  <button class="btn btn-gold" type="submit">Send enquiry ${arrow}</button>
  <p class="form-note">We reply within one working day. By sending, you agree that we may use these details to respond to your enquiry, as explained in our <a href="privacy.html" style="color:var(--saffron);text-decoration:underline">privacy policy</a>.</p>
</form>
<div class="thanks" hidden>
  <span class="ic-ring">${icon('check', { size: 26, color: '#0b2a2f', stroke: 2.4 })}</span>
  <h3 class="h3"></h3>
  <p class="muted"></p>
  <button class="btn btn-line" type="button">Send another enquiry</button>
</div>`;

  const form = host.querySelector('form');
  const thanks = host.querySelector('.thanks');
  const error = host.querySelector('.form-error');
  const guests = host.querySelector('#f-guests');
  const gval = host.querySelector('.gval');
  const submit = form.querySelector('button[type="submit"]');

  host.querySelector('.type-pills').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    selected = b.dataset.type;
    host.querySelectorAll('.type-pills button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  });
  guests.addEventListener('input', () => { gval.textContent = Number(guests.value).toLocaleString('en-IN'); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    if (!name || !phone) {
      error.textContent = 'Please add your name and phone number so we can reach you.';
      error.hidden = false;
      (name ? form.phone : form.name).focus();
      return;
    }
    error.hidden = true;
    const data = { ...Object.fromEntries(new FormData(form)), event_type: selected, page: location.href };

    if (site.formEndpoint) {
      submit.disabled = true;
      submit.textContent = 'Sending…';
      let ok = false;
      try { ok = await sendEnquiry(site.formEndpoint, data); } catch { ok = false; }
      submit.disabled = false;
      submit.innerHTML = `Send enquiry ${arrow}`;
      if (!ok) {
        error.textContent = 'Sorry, that did not go through. Please call or email us instead.';
        error.hidden = false;
        return;
      }
    }

    const people = Number(guests.value).toLocaleString('en-IN');
    thanks.querySelector('h3').textContent = `Thank you, ${name.split(' ')[0]}`;
    thanks.querySelector('p').textContent = site.formEndpoint
      ? `Your ${selected.toLowerCase()} enquiry for ${people} guests has reached our planners. We will call you within one working day.`
      : `Your ${selected.toLowerCase()} enquiry for ${people} guests is ready. This preview does not send anything yet.`;
    form.hidden = true;
    thanks.hidden = false;
    thanks.classList.add('swap-in');
  });

  thanks.querySelector('button').addEventListener('click', () => {
    form.reset();
    gval.textContent = '300';
    thanks.hidden = true;
    form.hidden = false;
  });
}

export const enquiryTypes = TYPES;
