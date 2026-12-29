/** Accordion list of questions and answers. */
import { esc } from './utils.js';

export function renderFaq(host, items, { openFirst = true } = {}) {
  if (!host) return;
  host.classList.add('faq-list');
  host.innerHTML = items
    .map((f, i) => {
      const open = openFirst && i === 0;
      return `<div class="faq${open ? ' open' : ''}">
  <button type="button" aria-expanded="${open}" aria-controls="faq-${i}"><span>${esc(f.q)}</span><span class="sign" aria-hidden="true"></span></button>
  <div class="answer" id="faq-${i}" role="region"><div><p>${esc(f.a)}</p></div></div>
</div>`;
    })
    .join('');

  host.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const item = btn.parentElement;
    const willOpen = !item.classList.contains('open');
    host.querySelectorAll('.faq').forEach((f) => { f.classList.remove('open'); f.querySelector('button').setAttribute('aria-expanded', 'false'); });
    if (willOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
  });
}
