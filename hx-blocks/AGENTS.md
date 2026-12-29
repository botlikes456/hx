# @hxbl/blocks AI Agent Guide

Before writing, reviewing or fixing code that uses `@hxbl/blocks`, read the AI
assets shipped with the package. Do not guess node names, fields, enum values
or exports: the AI assets are the single source of truth.

## Reading order

Read `@hxbl/blocks/ai/vocabulary.json` first, then `patterns.json`,
`reference.json`, `page-examples.json` and `api.json` as needed:

- `@hxbl/blocks/ai/vocabulary.json` — node types, fields, types, defaults,
  authoring factories and a complete example.
- `@hxbl/blocks/ai/patterns.json` — recipes for app shells and page headers
  (`kind`, `exampleFormat`, `when`, `how`, `nodes`, `example`).
- `@hxbl/blocks/ai/reference.json` — defaults, i18n keys, layout structure and
  model propagation.
- `@hxbl/blocks/ai/page-examples.json` — complete page DSL examples.
- `@hxbl/blocks/ai/api.json` — every public runtime export of `@hxbl/blocks`.

Installed, these files live at `node_modules/@hxbl/blocks/dist/ai/*.json`
(importable as `@hxbl/blocks/ai/vocabulary.json`, etc.); in this monorepo they
live at `hx-blocks/dist/ai/`. Run `vp run build:blocks` to regenerate them.

## Generating blocks

Generate nodes with `appHeader` and `pageHeader` from `@hxbl/blocks`, following
the `@hxbl/page` node conventions:

- `appHeader(options?)` creates `$hx-app-header`. It has no `$children`; put
  navigation or other content in `content`. `home` and `signout` entries render
  only when their callbacks are provided.
- `pageHeader(options)` creates `$hx-page-header`. `title` is required; the
  last `breadcrumb` entry becomes the current (non-clickable) page; `actions`
  accept `button()` nodes.
- Defaults: `sticky` is `true` and `zIndex` is `100`. Override per node or with
  `configHxAppHeader`.
- DOM groups `$attrs`, `$style`, `$events` and `$tooltip`, plus `$model` and
  `$field`, follow `@hxbl/page` rules.

Validate the tree with `validatePage` from `@hxbl/page` (or `renderRoot` /
`renderPage`) and fix every reported error.

## AI assets workflow

The source of the vocabulary lives in `hx-blocks/ai/spec.ts` and
`hx-blocks/ai/build.ts`; `hx-blocks/ai/write.ts` writes the JSON assets during
the build. After changing the vocabulary or runtime exports, run
`vp run build:blocks` to regenerate `dist/ai/*.json`, and run
`vp run --filter @hxbl/blocks test` to verify the assets.
