# @hxbl/page AI Agent Guide

Before writing, reviewing or fixing code that uses `@hxbl/page`, read the
compact bootstrap shipped with this package:

- **Always read `@hxbl/page/ai/bootstrap.md`** — the MUST/SHOULD rules (with
  stable ids, wrong/right examples), both output modes, workflow and CLI.
  Installed at `node_modules/@hxbl/page/dist/ai/bootstrap.md`; in the hx
  monorepo at `hx-page/dist/ai/bootstrap.md` (run `vp run build:page` if missing).
- Then load only what the task needs:
  - `@hxbl/page/ai/nodes/index.json` → `nodes/<name>.json` — resolved node
    fields, types, defaults, bases and authoring. No `shared_fields` join needed.
  - `@hxbl/page/ai/patterns/index.json` → `patterns/<name>.json` — scenario,
    runtime and workflow recipes (`kind`, `exampleFormat`, `when`, `how`,
    `nodes`, `example`, `related`).
  - `@hxbl/page/ai/reference.json` — exact metrics, data-model, styling, i18n,
    field-semantics, native-capabilities and type-shape rules.
  - `@hxbl/page/ai/page-examples.json` — four complete design JSON → DSL pages.
  - `@hxbl/page/ai/api/index.json` → `api/<package>.json` — every public runtime
    export of `@hxbl/data`, `@hxbl/components` and `@hxbl/page` (`api.json` is
    the combined form).
  - `@hxbl/page/ai/schema.json` — JSON Schema for plain JSON page trees.
  - `@hxbl/page/ai/vocabulary.json` — combined grammar (`guide`, `rules`,
    `nodes`, `shared_fields`, `field_types`, `types`, `bases`, `files`).

Do not guess node names, fields, enum values or exports. The AI assets are the
single source of truth; the package README is only a quick reference.

## CLI

The package ships `hx-page-ai` (also runnable as `npx hx-page-ai`):

```bash
hx-page-ai node $hx-table          # resolved node asset
hx-page-ai pattern --tag table     # search patterns/index.json
hx-page-ai pattern data-table-with-criteria
hx-page-ai api HxSettings          # export lookup + group
hx-page-ai rules                   # rule ids, MUST/SHOULD
hx-page-ai schema                  # JSON Schema
hx-page-ai validate page.json      # strict validation of a JSON page tree
hx-page-ai init                    # install HX_PAGE_AI.md + schema + AGENTS.md block
hx-page-ai skills                  # materialize per-pattern skills
```

## Output modes

- **TypeScript factory DSL** — default whenever events, validation, monitors,
  options loaders or React content are needed. Use `authoring.factories` and
  `authoring.call` from the node asset.
- **Plain JSON node tree** — only for data-only trees: `$nodeType` and
  `$children`, never `type`/`children`. Functions/events/monitors/React
  elements cannot be represented; validate with `hx-page-ai validate <file>`
  or `schema.json`.

## Workflow for real pages

1. `audience-and-background-calibration` — confirm the user's role and technical
   background; use plain language and examples for non-technical users.
2. `design-discovery-qa` — ask 3-5 questions at a time with concrete defaults.
3. `spec-to-design-json-first` — write the structured design object first, then
   derive the ERO model and page tree from it.
4. Build with `enterprise-page-shell-and-breadcrumbs`,
   `enterprise-layout-columns-and-panels`, `sticky-bottom-action-bar` and the
   relevant component patterns.
5. Cover loading/empty/error/no-permission states, narrow hosts, accessibility,
   destructive confirmations, i18n/language switching and theme/custom skins.
6. Validate with `validatePage(tree).result()` or `hx-page-ai validate`; fix
   every `Path=..., Message=...` error from the root down.
7. Run `visual-verification-loop`: render in Storybook or a browser, inspect the
   real UI and exercise interactions before declaring the page finished.

## Validation and strict mode

`validatePage(tree)` returns a collector; call `.result()` for
`{valid, errors: [{path, message}]}`. `renderPage`/`renderRoot` validate first
and return a `<pre>` element listing every problem when invalid.

- Validation, **strict unknown-field checking** and the `[hx-page]` AI guidance
  message are enabled outside production and disabled/skipped in production
  (`NODE_ENV=production`, `import.meta.env.PROD`, `MODE=production`).
- Override with `configHxPageValidation({enabled, strict})` and
  `configHxPageAiGuidance({enabled})`; `undefined` restores the default.
- Strict mode reports `Property[<field>] is not a valid field of <nodeType>` with
  the valid field list and a `Did you mean "..."?` suggestion. Disable it with
  `configHxPageValidation({strict: false})` when forwarding custom props.
- Validation runs before `PageInitOptions`, so pages whose descendants bind
  `$field` need a placeholder root `$model` (for example `ERO.reactive({})`) or
  disabled validation.

## Must-know pitfalls (full text and examples in bootstrap/rules)

- A page root is `$hx-flex` or `$hx-grid` (`page.flex.*` / `page.grid.*`); plain
  JSON uses `$nodeType`/`$children` (never `type`/`children`).
- Constructors take options first and children last; content-first factories
  (`button`, `label`, `badge`, `checkbox`, `radio`, `basic`, `icon`,
  `input.number`, `hxc`, `rc`) follow field order.
- Most text props render through a component-owned `HxLabel`: pass plain strings
  or `~i18n` keys, not `label(...)`. Use `label(...)` for direct layout children,
  `$field` bindings and direct content slots (`table.columns[].content`,
  `buttons.custom`, etc.).
- `gridColumnSpan` and grid placement apply only to direct `HxGrid` children
  (grid, panel body grid, tab body grid), 1-based 1..16; set explicit spans
  (usually 12 full-width). `basic()` needs a `box` wrapper inside a grid.
- `paddingY` is shadowed on flex/grid/box/actions: use `paddingT` + `paddingB`.
  Spacing props accept tokens only; exact values use `$style` slots
  (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`); numeric
  margins -10..10px use `$attrs` `data-hx-margin-t/r/b/l`.
- `$model` propagates through flex/grid/box/panel/tabs/basic; `hxc` and `rc` do
  not propagate. `$field` is required on form controls.
- For model-driven `$visible`/`$disabled`/`$readonly` use monitor objects
  `{on, handle, default}` or `$change` returning `'repaint'`; plain functions
  are not subscribed.
- `renderPrepare(model, data, context)` receives the bound model object (parent
  containing the row array), not the rows array; return all filtered/sorted rows
  and mutate `data.pagination` totals. Table cells receive the row as `$model`;
  table header/sort/filter title nodes do not inherit the table model.
- Overlay templates register by unique `id` (named handles fix the id to the
  method name); show with `context.overlay.show(id, model)`, hide with
  `context.overlay.hide(instanceHandle)` or `findClosestHxOverlayInstance`
  inside overlay content. Use `alert.question` for confirmations.
- Trigger form validation with `context.checks.check(callback, {scopes})`; set
  `alwaysKeepMessageDOM: true`. Date/time model values must match `valueFormat`
  (picker defaults to `datetimeValueFormat`, so pass explicit formats for date
  or time fields; `@d:hns` degrades to `HxFormatInput`).
- `optionsDependsOn` reloads dynamic options; `onOptionsChange` defaults to
  `'clear'` and clears the bound value on a dependent reload.
- Never pass library-managed `data-hx-*` attributes through `$attrs`; use custom
  `data-*` attributes for selectors/styling hooks and refer to `bases[element]`
  for available attrs/events.
- Install HX language packs before rendering; `~` strings are translation keys
  and model-bound translated values need `valueUseI18N: true`.
- Theme switching uses `HxThemeContext`; custom themes are CSS token blocks on
  `div[data-hx-root][data-hx-theme="code"]` and
  `div[data-hx-portal-root][data-hx-theme="code"]`.
- Prefer semantic constructors; use `hxc` for HX components without one and
  `rc` only for standard React components or native tags.
- Register custom nodes with `HxPageRuntime.register(type, render, validate)`.
- Keep page files static: layout DSL and helpers at module scope, arrow
  functions, split non-trivial pages into `layout.ts`, `functions.ts`,
  `remote.ts`; aggregate function collections as classes with static arrow
  members. Also import `@hxbl/components/hx-components.css` once in the app entry.

## Vocabulary acceptance standard

The shipped AI assets are accepted only when all of the following hold without
consulting hx-docs or package source:
1. An AI can perceive and read any asset on its own, understand its shape from
   `description` and `how_to_use`, and act on its instructions; per-node files
   are fully resolved and `bootstrap.md` carries the compact rule checklist.
2. Every public runtime export of `@hxbl/data`, `@hxbl/components` and
   `@hxbl/page` is documented in `api.json` (and `api/index.json` +
   `api/<package>.json`) under a usage-scenario group with `when`/`rules`/`examples`.
3. No JSON asset contains duplicated content: shared field definitions live once
   in `shared_fields`, type expressions in `field_types`, and split assets never
   repeat sections that live in another asset. (Per-node files resolve those
   definitions for direct consumption.)

Treat this standard as the review checklist for vocabulary and component
changes. `test/ai-spec.test.ts`, `test/ai-api.test.ts`, `test/ai-assets.test.ts`,
`test/ai-strict-validation.test.ts` and `test/ai-pattern-examples.test.ts`
enforce the machine-checkable subset. See `ai/README.md` for the full criteria.

## Page source organization conventions

- Keep page files as static as possible: define page layout DSL and helper
  functions once at module scope; never recreate them inside render or event
  handlers. Prefer arrow functions (`const fn = (...) => ...`) wherever possible.
- For non-trivial pages, split files in the same directory: `layout.ts` (static
  layout DSL only), `functions.ts` (page-local helpers and event handlers),
  `remote.ts` (remote/API interaction only). Keep the page entry file thin and
  never mix remote calls into layout or page-local helpers.
- Aggregate function collections as a `class` with `static` arrow-function
  members (for example `OrderFunctions.search`, `OrderRemote.fetchOrders`).
  See `static-page-files-and-separated-functions`.
