# Page vocabulary

This top-level directory is the AI-facing layer of `@hxbl/page`. It lives
outside `src` because it is not package runtime: the build writes it to static
assets under `dist/ai/`, published as:

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json + patterns/index.json + patterns/<name>.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json + api/index.json + api/<package>.json
@hxbl/page/ai/nodes/index.json + nodes/<name>.json
@hxbl/page/ai/schema.json
```

The `hx-page-ai` CLI (`ai/cli.mjs`) reads these assets on demand (`node`,
`pattern`, `api`, `rules`, `schema`, `validate`, `init`, `skills`).

This README is a short map of the directory and its authoring conventions. All
AI-facing reference material itself lives in the generated JSON, Markdown and
schema assets; this file is not copied into `dist`.

## What lives here

| File | Purpose |
|------|---------|
| `types.ts` | The contract of the AI layer: node/field specs, rules, split-asset types, patterns, reference topics, page examples and API catalog entries (`VocabularyNode`, `VocabularyNodeField`, `SharedFieldSpec`, `AiRule`, `ResolvedNodeAsset`, `NodeIndexAsset`, `ApiIndexAsset`, `PatternIndexAsset`, ...). |
| `rules.ts` | Single source of the stable-id MUST/SHOULD rules, rendered into `bootstrap.md`, `vocabulary.json` `rules` and package docs. |
| `bootstrap.ts` | Builds the compact `bootstrap.md` instruction file (rules, output modes, workflow, CLI). |
| `cli.mjs` | `hx-page-ai` CLI: read nodes/patterns/api, print rules/schema, validate JSON page trees, init project instructions, materialize per-pattern skills. |
| `field.ts` | Small helpers for writing optional and required field-table entries. |
| `registry.ts` | The spec registry: `registerNodeSpec` (called by builders at load time) and `nodeSpecs`, mirroring the runtime node registry. |
| `vocabulary.ts` | Builds the split assets: `buildVocabulary`, `buildPatterns`, `buildReference`, `buildPageExamples`, `buildApi`, `buildNodeAssets`, `buildPatternAssets`, `buildApiIndexAssets`, `buildJsonSchema`, `buildAiAssets` and `resolveNodeFields`. It deduplicates shared field definitions for `vocabulary.json` and resolves them for per-node files. |
| `api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page`, grouped by package and usage scenario. |
| `reference.ts` | Structured reference topics (tokens, containers, components, data model, styling, i18n, styling hooks, field semantics, native capabilities, type shapes), node catalog, composition and skill-materialization data. |
| `page-examples.ts` | Four complete page examples pairing a design JSON artifact with the resulting validated page DSL (list, detail/edit, form, dashboard). |
| `spec/base.ts` | Element bases (pass-through attributes and DOM events) and shared type values (`HxColor`, `HxGap`, ...). |
| `spec/common.ts` | Stable descriptions of shared Hx fields (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, size/spacing/cell props), the three DOM groups, the tooltip and the with-check/with-label fields. |
| `spec/groups.ts` | Shared common-field name groups so every node declares the exact shared block its component accepts. |
| `builder/std.ts` | `composeFields` assembles a node's field list from its field table, shared props, DOM groups, tooltip and node extras; `markRequired` promotes constructor-mandatory fields. |
| `components/<name>/` | One directory per node. `fields.ts` is the node's field table; `builder.ts` assembles and registers its `NodeSpec`; `index.ts` re-exports both. |
| `components/index.ts` | One namespace per node, in vocabulary registration order. |
| `write.ts` | Writes all assets (combined JSON, bootstrap, schema, nodes/, patterns/, api/) to `dist/ai/` (called by the build). |
| `tsconfig.json` | Type-checks this tree; it lives outside `src`. |
| `README.md` | This file; not published in `dist`. |

Everything specific to one component lives in its own directory: `fields.ts`
declares the fields the node accepts (component props, shared props, defaults
and `configHx*` entry points), while `builder.ts` documents and registers the
node. The vocabulary describes the **node**, not just the component props: a
few fields are written by constructors/factories (`flex.direction`,
`grid.columns`, `button.text`, `label.text`, `input.type`, `basic.tag`,
`icon.name`, `buttonBar.compact`, `alert.variant` and `toast.variant`).

## Vocabulary sections

Every JSON asset carries `version`, `description` and `how_to_use`, and content
is never duplicated between assets.

- `vocabulary.json` — `how_to_use`, `guide`, `example`, `nodes`, `shared_fields`,
  `field_types`, `wrap_nodes`, `types`, `bases`, `catalog`, `composition`,
  `files` (pointers/counts/instructions for the other four assets) and
  `skill_materialization`. Node `fields` entries are merged over
  `shared_fields[entry.ref ?? entry.name]`; entries with their own `type` and
  `description` are standalone and `ref` selects a secondary shared catalog key
  (it is not a node field). Repeated complex field type expressions live once in
  `field_types` and are referenced by name from `field.type`.
- `patterns.json` — scenario and workflow recipes with `name`, `tags`,
  `related`, `kind` (`page-dsl`, `runtime`, `workflow`), `exampleFormat`
  (`dsl`, `typescript`, `questions`), `when`, `how`, `nodes` and `example`.
  `related` is symmetric; `tags` are unique per pattern. No pattern index is
  stored because it would duplicate the patterns array.
- `reference.json` — structured lookup topics (`tokens`, `containers`,
  `components`, `data-model`, `styling`, `i18n`, `styling-hooks`,
  `field-semantics`, `native-capabilities`, `type-shapes`) with exact metrics,
  rules and examples.
- `page-examples.json` — four complete `design` + `dsl` pairs (list,
  detail/edit, create form, dashboard).
- `api.json` — every public runtime export of `@hxbl/data`, `@hxbl/components`
  and `@hxbl/page` placed exactly once in a package group with `summary`,
  `when`, `rules`, `examples` and entry `name`/`kind`/optional JSDoc summary.

In short: `vocabulary.json` defines the grammar; `reference.json` is the
reference manual; `patterns.json` is the cookbook of scenarios;
`page-examples.json` shows complete designs; `api.json` covers all exported
runtime values of the three packages; `skill_materialization` explains how an AI
assistant turns patterns and reference rules into local skills.

## Keeping it in sync

The field tables are hand-maintained files reviewed like any code (authored with
AI assistance); there is no build-time generation for field descriptions. When a
component prop changes, update its `fields.ts` in the same change.
`test/ai-spec.test.ts` asserts each node's fields match its field table plus the
shared/DOM/wrapper fields exactly, that required/optional stay mutually
exclusive, that every element base exists, that shared fields/type aliases
resolve back to the full definitions, that patterns are well-formed (unique
tags, symmetric valid `related` links, parseable examples), that every asset is
self-describing, and that no long content is duplicated across the JSON assets.
`test/ai-api.test.ts` asserts that `api.json` lists every `Object.keys` runtime
export of `@hxbl/data`, `@hxbl/components` and `@hxbl/page` exactly once and
that every group has a scenario, rules and examples.
`hx-docs/scripts/check-ai-patterns.mjs` runs during the docs build and verifies
that every pattern name from `PATTERNS` appears in the Recommended Patterns
table of every localized ai-vocabulary page.
`test/acceptance.test.ts` asserts that every node has constructor/render
fixtures, that every field rejects an invalid value with a field-named error and
that shared visual/reactive props render their data attributes.

Adding or changing a page node touches several places at once:

1. Runtime: `src/model/components/<name>/{types,node,render,validate}.ts` with
   registration in `node.ts`, export from `src/model/components/index.ts`, and
   add the node type to `PredefinedPageContentNode` in `src/model/types.ts`.
2. AI vocabulary: `ai/components/<name>/{fields.ts,builder.ts,index.ts}`, export
   from `ai/components/index.ts`, plus any patterns/reference entries in
   `ai/vocabulary.ts` and `ai/reference.ts`; when adding a public export to any
   of the three packages, add it to the matching group in `ai/api.ts`.
3. Tests: update `test/ai-spec.test.ts` (`NODE_FIELD_TABLES` and the shared-field
   sets), `test/acceptance-fixtures.ts` (`FIXTURES`) and `test/stories.test.ts`
   (`storyModules`) when a story module is added.
4. Docs: update all localized `hx-docs/content/{all languages}/page/` sections
   and the package README / AGENTS quick reference, then run
   `vp run build:page` to regenerate `dist/ai/*.json`, `vp run test:page`, and
   `node hx-docs/scripts/check-ai-patterns.mjs`.

## Acceptance standard

The AI assets are accepted only when all three requirements hold without reading
the hx-docs site, package source or any other file:

1. **Readable and actionable on their own.** An AI can read `bootstrap.md`
   first, then any `nodes/<name>.json` (fully resolved fields), pattern,
   reference, example or API slice on its own, understand its shape from
   `version`/`description`/`how_to_use` and act on it to build, validate, test
   or extend HX pages. Strict unknown-field validation is on outside production
   and `hx-page-ai validate <file.json>` validates JSON trees.
2. **Complete, correct runtime API coverage.** Every public runtime export
   (function, class, hook, component, constructor or constant) of `@hxbl/data`,
   `@hxbl/components` and `@hxbl/page` appears in `api.json` under the package
   and scenario group whose `when`, `rules` and `examples` explain when and how
   to use it in appropriate contexts. In page trees, node constructors and
   fields are documented in `vocabulary.json`; React/host APIs in
   `@hxbl/components` and model/path APIs in `@hxbl/data` are documented in
   `api.json`.
3. **No duplicated content in any JSON.** Shared field definitions live once in
   `vocabulary.json` `shared_fields`; repeated field type expressions live once
   in `field_types`; patterns, reference topics, page examples and package APIs
   live only in their own split asset; reference topics do not restate pattern
   recipes; no long string content is repeated across the generated assets.

`test/ai-spec.test.ts`, `test/ai-api.test.ts`, `test/ai-assets.test.ts`,
`test/ai-strict-validation.test.ts` and `test/ai-pattern-examples.test.ts`
enforce the machine-checkable subset (self-description and `how_to_use`,
field/shared-field/type alias resolution, resolved node assets, duplicate-content
scan, pattern metadata, runtime validation of every page-dsl pattern example and
every page example, one-to-one runtime export coverage for all three packages,
strict unknown-field errors and version freshness of `dist/ai`). Content
accuracy and completeness still require review against these three criteria
whenever component props, runtime behavior or docs change.

## Why static JSON files

The assets are plain JSON. They survive tree-shaking, need no runtime import,
and can be read individually from the published package, which also lets an AI
load only the file relevant to its task instead of a single large combined
manifest.
