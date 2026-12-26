# Aba Vendors Hub

The website for Aba Vendors Hub, an entrepreneurial and business networking
organisation in Abia State, Nigeria.

Built as a fully static Next.js export so it can be hosted on GitHub Pages with
no server and no running costs.

---

## Running it locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export into out/
```

Node 22 or newer.

---

## Editing the content

**Nothing published on this site is written into a component.** Every heading,
figure, date and description is read from `content/*.json`, so the site can be
updated without touching any code.

| File | What it holds |
| --- | --- |
| `organisation.json` | Name, motto, mission, vision, founder, contact details, social links, form endpoints, SEO defaults |
| `editions.json` | The four event editions: dates, venues, vendor counts, descriptions, sponsors |
| `milestones.json` | The three homepage milestone platforms |
| `impact.json` | Impact statistics, and which three appear on the homepage |
| `sponsors.json` | Sponsors by edition, with a per-sponsor publish flag |
| `vendors.json` | Vendor directory: categories, locations, and vendor records |
| `gallery.json` | Every photograph and video, with captions and alternative text |
| `leadership.json` | Leadership profiles |
| `partnerships.json` | Partnership pathways |

### Two rules that matter

**A `null` renders as nothing, never as invented text.** If an email address
has not been confirmed, leave it `null` and no email appears anywhere. Do not
put a placeholder in.

**`published: false` hides an entry.** Used for people and sponsors whose
consent to appear has not been confirmed.

### Adding photographs

Drop files into `public/media/editions/<edition-folder>/`, then add an entry to
`gallery.json`. Entries flagged `"needsCaption": true` carry accurate but
generic alternative text and should be given a proper description before
launch.

---

## Turning the forms on

The Join, Contact and Partnership forms are live and validate, but they have
nowhere to send to yet. Until an endpoint is configured they tell the visitor
so and point them at the published phone number, rather than silently
discarding what was typed.

To switch them on, create a form endpoint (Formspree or equivalent) and paste
the URLs into `organisation.json`:

```json
"forms": {
  "membership": "https://formspree.io/f/xxxxxxx",
  "partnership": "https://formspree.io/f/yyyyyyy",
  "contact": "https://formspree.io/f/zzzzzzz"
}
```

---

## Deploying

Pushing to `main` builds and publishes automatically via
`.github/workflows/deploy.yml`. Enable Pages once, under
**Settings → Pages → Source → GitHub Actions**.

The workflow works out the base path on its own:

- **No custom domain** — the site is served from `/<repo-name>`, and the
  workflow sets `NEXT_PUBLIC_BASE_PATH` to match.
- **Custom domain** — put the domain in `public/CNAME` and the workflow builds
  for the root path instead. Also set `seo.siteUrl` in `organisation.json`,
  which drives canonical URLs and the sitemap.

---

## Media

Camera originals from the client are roughly 1.7 GB and are **not** in the
repository; `.gitignore` excludes them. What ships are web encodes produced by
`scripts-compress.sh`: full native 1080p, re-encoded with x264 at CRF 26 under
a 2.5 Mbps ceiling. Nothing is downscaled — the saving comes from replacing
iPhone's ~11 Mbps capture bitrate.

Keep the originals somewhere safe outside the repo.

---

## The Golden Connection

The gold ribbon running through the site is real 3D, not an image.

`src/components/golden/` holds a `TubeGeometry` ribbon along a Catmull-Rom
spline with a physically based gold material. A luminous pulse is injected into
the material's emissive term and positioned in *path* coordinates, so it
travels along the geometry and follows the curves rather than sliding across
the screen. Scroll position drives it through a damped follow, so flicking the
scrollbar never makes the light jump.

Two things worth knowing if you touch it:

- Path coordinates come from explicit `aPath` / `aRound` buffer attributes, not
  from `uv`. Three.js only declares the `uv` attribute in the vertex shader
  when a material actually samples a map, and this one does not.
- The leading edge is a single asymmetric Gaussian. Clamping the distance with
  `max(d, 0.0)` on both sides lights the whole ribbon at once, because
  `exp(0)` is 1.

It falls back to a static SVG ribbon under `prefers-reduced-motion`, on
Save-Data connections, and where WebGL is unavailable. Canvases stop rendering
when scrolled offscreen or when the tab is hidden.

---

## Where the content came from

`docs/client-intake-log.md` records every asset and instruction received from
the client, in order, with their own wording preserved, and lists what is still
outstanding. Read it before publishing anything new.
