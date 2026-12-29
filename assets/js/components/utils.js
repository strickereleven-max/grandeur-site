/** Small helpers shared by components and pages. */

/** Escape text before it goes into HTML. */
export const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The plain name after # in the address, e.g. "weddings" for category.html#weddings. */
export const hashId = () => decodeURIComponent(location.hash.replace(/^#/, '')).trim();

export function setMeta({ title, description }) {
  if (title) document.title = `${title} | Grandeur Events & Experiences`;
  if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
}

/** Restart a CSS entrance animation on an element. */
export function replayIn(el, cls = 'swap-in') {
  if (!el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}
