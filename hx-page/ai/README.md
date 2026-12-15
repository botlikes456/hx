# Page vocabulary

This top-level directory is the AI-facing layer of `@hxbl/page`. It lives
outside `src` because it is not package runtime: the build turns it into one
static JSON asset, `dist/ai/vocabulary.json`, published as
`@hxbl/page/ai/vocabulary.json`.

## What lives here

| File                  | Purpose                                                                                                                                                                                                       |
|-----------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `types.ts`            | The contract of the whole tree: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`.                                                                        |
| `registry.ts`         | The spec registry: `registerNodeSpec` (called by the builders at load time) and `nodeSpecs` (read by the vocabulary), mirroring the runtime node registry.                                                    |
| `vocabulary.ts`       | Assembles `NODES` and the vocabulary, including the reading `guide`.                                                                                                                                          |
| `spec/`               | The shared spec content. `base.ts` holds the element bases and the shared type values. `common.ts` holds the stable shared field descriptions. `index.ts` re-exports both.                                    |
| `builder/std.ts`      | `composeFields`: assembles one node's field list from its field table, the shared props and the DOM groups.                                                                                                   |
| `components/<name>/`  | One directory per node. `fields.ts` is the node's field table; `builder.ts` assembles the `NodeSpec` — description, element reference, authoring — and registers it at load time; `index.ts` re-exports both. |
| `components/index.ts` | One namespace per node, in vocabulary (registration) order.                                                                                                                                                   |
| `write.ts`            | Writes `dist/ai/vocabulary.json` (called by the build).                                                                                                                                                       |
| `tsconfig.json`       | Type-checks this tree; it lives outside `src`.                                                                                                                                                                |
| `README.md`           | This file.                                                                                                                                                                                                    |

Everything specific to one component lives in its own directory: `fields.ts`
says what fields the node accepts (component-declared props, shared props,
defaults with their `configHx*` entry points), `builder.ts` says how the node
is presented and registers it. The vocabulary describes the **node**, not the
component props: a few fields live on the node only — `flex.direction`,
`grid.columns`, `button.text`, `label.text` and `input.type` are written by
the factories or constructors, never by hand in the page tree.

## Keeping it in sync

The field tables are hand-maintained files (reviewed like any code, authored
with AI assistance); there is no build-time generation. When a component prop
changes, update its `fields.ts` in the same change. `test/ai-spec.test.ts`
asserts each node's field list covers exactly its field table plus the shared
entries, and that `required` / `optional` stay mutually exclusive.

## Reading the manifest

`vocabulary.json` contains:

- `version` — package version.
- `description` — one-paragraph summary of the DSL.
- `guide` — how to read the file: tree rules, the three DOM groups and the
  tooltip, how
  `element` maps into `bases` and how `types` resolves field values.
- `example` — a complete, valid page expression.
- `nodes` — one entry per node type.
- `wrap_nodes` — the page-level wrappers (`page.*`): a wrapper call builds the
  same node as the plain factory and marks it as the page root; a node's
  `authoring.wraps` names the entry that applies to it.
- `types` — shared type names (`HxGap`, ...) with the values fields may use.
- `bases` — per rendered element: the pass-through attrs and event handlers its
  nodes accept.

The page root is simply the outermost `$hx-flex` or `$hx-grid` node; there is no
separate page node type.

Each node entry has:

- `type` — the node type name.
- `description` — what the node means.
- `element` — key into `bases` naming the rendered element.
- `fields` — the node's properties, each carrying exactly one of
  `required: true` or `optional: true`, plus `type`, optional `values`,
  optional `default` (the value used when the field is omitted; most defaults
  are reconfigurable, and `defaultConfig` names the `configHx*` function and
  settings key that override it — the same defaults are also reachable through
  `HxSettings.setup` or the fluent `HxSettings.<component>` calls, which
  dispatch to the same functions), and `description`.
- `authoring` — `factories` (constructor paths; page-level wrappers live in
  `wrap_nodes` and are referenced through `wraps`), `call` (call syntax),
  `examples` (the same node from a minimal call to a fully loaded one, in
  order), and `notes` explaining variant semantics when applicable.

## Why a static file

The vocabulary JSON is a plain asset. It survives tree-shaking, needs no runtime
import, and can be read directly from the published package:

```
@hxbl/page/ai/vocabulary.json
```
