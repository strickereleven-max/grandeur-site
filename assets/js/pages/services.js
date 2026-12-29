/** Services page: service tiles and packages. */
import { services, packages } from '../../../content/services.js';
import { tiles } from '../components/cards.js';
import { icon } from '../components/icons.js';
import { esc, $ } from '../components/utils.js';

export function init() {
  $('#services-grid').innerHTML = tiles(services);
  $('#packages').innerHTML = packages
    .map((p) => `<div class="package${p.featured ? ' featured' : ''}">
  ${p.featured ? '<span class="tag">Most chosen</span>' : ''}
  <h3>${esc(p.name)}</h3>
  <p>${esc(p.text)}</p>
  <ul>${p.items.map((i) => `<li>${icon('check', { size: 18, color: p.featured ? '#0b2a2f' : '#e9a53b', stroke: 2 })}<span>${esc(i)}</span></li>`).join('')}</ul>
</div>`)
    .join('');
}
