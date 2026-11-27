# Island Media Management — website

Static rebuild of islandmediamngmnt.com (originally on GoDaddy Airo) as plain HTML, CSS and JavaScript. No build step.

## Pages
| File | Page |
| --- | --- |
| `index.html` | Home |
| `services.html` | Services |
| `artists.html` | Artists (roster) |
| `about.html` | About |
| `contact.html` | Contact: brand inquiry and creator application (`contact.html?type=talent` opens the creator form) |

Shared styles are in `styles.css` and behaviour is in `script.js`. The header and footer are repeated in each page, so edit all five when you change them.

## Background videos
Every hero and the two home split panels show a dark gradient unless a video is present. Add MP4 files with these names to `assets/video/` and they play automatically:

`home-hero.mp4`, `home-brands.mp4`, `home-talent.mp4`, `services-hero.mp4`, `artists-hero.mp4`, `about-hero.mp4`, `contact-hero.mp4`

## Contact forms
The live site posted to GoDaddy's form service, which only works on GoDaddy. Here each form opens a pre-filled email to defconllc@gmail.com by default.
To receive submissions directly, create a form endpoint (e.g. Formspree) and add it as `action="https://formspree.io/f/XXXX"` on the `<form>` tags in `contact.html`. The hidden `_gotcha` field is already in place as spam protection.

## Run locally
```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy
Works on any static host: GitHub Pages (Settings → Pages → deploy from branch), Netlify, Vercel or Cloudflare Pages. Point the islandmediamngmnt.com DNS at the host when ready.
