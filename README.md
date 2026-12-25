# Portfolio of Ricardo De Guzman Jr.

Live at [ric.svnts.xyz](https://ric.svnts.xyz/). A Windows XP-era homepage, built the modern way:
SvelteKit and TypeScript, prerendered to static HTML. No framework runtime, web fonts or
third-party requests reach the visitor.

## Developing

```sh
bun install
bun run dev -- --open
```

## Changing the content

All content except the About text lives in `src/lib/data/`:

| File          | Holds                                                 |
| ------------- | ----------------------------------------------------- |
| `projects.ts` | Work and personal projects. `featured` = a full card. |
| `career.ts`   | Experience and skills. Keep in step with the CV.      |
| `news.ts`     | The "What's new" list in the side pane.               |
| `site.ts`     | Name, links, page sections, teammates' webring.       |

The About text is in `src/routes/+page.svelte`, and the case study in `src/routes/ifelse-infrastructure/`.

The CV is a PDF on Google Drive, not in this repo. To update it, open the file in Drive, choose
**File information > Manage versions > Upload new version**. The link stays the same, so the site
needs no rebuild. The link itself is `cv` in `site.ts`; `static/_redirects` points the old address to it.

To add a screenshot, put an NDA-safe PNG in `src/lib/assets/projects/` and import it in
`projects.ts` with `?w=1280;640&enhanced`. The build makes the AVIF and WebP sizes.

## How it is put together

- `src/app.css` holds the design tokens. Each color is one `light-dark()` pair, so both themes are
  defined in one place.
- `src/routes/+layout.ts` sets `csr = false`, so component `<script>` blocks run at build time only.
  Browser code (theme, clock, copy, visit counter) goes in `src/lib/enhance.js`, which is inlined.
- Collapsing rows, screenshot popups and the marquee pause button are plain HTML and CSS.
- `static/_headers` sets caching and security headers on Cloudflare Pages.

## Visit counter

`functions/api/visits.ts` is a Cloudflare Pages Function that keeps one number in a D1 database. It
counts one visit per browser session and stores nothing about the visitor. Until the database is
connected, the counter stays hidden.

To connect it, once, in the Cloudflare dashboard:

1. Create a D1 database named `portfolio`.
2. Run `db/schema.sql` in its console.
3. In the Pages project, add a D1 binding named `DB` that points to it.
4. Deploy again.

## Contact form

A plain HTML form that posts to `contactForm` in `site.ts`: a small Cloudflare Worker that emails the
message and sends the visitor back to the page. Cloudflare Turnstile checks for bots, and `enhance.js`
loads it only when someone starts on the form. The Worker is shared with
[svnts.xyz](https://svnts.xyz); its source is `workers/contact` in the svnts-portfolio repo.

## Checking, building, deploying

```sh
bun run verify  # types, lint and build: the same command CI runs
bun run preview # serve the build locally (without the counter)
```

Cloudflare Pages settings: build command `bun run build`, output directory `build`.
