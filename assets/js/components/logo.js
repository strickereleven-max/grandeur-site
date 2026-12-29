/** The Grandeur jharokha logo. */
export const ARCH_PATH =
  'M10 120V60C10 50 16 44 22 42C22 34 28 28 36 28C38 18 44 12 50 8C56 12 62 18 64 28C72 28 78 34 78 42C84 44 90 50 90 60V120';
const G_PATH = 'M66 62C62 56 56 54 50 54C40 54 32 62 32 74V84A18 18 0 0 0 68 84V78H52';
const SPARK_PATH = 'M72 42l2.6 7 7 2.6-7 2.6-2.6 7-2.6-7-7-2.6 7-2.6z';

let uid = 0;

export function logoMark(size = 38) {
  const id = `lg-${++uid}`;
  return `<svg width="${size}" height="${size}" viewBox="-11 2 122 122" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#e9a53b"/><stop offset="1" stop-color="#f6c46e"/></linearGradient></defs><path d="${ARCH_PATH}" fill="none" stroke="#e9a53b" stroke-width="4" stroke-linejoin="round"/><path d="${G_PATH}" fill="none" stroke="url(#${id})" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="${SPARK_PATH}" fill="#ffd27a"/></svg>`;
}

export function brand() {
  return `<a class="brand" href="index.html" aria-label="Grandeur Events &amp; Experiences, home">${logoMark(38)}<span><b>GRANDEUR</b><small>EVENTS &amp; EXPERIENCES</small></span></a>`;
}
