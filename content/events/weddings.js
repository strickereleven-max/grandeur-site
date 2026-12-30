/**
 * Weddings — events in this category.
 *
 * Every event has its own page at event.html#<id>. Fields:
 *  id           used in the link — lowercase, hyphens only, unique across the site
 *  icon         a name from assets/js/components/icons.js
 *  name         title of the event
 *  short        one line for cards
 *  description  the opening paragraph on the event page
 *  details      optional: more paragraphs, as a list of strings
 *  includes     the "What we handle" list
 *  cover        optional: artwork for the card and page top. Defaults to assets/img/covers/<id>.svg.
 *               To use a real photo instead: cover: 'assets/img/events/<id>/cover.jpg'
 *  images       optional photos: { src: 'assets/img/events/<id>/1.jpg', alt: 'Describe the photo' }
 *  videos       optional films:
 *                 { type: 'youtube', id: 'VIDEO_ID', title: 'Sangeet highlights' }
 *                 { type: 'file', src: 'assets/video/<file>.mp4', poster: 'assets/img/...jpg', title: '...' }
 *
 * Sections for photos and films appear on the event page only when the lists are not empty.
 */
export const events = [
  {
    id: 'weddings-receptions',
    cover: 'assets/img/events/weddings-receptions/cover.jpg',
    icon: 'ring',
    name: 'Weddings & receptions',
    short: 'The big day, planned to perfection.',
    description:
      'We plan the full wedding journey: venue and vendor shortlists, ceremony and stage design, guest hospitality, catering tastings and a minute-by-minute run sheet our coordinators manage on the day.',
    details: [],
    includes: ['Venue & décor', 'Catering & tastings', 'Guest hospitality', 'Photography & films', 'Entertainment', 'Day-of coordination'],
    images: [],
    videos: [],
  },
  {
    id: 'pre-wedding-celebrations',
    cover: 'assets/img/events/pre-wedding-celebrations/cover.jpg',
    icon: 'music',
    name: 'Pre-wedding celebrations',
    short: 'Music nights, welcome dinners and more.',
    description:
      'Themed set-ups for every function, choreographers for family performances, live bands or DJs and installations that change look between events.',
    details: [],
    includes: ['Choreography', 'Themed décor', 'Artists & DJs', 'Welcome dinners', 'Stage & sound'],
    images: [],
    videos: [],
  },
  {
    id: 'destination-weddings',
    cover: 'assets/img/events/destination-weddings/cover.jpg',
    icon: 'plane',
    name: 'Destination weddings',
    short: 'Udaipur, Jaipur, Goa, Bali or Dubai, end to end.',
    description:
      'Palace and resort scouting, room blocks, flights and transfers, local permits and vendor management, with a travelling team on site from the first arrival to the last departure.',
    details: [],
    includes: ['Venue scouting', 'Travel & stays', 'Local permits', 'Welcome kits', 'On-site team'],
    images: [],
    videos: [],
  },
  {
    id: 'engagements-anniversaries',
    cover: 'assets/img/events/engagements-anniversaries/cover.jpg',
    icon: 'heart',
    name: 'Engagements & anniversaries',
    short: 'Intimate dinners to ring ceremonies for hundreds.',
    description:
      'Ring ceremonies, surprise proposals, private dining and milestone anniversaries, with styling, music and photography sized to the guest list.',
    details: [],
    includes: ['Styling', 'Private dining', 'Live music', 'Photography'],
    images: [],
    videos: [],
  },
];

/** The wedding journey shown on the Weddings page. */
export const moments = [
  { icon: 'heart', name: 'The proposal', text: 'A surprise designed around your story: the setting, the music, a hidden photographer.' },
  { icon: 'ring', name: 'Engagement', text: 'A ring ceremony with elegant styling, family seating and a menu everyone loves.' },
  { icon: 'dish', name: 'Welcome dinner', text: 'Greet arriving guests with a relaxed evening, welcome hampers and live music.' },
  { icon: 'music', name: 'Music & dance night', text: 'A full stage show with family performances, choreographers, LED backdrops, band and DJ.' },
  { icon: 'arch', name: 'The ceremony', text: 'A beautiful ceremony space, seating so every guest can see, and every moment timed.' },
  { icon: 'glass', name: 'Reception', text: 'A grand couple entrance, toasts, curated dinner and the first dance.' },
  { icon: 'spark', name: 'After-party', text: 'Lights down, music up: a late-night party with a DJ and midnight snacks.' },
  { icon: 'cup', name: 'Farewell brunch', text: 'A slow morning send-off for family and guests before everyone travels home.' },
];
