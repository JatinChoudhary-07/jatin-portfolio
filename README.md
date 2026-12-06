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
| `krayasetu.html` | Standalone case study for KrayaSetu — problem, constraints, architecture, screenshot, demo video, decisions |
| `case.css` | Styles used only by the case study page |
| `docs/` | Ready-to-publish GitHub profile README and a short post on the scheduler |
| `assets/` | Portrait, desk, manuscript page, hero backdrop, the KrayaSetu dashboard captures, the six product UI pieces, the graphic design wall, one screenshot set per project, the two company logos, the favicon and seven certificate scans |
| `resume.pdf` | The résumé, printed from `resume.html` with the browser's PDF engine |
| `sitemap.xml`, `robots.txt` | Crawl files for the published site |

## Nothing is rendered only by JavaScript

Every section, about, the six project cards with their descriptions and links, experience,
education, the hackathon and course rows with their certificate previews, the design cases, the
paper, all 31 skills, Beyond the Code, profiles and contact, has its finished markup written into `index.html`. `app.js` re-renders the same strings over it for
visitors with JavaScript, and `styles.css` hides the script-only pieces (`html:not(.js)` rules) so
the page still reads with JS off, for a crawler, or for a preview bot.

**If you change content in `data.js`, make the same change in `index.html`.** The static copy is what
search engines and no-JS visitors see.

## Edit content

Everything visible is in `data.js`. To add a project, append to `projects` with `category`, `status`, `title`,
`description`, `tech[]`, `world`, `live`, `demo` and `source` (leave `live` or `demo` empty where there is no
deployment or recording). `demo` is the video walkthrough link shown beside the live app. `role` is one line about who did what, and
`limits` is the honest line about what the project does not do; both render under the chips, so no card reads as
more finished than it is. The paper entry takes the same idea: its `case` points at the case study.

**Hackathons and courses:** two lists, `hackathons` and `courses`, in the order the page shows
them. Each row is `name`, `note` (the small line on the right) and an optional `cert`, the scan, which appears
as a small preview beside the name and opens the lightbox. A row with `hidden: true` stays off the page until
there is a line about what was built. `certifications` holds the write up for each scan (`title`, `event`,
`issuer`, `meta`, `summary`, `note`, `image` + `imageAlt`, optional `verify: { href, label }`); the preview
matches a row to its scan through that same file path, so the two must point at one file. Scans are 4:3 WebP,
cropped to the paper; sideways photos are rotated upright before slicing.

**Skills:** `skills` is a list of groups, each with `category` and `items[]`. The `Learning` group is for
technologies being picked up now, so they never read as experience. A tab shows the first word of its category.

**Experience:** each entry is `company`, `role`, `start`, `end`, `location`, `bullets[]` and `tech[]`,
plus an optional `logo` + `logoAlt` pair for the small square mark shown beside the role. Logos are
transparent or dark backed WebP squares, so they sit on the card without a light plate.

**Beyond the Code:** `interests` holds four cards, each with a `title` and a one or two line `note`.
There are no photos and nothing to click; the cards are the whole section.

**Design:** append to `design` with `kind`, `title`, `subtitle`, `summary`, `tags[]` and either `image` or a
`mark` (a wordmark drawn over a gradient poster, used when there is no screenshot). `link` + `action` add the
closing link; set `external: true` for links that leave the site. Image entries also carry `width` and `height`
taken from the file, so the browser reserves the space before the picture arrives.

**Beyond code:** `interests` holds four cards, each with a `title`, a one or two line `note` and a photo
(`image` + `imageAlt`). **Design subsections:** Design is split into *Product UI Design* (`design`, the six product pieces) and
*Graphic Designs* (`graphics`, the campaign, social and print pieces), each with a horizontal heading and a
short description on its right. **Graphic design wall:** `graphics` holds the campaign, social and print pieces, each
with `title`, `kind`, `image` and the `width`/`height` of the file so the space is reserved before it loads; the
tiles open the full size image in a new tab. `group` is the pill that organises a piece (`App UI`, `Print`,
`Social`, `Reels`), and the pills above the wall show one group at a time. Without scripting every piece is
simply on the wall. Certificates live in the grid below, so the two never repeat.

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

- **The contact form needs no server.** With no key it writes the name, email, purpose and message into the
  visitor's own mail app and opens it ready to send. Paste a free Web3Forms access key from
  https://web3forms.com into `contact.formKey` in `data.js` and the same form posts to
  `https://api.web3forms.com/submit` in the background instead. The copy button next to the address works either way.
- `?v=` on the stylesheet and script URLs is a cache-buster. GitHub Pages caches CSS/JS for ten minutes, so bump
  `?v=` in `index.html` (and `krayasetu.html`) whenever you change `styles.css`, `app.js`, `data.js`, `effects.js`,
  `sky.js` or `case.css` — otherwise returning visitors get new markup against an old cached stylesheet.
- The résumé in the modal is `resume.html`, and `resume.pdf` is that page printed from the browser. The page
  follows the one page layout of Jake's Résumé (a centered header, ruled uppercase section headings and entries
  with the dates on the right), with education, experience, projects, research, skills and certifications all on a
  single A4 sheet. Regenerate the PDF after any résumé edit.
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
