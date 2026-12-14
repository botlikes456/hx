# Page vocabulary

This top-level directory is the AI-facing layer of `@hxbl/page`. It lives
outside `src` because it is not package runtime: the build turns it into one
static JSON asset, `dist/ai/vocabulary.json`, published as
`@hxbl/page/ai/vocabulary.json`.

## What lives here

| File | Purpose |
| --- | --- |
| `types.ts` | The contract of the whole tree: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `GeneratedField`, `GeneratedNodeFields`, `GeneratedElementBase`, `GeneratedTypes`. |
| `spec/` | The spec content. `flex.ts` / `grid.ts` / `button.ts` / `bases.ts` / `types.ts` are generated at build time (do not edit by hand); `common.ts` holds the stable shared field descriptions, maintained by hand. |
| `builder/` | Organizes the spec content into `NodeSpec` entries: `std.ts` (composition) and one file per node with description, element reference and authoring semantics. |
| `vocabulary.ts` | Assembles `NODES` and the vocabulary, including the reading `guide`. |
| `write.ts` | Writes `dist/ai/vocabulary.json` (called by the build). |
| `generate-fields.ts` | Derives the spec content from the component prop types (called by the build). |
| `tsconfig.json` | Type-checks this tree; it lives outside `src`. |
| `README.md` | This file. |

`spec/` holds what the vocabulary says, `builder/` holds how it is organized
plus the per-node description. `generate-fields.ts` derives the
component-declared fields from the `HxExt*Props` interfaces (type text, JSDoc
descriptions, per-node corrections such as button's required `text`) and lists
which shared props each node inherits. Every build refreshes the generated
files, so a prop change without a regeneration shows up as a git diff.
`test/ai-spec.test.ts` asserts each node's field list covers exactly its
generated fields plus the shared entries.

## Reading the manifest

`vocabulary.json` contains:

- `version` — package version.
- `description` — one-paragraph summary of the DSL.
- `guide` — how to read the file: tree rules, the four DOM groups, how
  `element` maps into `bases` and how `types` resolves field values.
- `example` — a complete, valid page expression.
- `nodes` — one entry per node type.
- `types` — shared type names (`HxGap`, ...) with the values fields may use.
- `bases` — per rendered element: the pass-through attrs and event handlers its
  nodes accept.

The page root is simply the outermost `$hx-flex` or `$hx-grid` node; there is no
separate page node type.

Each node entry has:

- `type` — the node type name.
- `description` — what the node means.
- `element` — key into `bases` naming the rendered element.
- `fields` — the node's properties, each with `name`, `required`, `type`,
  optional `values`, and `description`.
- `authoring` — `factories` (constructor paths) and `call` (call syntax);
  `notes` explains variant semantics when applicable.

## Why a static file

The generated JSON is a plain asset. It survives tree-shaking, needs no runtime
import, and can be read directly from the published package:

```
@hxbl/page/ai/vocabulary.json
```
