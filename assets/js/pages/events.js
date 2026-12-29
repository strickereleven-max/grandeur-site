/** All events: filter by category, cards link to each event page. */
import { categories } from '../../../content/categories.js';
import { events } from '../../../content/events/index.js';
import { eventCard } from '../components/cards.js';
import { initReveal } from '../components/reveal.js';
import { esc, $, hashId, replayIn } from '../components/utils.js';

export function init() {
  const filters = $('#filters');
  const grid = $('#event-grid');
  const count = $('#event-count');
  let current = categories.some((c) => c.id === hashId()) ? hashId() : 'all';

  filters.innerHTML = [['all', 'All events'], ...categories.map((c) => [c.id, c.name])]
    .map(([id, label]) => `<button type="button" role="tab" data-id="${id}">${esc(label)}</button>`)
    .join('');

  const render = (animate) => {
    const list = current === 'all' ? events : events.filter((e) => e.category === current);
    filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.id === current)));
    count.textContent = `${list.length} ${list.length === 1 ? 'event' : 'events'}`;
    grid.dataset.count = list.length;
    grid.innerHTML = list.map((e) => eventCard(e, { showCategory: current === 'all' })).join('');
    if (animate) replayIn(grid);
    initReveal(grid.parentElement);
  };

  filters.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    current = b.dataset.id;
    try { history.replaceState(null, '', current === 'all' ? location.pathname : `#${current}`); } catch { /* ignore */ }
    render(true);
    b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  });

  render(false);
}
