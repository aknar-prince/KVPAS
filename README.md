# KVPAS — Kegalu Vidyalaya Photographic Art Society

Official website of the **Kegalu Vidyalaya Photographic Art Society (KVPAS)**. Established in 1959, we are proudly one of the first 10 photographic societies ever started in Sri Lankan schools, and one of our school's oldest student societies. This site showcases our events, our team, our annual photographic competition (PRABHA) and its results.

🌐 **Live site:** https://kvpas-official.com

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Pages](#pages)
- [Getting Started (Local Development)](#getting-started-local-development)
- [Updating Content](#updating-content)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Team & Contact](#team--contact)
- [License](#license)

---

## Features

- Responsive, dark-themed design that works on phones, tablets and desktops
- Animated home page with a looping background video and a first-visit preloader
- Event gallery built from autoplaying video clips that link to the society's Facebook posts
- Competition page with a live countdown and a camera-shutter "Registration Closed" animation
- Interactive results page: filter by school level (Inner / Inter) and category, with a full-screen photo viewer
- Judge panel, team page and contact page
- Search/social friendly: Open Graph and Twitter tags, canonical URLs, favicon set and `sitemap.xml`

## Tech Stack

KVPAS is a **static website** — there is no framework, no build step and no backend.

| Layer | Technology |
|-------|------------|
| Markup / styling / behaviour | Plain HTML5, CSS3 and vanilla JavaScript: shared `styles.css` and `site.js`, plus a page-specific `<style>` / `<script>` block inside each page |
| Fonts | Google Fonts: Big Shoulders Stencil Display, Playfair Display, Inter |
| Hosting | Firebase Hosting |
| Registration form | Google Forms |
| Source control | Git / GitHub |

## Project Structure

```
KVPAS/
├── index.html                # Home
├── gallery.html              # Event gallery (video cards)
├── competition.html          # PRABHA competition: countdown, rules, registration
├── competition-gallery.html  # PRABHA results + judge panel
├── team.html                 # Society officers
├── contact.html              # Contact details
├── privacy.html              # Privacy policy
├── sitemap.xml
├── styles.css                # Shared styles (reset, nav, footer…) used by every page
├── site.js                   # Shared scripts (mobile menu, scroll reveal) used by every page
├── BR.png                    # Logo used in nav and footer
├── JK.webp                   # Preloader logo
├── BG-cover.mp4              # Home page hero video
├── kvpas.png, competition.png# Social-sharing preview images
├── cover/                    # Cover/background images for each page
├── favicon/                  # Favicons and web manifest
├── gallery/                  # Video clips for gallery.html
├── image/                    # Images for the home page gallery
├── prof/                     # Team, teacher and judge portraits
└── results/
    ├── inner/                # Inner-school winners
    └── inter/                # Inter-school winners
        └── <category>/       # c, mc, m, nw, s  (see below)
```

**Results folder codes:** `c` = Colour, `mc` = Monochrome, `m` = Mobile, `nw` = Nature & Wildlife, `s` = Street & Travel.
**Photo file names:** `1`, `2`, `3` = placings, `M1…` = Merit, `E1…` = Acceptance.

## Pages

| Page | File | What it does |
|------|------|--------------|
| Home | `index.html` | Hero video, "Who We Are", event gallery preview, contact/footer |
| Events | `gallery.html` | Grid of event video clips, each linking to its Facebook post |
| Competition | `competition.html` | Countdown, rules PDF, registration link, link to results |
| Competition Gallery | `competition-gallery.html` | Results by scope and category, lightbox viewer, judges |
| Team | `team.html` | Officer cards |
| Contact | `contact.html` | Location, email, social links, key contacts |
| Privacy | `privacy.html` | Privacy policy |

## Getting Started (Local Development)

No installation is needed beyond a browser. To preview the site locally, serve the folder with any static server:

```bash
git clone https://github.com/aknar-prince/KVPAS.git
cd KVPAS

# Option 1: Python
python3 -m http.server 8000

# Option 2: Node
npx serve .
```

Then open http://localhost:8000.

> **Heads-up:** most pages reference images, videos and logos using absolute `https://kvpas-official.com/...` URLs. When previewing locally, those assets are loaded from the **live site**, so a brand-new file you've only added locally will not appear until it is deployed (or until you temporarily switch its path to a relative one).

## Updating Content

### Add an event to the gallery (`gallery.html`)

1. Put the video clip in `gallery/` (compress it first — the page autoplays many videos at once).
2. Add a card inside `.gallery-grid`:

```html
<a href="https://www.facebook.com/share/p/XXXXXXXX/" target="_blank" class="gallery-card reveal">
  <video src="https://kvpas-official.com/gallery/your-clip.mp4" autoplay muted loop playsinline preload="metadata"></video>
  <div class="gallery-overlay"><span class="gallery-title">EVENT NAME</span></div>
</a>
```

### Add or change competition results (`competition-gallery.html`)

Results come from the `ENTRIES` object in the page's `<script>`. Each key follows the pattern `scope-category-placement`:

- **scope:** `intra` (inner school) or `inter` (inter school)
- **category:** `colour`, `monochrome`, `mobile`, `nature-wildlife`, `street-travel`
- **placement:** `1st`, `2nd`, `3rd`, `merit-1` … `merit-6`, `exhibit-1` … `exhibit-5`

```js
'inter-colour-1st': {
  title: 'Photo Title',
  name: 'Photographer Name',
  school: 'School Name',
  photo: 'https://kvpas-official.com/results/inter/c/1.jpg'
},
```

Upload the photo to the matching `results/<inner|inter>/<category>/` folder. Entries with no `photo` are skipped automatically.

### Change the competition deadline (`competition.html`)

Edit the `data-deadline` attribute (local time of the visitor):

```html
<div class="countdown-grid" id="countdown-timer" data-deadline="2026-10-16T23:59:00">
```

When the deadline passes, the Register button and rules card open the "Registration Closed" overlay. To test that overlay at any time, visit `competition.html?preview=closed`.

### Add a team member (`team.html`)

Add a portrait to `prof/` and copy an existing `.team-card` block inside `.team-grid`, updating the image, name and role.

### Update contact details

Contact details appear in the footer block of **every** page, and in full on `contact.html`. Update all of them together so they stay consistent.

## Deployment

The site is hosted on **Firebase Hosting**.

### Current process (manual)

Prerequisites: [Node.js](https://nodejs.org) and access to the KVPAS Firebase project.

```bash
# One-time setup
npm install -g firebase-tools
firebase login

# Every deployment (run from the repository root)
git pull origin main
firebase deploy --only hosting
```

Notes:

- The Firebase project is configured through `firebase.json` and `.firebaserc`. The hosting `public` directory should be the repository root (`.`), with files such as `.git`, `README.md` and `node_modules` excluded through the `ignore` list.
- Only repository admins who hold access to the Firebase project can deploy to production.

### Planned: automatic deployment from GitHub

The goal is to deploy automatically whenever changes are merged into `main`, using **GitHub Actions** and the official Firebase Hosting action:

- Merge/push to `main` → deploy to the live channel
- Pull request → deploy to a temporary Firebase **preview channel** so changes can be checked before going live

The quickest way to scaffold this is `firebase init hosting:github`, which creates the workflow files and stores a Firebase service-account key as a GitHub repository secret. Status: **not set up yet** — until it is, use the manual process above.

## Contributing

Contributions are welcome. Please keep in mind:

1. Fork the repository or create a feature branch (for example `features/competition-gallery`).
2. Make your changes and test them locally.
3. Open a pull request describing what changed and why.
4. All updates must be reviewed by the repository admins, who push approved changes to the production web page.

Please keep the existing structure: shared styles live in `styles.css` and shared behaviour in `site.js`, while anything specific to one page stays in that page's own `<style>` / `<script>` block (which loads after `styles.css`, so it can override it). Colours are CSS variables defined in each page's `:root`. The navigation and footer HTML is still repeated on every page, so a change to either must be made in all 7 files.

## Team & Contact

- **Website developer / maintainer:** [Randhika Kulasekara](https://github.com/aknar-prince)
- **Email:** vidyalionsphotography@gmail.com
- **Facebook:** [facebook.com/kvpas.official](https://facebook.com/kvpas.official)
- **Instagram:** [@kvpas.official](https://instagram.com/kvpas.official)
- **WhatsApp channel:** [KVPAS WhatsApp Channel](https://whatsapp.com/channel/0029Vb5wqgQCRs1fmx8alK3a)
- **Location:** Kegalu Vidyalaya, Kegalle, Sri Lanka

## License

© 2026 Kegalu Vidyalaya Photographic Art Society. All rights reserved.

Photographs and videos on this site belong to their respective photographers and the society and may not be reused without permission.
