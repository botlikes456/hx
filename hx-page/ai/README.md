# Page vocabulary

This top-level directory is the AI-facing layer of `@hxbl/page`. It lives
outside `src` because it is not package runtime: the build turns it into one
static JSON asset, `dist/ai/vocabulary.json`, published as
`@hxbl/page/ai/vocabulary.json`.

This README is a short map of the directory and its authoring conventions. All
AI-facing reference material itself lives in the generated JSON; this file is
not copied into `dist`.

## What lives here

| File | Purpose |
|------|---------|
| `types.ts` | The contract of the whole tree: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`, `ReferenceTopic`, `ReferenceEntry`, `NodeCatalogEntry`, `SkillMaterializationGuide`, `CompositionEntry`. |
| `field.ts` | Small helpers for writing optional and required field-table entries. |
| `registry.ts` | The spec registry: `registerNodeSpec` (called by builders at load time) and `nodeSpecs`, mirroring the runtime node registry. |
| `vocabulary.ts` | Assembles `NODES`, the vocabulary, the reading `guide`, the native capability `patterns`, and imports the structured `catalog`, `composition`, `reference`, `page_examples` and `skill_materialization` data. |
| `reference.ts` | Structured reference data: the node catalog, composition-only exports, reference topics (tokens, containers, components, data-model, styling, i18n, styling hooks, field semantics, native capabilities, runtime, type-shapes, host-apis, skills, manifest) and skill-materialization guidance. |
| `page-examples.ts` | Four complete page examples pairing a design JSON artifact with the resulting validated page DSL (list, detail/edit, form, dashboard). |
| `spec/base.ts` | Element bases (pass-through attributes and DOM events) and shared type values (`HxColor`, `HxGap`, ...). |
| `spec/common.ts` | Stable descriptions of shared Hx fields (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, size/spacing/cell props), the three DOM groups, the tooltip and the with-check/with-label fields. |
| `spec/groups.ts` | Shared common-field name groups so every node declares the exact shared block its component accepts. |
| `builder/std.ts` | `composeFields` assembles a node's field list from its field table, shared props, DOM groups, tooltip and node extras; `markRequired` promotes constructor-mandatory fields. |
| `components/<name>/` | One directory per node. `fields.ts` is the node's field table; `builder.ts` assembles and registers its `NodeSpec`; `index.ts` re-exports both. |
| `components/index.ts` | One namespace per node, in vocabulary registration order. |
| `write.ts` | Writes `dist/ai/vocabulary.json` (called by the build). Only the JSON asset is published under `dist/ai/`. |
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

`dist/ai/vocabulary.json` contains:

- `version`, `description`, `guide`, `example`, `nodes`, `wrap_nodes`, `types`,
  `bases` — the node/field schema and how to read it.
- `patterns` — scenario-oriented recipes and workflow guidance. Each entry
  has `name`, `tags`, `related`, `kind` (`page-dsl`, `runtime` or `workflow`),
  `exampleFormat` (`dsl`, `typescript` or `questions`), `when`, `how`, `nodes`
  and `example`. `tags` are short retrieval keywords and `related` lists
  related pattern names. `guide` ends with a generated pattern index
  (`name [kind]: when`) built from this array. Patterns are task-shaped
  ("when you need X, combine nodes like this") and carry the actionable checks
  that are easy to miss, including
  audience calibration, requirements Q&A, design JSON, page layout/states/
  accessibility, page-level initialization (`PageInitOptions`: `authorize`,
  `params`, `model`, `ReadyPage`, `ErrorPage`), runtime validation and render
  configuration (`validatePage(...).result()`, `renderRoot`/`renderPage`,
  `configHxPageValidation`/`configHxPageAiGuidance`), form submit validation
  dispatch (`context.checks.check`), `HxContext` event-handler APIs,
  format-input pattern kits, date-time calendar providers, escape-hatch
  selection (`hxc`/`rc`), custom node registration, page source organization
  (`static-page-files-and-separated-functions`), page testing and
  invalid-tree debugging, visual verification, i18n/language switching and
  theme/custom-skin switching.
- `catalog`, `composition` — the node/component inventory and composition-only
  exports.
- `reference` — topic-oriented lookup material grouped by domain (`tokens`,
  `containers`, `components`, `data-model`, `styling`, `styling-hooks`,
  `field-semantics`, `native-capabilities`, `runtime`, `type-shapes`,
  `host-apis`, `skills`, `manifest`).
  Entries hold
  exact metrics, rules and exceptions; the `skills` topic holds the condensed
  rules that back the pattern names.
- `page_examples` — complete page examples pairing `design` (the structured
  design JSON artifact) with `dsl` (the validated page expression), covering
  list, detail/edit, create form and dashboard pages.
- `skill_materialization` — advice and steps for materializing patterns and
  reference entries into host-project skills.

In short: `nodes` defines the grammar; `reference` is the reference manual;
`patterns` is the cookbook of scenarios; `skill_materialization` explains how
an AI assistant using the package should turn these into local skills.

## Keeping it in sync

The field tables are hand-maintained files reviewed like any code (authored with
AI assistance); there is no build-time generation. When a component prop changes,
update its `fields.ts` in the same change. `test/ai-spec.test.ts` asserts each
node's fields match its field table plus the shared/DOM/wrapper fields exactly,
that required/optional stay mutually exclusive, that every element base exists,
and that every usage pattern is well-formed (including non-empty `tags` and
existing `related` pattern names). `hx-docs/scripts/check-ai-patterns.mjs` runs
during the docs build and verifies that every pattern name from `PATTERNS`
appears in the Recommended Patterns table of every localized ai-vocabulary
page. `test/acceptance.test.ts` asserts
that every node has constructor/render fixtures, that every field rejects an
invalid value with a field-named error and that shared visual/reactive props
render their data attributes.

Adding or changing a page node touches several places at once:

1. Runtime: `src/model/components/<name>/{types,node,render,validate}.ts` with
   registration in `node.ts`, export from `src/model/components/index.ts`, and
   add the node type to `PredefinedPageContentNode` in `src/model/types.ts`.
2. AI vocabulary: `ai/components/<name>/{fields.ts,builder.ts,index.ts}`, export
   from `ai/components/index.ts`, plus any patterns/reference entries in
   `ai/vocabulary.ts` and `ai/reference.ts`.
3. Tests: update `test/ai-spec.test.ts` (`NODE_FIELD_TABLES` and the shared-field
   sets), `test/acceptance-fixtures.ts` (`FIXTURES`) and `test/stories.test.ts`
   (`storyModules`) when a story module is added.
4. Docs: update all localized `hx-docs/content/{all languages}/page/` sections
   and the package README / AGENTS quick reference, then run
   `vp run build:page` to regenerate `dist/ai/vocabulary.json`,
   `vp run test:page`, and `node hx-docs/scripts/check-ai-patterns.mjs`.


## Acceptance standard

The vocabulary is accepted only when an AI can complete all four goals below
from this JSON alone — without reading the hx-docs site, the component/page
sources or any other file. Use these as the review checklist for every change:

1. **Correct use of HX components and the page DSL**
   - `nodes[].fields` lists every accepted prop/variant with exact defaults,
     `defaultConfig`, reactive forms and valid values; `authoring` gives the
     real factories, call signature and ordered examples; `types`/`bases`
     cover every referenced literal union and DOM element.
   - `type-shapes` defines every object/function/callback structure referenced
     by a field type name (table cells/criteria, options, upload, pagination,
     checks, dates, format patterns, design JSON), matching runtime behavior
     rather than only TypeScript declarations.
   - The guide states constructor conventions, content-value rules, model
     propagation, overlay templates, validation/runtime behavior and that the
     JSON is self-contained.
2. **Native standards and capabilities are discoverable**
   - Capabilities exposed by `@hxbl/components`/`@hxbl/data`/`@hxbl/page` are
     listed in `reference` topics or `patterns`: HxRoot/providers, HxSettings
     and `configHx*`, exported hooks/utilities, component HOCs/raw components,
     calendar provider plugins, format codes, table selection contexts,
     user-settable data-hx-* hooks and ERO semantics — including features the
     package itself does not use internally but leaves for consumers.
3. **Styling and layout cannot go wrong, and can be extended via presets**
   - Document token scales (padding/margin, axis-specific gapX/gapY, typography,
     radius, width/height), prop -> data attribute -> slot resolution order,
     `paddingY`/`marginY` shadowing, grid column counts/default spans/row-column
     placement ranges (1..16), auto rows, overflow/min-width pitfalls and
     nested grid rules.
   - Document extension mechanisms: token props first, `$style`/CSS slot
     variables (`--hx-*-this`, `--hx-*-this-default`), leaf-token overrides,
     numeric margin data attributes (-10..10px), user-settable layout data-*
     attributes and when to prefer each.
4. **The workflow covers specs and chat requests**
   - `patterns` includes an end-to-end workflow
     (`spec-or-chat-to-page-delivery-workflow`) from audience calibration and
     scoped Q&A with defaults through design JSON, implementation patterns,
     validation and visual verification to delivery with assumptions and
     unverified items explicitly stated.
   - `patterns` entries carry `tags` and valid `related` names, `guide` ends
     with the generated pattern index, and page source organization is covered
     by `static-page-files-and-separated-functions`.
   - `page_examples` stay complete and validated; patterns remain task-shaped
     with parseable examples and a condensed `skills` reference entry.

`test/ai-spec.test.ts` enforces the machine-checkable subset (required topics,
required patterns, self-contained guide and parseable examples). Content
accuracy and completeness still require review against these four criteria
whenever component props, runtime behavior or docs change.

## Why a static file

The vocabulary JSON is a plain asset. It survives tree-shaking, needs no runtime
import, and can be read directly from the published package:

```
@hxbl/page/ai/vocabulary.json
```
