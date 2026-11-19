# VCCEO Website

A fast, dependency-free static website (HTML, CSS, vanilla JS).

## Features
- Responsive layout with a mobile menu
- Light/dark theme (follows the system, with a manual toggle)
- Scroll-reveal animations and animated stats (respects reduced-motion)
- Accessible markup: skip link, focus styles, semantic sections
- Contact form with client-side validation

## Run locally
Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Customise
- **Copy & sections:** edit `index.html` (placeholder text is marked as such in the Work section).
- **Colours & fonts:** the tokens at the top of `styles.css`.
- **Contact form:** add an `action="https://..."` to `<form id="contact-form">` pointing at a form backend (e.g. Formspree, Netlify Forms). Without one, the form only validates and shows a confirmation.

## Deploy
Any static host works: GitHub Pages (Settings → Pages → deploy from this branch), Netlify, Vercel or Cloudflare Pages.
