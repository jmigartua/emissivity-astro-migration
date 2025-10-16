# emissivity.org (Astro 5)

Static-first, multilingual site for the emissivity.org network. Content is Markdown/MDX, validated at build time via **Astro Content Collections** (Zod). Only the labs map hydrates on the client; everything else ships as static HTML.

## Quick start

```bash
# Choose one: pnpm (recommended) or npm
pnpm install
pnpm dev

# build
pnpm build
pnpm preview
```

## Structure

- `src/content/` — Typed content collections (labs, news, blog, partners)
- `src/pages/` — Routes (lists + dynamic detail routes)
- `src/components/` — UI components + the Leaflet map island
- `src/layouts/` — Base layout
- `public/` — Static assets (favicons, images)
- GitHub Actions CI runs lint/typecheck/build/link-check and builds Pagefind index

## Adding content

1. Copy a file in `src/content/<collection>/` and follow the frontmatter schema.
2. The build will **fail** if required fields are missing/wrong (Zod schemas).

## i18n

Default locale is `en`, with `es` and `eu` enabled. Localize nav strings in `src/i18n/strings.ts` (simple map) and use the locale-aware links in `Nav.astro`.

## Search (Pagefind)

`pnpm build` runs `pagefind` against `dist/`. To add a search UI, embed the Pagefind default UI on a `/search` page (see TODO in `src/pages/search.astro`).

## Labs map

`/labs` hydrates a lightweight React-Leaflet map island only when visible. Data comes from the `labs` collection (lat/lon optional).

## Contributor workflow

- Open a PR with new/updated content files.
- CI validates frontmatter, builds the site, generates search index, and (optionally) deploys previews.

## License

MIT (example). Replace as appropriate.
