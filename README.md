# Jatin Choudhary — portfolio

A single-page, mission-control themed portfolio. Plain HTML, CSS and JavaScript; no build step, no framework.

## Files

| File | What's in it |
| --- | --- |
| `index.html` | Page shell, metadata, section structure |
| `styles.css` | Design tokens, layout, components |
| `data.js` | **All content** — identity, experience, projects, skills, certs, profiles, contact purposes |
| `app.js` | Renders the collections from `data.js`, form wiring, résumé modal |
| `effects.js` | Launch sequence, inertial scrolling, reticle cursor, scroll reveals, card tilt, perspective skill sphere |
| `sky.js` | The WebGL scene: shader sky, star field, procedural planet, rocket launch, one lit sphere per project card |
| `resume.html` | Printable résumé shown in the modal (Print / PDF uses the browser's print dialog) |
| `assets/` | Share image and future project screenshots |

## Edit content

Everything visible is in `data.js`. To add a project, append to `projects` with `category`, `status`, `title`,
`description`, `tech[]`, `world`, `live` and `source` (leave `live` empty for repos without a deployment).

`world` picks the planet palette rendered in that card's window. The specs live in `sky.js` under `WORLDS`
(`krayasetu`, `core`, `codefluent`, `sync75`, `galactic`, `library`). Reuse an existing key or add one.

Section headings and intro copy live in `index.html` — search for `sec-head`.

## Run locally

```bash
python -m http.server 5173
# or
npx serve .
```

Then open http://localhost:5173.

## Deploy

Static hosting only (GitHub Pages, Vercel, Cloudflare Pages). Push all files, including `assets/`.

For GitHub Pages: create a repo, push, then Settings → Pages → deploy from the `main` branch root.

After you have a live URL, add it back to `index.html` as `<link rel="canonical">` and an `og:url` tag.

## Notes

- The contact form opens the visitor's mail client with the message pre-filled (`mailto:`). No server or API key needed.
  If you want it to send from the site itself, point the form at Formspree or a serverless function instead of the
  `submit` handler in `app.js`.
- The résumé in the modal is `resume.html`. Swap it for a real PDF by replacing the iframe source and the two
  download links in `index.html` (`#resume-dialog`).
- The 3D layer is Three.js loaded through the import map in `index.html` (jsDelivr). There is still no build step,
  but the first load needs network access for that module. If it never arrives, `effects.js` adds `no-webgl` and the
  CSS fallback art takes over.
- Motion respects `prefers-reduced-motion`: no launch, no inertial scroll, no sphere spin, and no tilt.
