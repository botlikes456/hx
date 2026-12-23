# @hxbl/page AI Agent Guide

Before writing, reviewing or fixing code that uses `@hxbl/page`, read the page
vocabulary shipped with this package:

- AI assets (package subpaths):
  - `@hxbl/page/ai/vocabulary.json` — node grammar, guide, field catalog and file pointers
  - `@hxbl/page/ai/patterns.json` — scenario and workflow recipes
  - `@hxbl/page/ai/reference.json` — structured reference topics
  - `@hxbl/page/ai/page-examples.json` — complete design JSON -> DSL examples
  - `@hxbl/page/ai/api.json` — every public runtime export of `@hxbl/data`, `@hxbl/components` and `@hxbl/page`
- Installed files: `node_modules/@hxbl/page/dist/ai/<file>`
- In the hx monorepo: `hx-page/dist/ai/<file>` (run `vp run build:page` if missing)

The AI JSON assets are the single source of truth for the page DSL and the
public runtime APIs. Do not guess node names, props or exports from this short
guide or from memory.

## How to use the vocabulary

1. Read `vocabulary.json` first: `how_to_use`, `guide`, `files`, `shared_fields`,
   `field_types` and `nodes`. Each node field entry merges over
   `shared_fields[entry.ref ?? entry.name]` unless it carries its own `type`
   and `description`; a `type` name listed in `field_types` resolves to that
   full type expression.
2. Read the relevant `patterns.json` entries before designing a page. Each
   pattern has `tags`, `related`, `kind`, `exampleFormat`, `when`, `how`,
   `nodes` and `example`.
3. Consult `reference.json` for exact metrics, tokens, component behavior,
   data-model rules, i18n and theming details instead of guessing.
4. Consult `api.json` before calling any package export: its package groups list
   every public runtime export of `@hxbl/data`, `@hxbl/components` and
   `@hxbl/page` with a scenario (`when`), rules and examples.
5. Use `page-examples.json` for four complete `design` JSON -> `dsl` pairs
   (list, detail/edit, create form, dashboard).

## Workflow for real pages

1. `audience-and-background-calibration` — confirm the user's role and technical
   background before asking questions; use plain language, concrete examples
   and no jargon for non-technical users.
2. `design-discovery-qa` — ask 3-5 questions at a time with concrete defaults.
3. `spec-to-design-json-first` — write the structured design object first, then
   derive the ERO model and page tree from it.
4. Build with `enterprise-page-shell-and-breadcrumbs`,
   `enterprise-layout-columns-and-panels`, `sticky-bottom-action-bar` and the
   relevant component patterns.
5. Cover loading/empty/error/no-permission states, narrow hosts, accessibility,
   destructive confirmations, i18n/language switching and theme/custom skins.
6. Run `visual-verification-loop`: render in Storybook or a browser, inspect the
   real UI and exercise interactions before declaring the page finished.

## Vocabulary acceptance standard

The shipped AI assets are accepted only when all of the following hold without
consulting hx-docs or package source:
1. An AI can perceive and read any of `vocabulary.json`, `patterns.json`,
   `reference.json`, `page-examples.json` or `api.json` on its own, understand
   its shape from `description` and `how_to_use`, and act on its instructions.
2. Every public runtime export (function, class, hook, component, constructor
   and constant) of `@hxbl/data`, `@hxbl/components` and `@hxbl/page` is
   documented in `api.json` under the package and usage-scenario group whose
   `when`/`rules`/`examples` explain when and how to use it.
3. No JSON asset contains duplicated content: shared field definitions are
   stored once in `shared_fields`, type expressions in `field_types`, and
   split assets never repeat sections that live in another asset.

Treat this standard as the review checklist for vocabulary and component
changes; `test/ai-spec.test.ts` enforces the machine-checkable subset. See
`ai/README.md` for the full criteria.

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

## Must-know pitfalls

- Most text props render through a component-owned `HxLabel`; pass plain strings
  or `~i18n` keys there, not `label(...)` nodes. Use `label(...)` for direct
  layout children, model bindings (`label({$field, format})`) and direct content
  slots such as table `columns[].content` and `buttons.custom`.
- Constructors take parent options first and children last; either part may be
  omitted (`flex.vertical([...])`, `flex.vertical({gapY: 'md'})`). Plain JSON
  nodes use `$nodeType` and `$children`, never `type`/`children`. Content values
  in `$children` and content slots accept non-empty strings, numbers, React
  elements, page nodes or arrays; empty strings, `null` and booleans fail
  validation. See `content-slots-and-react-nodes`.
- `gridColumnSpan` works only on direct children of an `HxGrid` (grid, panel
  body, default tab body). Every such child needs a span; full-width blocks and
  nested grids usually need `gridColumnSpan: 12`. `basic()` has no grid props and
  needs a `box` wrapper.
- `renderPrepare(model, criteria, context)` receives the table's bound model
  object (containing the `$field` row array), not the rows array; return the full
  filtered/sorted list and mutate `criteria.pagination` totals when needed. The
  table slices rows by pagination itself.
- Use monitor objects `{on, handle, default}` for model-driven
  `$visible`/`$disabled`/`$readonly`; plain functions are render-time only.
- `optionsDependsOn` reloads dynamic options; `onOptionsChange: 'clear'` (the
  default for select/mSelect/mCheckbox/mRadio) clears the bound value on every
  dependent reload even when it still exists in the new options.
- For table nested/group rows use a `columns` function and append `{nested:
  true, content}` cells or a group-row array; see `table-nested-and-group-rows`.
  Use `data-hx-temporary-paralysis` through `$attrs` to temporarily lock a
  select without a disabled appearance.
- Table header/sort/filter title page nodes do not inherit the table model;
  use plain text/React content or an explicit `$model`. Built-in row selection
  for `buttons.removeSelectedRows` uses `rc(HxTableRowSelectToRemoveQueue)` in a
  column cell and `rc(HxTableHeaderSelectToRemoveQueue)` in the header; see
  `table-inline-add-and-bulk-removal`.
- Use `paddingT`/`paddingB` instead of `paddingY` where components define
  per-side padding defaults.
- Spacing/layout extension: token props only (raw px not accepted); `paddingY`
  is shadowed on flex/grid/box (use `paddingT`+`paddingB`); exact values go
  through `$style` slots (`--hx-padding-*-this`, `--hx-cell-gap-x-this`,
  `--hx-margin-*-this`); numeric margins -10..10px via `$attrs`
  `data-hx-margin-t/r/b/l`. Grid cell props are 1-based, 1..16, direct HxGrid
  children only; default span 3/4, set `gridColumnSpan` explicitly. See
  `layout-spacing-and-extension` and `grid-rows-columns-and-cell-placement`.
- Date/time model values must match `valueFormat` (the picker defaults to
  `datetimeValueFormat` `y/m/dTh:n:s`, not kind-specific root formats). Pass
  explicit `valueFormat` for date-only/time-only fields; `@d:hns` time-only
  nodes degrade to `HxFormatInput` and do not receive picker rest props
  (`$attrs`/`$visible`/layout). See the `date-time-formats-and-calendars`
  pattern and `reference.json`.
- Never pass library-managed `data-hx-*` attributes through `$attrs`.
- Trigger form validation on Save/Submit through `context.checks.check(({hasError, errors}) => ..., {scopes})` instead of duplicating field checks in click handlers; use `$check.scopes` for scoped submit rules and `alwaysKeepMessageDOM: true` on form fields.
- Use the third event-handler argument `context` (`overlay`, `checks`, `language`, `theme`, `tooltip`, `forceUpdate`, `hierarchy`) instead of React hooks inside page handlers; format-input patterns (`@n`/`@i`/`@d`) and date-time `calendarLocale` provider rules are documented in `reference.json`.
- Install HX language packs before rendering; `~` strings are translation keys
  and model-bound label/button/badge values need `valueUseI18N: true`.
- Theme switching uses `HxThemeContext`; custom themes are CSS token blocks on
  `div[data-hx-root][data-hx-theme="code"]` and
  `div[data-hx-portal-root][data-hx-theme="code"]`.
- When no semantic constructor exists, use `hxc` for HX components (it lifts
  shared props and does not propagate `$model` to children) and `rc` only for
  standard React components or native tags; see `escape-hatch-hxc-and-rc`.
- Register custom node types with `HxPageRuntime.register(type, render, validate)`;
  see `custom-page-node-registration`.
- Host/component native APIs (HxRoot, HxSettings/configHx*, hooks, utilities,
  calendar provider plugins, table selection contexts) are documented in
  `api.json` (`root-providers-and-contexts`, `settings-and-config`,
  `hooks-and-context-consumers`, `utilities-and-formatting`,
  `calendar-and-date-utilities`) and the `host-settings-and-extension-apis`
  pattern; follow `spec-or-chat-to-page-delivery-workflow` end to end.
- Test pages with `validatePage(tree).result()` and `renderPage`/`renderRoot`;
  validation is off in production by default, so enable it explicitly in
  tests/debugging; see `page-testing-and-verification` and
  `debugging-invalid-page-trees`.

## Validation and rendering

`validatePage(tree)` returns a collector; call `.result()` to get
`{valid, errors}`. `renderPage` / `renderRoot`
validate first and, when the tree is invalid, return a `<pre>` element listing
every problem as numbered `Path=..., Message=...` lines instead of throwing.
Validation is enabled by default outside production and skipped in production
(`NODE_ENV=production` or `import.meta.env.PROD`/`MODE=production`): in
production `validatePage(tree).result()` returns `{valid: true, errors: []}`
without walking the tree, and `renderPage` / `renderRoot` render directly.
Override with
`configHxPageValidation({enabled: true | false})` (`enabled: undefined` restores
the environment default). Each validation or render also logs a `[hx-page]` AI
guidance message pointing to the vocabulary and this file, whether validation
succeeds or fails. AI guidance (console message) follows the same
dev-on/prod-off default and `configHxPageAiGuidance({enabled: true | false})`.

### Page initialization

`renderRoot(node, initializer?)` and `renderPage(node, initializer?)` accept a
`PageInitOptions` object for page-level async setup:

- `authorize?: () => Promise<PageAuthorization>` — resolve current authorization.
- `params?: () => PageParameters` — synchronously read page parameters.
- `model?: (params?, auth?) => Promise<model>` — fetch the page model and attach it as the root `$model`.
- `ReadyPage?: FC<ReadyPageProps>` — renders `{page}` while initialization is pending.
- `ErrorPage?: FC<ErrorPageProps>` — renders `{page, error, reload}` when `authorize`, `params` or `model` fails; call `reload()` to retry.
- `Page?: FC<PageProps>` — advanced custom wrapper replacing the default `PageWithHxRoot` / `PageWithoutHxRoot` wrapper.

Initialization re-runs when the `page` prop changes. Validation runs before
initialization, so a page whose descendants bind `$field` should carry a
placeholder root `$model` (for example `ERO.reactive({})`) or disable validation.
Import the HX stylesheet once in the app entry
(`@hxbl/components/hx-components.css`).
