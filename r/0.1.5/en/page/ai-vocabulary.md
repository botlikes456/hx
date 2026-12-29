# AI Vocabulary

**AI agents: read `@hxbl/page/ai/bootstrap.md` (installed at
`node_modules/@hxbl/page/dist/ai/bootstrap.md`) first for the compact MUST/SHOULD
rules, output modes and workflow, then load only the asset slice you need:
`nodes/index.json` -> `nodes/<name>.json` (resolved fields),
`patterns/index.json` -> `patterns/<name>.json`, `api/index.json` ->
`api/<package>.json`, `reference.json`, `page-examples.json` or `schema.json`.
The combined grammar lives in `vocabulary.json` (including `rules[]`). See the
next section for the split assets and the `hx-page-ai` CLI.** When AI guidance
is enabled the runtime logs a guidance message pointing back to the assets on
each validation or render.

The page vocabulary ships as five plain JSON assets (plus the bootstrap, schema
and split per-node/per-pattern/per-package files described below):

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

They are available without running the library and without relying on runtime
exports. Each file carries its own `version`, `description` and `how_to_use`;
content lives in exactly one file and is never duplicated across assets.

## Manifest Shape

`vocabulary.json` field map:

| Field | Contents |
| --- | --- |
| `version` | Package version that produced the assets. |
| `description` | One-paragraph summary of the vocabulary. |
| `how_to_use` | Reading order and the file map for the companion assets. |
| `guide` | How to read the file: tree rules, node spelling, DOM groups and tooltip, element handling, types/field_types lookup, shared-field resolution, default omission and overlay templates. |
| `rules` | Stable-id MUST/SHOULD rules (same list rendered in `bootstrap.md`) with optional wrong/right examples. |
| `example` | A complete, valid page expression. |
| `nodes` | Node entries merged over `shared_fields[ref ?? name]`; field entries with their own `type` and `description` are standalone and `ref` (not a node field) selects a secondary shared catalog key. |
| `shared_fields` | Shared field definitions stored once and referenced by field name. |
| `field_types` | Reusable complex field type expressions referenced by name from `field.type`. |
| `wrap_nodes` | Page-level wrappers (`page.flex`, `page.grid`) and their factories. |
| `types` | Shared type names (`HxGap`, `HxColor`, `HxGridColumns`, ...) with their allowed values. |
| `bases` | Per rendered element type: pass-through `attrs` names and `events` handler names. |
| `catalog` | Node catalog rows (`area`, `node`, `role`). |
| `composition` | Composition-only exports and their roles. |
| `files` | Pointers (including compact `index` files), entry counts and usage instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `skill_materialization` | Guidance for materializing patterns/reference into host-project skills. |

Companion split assets (each with its own `description` and `how_to_use`):

| File | Contents |
| --- | --- |
| `bootstrap.md` | Compact MUST/SHOULD rules, output modes, workflow and CLI examples (read first). |
| `schema.json` | JSON Schema for plain JSON page trees generated from the resolved node vocabulary. |
| `nodes/index.json` + `nodes/<name>.json` | Compact node index and fully resolved per-node field/authoring files. |
| `patterns/index.json` + `patterns/<name>.json` | Compact pattern index and one file per pattern. |
| `api/index.json` + `api/<package>.json` | Export-name lookup index and one API package file (`data`, `components`, `page`). |
| `patterns.json` | Scenario and workflow patterns with `name`, `tags`, `related`, `kind` (`page-dsl`/`runtime`/`workflow`), `exampleFormat` (`dsl`/`typescript`/`questions`), `when`, `how`, `nodes` and `example`. |
| `reference.json` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes). |
| `page-examples.json` | Four complete `design` JSON -> `dsl` page examples (list, detail/edit, create form, dashboard). |
| `api.json` | Every public runtime export of `@hxbl/data`, `@hxbl/components` and `@hxbl/page`, grouped by package and usage scenario with `when`, `rules`, `examples` and entry `name`/`kind`/optional summary. |

Each entry in `nodes` has:

- `type` — the `$nodeType` discriminator (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — one-sentence role of the node.
- `element` — key into `bases` naming the rendered element's attributes and events; nodes that render arbitrary components (such as `rc`) omit it and document their own fields.
- `fields` — the node's field list in authoring order. Resolve each entry as `{...shared_fields[entry.ref ?? entry.name], ...entry without ref}`; every resolved field carries exactly one of `required: true` or `optional: true`, plus `type`, optional `values`, `default`, `defaultConfig` and `description`.
- `authoring` — how the node is authored in code:
  - `factories` — constructor/factory names (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — calling convention and required arguments.
  - `notes` — variant rules and component nuances.
  - `wraps` — name of the `wrap_nodes` entry that applies to this node, when any.
  - `examples` — the same node from a minimal call to a fully loaded one, in order.

A field `type` listed under `field_types` resolves to that full type expression; a `type` listed under `types` lists allowed values. A `default` is the value used when the field is omitted, and `defaultConfig` names the `configHx*` / `HxSettings` entry that can override it. Omit fields whose effective value equals the default.

## Reading Rules

Key rules in the `guide` field:

- A page is one root node: `$hx-flex` or `$hx-grid`. Nodes are objects with `$nodeType` and the resolved fields under `nodes`; children nest through `$children`, always written last. Containers are `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` and `drawer`; `tabs` and `table` carry nested page content in their fields instead.
- Constructors take parent options first and children last; either part may be omitted where valid. Content-first factories keep their field order (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). Plain JSON nodes use `$nodeType` and `$children`, never `type`/`children`.
- Content values in `$children` and content slots accept non-empty strings, numbers, React elements, page nodes or arrays; empty strings, `null`, booleans and plain objects are rejected. React elements pass through unchanged and are not translated or serialized. Table cell content nodes receive the row as `$model`, while table header/sort/filter title nodes do not inherit the table model.
- Styling and layout extension: token props only (padding/margin 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, grid columns 12/15/16); `paddingY` is shadowed on flex/grid/box (use `paddingT`+`paddingB`); exact values use `$style` slots (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) or unlayered CSS; numeric margins -10..10px via `$attrs` `data-hx-margin-t/r/b/l`; grid placement is 1-based 1..16 on direct HxGrid children with explicit `gridColumnSpan`.
- Host integration: `api.json` documents every public runtime export of `@hxbl/data`, `@hxbl/components` and `@hxbl/page` by scenario, including HxRoot/provider stack, HxSettings/configHx*, exported hooks, utilities, calendar provider plugins and table selection components.
- End-to-end delivery: follow `spec-or-chat-to-page-delivery-workflow` (calibrate audience -> clarify with defaults -> design JSON -> implement -> validate -> visual verify -> deliver with assumptions).
- Component props sit at the top level. `$attrs`, `$style`, `$events` and `$tooltip` are kept apart. `$attrs` accepts an object (including reactive `data-*` functions and the `emptyValued` array) or a string array of empty-string flag names; the available attribute and event names come from `bases[element]`. Components generate their own `data-hx-*` attributes; those are managed internally and must not be written through `$attrs`.
- `$`-prefixed fields bind to the reactive model: `$model` is the object, `$field` the path; `$visible`, `$disabled` and `$readonly` accept boolean, function or monitor forms; `$change` accepts rules that return `'repaint'`; `$check` is a validation rule with `on`, `handle` and optional `scopes`; `$label`/`$labelTooltip`/`$labelBox` render through `HxWithLabel`.
- `$model` propagates through `flex`, `grid`, `box`, `panel`, `tabs` and `basic` containers (resolving the container's own `$field` first); descendant nodes can omit `$model`. An explicit child `$model` overrides inheritance. Overlay content receives the model passed to `context.overlay.show(id, model)`.
- Shared props are applied selectively per node. Check the node's resolved `fields`; do not assume a common prop exists on every node.
- Overlay nodes are templates registered by a unique `id`. Named handle shorthands use the method name as id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); direct preset calls require an explicit `id`. Trigger with `context.overlay.show(id, model)`; hide with `context.overlay.hide(instanceHandle, callback?)` or `findClosestHxOverlayInstance(context)?.hide(...)` inside overlay content.
- Event handlers and `$`-prop functions are code, not JSON. Handlers receive `(event, model, context)`.
- Scenario-specific styles are opt-in `data-hx-*` hooks passed through `$attrs` (for example `data-hx-label-input-embed` with `data-hx-label-input-prefix`/`-suffix` and `data-hx-label-svg-icon`); see the `scenario-specific-style-hooks` pattern.
- Runtime: import `@hxbl/components/hx-components.css` once in the app entry. `validatePage(tree)` returns a collector; call `.result()` to get `{valid, errors}`. `renderRoot` wraps in `HxRoot`, `renderPage` renders without it, and invalid trees return a `<pre>` error element. Validation and the `[hx-page]` AI guidance console message are dev-on/prod-off and overridable with `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` restores the default); see the `page-runtime-and-validation` group in `api.json`.
- Do not invent fields that are not listed. In code, build nodes with one of `authoring.factories` using `authoring.call`; as plain JSON, emit node objects directly with `$nodeType`.

## Recommended Patterns

`patterns.json` lists native HX capabilities and workflows with concrete examples. The entries are:

| Pattern | When to use |
| --- | --- |
| `reactive-model-and-inherited-binding` | Building forms or editable pages that read and write reactive application data. |
| `native-check-validation-and-label-wrapper` | A form field needs a label, required marker/tooltip and inline validation messages. |
| `form-value-conversion-and-commit` | Stored model values have a different shape than displayed control values, or controls need custom commit timing. |
| `form-submit-and-check-dispatch` | Submitting a form, saving an overlay or running a scoped validation pass after binding fields with $check. |
| `reactive-visibility-disabled-readonly` | Fields, sections or actions depend on other model values without remounting components. |
| `native-tooltip-and-label-tooltip` | Explaining a control or annotation on hover. |
| `overlay-templates-and-context` | Showing dialogs, drawers, confirmations, alerts or toasts. |
| `data-table-with-criteria` | Rendering lists with sorting, filtering, fuzzy search, pagination or footer actions. |
| `table-nested-and-group-rows` | A table needs expandable detail rows under data rows, summary/group rows, or pinned columns. |
| `table-inline-add-and-bulk-removal` | A table needs inline row creation or built-in bulk removal with row selection checkboxes. |
| `dynamic-option-controls` | Select, multi-select, grouped checkbox/radio or read-only option label needs static, async or dependent options. |
| `layout-containers-and-model-propagation` | Composing cards, page sections, grids or tabbed forms. |
| `native-dom-groups-and-events` | A node needs HTML attributes, inline CSS, DOM event handlers or reactive data-* attributes. |
| `content-slots-and-react-nodes` | Filling children, labels, table cells, tabs, options, tooltips or footer content with plain text, numbers, React elements or nested page nodes. |
| `scenario-specific-style-hooks` | An input needs embedded prefix/suffix labels or icons, or another scenario-specific data-hx-* visual style. |
| `upload-format-and-datetime-fields` | Collecting files, formatted numbers/integers/datetimes or calendar values. |
| `grid-layout-containers` | Choosing how children are placed inside grid-based containers (HxGrid, panel body, tab body, table and the non-grid containers). |
| `grid-column-span-defaults` | Placing children inside a grid, a panel body, a tabs body or the page grid root. |
| `layout-spacing-and-extension` | Choosing margin/padding/gap values, overriding exact spacing, or extending the preset token/slot system without breaking layout. |
| `grid-rows-columns-and-cell-placement` | Placing cells on specific grid rows/columns, spanning rows, or fixing layout rows/columns that collapse or overflow. |
| `plain-text-props-not-label-nodes` | Passing static text to component props that accept page content, or setting panel/tabs headers, placeholders, messages and table/pagination keys. |
| `table-row-actions-and-row-height` | Putting actions or buttons inside table body cells, using custom footer content, or wanting taller table rows. |
| `tabs-header-plain-text` | Defining tab headers, especially with icons or custom labels. |
| `reactive-model-reads-and-repaint` | Mutating a reactive model from event handlers, toggling flags that affect other fields, or displaying a derived value from a model field. |
| `explicit-vertical-padding` | Adding vertical padding or spacing to a flex/grid/box/panel/actions container or other HX node. |
| `actions-popup-width` | Using an actions dropdown as a standalone child of a block container (box, panel body block, page block flow) rather than inside a flex row. |
| `page-visual-composition` | Composing a realistic page or showcase so it looks like a product screen rather than a component test harness. |
| `layout-tokens-and-component-metrics` | Choosing default sizes, gaps, paddings, row/header heights, popup widths and alignment for real pages. |
| `ero-model-path-and-array-gotchas` | Binding and mutating ERO reactive models, subscribing to changes, and working with arrays or nested paths. |
| `page-initializer-and-states` | Bootstrapping a page that needs authorization, page parameters or an async model before rendering, and handling loading/error states at the page boundary. |
| `runtime-validation-and-render-config` | Validating a generated tree, mounting a page in an app, or toggling page validation and AI guidance in development or production. |
| `host-settings-and-extension-apis` | Configuring HX defaults globally, wrapping the host app with HxRoot, or building host React components/custom nodes with exported hooks and utilities. |
| `panel-layout-and-collapse` | Building collapsible sections or card-like containers with HxPanel. |
| `tabs-layout-and-body-container` | Composing tabbed pages and controlling tab header/body sizing and layout. |
| `table-layout-metrics-and-columns` | Tuning table dimensions, column widths, scrolling, headers, row index or footer layout. |
| `form-control-sizing-and-commit` | Laying out forms and tuning input/select/date-time/checkbox/radio sizing, placeholders and commit timing. |
| `overlay-and-popup-sizing` | Sizing dialogs, drawers, alerts, toasts, action/select popups and tooltips and handling overlay focus. |
| `keyboard-and-focus-behavior` | Designing forms, menus, tabs, pagination or overlays with predictable keyboard and focus behavior. |
| `upload-io-and-validation` | Building file upload controls with validation, progress, retry and preview. |
| `date-time-formats-and-calendars` | Building date, time or datetime fields with formats, locale calendars or validation. |
| `styling-tokens-slots-and-rtl` | Overriding component visuals, using tokens, or building RTL/theme-aware pages. |
| `enterprise-page-shell-and-breadcrumbs` | Designing an internal enterprise page that needs a page title, breadcrumb navigation, content panels and consistent page chrome. |
| `enterprise-layout-columns-and-panels` | Laying out an enterprise form, detail page or dashboard with 3- or 4-column fields and multiple grouped panels. |
| `sticky-bottom-action-bar` | A form, detail or edit page needs primary and secondary actions pinned at the bottom of the viewport or scroll container. |
| `spec-or-chat-to-page-delivery-workflow` | Turning a written spec, user story or an informal chat request into a finished HX page — the top-level playbook that composes the other workflow and DSL patterns. |
| `audience-and-background-calibration` | At the start of any page-design or coding-assistance conversation, before asking requirements questions or proposing a layout. |
| `spec-to-design-json-first` | Starting a new page from a product spec, user story, screenshot description or API contract. |
| `design-discovery-qa` | Requirements are short or ambiguous; ask before locking the page design, JSON structure and UI. |
| `loading-empty-error-no-permission-states` | Ensuring a page handles loading, empty, error and no-permission states instead of only the happy path. |
| `responsive-narrow-layout-without-breakpoints` | Making an enterprise page usable on narrow or embedded hosts when the DSL has no breakpoint props. |
| `accessibility-labels-focus-keyboard` | Designing forms, toolbars, overlays and tables that need to be usable by keyboard and assistive technology. |
| `destructive-confirmation-and-feedback` | A page has delete, disable, reset, submit or other risky actions that need confirmation and clear success/error feedback. |
| `list-page-toolbar-filters-and-bulk-actions` | Building an enterprise list/table page with filters, sorting, search, pagination, row actions and safe bulk removal. |
| `visual-verification-loop` | After generating or editing a page, before telling the user it is finished. |
| `i18n-setup-and-language-switching` | Building a page that must display multiple languages and let users switch language at runtime. |
| `theme-switching-and-built-in-skins` | Supporting light, dark, system-following or custom theme skins in an application page. |
| `custom-skin-token-overrides` | Creating a branded theme, a custom skin, or restyling a page region without writing component-specific CSS. |
| `realistic-showcase-story` | Building a unified demo or Storybook scenario that exercises the entire catalog. |
| `escape-hatch-hxc-and-rc` | An HX component has no semantic page constructor yet, or a page needs a standard React component or native tag inside the tree. |
| `custom-page-node-registration` | A host project needs a custom page node type with its own validation and rendering beyond hxc and rc. |
| `page-testing-and-verification` | Writing unit, integration or story smoke tests for pages built with @hxbl/page. |
| `debugging-invalid-page-trees` | validatePage reports invalid nodes or renderPage/renderRoot returns the `<pre>` error element instead of the page. |
| `static-page-files-and-separated-functions` | Structuring page source files: keeping layout, page-local functions and remote calls static and separated per page. |

The `example` of each pattern is a compact code string showing the recommended combination.

## Where the Vocabulary Comes From

The `ai/` directory is the AI-facing layer of `@hxbl/page`. It lives outside `src` because it is not package runtime; the build writes the five combined JSON assets (`vocabulary.json`, `patterns.json`, `reference.json`, `page-examples.json`, `api.json`) plus `bootstrap.md`, `schema.json`, per-node files (`nodes/index.json` + `nodes/<name>.json`), per-pattern files (`patterns/index.json` + `patterns/<name>.json`) and per-package API files (`api/index.json` + `api/<package>.json`) to `dist/ai/`, all published under `@hxbl/page/ai/`. The package root also ships `AGENTS.md`, the `hx-page-ai` CLI (`ai/cli.mjs`) and a README `For AI agents` section pointing to the assets.

| Path | Purpose |
| --- | --- |
| `ai/types.ts` | Contract of the AI layer: node/field specs, patterns, reference topics, page examples and API catalog entries. |
| `ai/field.ts` | Helpers for optional and required field-table entries. |
| `ai/registry.ts` | Spec registry (`registerNodeSpec`, `nodeSpecs`) mirroring the runtime node registry. |
| `ai/vocabulary.ts` | Builds the split assets, deduplicates shared fields and type aliases, and assembles guide/examples/patterns/reference/API. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by usage scenario. |
| `ai/reference.ts` | Structured reference topics, node catalog, composition and skill materialization data. |
| `ai/page-examples.ts` | Four complete design JSON -> DSL page examples. |
| `ai/spec/base.ts` | Element bases and shared type values (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Shared field descriptions (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, size/spacing/cell props, DOM groups, tooltip, with-check and with-label fields). |
| `ai/spec/groups.ts` | Shared common-field name groups so every node declares exactly the shared block its component accepts. |
| `ai/builder/std.ts` | `composeFields` and `markRequired` assemble a node's field list. |
| `ai/components/<name>/` | One directory per node: `fields.ts` is the hand-maintained field table; `builder.ts` documents and registers its `NodeSpec`; `index.ts` re-exports both. |
| `ai/components/index.ts` | One namespace per node in vocabulary registration order. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Authoring notes for the AI layer (not copied into `dist/`). |
| `AGENTS.md` | Package-root AI agent entry guide shipped with the package. |

Each node accepts three kinds of fields:

- **Component props** — hand-maintained field tables reviewed like code, kept in sync with the component prop types. When a component prop changes, update its `fields.ts` in the same change.
- **Shared Hx props and DOM groups** — described once in `ai/spec/common.ts`; the node's field table lists which shared names it inherits via groups.
- **Authoring semantics** — written per node in `ai/components/<name>/builder.ts`: description, element reference, factory list, call signature, notes and ordered examples.

`test/ai-spec.test.ts` asserts that every node's field list resolves to exactly its fields plus shared entries, required/optional stay mutually exclusive, every element base exists, every pattern is well-formed with unique tags and symmetric related links, each split asset is self-describing and no long content is duplicated across the JSON assets. `test/ai-api.test.ts` asserts that `api.json` lists every runtime export of the three packages exactly once with scenario, rules and examples. `test/acceptance.test.ts` asserts that every node has constructor/render fixtures, that every field rejects an invalid value with a field-named error and that shared visual/reactive props render their data attributes.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
