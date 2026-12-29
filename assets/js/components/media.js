/** Photo gallery (with a lightbox) and films for event pages. */
import { icon } from './icons.js';
import { esc } from './utils.js';

export function galleryHTML(images) {
  return `<div class="gallery stagger">${images
    .map((img, i) => `<button type="button" data-i="${i}" aria-label="Open photo: ${esc(img.alt || '')}"><img src="${esc(img.src)}" alt="${esc(img.alt || '')}" loading="lazy"></button>`)
    .join('')}</div>
<dialog class="lightbox"><img alt=""><button type="button" aria-label="Close">${icon('close', { size: 20, stroke: 2 })}</button></dialog>`;
}

export function bindGallery(root, images) {
  const dialog = root.querySelector('.lightbox');
  if (!dialog) return;
  const img = dialog.querySelector('img');
  root.querySelector('.gallery').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const item = images[Number(b.dataset.i)];
    img.src = item.src;
    img.alt = item.alt || '';
    dialog.showModal?.();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
}

export function filmsHTML(videos) {
  return `<div class="films stagger">${videos
    .map((v, i) => {
      const title = v.title ? `<p class="film-title">${esc(v.title)}</p>` : '';
      if (v.type === 'youtube') {
        return `<figure><div class="film-frame" data-yt="${esc(v.id)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy"><button type="button" class="play" aria-label="Play ${esc(v.title || 'film')}"><span>${icon('play', { size: 26, stroke: 2 })}</span></button></div>${title}</figure>`;
      }
      return `<figure><div class="film-frame"><video src="${esc(v.src)}" ${v.poster ? `poster="${esc(v.poster)}"` : ''} controls preload="metadata" playsinline></video></div>${title}</figure>`;
    })
    .join('')}</div>`;
}

/** YouTube films load only when played, which keeps pages fast. */
export function bindFilms(root) {
  root.querySelectorAll('.film-frame[data-yt]').forEach((frame) => {
    frame.querySelector('.play').addEventListener('click', () => {
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(frame.dataset.yt)}?autoplay=1&rel=0" title="Event film" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    });
  });
}
