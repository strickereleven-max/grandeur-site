/**
 * Collects every category's events into one list.
 *
 * To add a new category:
 *   1. add it to content/categories.js
 *   2. create content/events/<category-id>.js exporting `events`
 *   3. import it below and add it to `byCategory`
 */
import { categories } from '../categories.js';
import { events as weddings, moments } from './weddings.js';
import { events as corporate, showreel } from './corporate.js';
import { events as celebrations } from './celebrations.js';
import { events as sports } from './sports.js';
import { events as culture } from './culture.js';
import { events as politicalGovernment } from './political-government.js';

const byCategory = {
  weddings,
  corporate,
  celebrations,
  sports,
  culture,
  'political-government': politicalGovernment,
};

export const events = categories.flatMap((c) =>
  (byCategory[c.id] || []).map((e) => ({
    images: [],
    videos: [],
    details: [],
    ...e,
    category: c.id,
    // Card and page artwork: assets/img/covers/<id>.svg unless the event sets its own `cover` (e.g. a real photo).
    cover: e.cover || `assets/img/covers/${e.id}.svg`,
  }))
);

export const getEvent = (id) => events.find((e) => e.id === id);
export const eventsIn = (categoryId) => events.filter((e) => e.category === categoryId);

export { moments, showreel };

// Warn in the browser console if two events share an id.
const seen = new Set();
events.forEach((e) => {
  if (seen.has(e.id)) console.warn(`[content] Duplicate event id "${e.id}" — links to it will open the first one.`);
  seen.add(e.id);
});
