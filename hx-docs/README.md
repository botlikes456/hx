# @hxbl/docs

The hx documentation site: a client-rendered React app (React 18, no SSR) built with Vite+ and MDX, styled after radix-ui.com. It documents both `@hxbl/components` and `@hxbl/data` and is built from the same source tree as the libraries, using `@hxbl/components` itself for the UI (search dialog, buttons, theming).

## Content layout

One directory per page, mirroring the repository packages:

```
content/
  concepts/         the reactive-data model and why HX is built around it
  data/             mirrors @hxbl/data
  components/       mirrors hx-components, plus shared patterns, styling and development references
  changelog/        release notes generated from git history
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

## Changelog

The accumulated changelog lives in `change-logs.txt` at the root of the `gh-pages` branch (oldest release first). Each docs build:

1. checks out `gh-pages` into `site/`;
2. runs `scripts/build-changelog.mjs`, which appends the release generated from commits since the previous tag and writes `content/changelog/overview/sections/01-changelog.mdx` (newest first);
3. builds the site, so the frozen version under `/r/<version>/` contains the page.

The updated `site/change-logs.txt` is published together with the site; the MDX file is generated and not committed.

Rebuilding the newest release replaces its existing entry instead of skipping it: `docs.yml` sets `CHANGELOG_REPLACE_LATEST=1` when the version being built is greater than or equal to the newest semver tag. Older tags stay append-only. The freeze step follows the same rule: an existing `site/r/<version>/` is replaced only for the newest release, while older version directories stay frozen. The replacement removes the directory from the working tree and copies the new build in; the previous build is still available in the gh-pages commit history.

Without `CHANGELOG_BASE` (local `dev`/`build`), the script rebuilds the whole history from semver tags starting at `0.1.1`. In CI, `docs.yml` passes `CHANGELOG_BASE`, `CHANGELOG_OUTPUT` and `CHANGELOG_CURRENT_VERSION`, and checks out with full history and tags (`fetch-depth: 0`).

## AI-oriented docs

`npm run build` emits, next to the site:

- `dist/llms.txt` - index with one link per page
- `dist/llms-full.txt` - every page in one file
- `dist/<page-url>.md` - each page as Markdown at its URL plus `.md`; demo sources are inlined as fenced `tsx` blocks

The Markdown comes from the same MDX sources through a `source` export the MDX pipeline adds, so the AI output never drifts from the rendered pages.

## Versioned docs

Every release tag freezes its own build under `/r/<version>/`. Older version directories are append-only and never rebuilt; the newest release can be rebuilt when its docs workflow is rerun. The site root holds no documentation of its own — only `versions.json`, the accumulated `change-logs.txt`, and a redirect to the newest frozen version. `versions.json` lists the released versions (paths relative to the site root) and drives the switcher in the header.

Releases are published by `.github/workflows/release.yml`: after the version tag is created, it dispatches `.github/workflows/docs.yml` with that tag. `docs.yml` can also be run manually on a `d-X.Y.Z` tag for testing; after a successful publish the tag is renamed to `d-X.Y.Z-YYYYMMDDHHMMSS` so it cannot be reused by accident. It builds the docs with `DOCS_BASE=/r/X.Y.Z/`, copies the output into the `gh-pages` branch under that path, and updates the manifest plus the root redirect.

Deployment prerequisites (one-time): the repository has a `gh-pages` branch and Pages is configured to serve it.

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | local dev server |
| `npm run build` | production build + AI docs |

Release publishing runs `scripts/versions-merge.mjs` from the workflow; local dev has no manifest, so the version switcher simply stays hidden.
