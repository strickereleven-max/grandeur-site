# Grandeur Events & Experiences — website

A fast, static, multi-page website. No build step, no framework: plain HTML, CSS and JavaScript modules.
It runs on GitHub Pages, Netlify, Cloudflare Pages or any static host.

## Pages

| Page | File | What it shows |
|---|---|---|
| Home | `index.html` | Hero, who we are, the six event categories, showreel, how we work |
| All events | `events.html` | Every event, filterable by category |
| Category | `category.html#<category-id>` | One category: intro, its events, highlights (Weddings adds the wedding journey, Corporate adds the showreel) |
| Event | `event.html#<event-id>` | One event: description, what we handle, photos, films, related events |
| Services | `services.html` | Services and packages |
| About | `about.html` | Story, promises, process |
| Contact | `contact.html` | Contact details, enquiry form, FAQ |
| Privacy policy | `privacy.html` | How enquiry details are collected, used and stored |
| Not found | `404.html` | Shown by GitHub Pages for unknown addresses |

Links into the contact page can pre-fill the form: `contact.html#weddings` selects the category,
`contact.html#destination-weddings` also names the event in the message.

## Folder structure

```
├── index.html, events.html, category.html, event.html, services.html, about.html, contact.html, 404.html
├── integrations/
│   └── google-apps-script/   Code.gs + SETUP.md: enquiries → Google Sheet + email
├── content/                  ← edit these to change what the site says
│   ├── site.js               company name, phone, email, WhatsApp, form endpoint, social links, promises, process
│   ├── categories.js         the six event categories and their highlights
│   ├── services.js           services and packages
│   ├── faqs.js               questions on the contact page
│   └── events/               one file per category
│       ├── weddings.js       (+ the wedding journey "moments")
│       ├── corporate.js      (+ the showreel scenes)
│       ├── celebrations.js
│       ├── sports.js
│       ├── culture.js
│       ├── political-government.js
│       └── index.js          joins the category files together
└── assets/
    ├── css/
    │   ├── base.css          colours, fonts, buttons (design tokens at the top)
    │   ├── layout.css        header, menus, page heroes, footer
    │   ├── components.css    cards, showreel, forms, FAQ, gallery…
    │   └── motion.css        animations and background motion
    ├── js/
    │   ├── app.js            entry point: loads header, footer and the page module
    │   ├── components/       reusable pieces (header, footer, showreel, form, icons, background motion…)
    │   └── pages/            one module per page
    ├── img/                  logo, favicon, event photos (assets/img/events/<event-id>/)
    └── video/                short MP4 clips
```

## Common changes

**Update contact details** — edit `content/site.js`. Set `showPlaceholderNotice: false` once they are real.
Add a WhatsApp number (country code, no `+`, e.g. `919812345678`) to show the WhatsApp button everywhere.

**Receive enquiries** — follow `integrations/google-apps-script/SETUP.md` (about 10 minutes, free). Each enquiry is
saved to a Google Sheet and emailed to you; paste the web app URL into `formEndpoint` in `content/site.js`.
Change who receives the emails any time in the Sheet's Settings tab.

**Add an event** — open the category's file in `content/events/` and copy an existing entry. Give it a new,
unique `id` (lowercase, hyphens). It appears on the home count, the category page, the events page and gets its
own page at `event.html#<id>` automatically.

**Event artwork** — every event has an original illustration in `assets/img/covers/<event-id>.svg`, shown on its card
and at the top of its page. To use a real photo instead, add `cover: 'assets/img/events/<event-id>/cover.jpg'` to the event.

**Add photos to an event** — put the files in `assets/img/events/<event-id>/` and list them:

```js
images: [
  { src: 'assets/img/events/destination-weddings/udaipur-mandap.jpg', alt: 'Mandap by Lake Pichola at sunset' },
],
```

Use JPG or WebP, about 1600 px wide, under 400 KB each. Always write a short `alt` description.

**Add films to an event** — YouTube is best for anything longer than a few seconds:

```js
videos: [
  { type: 'youtube', id: 'VIDEO_ID', title: 'Sangeet highlights' },          // id = the part after watch?v=
  { type: 'file', src: 'assets/video/reveal.mp4', poster: 'assets/img/events/product-launches/poster.jpg', title: 'Launch reveal' },
],
```

The Gallery and Films sections appear on an event's page only when it has images or videos.

**Replace a showreel animation with real footage** — in `content/events/corporate.js`, set `video` on a scene to
an MP4 path. It plays muted and looped in place of the animated scene.

**Add a category** — add it to `content/categories.js`, create `content/events/<id>.js` exporting `events`,
and register it in `content/events/index.js`.

**Change colours or fonts** — the design tokens are at the top of `assets/css/base.css`.

## Run it on your computer

The site uses JavaScript modules, which browsers only load from a web server (opening the file directly will not work).
From the project folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publish

**GitHub Pages (testing):** push to a public repository, then Settings → Pages → Deploy from a branch → `main` / root.

**Production (recommended):** keep the repository private and connect it to Netlify or Cloudflare Pages
(no build command, publish directory = project root), then add your own domain.

## Notes

- Motion respects the visitor's "reduce motion" setting: big movements stop, gentle fades remain.
- Background motion pauses in sections that are off screen to save battery.
- Pages fade into each other in browsers that support view transitions (Chrome, Edge, Safari 18+).
- All text, design and the logo © Grandeur Events & Experiences. All rights reserved.
