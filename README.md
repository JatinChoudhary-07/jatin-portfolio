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
| `krayasetu.html` | Standalone case study for KrayaSetu — problem, constraints, architecture, screenshot, decisions |
| `case.css` | Styles used only by the case study page |
| `docs/` | Ready-to-publish GitHub profile README and a short post on the scheduler |
| `assets/` | Portrait, desk, manuscript page, hero backdrop, KrayaSetu dashboard capture, the two company logos, the favicon and seven certificate scans |
| `resume.pdf` | The résumé, printed from `resume.html` with the browser's PDF engine |
| `sitemap.xml`, `robots.txt` | Crawl files for the published site |

## Nothing is rendered only by JavaScript

Every section, about, the six project cards with their descriptions and links, experience,
education, the hackathon and course rows with their certificate previews, the design cases, the
paper, all 27 skills, Beyond the Code, profiles and contact, has its finished markup written into `index.html`. `app.js` re-renders the same strings over it for
visitors with JavaScript, and `styles.css` hides the script-only pieces (`html:not(.js)` rules) so
the page still reads with JS off, for a crawler, or for a preview bot.

**If you change content in `data.js`, make the same change in `index.html`.** The static copy is what
search engines and no-JS visitors see.

## Edit content

Everything visible is in `data.js`. To add a project, append to `projects` with `category`, `status`, `title`,
`description`, `tech[]`, `world`, `live` and `source` (leave `live` empty for repos without a deployment).

**Hackathons and courses:** two lists, `hackathons` and `courses`, in the order the page shows
them. Each row is `name`, `note` (the small line on the right) and an optional `cert`, the scan, which appears
as a small preview beside the name and opens the lightbox. A row with `hidden: true` stays off the page until
there is a line about what was built. `certifications` holds the write up for each scan (`title`, `event`,
`issuer`, `meta`, `summary`, `note`, `image` + `imageAlt`, optional `verify: { href, label }`); the preview
matches a row to its scan through that same file path, so the two must point at one file. Scans are 4:3 WebP,
cropped to the paper; sideways photos are rotated upright before slicing.

**Experience:** each entry is `company`, `role`, `start`, `end`, `location`, `bullets[]` and `tech[]`,
plus an optional `logo` + `logoAlt` pair for the small square mark shown beside the role. Logos are
transparent or dark backed WebP squares, so they sit on the card without a light plate.

**Beyond the Code:** `interests` holds four cards, each with a `title` and a one or two line `note`.
There are no photos and nothing to click; the cards are the whole section.

**Design:** append to `design` with `kind`, `title`, `subtitle`, `summary`, `tags[]` and either `image` or a
`mark` (a wordmark drawn over a gradient poster, used when there is no screenshot). `link` + `action` add the
closing link; set `external: true` for links that leave the site.

**Beyond code (parked):** the photo wall is not on the page right now — the section, its renderer and the nav
link were removed, while `beyond` below and the `.shot` styles stay so it can come back unchanged.
`beyond.blurb` is the line under the filter pills. `beyond.tabs` holds one entry per group, with
`id`, `label`, `blurb` and `items`; an item is `src`, `alt` and a one line `caption`. Every photo from every group
sits on one wall as a small 4:3 tile, five to a row and two on a phone, and the pills above only hide the tiles that
do not match, so no photo is behind a second click. "All" is on by default and a click opens the lightbox over
every photo in order. Every image is a 4:3 WebP under 150 KB, lazy loaded, with a caption that fades in on hover
and stays visible on touch screens. Certificates live in the grid above, so the two never repeat.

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

- **The contact form posts to Web3Forms** (`https://api.web3forms.com/submit`), which needs no server and works on
  GitHub Pages. Get a free access key at https://web3forms.com (it is emailed to you), then paste it into
  `contact.formKey` in `data.js`. `app.js` fills the hidden `access_key` field and submits with `fetch`.
  While the key is empty the form says so and points people at the copy-email button instead of failing silently.
  The "Copy" button next to the address works regardless.
- `?v=` on the stylesheet and script URLs is a cache-buster. GitHub Pages caches CSS/JS for ten minutes, so bump
  `?v=` in `index.html` (and `krayasetu.html`) whenever you change `styles.css`, `app.js`, `data.js`, `effects.js`,
  `sky.js` or `case.css` — otherwise returning visitors get new markup against an old cached stylesheet.
- The résumé in the modal is `resume.html`. Swap it for a real PDF by replacing the iframe source and the two
  download links in `index.html` (`#resume-dialog`).
- The 3D layer is Three.js loaded through the import map in `index.html` (jsDelivr). There is still no build step,
  but the first load needs network access for that module. If it never arrives, `effects.js` adds `no-webgl` and the
  CSS fallback art takes over.
- Motion respects `prefers-reduced-motion`: no launch, no inertial scroll, no sphere spin, and no tilt.
- **Low end devices get a still version.** `index.html` sets `html.is-lite` when the device reports four or
  fewer cores, 4 GB or less memory, save-data, or prefers reduced motion; `?lite=1` and `?full=1` force either
  version so the two can be compared side by side. In the still version `sky.js` is never downloaded, there is
  no launch sequence, no inertial wheel, no custom cursor and no animation loop: reveals land through an
  observer and the skill sphere redraws on scroll or filter instead of every frame. `styles.css` also drops
  every backdrop blur and the decorative haze there.
