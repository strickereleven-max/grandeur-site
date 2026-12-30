/** Reusable card markup. */
import { getCategory } from '../../../content/categories.js';
import { icon, arrow } from './icons.js';
import { esc } from './utils.js';

export function categoryCard(category, count) {
  const [tint, accent] = category.tint || ['#10393f', '#f6c46e'];
  return `<a class="cat-card" href="category.html#${category.id}" style="--tint:${tint};--accent:${accent}">
  <span class="ic-ring">${icon(category.icon, { size: 30, color: accent, stroke: 1.4 })}</span>
  <h3>${esc(category.name)}</h3>
  <p>${esc(category.short)}</p>
  <span class="meta"><span class="count">${count} ${count === 1 ? 'event' : 'events'}</span><span class="link">Explore ${arrow}</span></span>
</a>`;
}

export function eventCard(event, { showCategory = true } = {}) {
  const cat = getCategory(event.category);
  const [bg, ink] = cat?.tint || ['#10393f', '#f6c46e'];
  return `<a class="event-card has-cover" href="event.html#${event.id}" style="--accent:${ink}">
  <span class="cover"><img src="${esc(event.cover)}" alt="" loading="lazy" width="800" height="600"></span>
  <span class="body">
    <span class="top"><span class="ic" style="background:${bg}">${icon(event.icon, { size: 22, color: ink })}</span>${showCategory && cat ? `<span class="cat">${esc(cat.name)}</span>` : ''}</span>
    <h3>${esc(event.name)}</h3>
    <p>${esc(event.short)}</p>
    <span class="more">View details ${arrow}</span>
  </span>
</a>`;
}

/** Accent colours used in turn for steps, promises and tiles. */
export const ACCENTS = ['#f0a3b6', '#f6c46e', '#8fc3ec', '#8fd9a8', '#c6b2f2'];

export function stepsList(steps) {
  return steps
    .map((s, i) => {
      const accent = ACCENTS[i % ACCENTS.length];
      return `<li class="step" style="--accent:${accent}"><span class="ic-ring">${icon(s.icon, { size: 24, color: accent })}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`;
    })
    .join('');
}

export function tiles(items, { accent } = {}) {
  return items
    .map((t, i) => {
      const a = accent || ACCENTS[i % ACCENTS.length];
      return `<div class="tile" style="--accent:${a}"><span class="ic-ring">${icon(t.icon, { size: 24, color: a })}</span><h3>${esc(t.title || t.name)}</h3><p>${esc(t.text)}</p></div>`;
    })
    .join('');
}
