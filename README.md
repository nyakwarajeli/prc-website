# Pursuit Research Consultancy (PRC) — Website

A responsive, single-page marketing website for Pursuit Research Consultancy.
Plain HTML, CSS, and vanilla JavaScript — no build step, no framework.

## Project structure

```
prc-website/
├── index.html          Main page (all sections)
├── css/
│   └── styles.css      All styles + design tokens (CSS variables)
├── js/
│   └── main.js         Mobile nav, tabs, FAQ accordion, form, scroll reveal
├── assets/
│   └── logo.svg        Standalone logo mark (also inlined in index.html)
└── README.md
```

## How to run

It's a static site — just open `index.html` in any browser.

For a local server (recommended, so fonts/images load cleanly):

```bash
# Python 3
cd prc-website
python3 -m http.server 8000
# then visit http://localhost:8000
```

Or use the VS Code "Live Server" extension.

## Sections

Hero · Mission/Vision/Promise · Services (6) · Sectors (8) · Methodology + Pillars ·
Selected Engagements (case studies) · Quote band · Solutions (tabbed) · Values ·
Global Reach · Strategic Growth Plan · FAQ · Contact form · Footer.

## Customizing

- **Colors & fonts:** edit the `:root` variables at the top of `css/styles.css`.
- **Fonts:** loaded from Google Fonts (Fraunces + Inter) via `<link>` in `index.html`.
- **Logo:** the SVG is inlined in the nav and footer of `index.html`; a standalone
  copy lives in `assets/logo.svg` (e.g. for a favicon or social image).

## Background images

Hero, the quote band, the contact section, and the case-study cards use photos
hosted on Unsplash (loaded by URL, so an internet connection is required to display
them). If a photo fails to load, a dark gradient/solid color shows instead and the
layout stays intact.

To make the site fully offline / self-hosted:
1. Download each image and place it in `assets/`.
2. Replace the `https://images.unsplash.com/...` URLs in `css/styles.css`
   (and the inline `style="background-image:..."` on the case cards in `index.html`)
   with local paths like `../assets/hero.jpg`.

Unsplash photos are free to use under the Unsplash License; attribution is appreciated
but not required. Verify each photo's license before commercial use.

## Contact form

The form is a front-end demo — on submit it shows a success message but does **not**
send data anywhere. To receive real submissions, connect it to a backend or a service
such as Formspree, Getform, or Netlify Forms (update the `<form>` action and the
handler in `js/main.js`).

## Notes

- The case-study figures (12,400 / $3.2M / +23%) are **illustrative placeholders** —
  replace them with real engagements before publishing.
- "150+ / 40+ / $12M+ / 98%" impact stats are from the original draft; confirm before
  going live.

© 2026 Pursuit Research Consultancy (PRC).
