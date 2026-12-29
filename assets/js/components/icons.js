/**
 * Line icons used across the site. Add a new icon by adding a 24×24 SVG path here,
 * then use its name in the content files (e.g. icon: 'ring').
 */
const PATHS = {
  ring: 'M3 14a5 5 0 1 0 10 0a5 5 0 1 0-10 0M11 14a5 5 0 1 0 10 0a5 5 0 1 0-10 0M9 8l1.5-4h3L15 8',
  flower: 'M12 3c2 3 2 6 0 9c-2-3-2-6 0-9zM12 12c3-2 6-2 9 0c-3 2-6 2-9 0zM12 12c-3-2-6-2-9 0c3 2 6 2 9 0zM12 12c2 3 2 6 0 9c-2-3-2-6 0-9z',
  plane: 'M2 16l20-8-6 12-3-5-11 1zM13 15l9-7',
  heart: 'M12 20s-8-5-8-11a4 4 0 0 1 8-1a4 4 0 0 1 8 1c0 6-8 11-8 11z',
  mic: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4M8 21h8',
  rocket: 'M12 3c4 3 5 8 3 13H9C7 11 8 6 12 3zM9 16l-3 4M15 16l3 4M12 9v.01',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M10 17h4',
  tent: 'M3 20L12 4l9 16zM8 20l4-6 4 6',
  expo: 'M3 9h18M5 9v11M19 9v11M3 9l3-5h12l3 5M9 20v-6h6v6',
  cake: 'M4 20h16v-8H4zM4 15c2 2 4-1 4-1s2 2 4 0s2 2 4 0s2 2 4-1M12 12V8M12 5v.01',
  rattle: 'M9 9a5 5 0 1 1 6 6l-6 6-3-3 6-6',
  lamp: 'M3 13c0 4 4 6 9 6s9-2 9-6zM12 13V10M12 4c-1.5 1.5-1.5 3 0 4c1.5-1 1.5-2.5 0-4z',
  cam: 'M3 7h12v10H3zM15 10l6-3v10l-6-3',
  run: 'M13 4a2 2 0 1 0 0.01 0M6 21l4-6 3 2v4M10 15l1-5 4 2 3 3M8 11l3-1',
  music: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0M20 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
  hanger: 'M10 6a2 2 0 1 1 2 2v2l9 6H3l9-6',
  star: 'M12 3l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6L3 10l6-1z',
  give: 'M12 8s-3-4-6-2c-2 2 0 6 6 9c6-3 8-7 6-9c-3-2-6 2-6 2zM3 21h18',
  screen: 'M3 4h18v12H3zM8 20h8M12 16v4M10 8l4 2-4 2z',
  megaphone: 'M3 10v4h3l8 5V5L6 10zM6 14l1.5 6h2.5l-1-5M17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11',
  gov: 'M3 21h18M5 21V11M9.5 21V11M14.5 21V11M19 21V11M2 11h20L12 4z',
  pin: 'M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12zM12 9v.01',
  dish: 'M4 15h16a8 8 0 0 0-16 0zM2 18h20M12 6v.01',
  light: 'M9 3h6l-1 6h-4zM12 9v3M5 21l7-9 7 9',
  photo: 'M3 8h4l2-3h6l2 3h4v12H3zM12 17a3 3 0 1 0 0-6a3 3 0 0 0 0 6z',
  people: 'M8 11a3 3 0 1 0 0-6a3 3 0 0 0 0 6zM2 20c0-3 3-5 6-5s6 2 6 5M17 11a2.5 2.5 0 1 0 0-5M16 15c3 0 6 2 6 5',
  mail: 'M3 6h18v12H3zM3 6l9 7 9-7',
  phone: 'M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9c-4-1-8-4-8-9V6z',
  chat: 'M4 5h16v11H9l-5 4z',
  pen: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
  gear: 'M12 15a3 3 0 1 0 0-6a3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
  glass: 'M8 3h8l-1 7a3 3 0 0 1-6 0zM12 13v7M8 21h8',
  cup: 'M5 8h12v5a6 6 0 0 1-12 0zM17 9h2a2 2 0 0 1 0 4h-2M4 21h16',
  arch: 'M4 21V11a8 8 0 0 1 16 0v10M8 21v-9a4 4 0 0 1 8 0v9',
  check: 'M5 12l4 4 10-10',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  arrowL: 'M19 12H5M11 6l-6 6 6 6',
  chevron: 'M6 9l6 6 6-6',
  play: 'M8 5l11 7-11 7z',
  pause: 'M8 5v14M16 5v14',
  close: 'M6 6l12 12M18 6L6 18',
  whatsapp: 'M4 20l1.3-3.8A8 8 0 1 1 8 19zM9 8.5c0 3.5 3 6.5 6.5 6.5l1.3-1.6-2.3-1.1-1 1a5 5 0 0 1-2.8-2.8l1-1-1.1-2.3z',
  instagram: 'M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM12 16a4 4 0 1 0 0-8a4 4 0 0 0 0 8zM17 7v.01',
  youtube: 'M3 8c0-2 1-3 3-3h12c2 0 3 1 3 3v8c0 2-1 3-3 3H6c-2 0-3-1-3-3zM10 9l5 3-5 3z',
  facebook: 'M14 21v-8h3l.5-3H14V8c0-1 .5-2 2-2h1.5V3.3C17 3.2 16 3 15 3c-2.7 0-4 1.6-4 4.2V10H8v3h3v8',
  linkedin: 'M4 9h3v11H4zM5.5 4a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3zM10 9h3v1.6c.6-1 1.8-1.8 3.4-1.8c2.6 0 3.6 1.6 3.6 4.4V20h-3v-6c0-1.5-.5-2.4-1.8-2.4c-1.4 0-2.2 1-2.2 2.6V20h-3z',
};

export function icon(name, { size = 24, color = 'currentColor', stroke = 1.7 } = {}) {
  const d = PATHS[name] || PATHS.spark;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
}

export const arrow = '<span class="arr" aria-hidden="true">→</span>';
