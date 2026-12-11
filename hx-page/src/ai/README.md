# Page vocabulary

This directory is the AI-facing aggregation layer for `@hxbl/page`.

## What lives here

| File | Purpose |
| --- | --- |
| `index.ts` | Collects every `model/components/<name>/ai.ts` spec into `NODES` and `PAGE_VOCABULARY`. |
| `README.md` | This file. |

The static `vocabulary.json` is generated at build time from `PAGE_VOCABULARY`
and written to `dist/ai/vocabulary.json`.

## Reading the manifest

`vocabulary.json` contains:

- `version` — manifest version.
- `description` — one-paragraph summary of the DSL.
- `example` — a complete, valid page expression.
- `nodes` — one entry per node type.

The page root is simply the outermost `$hx-flex` or `$hx-grid` node; there is no
separate page node type.

Each node entry has:

- `type` — the node type name.
- `description` — what the node means.
- `fields` — the node's properties, each with `name`, `required`, `type`,
  optional `values`, and `description`.

`NODES` in the runtime API is the same list. A separate `NODE_TYPES` export is
unnecessary: it would only be `NODES.map((node) => node.type)`.

## Why a static file

The generated JSON is a plain asset. It survives tree-shaking, needs no runtime
import, and can be read directly from the published package:

```
@hxbl/page/ai/vocabulary.json
```
