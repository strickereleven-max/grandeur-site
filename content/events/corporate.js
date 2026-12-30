/**
 * Corporate — events in this category.
 * Field guide: see the top of content/events/weddings.js.
 */
export const events = [
  {
    id: 'conferences-summits',
    cover: 'assets/img/events/conferences-summits/cover.jpg',
    icon: 'mic',
    name: 'Conferences & summits',
    short: 'Multi-track agendas, speakers and registrations.',
    description:
      'Registration and badging, stage and AV for keynotes and breakouts, speaker management, translation, and hybrid streaming for remote delegates.',
    details: [],
    includes: ['Registration & badging', 'Stage & AV', 'Speaker care', 'Simultaneous translation', 'Hybrid streaming'],
    images: [],
    videos: [],
  },
  {
    id: 'product-launches',
    cover: 'assets/img/events/product-launches/cover.jpg',
    icon: 'rocket',
    name: 'Product launches',
    short: 'A reveal moment your audience remembers.',
    description:
      'Concept, stagecraft and show-calling for launches, with LED walls, projection mapping, press areas and live streams to customers and media.',
    details: [],
    includes: ['Show concept', 'LED & projection mapping', 'Kinetic reveals', 'Press management', 'Live stream'],
    images: [],
    videos: [],
  },
  {
    id: 'award-nights-galas',
    cover: 'assets/img/events/award-nights-galas/cover.jpg',
    icon: 'trophy',
    name: 'Award nights & galas',
    short: 'Red carpets, hosts and flawless show flow.',
    description:
      'Scripted award shows with hosts, nominee videos, trophy logistics, seated dinners and entertainment, cued from a single control desk.',
    details: [],
    includes: ['Show scripting', 'Hosts & artists', 'Nominee films', 'Trophy logistics', 'Dinner service'],
    images: [],
    videos: [],
  },
  {
    id: 'offsites-retreats',
    cover: 'assets/img/events/offsites-retreats/cover.jpg',
    icon: 'tent',
    name: 'Offsites & team retreats',
    short: 'Workshops by day, bonfires by night.',
    description:
      'Resort sourcing, travel, facilitation spaces, team-building activities and evening entertainment for teams of 20 to 2,000.',
    details: [],
    includes: ['Resort sourcing', 'Travel', 'Facilitation spaces', 'Team building', 'Evening events'],
    images: [],
    videos: [],
  },
  {
    id: 'exhibitions-trade-shows',
    cover: 'assets/img/events/exhibitions-trade-shows/cover.jpg',
    icon: 'expo',
    name: 'Exhibitions & trade shows',
    short: 'Stalls, pavilions and footfall that converts.',
    description:
      'Booth design and fabrication, pavilion management, lead capture, hosts and product demo zones at exhibitions in India and overseas.',
    details: [],
    includes: ['Booth design & fabrication', 'Lead capture', 'Staffing', 'Logistics'],
    images: [],
    videos: [],
  },
];

/**
 * The showreel on the home and Corporate pages.
 * art: one of keynote, launch, gala, offsite (animated scenes in assets/js/components/showreel.js)
 * video: optional — add 'assets/video/<file>.mp4' to play your own clip instead of the animation.
 */
export const showreel = [
  {
    tab: 'Keynote summit', kicker: 'Conference', art: 'keynote', video: 'assets/video/keynote.mp4',
    title: 'A two-day leadership summit for 1,200 delegates',
    text: 'Main stage with a 40-foot LED wall, three breakout halls, registration with QR badges and a hybrid stream for remote teams.',
    points: ['Stage design & show-calling', 'Speaker green rooms & rehearsals', 'Simultaneous translation', 'Hybrid streaming with live Q&A'],
    caption: 'Keynote walk-on under moving lights',
    event: 'conferences-summits',
  },
  {
    tab: 'Product launch', kicker: 'Launch', art: 'launch', video: 'assets/video/launch.mp4',
    title: 'A reveal moment, choreographed to the second',
    text: 'A curtain drop, light ring and soundtrack timed to unveil the product on a rotating platform, streamed to press and customers.',
    points: ['Concept & storyboard', 'Turntable & kinetic reveal', 'Press zone & media wall', 'Live stream to every platform'],
    caption: 'The unveiling',
    event: 'product-launches',
  },
  {
    tab: 'Awards gala', kicker: 'Gala', art: 'gala', video: 'assets/video/gala.mp4',
    title: 'An awards night that runs like broadcast television',
    text: 'Red carpet, hosts, nominee films, trophy runners and a seated dinner, all cued from one control desk.',
    points: ['Scripting & hosts', 'Nominee videos', 'Trophy logistics', 'Dinner & entertainment'],
    caption: 'Winner announcement',
    event: 'award-nights-galas',
  },
  {
    tab: 'Leadership offsite', kicker: 'Offsite', art: 'offsite', video: 'assets/video/offsite.mp4',
    title: 'Strategy by day, stories by the fire',
    text: 'Riverside resort, facilitated workshops, adventure activities and a bonfire dinner under the stars for the leadership team.',
    points: ['Resort & travel', 'Facilitation spaces', 'Team activities', 'Evening experiences'],
    caption: 'Bonfire under the stars',
    event: 'offsites-retreats',
  },
];
