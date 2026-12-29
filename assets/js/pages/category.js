/**
 * Category page: category.html#<category-id>
 * Built from content/categories.js and the matching file in content/events/.
 * Weddings also shows the wedding journey; Corporate also shows the showreel.
 */
import { categories, getCategory } from '../../../content/categories.js';
import { eventsIn, moments, showreel } from '../../../content/events/index.js';
import { emblem } from '../components/art.js';
import { eventCard, tiles } from '../components/cards.js';
import { mountShowreel } from '../components/showreel.js';
import { icon, arrow } from '../components/icons.js';
import { initReveal } from '../components/reveal.js';
import { initBackgrounds } from '../components/background.js';
import { esc, $, hashId, setMeta } from '../components/utils.js';

const PALETTE = [['#e9a53b', '#2b1220', '#e9a53b'], ['#5a1f38', '#f2e6d0', '#7a3550'], ['#10393f', '#f2e6d0', '#2f6168'], ['#c84f6f', '#2b1220', '#c84f6f']];

function weddingJourney() {
  return `<section class="section section-plum" data-bg="petals-blush">
  <div class="wrap">
    <div class="section-head reveal">
      <div>
        <p class="eyebrow blush">The wedding journey</p>
        <h2 class="h2">Every moment, <em>planned</em></h2>
        <p class="lead" style="color:#e6c9d2">From the first “yes” to the farewell brunch, each moment gets its own design, timing and team.</p>
      </div>
      <div class="rail-nav">
        <button type="button" data-dir="-1" aria-label="Previous moment">${icon('arrowL', { size: 20 })}</button>
        <button type="button" data-dir="1" class="primary" aria-label="Next moment">${icon('arrow', { size: 20 })}</button>
      </div>
    </div>
    <div class="rail" id="rail">${moments
      .map((m, i) => {
        const [bg, fg, bd] = PALETTE[i % PALETTE.length];
        return `<article class="moment" style="background:${bg};color:${fg};border-color:${bd}">${icon(m.icon, { size: 48, color: fg, stroke: 1.3 })}<h3>${esc(m.name)}</h3><p>${esc(m.text)}</p></article>`;
      })
      .join('')}</div>
    <p class="rail-hint">Swipe or use the arrows to see every moment.</p>
  </div>
</section>`;
}

function corporateReel() {
  return `<section class="section" data-bg="beams">
  <div class="wrap">
    <div class="section-head center reveal"><div><p class="eyebrow">Signature experiences</p><h2 class="h2">Shows that <em>move your audience</em></h2></div></div>
    <div id="showreel" class="reveal"></div>
  </div>
</section>`;
}

function notFound() {
  return `<section class="page-hero compact"><div class="wrap">
  <p class="eyebrow">Not found</p><h1 class="h1">We couldn’t find that category</h1>
  <p class="lead">Choose one of our event categories below.</p>
  <div class="actions">${categories.map((c) => `<a class="btn btn-line" href="category.html#${c.id}">${esc(c.name)}</a>`).join('')}</div>
</div></section>`;
}

function render() {
  const root = $('#category-root');
  const cat = getCategory(hashId()) || (hashId() ? null : categories[0]);
  if (!cat) {
    root.innerHTML = notFound();
    setMeta({ title: 'Category not found' });
    return;
  }
  const list = eventsIn(cat.id);
  const others = categories.filter((c) => c.id !== cat.id);

  setMeta({ title: cat.title, description: cat.intro });

  root.innerHTML = `
<section class="page-hero${cat.tone ? ` tone-${cat.tone}` : ''}" data-bg="${cat.motif}" style="--glow:${cat.tint[0]}">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span class="sep">/</span><a href="events.html">Events</a><span class="sep">/</span><span aria-current="page">${esc(cat.name)}</span></nav>
    <div class="page-hero-grid">
      <div class="swap-in">
        <p class="eyebrow${cat.tone === 'plum' ? ' blush' : ''}">${esc(cat.name)}</p>
        <h1 class="h1">${esc(cat.title)}</h1>
        <p class="lead">${esc(cat.intro)}</p>
        <div class="actions">
          <a class="btn btn-gold" href="contact.html#${cat.id}">Plan with us ${arrow}</a>
          <a class="btn btn-line" href="#cat-events">See ${list.length} ${list.length === 1 ? 'event' : 'events'}</a>
        </div>
      </div>
      ${emblem(cat.icon, { accent: cat.tone === 'plum' ? '#f0a3b6' : '#e9a53b' })}
    </div>
  </div>
</section>

<section class="section section-deep" id="cat-events">
  <div class="wrap">
    <div class="section-head reveal"><div><p class="eyebrow">What we produce</p><h2 class="h2">${esc(cat.name)} we plan and run</h2></div></div>
    <div class="event-grid stagger" data-count="${list.length}">${list.map((e) => eventCard(e, { showCategory: false })).join('')}</div>
  </div>
</section>

${cat.id === 'weddings' ? weddingJourney() : ''}
${cat.id === 'corporate' ? corporateReel() : ''}

<section class="section" data-bg="paisley">
  <div class="wrap">
    <div class="section-head reveal"><div><p class="eyebrow">How we make it grand</p><h2 class="h2">What you can count on</h2></div></div>
    <div class="tiles stagger">${tiles(cat.highlights || [], { accent: cat.tint[1] })}</div>
  </div>
</section>

<section class="section tight section-deep">
  <div class="wrap">
    <div class="section-head reveal"><div><p class="eyebrow">Explore more</p><h2 class="h2">Other kinds of events</h2></div><a class="link" href="events.html">All events ${arrow}</a></div>
    <div class="event-grid stagger" data-count="${others.length}">${others
      .map((c) => `<a class="event-card" href="category.html#${c.id}" style="--accent:${c.tint[1]}"><span class="top"><span class="ic" style="background:${c.tint[0]}">${icon(c.icon, { size: 24, color: c.tint[1] })}</span></span><h3>${esc(c.name)}</h3><p>${esc(c.short)}</p><span class="more">Explore ${arrow}</span></a>`)
      .join('')}</div>
  </div>
</section>`;

  if (cat.id === 'corporate') mountShowreel($('#showreel'), showreel);
  if (cat.id === 'weddings') {
    const rail = $('#rail');
    root.querySelectorAll('.rail-nav button').forEach((b) =>
      b.addEventListener('click', () => {
        const card = rail.firstElementChild;
        rail.scrollBy({ left: Number(b.dataset.dir) * (card.getBoundingClientRect().width + 18), behavior: 'smooth' });
      })
    );
  }

  initBackgrounds(root);
  initReveal(root);
}

export function init() {
  render();
  window.addEventListener('hashchange', () => {
    if (hashId() === 'cat-events') return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    render();
  });
}
