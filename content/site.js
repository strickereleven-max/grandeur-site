/**
 * Company-wide settings and copy.
 * Edit this file first: everything here appears across the whole site.
 */
export const site = {
  name: 'Grandeur Events & Experiences',
  shortName: 'Grandeur',
  tagline: 'Moments, made grand.',
  description:
    'Weddings, corporate shows, celebrations, public events and live-streamed sport, planned and produced by one grand team.',

  contact: {
    phone: '+91 94538 46659',      // shown on the site
    phoneLink: '+919453846659',    // used for tap-to-call (no spaces)
    email: 'strickereleven@gmail.com',
    whatsapp: '919453846659',      // country code + number, no + or spaces. Leave empty to hide the WhatsApp buttons.
    address: 'Burlington Mall, Vidhan Sabha Marg, Lalbagh, Lucknow, Uttar Pradesh 226001',
    city: 'Lucknow',
    serviceArea: 'Events across India and abroad',
  },

  // Where the enquiry form sends to. Paste your Google Apps Script web app URL (ends in /exec) —
  // see integrations/google-apps-script/SETUP.md. While it is empty the form runs in preview mode and sends nothing.
  formEndpoint: 'https://script.google.com/macros/s/AKfycbyN0DRpu_xOQiMGI8bQ7STFQqXlLGD799USTtyrd7Trfo7Me298Cnyy3sqnUJnAoyY2Qw/exec',

  // Add full profile URLs to show social icons in the footer. Empty ones are hidden.
  social: {
    instagram: '',
    youtube: '',
    facebook: '',
    linkedin: '',
  },

  // Set to false once the contact details above are real.
  showPlaceholderNotice: false,
};

/** The three promises shown on the home and about pages. */
export const promises = [
  { icon: 'people', title: 'One team', text: 'Planners, designers and our own technical crew under one roof.' },
  { icon: 'pen', title: 'One plan', text: 'An itemised budget and timeline you approve before anything is booked.' },
  { icon: 'chat', title: 'One point of contact', text: 'A single lead who answers your calls, from first idea to final bow.' },
];

/** How we work, shown on the home and about pages. */
export const process = [
  { icon: 'chat', title: 'Imagine', text: 'A free consultation to understand your guests, traditions, goals, dates and budget.' },
  { icon: 'pen', title: 'Design', text: 'Concept, layouts, moodboards and a line-by-line budget for you to approve.' },
  { icon: 'gear', title: 'Produce', text: 'We book, brief and manage every vendor, with weekly updates and one point of contact.' },
  { icon: 'spark', title: 'Celebrate', text: 'Our crew runs the day from set-up to wrap so you can enjoy it with your guests.' },
];

/** Event names that scroll across the home page. */
export const marquee = [
  'Weddings', 'Product launches', 'Award galas', 'Destination weddings', 'Live-streamed sport',
  'Conferences', 'Public gatherings', 'State functions', 'Concerts', 'Milestone birthdays',
];
