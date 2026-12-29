/** Home page: hero art, marquee, category arches, showreel, process. */
import { categories } from '../../../content/categories.js';
import { events, eventsIn, showreel } from '../../../content/events/index.js';
import { marquee, promises, process } from '../../../content/site.js';
import { heroArt } from '../components/art.js';
import { categoryCard, stepsList, ACCENTS } from '../components/cards.js';
import { mountShowreel } from '../components/showreel.js';
import { icon } from '../components/icons.js';
import { esc, $ } from '../components/utils.js';

export function init() {
  $('#hero-art').innerHTML = heroArt();

  const words = marquee.map((w) => `<span>${esc(w)}<i></i></span>`).join('');
  $('#marquee').innerHTML = `<div class="marquee-track">${words}${words}</div>`;

  $('#promises').innerHTML = promises
    .map((p, i) => `<div class="promise"><span class="ic-ring" style="border-color:${ACCENTS[i]}66">${icon(p.icon, { size: 22, color: ACCENTS[i] })}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`)
    .join('');

  $('#cat-grid').innerHTML = categories.map((c) => categoryCard(c, eventsIn(c.id).length)).join('');
  document.querySelectorAll('[data-event-count]').forEach((el) => { el.textContent = events.length; });

  mountShowreel($('#showreel'), showreel);
  $('#steps').innerHTML = stepsList(process);
}
