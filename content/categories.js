/**
 * Event categories. Each one gets its own page at category.html#<id>
 * and its own events file in content/events/.
 *
 * Fields
 *  id          used in links (category.html#weddings) — lowercase, hyphens only
 *  name        short label used in menus and filters
 *  title       heading on the category page
 *  short       one line, shown on cards and in the menu
 *  intro       paragraph at the top of the category page
 *  icon        a name from assets/js/components/icons.js
 *  motif       background motion: petals, rangoli, beams, paisley, orbits, flow, ripples, stars
 *  tone        optional page colour: 'plum' for a warmer hero
 *  tint        [card background, icon colour] for this category's event cards
 *  highlights  3–4 short selling points shown on the category page
 */
export const categories = [
  {
    id: 'weddings',
    name: 'Weddings',
    title: 'The Grandeur wedding',
    short: 'From the first “yes” to the farewell brunch.',
    intro:
      'Your story, your traditions, celebrated your way. Our wedding team plans every function and every moment, for 50 guests or 5,000.',
    icon: 'ring',
    motif: 'petals-blush',
    tone: 'plum',
    tint: ['#4a1d31', '#f0a3b6'],
    highlights: [
      { icon: 'flower', title: 'Every function, its own look', text: 'Each celebration gets its own décor, menu and mood, planned together as one story.' },
      { icon: 'people', title: 'Guests looked after', text: 'Arrivals, room blocks, help desks and RSVPs, so your families can simply celebrate.' },
      { icon: 'photo', title: 'Captured beautifully', text: 'Candid photography, cinematic films and same-day edits that tell your story.' },
      { icon: 'shield', title: 'One wedding lead', text: 'A single planner keeps every vendor, timeline and ritual on track.' },
    ],
  },
  {
    id: 'corporate',
    name: 'Corporate',
    title: 'Corporate experiences',
    short: 'Conferences, launches, galas and offsites.',
    intro:
      'Shows that move your audience. We design and run conferences, launches and award nights with broadcast-grade stagecraft and a single control desk.',
    icon: 'mic',
    motif: 'beams',
    tint: ['#173f5e', '#8fc3ec'],
    highlights: [
      { icon: 'light', title: 'Broadcast-grade stagecraft', text: 'LED walls, line arrays and lighting design run by our own technical crew.' },
      { icon: 'cam', title: 'Hybrid by default', text: 'Multi-camera streams and live Q&A for teams who cannot attend in person.' },
      { icon: 'gear', title: 'One control desk', text: 'Scripts, cues and run sheets called from a single desk and rehearsed in advance.' },
      { icon: 'people', title: 'Delegate care', text: 'Registration, badging, travel and hospitality for every attendee.' },
    ],
  },
  {
    id: 'celebrations',
    name: 'Celebrations',
    title: 'Milestone celebrations',
    short: 'Birthdays, baby showers and festive nights.',
    intro:
      'Family milestones and festive evenings, styled with care and run without stress, at home or at a venue.',
    icon: 'cake',
    motif: 'petals',
    tint: ['#4a3613', '#f2c46e'],
    highlights: [
      { icon: 'flower', title: 'Themes with taste', text: 'Décor, cakes and styling designed around the guest of honour.' },
      { icon: 'music', title: 'Entertainment for all ages', text: 'Magicians, games, DJs and live acts for children and adults alike.' },
      { icon: 'pin', title: 'Home or venue', text: 'We transform living rooms, terraces, clubs and banquet halls.' },
    ],
  },
  {
    id: 'sports',
    name: 'Sports & live',
    title: 'Sport, live and on screen',
    short: 'Tournaments and races, streamed live.',
    intro:
      'From corporate leagues to city marathons, we run the ground and broadcast every moment with multi-camera live streams, scoreboards and commentary.',
    icon: 'cam',
    motif: 'orbits',
    tint: ['#1c4630', '#8fd9a8'],
    highlights: [
      { icon: 'cam', title: 'Multi-camera production', text: 'Three to twelve camera set-ups with a live vision mixer.' },
      { icon: 'screen', title: 'Scoreboards & graphics', text: 'Live scores, lower thirds and sponsor graphics on screen.' },
      { icon: 'mic', title: 'Commentary teams', text: 'Hindi and English commentary, plus on-ground hosts.' },
      { icon: 'spark', title: 'Highlights in 24 hours', text: 'Edited highlight reels delivered the next day, ready to share.' },
    ],
  },
  {
    id: 'culture',
    name: 'Culture & entertainment',
    title: 'Culture & entertainment',
    short: 'Concerts, fashion shows, fests and galas.',
    intro:
      'Stages, sound and crowds handled with care, for concerts, runways, campus festivals and evenings that raise funds for a cause.',
    icon: 'music',
    motif: 'stars',
    tint: ['#33264f', '#c6b2f2'],
    highlights: [
      { icon: 'music', title: 'Artists & line-ups', text: 'Booking, contracts, riders and hospitality for performers.' },
      { icon: 'light', title: 'Sound & stage', text: 'Stages, rigging and sound engineered for the venue and the crowd.' },
      { icon: 'shield', title: 'Crowds handled safely', text: 'Ticketing, entry, barricading and trained security teams.' },
    ],
  },
  {
    id: 'political-government',
    name: 'Political & government',
    title: 'Political & government events',
    short: 'Rallies, state functions and summits.',
    intro:
      'Large public gatherings and official functions, run with discipline: permissions, protocol, security coordination and stagecraft built for scale.',
    icon: 'gov',
    motif: 'flow',
    tint: ['#3b2f12', '#e9c46a'],
    highlights: [
      { icon: 'shield', title: 'Protocol first', text: 'Seating by precedence, VIP movement plans and coordination with security agencies.' },
      { icon: 'people', title: 'Built for scale', text: 'Grounds, stages and sound for gatherings of thousands, with barricading and entry control.' },
      { icon: 'pen', title: 'Permissions handled', text: 'Applications and coordination with local authorities, police and fire departments.' },
      { icon: 'cam', title: 'Live to every screen', text: 'Multi-camera streams and big screens so every attendee and viewer sees the stage.' },
    ],
  },
];

export const getCategory = (id) => categories.find((c) => c.id === id);
