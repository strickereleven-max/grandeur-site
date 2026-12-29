/** Illustrations: the home hero arch, and the arch emblem on inner pages. */
import { ARCH_PATH } from './logo.js';
import { icon } from './icons.js';

export function heroArt() {
  let mandala = '';
  const colors = ['#e9a53b', '#c84f6f', '#f2e6d0', '#4f9aa0'];
  for (let ring = 1; ring <= 8; ring++) {
    const R = ring * 22, n = ring * 8;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + (ring % 2 ? 0 : Math.PI / n);
      mandala += `<circle cx="${(280 + R * Math.cos(a)).toFixed(1)}" cy="${(340 + R * Math.sin(a)).toFixed(1)}" r="${(5.2 - ring * 0.45).toFixed(1)}" fill="${colors[(ring + (i % 2)) % 4]}"/>`;
    }
  }
  let toran = '';
  for (let i = 0; i < 13; i++) {
    const u = i / 12, x = 120 + 320 * u, y = (1 - u) * (1 - u) * 196 + 2 * (1 - u) * u * 250 + u * u * 196;
    toran += `<path d="M${(x - 9).toFixed(1)} ${y.toFixed(1)}h18l-9 ${i % 2 ? 22 : 30}z" fill="${i % 2 ? '#c84f6f' : '#e9a53b'}"/>`;
  }
  const lamps = [110, 190, 370, 450]
    .map((x) => `<path d="M${x - 18} 548c0 12 8 18 18 18s18-6 18-18z" fill="#c84f6f"/><g class="flame" style="transform-origin:${x}px 548px"><path d="M${x} 528c-6 8-6 14 0 20c6-6 6-12 0-20z" fill="#f6c46e"/></g>`)
    .join('');

  return `<svg viewBox="0 0 560 600" role="img" aria-label="A palace arch framing a glowing mandala of lights, a marigold garland and a row of lamps">
  <polygon points="250,60 310,60 470,560 90,560" fill="#e9a53b" opacity=".06"/>
  <path d="M50 590V300C50 175 150 92 280 30C410 92 510 175 510 300V590z" fill="#10393f" stroke="#e9a53b" stroke-width="2.5"/>
  <path d="M82 590V306C82 196 170 122 280 66C390 122 478 196 478 306V590z" fill="#0a2427" stroke="#2f6168" stroke-width="1.2"/>
  <g class="spin-slow" style="transform-origin:280px 340px">${mandala}</g>
  <circle cx="280" cy="340" r="22" fill="#e9a53b"/><circle cx="280" cy="340" r="10" fill="#c84f6f"/>
  <path d="M120 196Q280 250 440 196" fill="none" stroke="#e9a53b" stroke-width="2"/>
  ${toran}
  <rect x="50" y="548" width="460" height="42" fill="#123f45"/><rect x="50" y="548" width="460" height="2.5" fill="#e9a53b"/>
  ${lamps}
</svg>`;
}

/** Arch outline with a slowly turning ring of dots and the category/event icon inside. */
export function emblem(iconName, { accent = '#e9a53b' } = {}) {
  let dots = '';
  for (let i = 0; i < 36; i++) {
    const a = (Math.PI * 2 * i) / 36;
    dots += `<circle cx="${(50 + 46 * Math.cos(a)).toFixed(2)}" cy="${(50 + 46 * Math.sin(a)).toFixed(2)}" r="${i % 3 ? 0.9 : 1.6}" fill="${accent}"/>`;
  }
  return `<div class="emblem" aria-hidden="true">
  <svg viewBox="-11 2 122 122"><path d="${ARCH_PATH}" fill="none" stroke="${accent}" stroke-width="1.1" stroke-linejoin="round"/><path d="${ARCH_PATH}" fill="none" stroke="${accent}" stroke-width=".5" opacity=".45" transform="translate(50 120) scale(.82) translate(-50 -120)"/></svg>
  <svg class="ring spin-slow" viewBox="0 0 100 100">${dots}</svg>
  <span class="glyph">${icon(iconName, { size: 64, color: '#f6c46e', stroke: 1.2 })}</span>
</div>`;
}
