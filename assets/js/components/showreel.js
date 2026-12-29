/**
 * Showreel: tabs + animated film-style scenes. Scenes come from content/events/corporate.js.
 * If a scene has `video`, that clip plays instead of the animation.
 */
import { icon, arrow } from './icons.js';
import { esc, prefersReducedMotion } from './utils.js';

const DURATION = 8000;

let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function buildArt() {
  seed = 11;
  let audience = '';
  for (let r = 0; r < 4; r++) for (let i = 0; i < 16; i++) audience += `<circle cx="${(20 + i * 46 + (r % 2) * 22 + rnd() * 6).toFixed(0)}" cy="${330 + r * 30}" r="${13 + r * 2}" fill="${r % 2 ? '#04131a' : '#0a2427'}"/>`;
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6, b = a + 0.12;
    rays += `<polygon points="360,190 ${(360 + 600 * Math.cos(a)).toFixed(0)},${(190 + 600 * Math.sin(a)).toFixed(0)} ${(360 + 600 * Math.cos(b)).toFixed(0)},${(190 + 600 * Math.sin(b)).toFixed(0)}" fill="#e9a53b" opacity=".08"/>`;
  }
  const tables = [[110, 340], [250, 380], [470, 380], [610, 340], [180, 420], [540, 420]]
    .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="54" ry="16" fill="#123f45"/><circle class="glow" cx="${x}" cy="${y - 12}" r="5" fill="#f6c46e"/>`).join('');
  let stars = '';
  for (let i = 0; i < 40; i++) stars += `<circle ${i % 4 ? '' : 'class="glow"'} cx="${(rnd() * 720).toFixed(0)}" cy="${(rnd() * 220).toFixed(0)}" r="${(0.6 + rnd() * 1.4).toFixed(1)}" fill="#f2e6d0"/>`;
  const team = [[270, 380], [300, 400], [420, 400], [450, 380], [240, 400], [480, 400]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y - 18}" r="12" fill="#031012"/><rect x="${x - 12}" y="${y - 8}" width="24" height="30" rx="10" fill="#031012"/>`).join('');
  const serif = "font-family:'Playfair Display',Georgia,serif";

  return {
    keynote: `<rect width="720" height="440" fill="#061a1d"/><g class="swing-a" style="transform-origin:200px 0"><polygon points="190,0 210,0 330,440 70,440" fill="#e9a53b" opacity=".1"/></g><g class="swing-b" style="transform-origin:520px 0"><polygon points="510,0 530,0 650,440 390,440" fill="#c84f6f" opacity=".09"/></g><rect x="140" y="60" width="440" height="190" rx="6" fill="#10393f" stroke="#e9a53b" stroke-width="1.5"/><text x="360" y="150" text-anchor="middle" fill="#f2e6d0" style="${serif};font-size:34px">Future <tspan fill="#e9a53b">Summit</tspan></text><text x="360" y="186" text-anchor="middle" fill="#b9c9c1" style="font-family:Manrope,sans-serif;font-size:15px">Keynote · Hall A</text><rect x="100" y="282" width="520" height="16" fill="#123f45"/><circle cx="360" cy="236" r="13" fill="#000"/><path d="M346 252h28l4 30h-36z" fill="#000"/><rect x="400" y="258" width="34" height="24" rx="3" fill="#0b2a2f"/>${audience}`,
    launch: `<rect width="720" height="440" fill="#04131a"/><ellipse cx="360" cy="330" rx="230" ry="44" fill="#10393f"/><ellipse class="glow" cx="360" cy="330" rx="230" ry="44" fill="none" stroke="#e9a53b" stroke-width="3"/><g class="spin-fast" style="transform-origin:360px 330px"><ellipse cx="360" cy="330" rx="180" ry="30" fill="none" stroke="#2f6168" stroke-width="1.5" stroke-dasharray="8 10"/></g><path d="M230 300c20-40 70-62 130-62s110 22 130 62z" fill="#8a2f4c"/><path d="M270 262c22-28 52-38 90-38s68 10 90 38z" fill="#c84f6f"/><circle cx="285" cy="304" r="20" fill="#04131a"/><circle cx="435" cy="304" r="20" fill="#04131a"/><path d="M300 246h120" stroke="#f6c46e" stroke-width="2" opacity=".7"/><g class="curtain"><rect x="120" y="70" width="480" height="250" fill="#2b1220" stroke="#6a3048"/><text x="360" y="200" text-anchor="middle" fill="#e9a53b" style="${serif};font-size:28px">Unveiling…</text></g><text x="360" y="410" text-anchor="middle" fill="#f2e6d0" style="${serif};font-size:18px">Model X · launch night</text>`,
    gala: `<rect width="720" height="440" fill="#0a1416"/><g class="spin-fast" style="transform-origin:360px 190px">${rays}</g><path d="M330 120h60v40a30 30 0 0 1-60 0z" fill="#e9a53b"/><path d="M330 130h-18a16 16 0 0 0 18 22M390 130h18a16 16 0 0 1-18 22" fill="none" stroke="#e9a53b" stroke-width="5"/><rect x="350" y="190" width="20" height="30" fill="#c98a24"/><rect x="326" y="220" width="68" height="16" rx="3" fill="#e9a53b"/><text x="360" y="276" text-anchor="middle" fill="#f2e6d0" style="${serif};font-size:24px">Excellence Awards</text>${tables}`,
    offsite: `<rect width="720" height="440" fill="#061a1d"/>${stars}<path d="M0 300l120-80 110 60 140-110 160 120 190-70v220H0z" fill="#0f3237"/><path d="M0 340l160-40 200 30 180-50 180 40v160H0z" fill="#123f45"/><path class="glow" d="M330 380l30-60 30 60z" fill="#e9a53b"/><path d="M344 380l16-34 16 34z" fill="#f6c46e"/>${team}<text x="360" y="90" text-anchor="middle" fill="#f2e6d0" style="${serif};font-size:22px">Leadership offsite · Rishikesh</text>`,
  };
}

export function mountShowreel(host, scenes) {
  if (!host || !scenes?.length) return;
  const art = buildArt();
  let index = 0;
  let playing = true;
  let timer = null;
  let visible = true;

  host.innerHTML = `
<div class="reel">
  <div class="reel-tabs" role="tablist" aria-label="Showreel scenes">${scenes.map((s, i) => `<button type="button" role="tab" data-i="${i}">${esc(s.tab)}</button>`).join('')}</div>
  <div class="reel-body">
    <div class="reel-info" aria-live="polite"></div>
    <div class="reel-screen">
      <div class="reel-media"></div>
      <div class="reel-vignette"></div>
      <p class="reel-cap"></p>
      <div class="reel-bar">
        <button type="button" class="reel-play"></button>
        <div class="reel-progress"><i></i></div>
        <span class="reel-count"></span>
      </div>
    </div>
  </div>
</div>`;

  const tabs = host.querySelector('.reel-tabs');
  const info = host.querySelector('.reel-info');
  const media = host.querySelector('.reel-media');
  const cap = host.querySelector('.reel-cap');
  const bar = host.querySelector('.reel-progress i');
  const playBtn = host.querySelector('.reel-play');
  const count = host.querySelector('.reel-count');
  const screen = host.querySelector('.reel-screen');

  const render = () => {
    const s = scenes[index];
    tabs.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-selected', String(i === index)));
    const active = tabs.children[index];
    if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: active.offsetLeft - 16, behavior: 'smooth' });

    info.innerHTML = `<span class="kicker">${esc(s.kicker)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
      <ul>${s.points.map((p) => `<li>${icon('check', { size: 18, color: '#b5701a', stroke: 2 })}<span>${esc(p)}</span></li>`).join('')}</ul>
      <a class="btn btn-dark" href="${s.event ? `event.html#${s.event}` : 'contact.html#corporate'}">See how we do it ${arrow}</a>`;
    info.classList.remove('swap-in'); void info.offsetWidth; info.classList.add('swap-in');

    media.innerHTML = s.video
      ? `<video src="${esc(s.video)}" autoplay muted loop playsinline></video>`
      : `<svg viewBox="0 0 720 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(s.caption)}">${art[s.art] || art.keynote}</svg>`;
    media.className = 'reel-media kenburns' + (playing ? '' : ' is-paused');
    media.classList.remove('swap-in'); void media.offsetWidth; media.classList.add('swap-in');

    cap.textContent = s.caption;
    count.textContent = `${index + 1} / ${scenes.length}`;
    bar.className = 'progress-run' + (playing ? '' : ' is-paused');
    bar.style.animationDuration = `${DURATION}ms`;
    bar.style.animationName = 'none'; void bar.offsetWidth; bar.style.animationName = '';
  };

  const setPlayIcon = () => {
    playBtn.innerHTML = icon(playing ? 'pause' : 'play', { size: 14, stroke: 2.2 });
    playBtn.setAttribute('aria-label', playing ? 'Pause showreel' : 'Play showreel');
    media.classList.toggle('is-paused', !playing);
    bar.classList.toggle('is-paused', !playing);
  };

  const go = (i) => { index = (i + scenes.length) % scenes.length; render(); restart(); };
  const restart = () => {
    clearInterval(timer);
    timer = setInterval(() => { if (playing && visible && !document.hidden) { index = (index + 1) % scenes.length; render(); } }, DURATION);
  };

  tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(Number(b.dataset.i)); });
  playBtn.addEventListener('click', () => { playing = !playing; setPlayIcon(); restart(); });

  let startX = 0;
  screen.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  screen.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1)); }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; host.classList.toggle('is-paused', !visible); }).observe(host);
  }

  if (prefersReducedMotion()) { /* keep autoplay; scenes simply fade */ }
  render();
  setPlayIcon();
  restart();
}
