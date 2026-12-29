/**
 * Slow background motion. Put data-bg="<motif>" on any section and its motif is drawn behind the content.
 * Motifs: petals, petals-blush, rangoli, rangoli-gold, beams, paisley, orbits, flow, ripples, stars
 * Motion pauses while a section is off screen.
 */
const rangoli = (c1, c2, R) => {
  let o = '';
  for (let ring = 1; ring <= 6; ring++) {
    const r = (ring * R) / 6, n = ring * 10;
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n;
      o += `<circle cx="${(200 + r * Math.cos(a)).toFixed(1)}" cy="${(200 + r * Math.sin(a)).toFixed(1)}" r="${(4.4 - ring * 0.5).toFixed(1)}" fill="${ring % 2 ? c1 : c2}"/>`;
    }
  }
  for (let i = 0; i < 12; i++) o += `<ellipse cx="200" cy="${200 - R * 0.55}" rx="${R * 0.1}" ry="${R * 0.32}" fill="none" stroke="${c1}" stroke-width="1.5" transform="rotate(${i * 30} 200 200)"/>`;
  return o;
};

const petals = (colors, count) => {
  let o = '';
  for (let i = 0; i < count; i++) {
    const left = (i * 97) % 100, dur = 16 + ((i * 7) % 12), delay = -((i * 3.7) % dur), size = 10 + ((i * 5) % 10);
    o += `<svg class="petal${i % 3 === 2 ? ' hide-sm' : ''}" style="left:${left}%;animation-duration:${dur}s;animation-delay:${delay}s" width="${size}" height="${size * 1.6}" viewBox="0 0 10 16"><path d="M5 0C9 4 9 11 5 16C1 11 1 4 5 0z" fill="${colors[i % colors.length]}" opacity=".5"/></svg>`;
  }
  return o;
};

const PAISLEY = 'M50 8c26 0 42 26 35 52c-7 28-36 40-56 29C9 79 5 56 17 42c10-12 30-10 34 3c3 11-6 19-15 15';

const MOTIFS = {
  petals: () => petals(['#e9a53b', '#c84f6f', '#f6c46e'], 14),
  'petals-blush': () =>
    `<svg class="rot-b" viewBox="0 0 400 400" style="right:-140px;top:-120px;width:460px;height:460px;opacity:.1">${rangoli('#f0a3b6', '#e9a53b', 185)}</svg>` +
    petals(['#f0a3b6', '#e9a53b'], 10),
  rangoli: () => `<svg class="rot-a" viewBox="0 0 400 400" style="right:-160px;top:50%;margin-top:-270px;width:540px;height:540px;opacity:.13">${rangoli('#e9a53b', '#c84f6f', 190)}</svg>`,
  'rangoli-gold': () => `<svg class="rot-a" viewBox="0 0 400 400" style="right:-220px;bottom:-240px;width:660px;height:660px;opacity:.22">${rangoli('#b5701a', '#c98a24', 195)}</svg>`,
  beams: () =>
    `<svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMin slice" style="inset:0;width:100%;height:100%;opacity:.55">` +
    [[210, '#e9a53b', '.07', 0], [600, '#f6c46e', '.05', -3.3], [990, '#c84f6f', '.06', -6.6]]
      .map(([x, c, o, d]) => `<g class="beam" style="animation-delay:${d}s"><polygon points="${x - 20},0 ${x + 20},0 ${x + 210},760 ${x - 210},760" fill="${c}" opacity="${o}"/></g><circle cx="${x}" cy="6" r="6" fill="#ffd27a"/>`)
      .join('') + '</svg>',
  paisley: () =>
    [[6, 14, 120, '#e9a53b'], [84, 10, 90, '#c84f6f'], [72, 64, 140, '#e9a53b'], [10, 72, 100, '#4f9aa0'], [46, 40, 70, '#f6c46e']]
      .map(([l, t, s, c], i) => `<svg class="drift${i > 2 ? ' hide-sm' : ''}" viewBox="0 0 100 100" style="left:${l}%;top:${t}%;width:${s}px;height:${s}px;opacity:.28;animation-delay:${-i * 3}s;animation-duration:${13 + i * 3}s"><path d="${PAISLEY}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><path d="M50 22c16 2 26 18 22 34" fill="none" stroke="${c}" stroke-width="1.4" stroke-dasharray="2 4"/></svg>`)
      .join(''),
  orbits: () =>
    `<svg viewBox="0 0 600 600" style="right:-200px;top:-140px;width:660px;height:660px;opacity:.4"><g fill="none" stroke="#3d7880" stroke-width="1.2"><circle cx="300" cy="300" r="120"/><circle cx="300" cy="300" r="190"/><circle cx="300" cy="300" r="260"/></g>` +
    `<g class="orbit" style="transform-origin:300px 300px"><circle cx="420" cy="300" r="7" fill="#e9a53b"/></g>` +
    `<g class="orbit" style="transform-origin:300px 300px;animation-duration:72s;animation-direction:reverse"><circle cx="300" cy="110" r="5" fill="#c84f6f"/></g>` +
    `<g class="orbit" style="transform-origin:300px 300px;animation-duration:110s"><circle cx="40" cy="300" r="9" fill="#f6c46e"/></g></svg>`,
  flow: () =>
    `<svg viewBox="0 0 1200 400" preserveAspectRatio="none" style="left:0;bottom:4%;width:100%;height:50%;opacity:.5">` +
    `<path class="dash" d="M0 260C200 140 360 360 600 240S1000 120 1200 220" fill="none" stroke="#e9a53b" stroke-width="1.6" stroke-dasharray="14 12"/>` +
    `<path class="dash" style="animation-duration:15s;animation-direction:reverse" d="M0 320C240 220 420 380 640 300S1020 200 1200 290" fill="none" stroke="#3d7880" stroke-width="1.6" stroke-dasharray="4 10"/></svg>`,
  ripples: () =>
    `<svg viewBox="0 0 400 400" style="left:-130px;top:50%;margin-top:-240px;width:480px;height:480px">` +
    [0, 1, 2, 3].map((i) => `<circle class="ripple" cx="200" cy="200" r="190" fill="none" stroke="#e9a53b" stroke-width="2" style="animation-delay:${-i * 2}s"/>`).join('') + '</svg>',
  stars: () => {
    let s = '';
    for (let i = 0; i < 46; i++) s += `<circle class="twinkle" cx="${(i * 137) % 1200}" cy="${(i * 71) % 520}" r="${(1 + (i % 3) * 0.6).toFixed(1)}" fill="#f2e6d0" style="animation-delay:${-(i % 7) * 0.5}s;animation-duration:${2.5 + (i % 5)}s"/>`;
    return `<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" style="inset:0;width:100%;height:100%">${s}</svg>`;
  },
};

let visibility;

export function initBackgrounds(root = document) {
  visibility ??= 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('is-offscreen', !e.isIntersecting)), { rootMargin: '120px 0px' })
    : null;

  root.querySelectorAll('[data-bg]').forEach((host) => {
    if (host.querySelector(':scope > .bgfx')) return;
    const draw = MOTIFS[host.dataset.bg];
    if (!draw) return;
    const layer = document.createElement('div');
    layer.className = 'bgfx';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = draw();
    host.prepend(layer);
    visibility?.observe(host);
  });
}
