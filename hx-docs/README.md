# @hxbl/docs

> This project is written by AI.

The hx documentation site: a client-rendered React app (React 18, no SSR) built with Vite+ and MDX, styled after radix-ui.com. It documents `@hxbl/components`, `@hxbl/data` and `@hxbl/page` and is built from the same source tree as the libraries, using `@hxbl/components` itself for the UI (search dialog, buttons, theming).

## Content layout

One directory per page, grouped by language and mirroring the repository packages:

```
content/
  en/               English content (source of truth)
  fr/               French translations
  zh-CN/            Simplified Chinese translations
  lzh/              Literary Chinese (Chu) translations
  ja/ ko/ es/ pt/   Japanese, Korean, Spanish, Portuguese translations
  de/ ru/ it/ nl/   German, Russian, Italian, Dutch translations
  vi/ id/ th/ ar/   Vietnamese, Indonesian, Thai, Arabic translations
  ms/               Malay translations
  <lang>/<area>/<slug>/
    page.json       { "title": "HxButton" } - sidebar label and page title
    sections/
      01-xxx.mdx    ordered by filename; all sections render into one page
      02-yyy.mdx
    demos/
      name.tsx      imported by <Demo id="name"/> in any section
```

English pages live at `#/en/<area>/<slug>`, and any other language at `#/<code>/<area>/<slug>`. The app uses hash routing, so copied and saved URLs work on GitHub Pages without server-side rewrite rules. Old unprefixed paths redirect to `#/en`. A missing translation falls back to the English page and shows a notice, so a language can be added incrementally.

Section files are `.mdx`, so raw JSX works and any hx component can be embedded. Pages get one section per topic; the file name order is the render order. Demos live in the English tree only; translated pages reuse them.

To add a page: create `content/en/<area>/<slug>/page.json` and at least one section, then add the slug to the group list in `src/nav.ts`. Add the matching `content/<lang>/...` files for each translation.

To add a live example: drop a component into `demos/` (default export, no props) and reference it with `<Demo id="file-name"/>`. The demo renders in a card with a source toggle and copy button.

## Languages

`languages.json` is the registry used by the site and the build scripts. To add a language:

1. Add `{ "code", "label", "nativeLabel", "dir" }` to `languages.json`.
2. Add a `src/locales/<code>.ts` module exporting `locale` with the UI strings, nav labels and component defaults; add it to `src/locales/index.ts`.
3. Add the changelog labels in `scripts/changelog-locales/<code>.json`.
4. Create `content/<code>/` with the translated `page.json` and `sections/`. Demos are not duplicated.

The routing (`#/<lang>/<area>/<slug>`), language selector, per-language search index and per-language changelog are all driven by that registry.

When the site is opened without a language in the hash, it uses the language stored by the header selector first, then the browser's `navigator.languages` (matching `fr-FR` to `fr`; all `zh` variants currently resolve to `zh-CN`), then English. An explicit `#/en/...`, `#/fr/...` or `#/zh-CN/...` URL always wins.

Component and API identifiers stay in English (`HxTable`, props, `$model`). Page titles are localized: non-Chinese translations keep the English component names (`Button`, `Table`), while Simplified Chinese and Literary Chinese translate them (`按钮`, `表格`, `表`, ...).

`node scripts/check-translations.mjs` compares each translated tree against English and reports missing files or accidentally changed code blocks, demo ids, link targets and heading counts.

## Themes

The header theme menu is docs-only. `src/lib/theme.ts` declares the themes and maps each one to a built-in hx theme (`light` / `dark` / `fresh`) for the embedded components; `src/styles/site.css` holds the site-chrome tokens. The featured themes are Terminal, Ink and Vaporwave; the scene palettes are Hawaii, Bering Sea, Sahara, Mars and M78 Nebula. **Chu Lacquer is reserved for Literary Chinese (`lzh`)** and is filtered out of the theme menu for every other language. `data-docs-mode` on `<html>` selects the light/dark variants for Shiki, native selects and overlay backdrops.

Terminal, Ink and Vaporwave bundle their fonts so the look does not depend on the visitor's system fonts: VT323 for Terminal body/headings, Share Tech Mono for Terminal code, ZCOOL XiaoWei for the Ink Chinese face, Chakra Petch for Vaporwave body text and Orbitron for its headings; JetBrains Mono and Jost remain fallbacks. `src/assets/fonts/fusion-pixel.ttf` adds Simplified Chinese pixel glyphs to Terminal, and ZCOOL QingKe HuangYou adds the Chinese face for Vaporwave. Chu Lacquer uses the complete unmodified **Chongxi Seal** (崇羲篆體, CC BY-ND 3.0 TW) for all lzh text. Characters Chongxi does not cover in its cmap, plus Latin and punctuation, fall back to ZCOOL XiaoWei / the system stack. It is a stylised seal-script accent, not a historically exact Chu-script typeface. The license and source notes live in `public/fonts/`; the other themes still fall back to system CJK fonts.

## Changelog

The accumulated changelog lives in `change-logs.txt` at the root of the `gh-pages` branch (oldest release first). Each docs build:

1. checks out `gh-pages` into `site/`;
2. runs `scripts/build-changelog.mjs`, which appends the release generated from commits since the previous tag and writes one MDX page per language under `content/<lang>/changelog/overview/sections/01-changelog.mdx` (newest first, with localized headings and group labels);
3. builds the site, so the frozen version under `/r/<version>/` contains the page in every language.

The updated `site/change-logs.txt` is published together with the site; the MDX files are generated and not committed.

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

Releases are published by `.github/workflows/release.yml`: after the version tag is created, it dispatches `.github/workflows/docs.yml` with that tag. `docs.yml` can also be run manually on a `d-X.Y.Z` tag for testing; after a successful publish the tag is renamed to `d-X.Y.Z-YYYYMMDDHHMMSS` so it cannot be reused by accident. It builds the docs with `DOCS_BASE=/r/X.Y.Z/`, copies the output into the `gh-pages` branch under that path, and updates the manifest plus the root redirect. Pages are hash-routed, so a released URL looks like `/r/X.Y.Z/#/en/components/table`.

Deployment prerequisites (one-time): the repository has a `gh-pages` branch and Pages is configured to serve it.

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | local dev server |
| `npm run build` | production build + AI docs |

Release publishing runs `scripts/versions-merge.mjs` from the workflow; local dev has no manifest, so the version switcher simply stays hidden.
