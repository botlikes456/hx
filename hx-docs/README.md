# @hxbl/docs

The hx documentation site: a client-rendered React app (React 18, no SSR) built with Vite+ and MDX, styled after radix-ui.com. It documents both `@hxbl/components` and `@hxbl/data` and is built from the same source tree as the libraries, using `@hxbl/components` itself for the UI (search dialog, buttons, theming).

## Content layout

One directory per page, mirroring the repository packages:

```
content/
  guide/            cross-cutting concepts (Common, Design, I18n, Theming, ...)
  components/       mirrors hx-components
  data/             mirrors @hxbl/data
  <area>/<slug>/
    page.json       { "title": "HxButton" } - sidebar label and page title
    sections/
      01-xxx.mdx    ordered by filename; all sections render into one page
      02-yyy.mdx
    demos/
      name.tsx      imported by <Demo id="name"/> in any section
```

Section files are `.mdx`, so raw JSX works and any hx component can be embedded. Pages get one section per topic; the file name order is the render order.

To add a page: create `content/<area>/<slug>/page.json` and at least one section, then add the slug to the group list in `src/nav.ts`.

To add a live example: drop a component into `demos/` (default export, no props) and reference it with `<Demo id="file-name"/>`. The demo renders in a card with a source toggle and copy button.

## AI-oriented docs

`npm run build` emits, next to the site:

- `dist/llms.txt` - index with one link per page
- `dist/llms-full.txt` - every page in one file
- `dist/<page-url>.md` - each page as Markdown at its URL plus `.md`; demo sources are inlined as fenced `tsx` blocks

The Markdown comes from the same MDX sources through a `source` export the MDX pipeline adds, so the AI output never drifts from the rendered pages.

## Versioned docs

Every release tag freezes its own build under `/r/<version>/`; nothing is ever rebuilt for a released version. The site root holds no documentation of its own — only `versions.json` and a redirect to the newest frozen version. `versions.json` lists the released versions (paths relative to the site root) and drives the switcher in the header.

Releases are published by `.github/workflows/docs.yml`: on an `r-X.Y.Z` tag it builds the docs with `DOCS_BASE=/r/X.Y.Z/`, copies the output into the `gh-pages` branch under that path, and updates the manifest plus the root redirect. The `gh-pages` branch is append-only for older version directories, so old docs stay exactly as they shipped.

Deployment prerequisites (one-time): the repository has a `gh-pages` branch and Pages is configured to serve it.

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | local dev server |
| `npm run build` | production build + AI docs |

Release publishing runs `scripts/versions-merge.mjs` from the workflow; local dev has no manifest, so the version switcher simply stays hidden.
