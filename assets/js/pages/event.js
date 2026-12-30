/**
 * Event page: event.html#<event-id>
 * Everything here comes from the event's entry in content/events/<category>.js.
 * Photo and film sections appear only when that event has images or videos.
 */
import { getCategory } from '../../../content/categories.js';
import { site } from '../../../content/site.js';
import { getEvent, eventsIn, events } from '../../../content/events/index.js';
import { eventCard } from '../components/cards.js';
import { galleryHTML, bindGallery, filmsHTML, bindFilms } from '../components/media.js';
import { icon, arrow } from '../components/icons.js';
import { initReveal } from '../components/reveal.js';
import { initBackgrounds } from '../components/background.js';
import { esc, $, hashId, setMeta } from '../components/utils.js';

function render() {
  const root = $('#event-root');
  const event = getEvent(hashId());

  if (!event) {
    setMeta({ title: 'Event not found' });
    root.innerHTML = `<section class="page-hero compact"><div class="wrap">
      <p class="eyebrow">Not found</p><h1 class="h1">We couldn’t find that event</h1>
      <p class="lead">It may have moved. Browse all our events instead.</p>
      <div class="actions"><a class="btn btn-gold" href="events.html">All events ${arrow}</a></div>
    </div></section>`;
    return;
  }

  const cat = getCategory(event.category);
  const related = eventsIn(event.category).filter((e) => e.id !== event.id);
  const more = related.length ? related : events.filter((e) => e.id !== event.id).slice(0, 3);
  const c = site.contact;
  const plum = cat.tone === 'plum';

  setMeta({ title: event.name, description: event.description });

  root.innerHTML = `
<section class="page-hero${plum ? ' tone-plum' : ''}" data-bg="${cat.motif}" style="--glow:${cat.tint[0]}">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><a href="events.html">Events</a><span class="sep">/</span><a href="category.html#${cat.id}">${esc(cat.name)}</a><span class="sep">/</span><span aria-current="page">${esc(event.name)}</span></nav>
    <div class="page-hero-grid">
      <div class="swap-in">
        <p class="eyebrow${plum ? ' blush' : ''}">${esc(cat.name)}</p>
        <h1 class="h1">${esc(event.name)}</h1>
        <p class="lead">${esc(event.short)}</p>
      </div>
      <figure class="hero-cover" style="--accent:${cat.tint[1]}"><img src="${esc(event.cover)}" alt="Illustration: ${esc(event.name)}" width="800" height="600"></figure>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap event-layout">
    <article class="event-body reveal">
      <p class="event-desc">${esc(event.description)}</p>
      ${(event.details || []).map((p) => `<p>${esc(p)}</p>`).join('')}
      <h2 class="h3">What we handle</h2>
      <ul class="checklist">${event.includes.map((i) => `<li>${icon('check', { size: 18, color: '#e9a53b', stroke: 2 })}<span>${esc(i)}</span></li>`).join('')}</ul>
    </article>
    <aside class="reveal">
      <div class="aside-card">
        <p class="eyebrow">Plan this event</p>
        <h3 class="h3">Tell us your date and guest count</h3>
        <p class="muted">A planner will reply within one working day with ideas, a rough budget and available dates.</p>
        <a class="btn btn-gold" href="contact.html#${event.id}">Enquire now ${arrow}</a>
        <a class="btn btn-line" href="tel:${esc(c.phoneLink)}">${icon('phone', { size: 18 })} ${esc(c.phone)}</a>
        ${c.whatsapp ? `<a class="btn btn-wa" href="https://wa.me/${esc(c.whatsapp)}?text=${encodeURIComponent(`Hello Grandeur, I would like to plan: ${event.name}`)}" target="_blank" rel="noopener">${icon('whatsapp', { size: 18 })} WhatsApp us</a>` : ''}
      </div>
    </aside>
  </div>
</section>

${event.images?.length ? `<section class="section section-deep" id="gallery"><div class="wrap">
  <div class="section-head reveal"><div><p class="eyebrow">Gallery</p><h2 class="h2">Moments from our events</h2></div></div>
  ${galleryHTML(event.images)}
</div></section>` : ''}

${event.videos?.length ? `<section class="section" id="films" data-bg="beams"><div class="wrap">
  <div class="section-head reveal"><div><p class="eyebrow">Films</p><h2 class="h2">Watch it come alive</h2></div></div>
  ${filmsHTML(event.videos)}
</div></section>` : ''}

<section class="section tight section-deep">
  <div class="wrap">
    <div class="section-head reveal"><div><p class="eyebrow">${related.length ? `More ${esc(cat.name.toLowerCase())}` : 'Explore more'}</p><h2 class="h2">You may also like</h2></div><a class="link" href="category.html#${cat.id}">All ${esc(cat.name.toLowerCase())} ${arrow}</a></div>
    <div class="event-grid stagger" data-count="${more.length}">${more.map((e) => eventCard(e, { showCategory: !related.length })).join('')}</div>
  </div>
</section>`;

  if (event.images?.length) bindGallery(root, event.images);
  if (event.videos?.length) bindFilms(root);
  initBackgrounds(root);
  initReveal(root);
}

export function init() {
  render();
  window.addEventListener('hashchange', () => {
    if (['gallery', 'films'].includes(hashId())) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    render();
  });
}
