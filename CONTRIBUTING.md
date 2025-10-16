# Contributing

Thank you for helping build emissivity.org.

## How to add content

1. Pick a collection (`labs`, `news`, `blog`, `partners`) under `src/content/`.
2. Copy an existing file as a template and fill required frontmatter fields.
3. Run the site locally to validate types:
   ```bash
   pnpm install
   pnpm dev
   ```
   The build will fail if the frontmatter violates the collection schema (Zod).

## Development

```bash
pnpm install
pnpm dev
```

## CI & Deployment

- CI runs lint → typecheck → build → link-check → Pagefind index creation.
- On success, your host (Vercel/Netlify/CF Pages) can deploy previews for each PR.
