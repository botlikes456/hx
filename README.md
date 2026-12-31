# HX

[![npm @hxbl/components](https://img.shields.io/npm/v/@hxbl/components.svg?label=components)](https://www.npmjs.com/package/@hxbl/components)
[![npm @hxbl/data](https://img.shields.io/npm/v/@hxbl/data.svg?label=data)](https://www.npmjs.com/package/@hxbl/data)
[![npm @hxbl/page](https://img.shields.io/npm/v/@hxbl/page.svg?label=page)](https://www.npmjs.com/package/@hxbl/page)
[![npm @hxbl/tree](https://img.shields.io/npm/v/@hxbl/tree.svg?label=tree)](https://www.npmjs.com/package/@hxbl/tree)
[![site](https://img.shields.io/badge/site-live-brightgreen)](https://hxbl.vercel.app/)
[![docs](https://img.shields.io/badge/docs-online-blue)](https://botlikes456.github.io/hx/)
[![Storybook](https://img.shields.io/badge/Storybook-live-orange)](https://hxbl-storybook.vercel.app/)
[![license](https://img.shields.io/badge/license-MIT%20%2B%20commercial%20registration-lightgrey)](./LICENSE)

Lightweight, design-system driven React component library for enterprise applications, together with the reactive data layer it is built on.

## Packages

| Package | Description |
|---|---|
| [@hxbl/data](./hx-data) | Proxy-based reactive data model with path-addressed change events and no runtime dependencies |
| [@hxbl/components](./hx-components) | React component library: form controls, layout, overlays, table, tabs, upload, and a multi-calendar date-time picker |
| [@hxbl/page](./hx-page) | Readable, tree-shaped page DSL for building HX pages from plain data |
| [@hxbl/tree](./hx-tree) | Enterprise tree component and page DSL node: expand/collapse, checkboxes, lazy loading, search, keyboard navigation |

## For AI agents

Each package ships an `AGENTS.md` with package-specific rules:

- `hx-page/AGENTS.md` and the machine-readable AI assets under
  `hx-page/dist/ai/` (`bootstrap.md`, `nodes/index.json`, `patterns/index.json`,
  `api/index.json`, `reference.json`, `page-examples.json`, `schema.json`).
  Read `bootstrap.md` first; run `npx hx-page-ai --help` for the CLI.
- `hx-data/AGENTS.md` for the reactive model and path API.
- `hx-components/AGENTS.md` for the React component library.
- `hx-tree/AGENTS.md` for the tree component (`@hxbl/tree`) and its `$hx-tree` page node (`@hxbl/tree/page`).

Build the AI assets in this monorepo with `vp run build:page`; strict
unknown-field validation is enabled outside production and the `[hx-page]`
guidance log points agents back to the assets.

## Requirements

- Node 22.18 or later, pnpm 11.5
- React 18.3 or later for consumers of `@hxbl/components`

## Development

```bash
vp install
vp run build:all
vp run test:all
vp run storybook:components
vp run dev:site
vp run docs
```

## Documentation

The documentation lives in `hx-docs/content/` (one directory per page, MDX sections
plus live demos) and is built as a static site by the `hx-docs` sub-project.

- Site: <https://hxbl.vercel.app/>
- Documentation: <https://botlikes456.github.io/hx/>
- Storybook: <https://hxbl-storybook.vercel.app/>

## License

Non-commercial use is licensed under MIT terms. Commercial use requires free
registration and certification. Each commercial project must be registered
separately. See [LICENSE](./LICENSE).

To register, either:

- **WeChat (faster)**: search for the account `bradwoo8621` and put
  "request for HXBL" in the friend request.
- **GitHub issue**: open an issue at
  <https://github.com/botlikes456/hx/issues>. Issues are checked from time to
  time, so the WeChat route is usually quicker.

Commercial licensing contact: [bradwoo8621](https://github.com/bradwoo8621).
