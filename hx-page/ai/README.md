# Page vocabulary

This top-level directory is the AI-facing layer of `@hxbl/page`. It lives
outside `src` because it is not package runtime: the build turns it into one
static JSON asset, `dist/ai/vocabulary.json`, published as
`@hxbl/page/ai/vocabulary.json`.

## What lives here

| File | Purpose |
|------|---------|
| `types.ts` | The contract of the whole tree: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `field.ts` | Small helpers for writing optional and required field-table entries. |
| `registry.ts` | The spec registry: `registerNodeSpec` (called by builders at load time) and `nodeSpecs`, mirroring the runtime node registry. |
| `vocabulary.ts` | Assembles `NODES`, the vocabulary, the reading `guide` and the native capability `patterns`. |
| `spec/base.ts` | Element bases (pass-through attributes and DOM events) and shared type values (`HxColor`, `HxGap`, ...). |
| `spec/common.ts` | Stable descriptions of shared Hx fields (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, size/spacing/cell props), the three DOM groups, the tooltip and the with-check/with-label fields. |
| `spec/groups.ts` | Shared common-field name groups so every node declares the exact shared block its component accepts. |
| `builder/std.ts` | `composeFields` assembles a node's field list from its field table, shared props, DOM groups, tooltip and node extras; `markRequired` promotes constructor-mandatory fields. |
| `components/<name>/` | One directory per node. `fields.ts` is the node's field table; `builder.ts` assembles and registers its `NodeSpec`; `index.ts` re-exports both. |
| `components/index.ts` | One namespace per node, in vocabulary registration order. |
| `write.ts` | Writes `dist/ai/vocabulary.json` (called by the build). |
| `tsconfig.json` | Type-checks this tree; it lives outside `src`. |
| `README.md` | This file. |

Everything specific to one component lives in its own directory: `fields.ts`
declares the fields the node accepts (component props, shared props, defaults
and `configHx*` entry points), while `builder.ts` documents and registers the
node. The vocabulary describes the **node**, not just the component props: a
few fields are written by constructors/factories (`flex.direction`,
`grid.columns`, `button.text`, `label.text`, `input.type`, `basic.tag`,
`icon.name`, `buttonBar.compact`, `alert.variant` and `toast.variant`).

## Node catalog

| Area | Node | Components / role |
|------|------|-------------------|
| Layout | `$hx-flex` | `HxFlex`; page root or nested rows/columns. |
| Layout | `$hx-grid` | `HxGrid`; page root or nested 12/15/16-column grids. |
| Layout | `$hx-box` | `HxBox`; styled grouping container with model propagation. |
| Layout | `$hx-panel` | `HxPanel`; collapsible header + grid body. |
| Layout | `$hx-separator` | `HxSeparator`; horizontal or vertical divider. |
| Layout | `$hx-basic` | `HxMain`, `HxHeader`, `HxFooter`, `HxNav`, `HxAside`, `HxSection`, `HxArticle`, `HxBlockquote`, `HxDiv`, `HxSpan`, `HxH1`-`HxH6`, `HxP`, `HxPre`, `HxCode`, `HxUl`, `HxOl`, `HxLi`, `HxDl`, `HxDd`, `HxDt` and `HxFragment`. |
| Display | `$hx-label` | `HxLabel`; static/i18n/formatted/model-bound text. |
| Display | `$hx-badge` | `HxBadge`; status tags, counts and annotations. |
| Display | `$hx-callout` | `HxCallout`; icon + message banner. |
| Display | `$hx-options-label` | `HxOptionsLabel`; option display text for a model value. |
| Display | `$hx-icon` | All built-in SVG icon components by preset name. |
| Action | `$hx-button` | `HxButton`. |
| Action | `$hx-actions` | `HxActions`; dropdown action menu. |
| Action | `$hx-button-bar` | `HxButtonBar` and `HxCompactButtonBar` (via `buttonBar.compact`). |
| Form | `$hx-input` | `HxInput` / `HxWithCheckInput`; `input.pwd` writes password type. |
| Form | `$hx-format-input` | `HxFormatInput` / `HxWithCheckFormatInput` via `input.number/integer/datetime(pattern, options)`. |
| Form | `$hx-textarea` | `HxTextarea` / `HxWithCheckTextarea`. |
| Form | `$hx-checkbox` | `HxCheckbox` / `HxWithCheckCheckbox`. |
| Form | `$hx-radio` | `HxRadio` / `HxWithCheckRadio`. |
| Form | `$hx-m-checkbox` | `HxMCheckbox` / `HxWithCheckMCheckbox`. |
| Form | `$hx-m-radio` | `HxMRadio` / `HxWithCheckMRadio`. |
| Form | `$hx-select` | `HxSelect` / `HxWithCheckSelect`. |
| Form | `$hx-m-select` | `HxMSelect` / `HxWithCheckMSelect`. |
| Form | `$hx-datetime` | `HxDateTimePicker` / `HxWithCheckDateTimePicker` via `datetime(...)`; defaults to `@d/ymd :hns`. |
| Form | `$hx-date` | `HxDateTimePicker` / `HxWithCheckDateTimePicker` via `date(...)`; defaults to `@d/ymd`. |
| Form | `$hx-time` | `HxDateTimePicker` / `HxWithCheckDateTimePicker` via `time(...)`; defaults to `@d:hns`. |
| Form | `$hx-upload` | `HxUpload` / `HxWithCheckUpload` (no `$checkBox`). |
| Structure | `$hx-tabs` | `HxTabs`; tab descriptors with page content headers/bodies. |
| Structure | `$hx-table` | `HxTable` (with-check composed through `HxWithCheckWithSupplyOn`). |
| Structure | `$hx-pagination` | `HxPagination`. |
| Overlay | `$hx-overlay` | `HxOverlay`; base template with explicit role. |
| Overlay | `$hx-dialog` | `HxDialog`. |
| Overlay | `$hx-drawer` | `HxDrawer` with `position`. |
| Overlay | `$hx-alert` | `HxAlert`, `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert`, `HxQuestionAlert` via `alert.*` factories. |
| Overlay | `$hx-toast` | `HxToast`, `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast`, `HxErrorToast` via `toast.*` factories. |
| Escape hatch | `hxc` | `hxc(component, options?, children?)` for HX components: supports `$model`/`$field`, shared HX props, reactive state, DOM groups, tooltip and children. |
| Escape hatch | `rc` | Arbitrary standard React component or tag without HX prop handling. |

Composition-only exports are represented by the nodes that use them:
`HxInputBox` by `$box` on input/format-input (and the textarea box), `HxWithCheck`
and `HxWithCheck*` wrappers by `$check` + `$checkBox`/`$checkMsg`,
`HxWithLabel` by `$label`/`$labelTooltip`/`$labelBox`, select-options providers
by `options`/`optionsDependsOn`/`onOptionsChange`, popup infrastructure by the
popup-backed select/actions/date-time controls, overlay portal/backdrop
internals by the overlay nodes, and table/tabs/panel/upload providers by their
owning nodes. `tree` is a TODO with no implementation in `@hxbl/components`.

## Native HX capabilities and recommended scenarios

Prefer native HX capabilities over ad-hoc React state, manual validation markup
or custom overlay wrappers. The `patterns` array in `vocabulary.json` carries
these with concrete examples; the highlights are:

- **Reactive model and inherited binding** — create an `ERO.reactive` model
  from `@hxbl/data`, bind the root container `$model`, and let descendants use
  `$field`. Containers (`flex`, `grid`, `box`, `panel`, `tabs`, `basic`) resolve
  their own `$field` as a sub-model and propagate it to children. Use `$change`
  (return `'repaint'` when needed) instead of manual subscriptions.
- **Native validation and label composition** — use `$label` and
  `$labelTooltip` on form fields instead of wrapping them, and declare `$check`
  with `on`, optional `scopes` and a `handle` returning `undefined` (pass), a
  string (error), or `{level, message}` (`warn`/`error`). Set
  `alwaysKeepMessageDOM` to avoid layout shift and use `$checkBox`/`$checkMsg`
  for wrapper/message DOM groups. Upload supports `$check`/`$checkMsg` but not
  `$checkBox`.
- **Reactive state** — `$visible`, `$disabled` and `$readonly` accept booleans,
  `(model) => boolean` functions or monitor `{on, handle, default}` objects.
  Only the reactive/state props actually inherited by a component are listed
  on its node; for example `$readonly` is only on input/format-input/textarea,
  and `$disabled` is absent on flex/grid/panel/tabs/table/pagination.
- **Native tooltips** — use `$tooltip` (text or page node content) on nodes
  with tooltip support and `$labelTooltip` (`required`/`info`/`question` icons)
  on label rows; do not build ad-hoc absolutely positioned tooltip elements.
- **Overlay templates with named handles** — declare `overlay`, `dialog`,
  `drawer`, `alert` or `toast` nodes with a unique template id and render them
  inside the page tree. Direct constructors take `id`; named handle shorthands
  fix the id to the method name: `dialog.edit(options, children?)` registers id
  `'edit'`, and the same pattern works for `drawer.filters(...)`,
  `overlay.detail(...)`, `alert.<handle>(...)` and `toast.<handle>(...)`.
  Preset variants render `HxInfoAlert`/`Success`/`Warn`/`Error`/`QuestionAlert`
  and `HxInfoToast`/`Success`/`Question`/`Warn`/`ErrorToast`. Name a preset
  template through the nested handle factory — `alert.question.deleteConfirm(...)`,
  `toast.info.infoToast(...)` — or alias the preset first
  (`const infoToast = toast.info; infoToast.customHandle(...)`); the method
  name is the template id. Direct preset calls still require an explicit
  unique `id` so multiple instances never collide. Trigger templates from `$events`
  handlers, whose third argument is `HxContext`, with
  `context.overlay.show('edit', model)`. Hide from outside with
  `context.overlay.hide(instanceHandle, callback?)` using the native instance
  handle passed to the show callback. For close actions rendered inside overlay
  content, `findClosestHxOverlayInstance(context)?.hide(...)` is available, but
  it walks the context hierarchy to the nearest overlay instance: it only works
  inside overlay content and returns `undefined` outside overlays, so do not
  use it from page-level handlers or as a general replacement for the native
  instance handle. Preset variants replace hand-built
  footers. `alert.question` takes `yes` (required) and `no` (optional); ok
  alerts take `confirm`. Alert does not close on backdrop/Escape; toasts
  default to corner `top-right` and auto-dismiss (error presets stay open).
- **Format inputs and date/time pickers** — use
  `input.number(pattern, options)`, `input.integer(pattern, options)`
  and `input.datetime(pattern, options)`; the datetime factory additionally
  owns `valueFormat`, `defaultValue` and `charPlaceholderOnEmpty`. Use
  `datetime(...)`, `date(...)` and `time(...)` for pickers; their display
  formats default to `@d/ymd :hns`, `@d/ymd` and `@d:hns`, and their model
  value formats follow the configured datetime/date/time root defaults.
- **Callout kind factories** — use `callout.info(...)`, `callout.success(...)`,
  `callout.question(...)`, `callout.warn(...)` or `callout.error(...)` instead
  of repeating `kind`; keep `callout({kind: icon(...), message})` for custom
  icons or explicit kind values.
- **Tables with criteria** — bind `$field` to the row array; cell content page
  nodes receive each row as `$model`. Use `renderPrepare` for client-side
  filter/sort/pagination, or `onCriteriaChanged` for server-side fetching, plus
  the nested `pagination` config on the table. Toolbar sorting/filtering/fuzzy
  search, footer buttons and i18n keys all have page-level props.
- **Dynamic option controls** — `select`, `m-select`, `m-checkbox`, `m-radio`
  and `options-label` share the same options model: static array or sync/async
  function, `optionsDependsOn` for reloads and `onOptionsChange` (`'none'`,
  `'clear'` or mapping function) when options change. Option labels and
  selected labels accept page content.
- **Layout composition** — use `flex`/`grid` cell placement props (`flexGrow`,
  `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`,
  `gridJustifySelf`, `gridAlignSelf`), `box`, `panel`, `tabs`, `buttonBar`/`buttonBar.compact`,
  `basic` semantic elements and `icon` presets instead of raw HTML wrappers.
- **Known component nuances** — `$hx-icon` only honors `data-hx-*` attributes in `$attrs`. `HxUpload` accepts `$check`/`$checkMsg` but not `$checkBox`. `$hx-table` composes with-check through `HxWithCheckWithSupplyOn` because no pre-built `HxWithCheckTable` export exists.
- **Native DOM groups and events** — `$attrs` (including reactive `data-*`
  functions), `$style` and `$events` keep DOM concerns out of props; handlers
  receive `(event, model, context)`. For custom styling or locating components,
  prefer `data-*` attributes passed through `$attrs` — any project-specific
  `data-*` name is fine, not only `data-hx-*`; avoid `className` for styling
  hooks or component selectors. Use `hxc(component, options?,
  children?)` for HX components that have no page constructor (it lifts
  `$model`/`$field`, shared HX props, reactive state, DOM groups and tooltip
  into node fields); only use `rc()` for standard React components that
  do not follow the HX prop conventions.
- **Realistic showcase stories** — combine an ERO model, a page root layout,
  native validation/labels/tooltips, reactive visibility/disabled/readonly,
  dynamic options, a data table (or tabs), overlays triggered through
  named handle shorthands (`dialog.edit(...)`) with `context.overlay.show` and toast feedback. Avoid duplicating HX features with
  custom React controls.

## Scenario-specific styling hooks

Some HX styles are opt-in and triggered by **user-set `data-hx-*` attributes**
instead of component props. Neither the React components nor the page
constructors add these attributes automatically. In the page DSL, pass them
through the target node's `$attrs` group; plain strings cannot carry
attributes, so wrap text/icon prefix or suffix content in `label(...)` when it
needs an embedded style. For your own custom styles or component targeting,
use `data-*` attributes through `$attrs` following your project convention
(any `data-*` name is fine, not only `data-hx-*`) and avoid `className`. `$attrs` accepts either an object mapping attribute
names to values or a string array as shorthand for setting each named attribute
to the empty string — use the array when every attribute is an empty-string flag
(`$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']` instead
of repeating `: ''`). Inside the object form, an `emptyValued` array lists
attribute names written as the empty string, so flags and valued attributes can
be mixed in one object:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-abc': true,
	'data-efg': 'abc'
}
```

Explicit properties take precedence over the same name in `emptyValued`. For
`data-*` attributes, boolean `true` also renders as an empty attribute value,
while `false`/`null`/`undefined` omit the attribute and other values are
stringified. The array form cannot carry values; whenever any attribute needs a
real value (such as `data-testid`, `aria-label`, or a reactive `data-*`
function), use the object form with `emptyValued` for the flags. Use these
native hooks in realistic stories, docs and tests instead of writing ad-hoc
wrapper CSS.

| Attribute | Where | Effect / when to use |
| --- | --- | --- |
| `data-hx-label-input-embed` | `HxLabel` (`$hx-label`) inside an input `prefix`/`suffix` | Marks the label as embedded in the input box: full-height sizing, input focus/hover/disabled/readonly color linkage, and input padding/border-radius adjustment around the adornment. |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` | Text embedded `HxLabel` nodes | Marks a text label as a leading/trailing side label: applies the standard 8px horizontal padding and removes duplicated left padding on consecutive text labels on the same side. Put it on every text `HxLabel` in that side's array; do not put it on icon labels. |
| `data-hx-label-svg-icon` | Icon-only embedded `HxLabel` | Sizes the label as a square and centers the SVG icon; combine with `data-hx-label-input-embed` only, not with the prefix/suffix markers. |
| `data-hx-label-single-line-ellipsis` | Text-only `HxLabel` | Single-line ellipsis for overflowing text (element children keep flex layout). |
| `data-hx-label-check-msg` | `HxLabel` | Custom validation-message text styling hook. |
| `data-hx-button-input-embed` + `data-hx-button-svg-icon` | `HxButton` (`$hx-button` / `hxc(HxButton, ...)`) | Compact icon button embedded inside an input/select/date-time control; HX selects and date-time pickers use it internally, and custom controls can pass it through `$attrs`. |
| `data-hx-svg-icon-animation` | `HxIcon` / icon element | Icon animation control. |
| `data-hx-button-min-width` | `HxButton` | Override the minimum button width. |
| `data-hx-first-element` | Overlay content node | Marks the element that should receive focus when the overlay opens. |

Page DSL example with an icon + text prefix and a text suffix:

```ts
input.number('@ngd8f2x', {
	$model: form,
	$field: 'price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
})
```

When any attribute needs a value, use the object form with `emptyValued` for the
flag attributes:

```ts
label('$', {
	$attrs: {
		emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
		'data-testid': 'price-prefix'
	}
})
```

The same attributes work on `input` and `input.number` / `input.integer` /
`input.datetime` (format-input) nodes because they all render through the
same `HxInputBox` wrapper. For direct HX React usage pass them as JSX data
props on the `HxLabel`/`HxButton`.

## Field and wrapper semantics

### Shared props and applicability

Each node's `fields` list contains only the component props, shared Hx props
and DSL groups that the component actually accepts. In particular:

- `HxStdProps` adds `$visible` + `$change`; `HxEditProps` adds `$disabled`;
  `ReadonlyProps` adds `$readonly`; single-field form components add
  `$model`/`$field` (`$field` required; `$model` may be inherited).
- `HxCommonProps` adds size/width/height constraints, padding, margin, border,
  border radius, flex/grid cell placement and `tooltip` (lifted to `$tooltip`).
- `$model` propagation passes through flex, grid, box, panel, tabs and basic
  containers; overlay templates always receive the model passed to
  `context.overlay.show(id, model)`.
- With-label fields (`$label`, `$labelTooltip`, `$labelBox`) exist on
  label/badge and the supported form fields; with-check fields (`$check`,
  `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg`) exist on form nodes that
  have a with-check wrapper (upload omits `$checkBox`).
- Overlay nodes do not inherit `HxCommonProps` size/spacing tokens; they expose
  overlay-specific `width`/`maxHeight`/`zIndex` etc. plus `$model`, DOM groups
  and `$tooltip` where the rendered content accepts them.
- Basic elements accept only DOM groups and optional `$model`; icons accept
  `marginT/R/B/L`, `$style` and `data-hx-*` `$attrs` only (the icon
  implementation ignores other data attributes).

### Auto-generated data-hx-* attributes

Components and page renderers write their own `data-hx-*` attributes for
internal styling, state and selectors. These are managed automatically and must
not be passed through user `$attrs`; use `$attrs` only for your own custom
attributes.

- `data-hx-model-path` — resolved reactive path of the bound model, computed
  from `$model`/`$field`, e.g. `data-hx-model-path="order.customer.name"`;
  omitted when no reactive model is bound.
- Component type markers — e.g. `data-hx-flex`, `data-hx-grid`, `data-hx-box`,
  `data-hx-panel`, `data-hx-label`, `data-hx-input`, `data-hx-select`,
  `data-hx-button`, `data-hx-table`, `data-hx-overlay`. Page roots built with
  `page.flex`/`page.grid` also carry `data-hx-page`.
- Reactive state — `data-hx-visible` (`""` visible, `"no"` hidden),
  `data-hx-disabled` and `data-hx-readonly` (`""` when active, omitted when
  not).
- Tooltip — `data-hx-tooltip-podium` on elements rendered with `$tooltip`.
- Wrappers and validation — `data-hx-with-label-box` / `-row` / `-text` /
  `-icon` for `$label`/`$labelTooltip`; `data-hx-with-check` and
  `data-hx-with-check-box` for `$check`; check messages carry `data-hx-checked`
  (`warn` or `error`) and `data-hx-label-check-msg`.
- Reflected state and props — e.g. `data-hx-checkbox-checked`,
  `data-hx-radio-checked`, `data-hx-label-text`, `data-hx-input-box`, plus
  token attributes such as `data-hx-color`, `data-hx-border`,
  `data-hx-border-radius`, `data-hx-padding-x`, `data-hx-cell-gap-x` and
  `data-hx-width`.
- App root and portal context — `data-hx-root`, `data-hx-portal-root`,
  `data-hx-theme` and `data-hx-language`.

For your own custom styles or component targeting, add project-specific
`data-*` attributes through `$attrs` as described above, and avoid `className`.
The complete generated-attribute table lives in the hx-docs `data-hx-* Attributes`
page.

### Defaults and omission

A field's `default` is the value used when the field is omitted, and its
`defaultConfig` names the `configHx*`/`HxSettings` entry that can override that
default. When the value you would write equals the effective default (the
documented default, or the host-configured override), omit the field; only
write fields whose value intentionally differs from the default. This keeps
generated nodes concise and makes real overrides obvious. Scan the host app for
`configHx*`/`HxSettings` calls when a documented default might be overridden.

### Reactive fields

The `$`-prefixed fields shared by page nodes bind a node to the reactive model:

- `$visible`, `$disabled` and `$readonly` accept a boolean, a
  `(model) => boolean` function, or a monitor `{on, handle, default?}`.
- `$change` takes `{on, handle}` or an array of rules; returning `'repaint'`
  (or an array containing it) requests a repaint.
- `$check` (supported form fields) declares the validation rule of the
  with-check wrapper: handle returns `undefined` to pass, a message string, or
  `{level, message}` (`warn`/`error`); `on` defaults to the node `$field`,
  and `scopes` limits manual check dispatch.
- `$label`, `$labelTooltip` and `$labelBox` render the component through
  `HxWithLabel`; without `$label` or `$labelTooltip` the plain component is
  rendered and `$labelBox` is ignored.
- Overlay nodes are templates registered by a unique `id` (from a direct
  constructor, a named handle shorthand such as `dialog.edit(...)`,
  `toast.info.infoToast(...)`, or a direct preset call's explicit `id`); page
  content inside them can omit `$model` because
  the model passed to `context.overlay.show(id, model)` is interposed into the
  content. Toast/alert and other overlay components keep their own dismissal
  semantics.

## Keeping it in sync

The field tables are hand-maintained files reviewed like any code (authored with
AI assistance); there is no build-time generation. When a component prop changes,
update its `fields.ts` in the same change. `test/ai-spec.test.ts` asserts each
node's fields match its field table plus the shared/DOM/wrapper fields exactly,
that required/optional stay mutually exclusive, that every element base exists,
and that every usage pattern is well-formed. `test/acceptance.test.ts` asserts
that every node has constructor/render fixtures, that every field rejects an
invalid value with a field-named error and that shared visual/reactive props
render their data attributes.

## Reading the manifest

`vocabulary.json` contains:

- `version` — package version.
- `description` — one-paragraph summary of the DSL.
- `guide` — how to read the file: tree rules, the DOM groups and tooltip,
  element handling, types lookup, shared-prop applicability, default omission,
  overlay templates, and the `patterns` array.
- `example` — a complete, valid page expression.
- `nodes` — one entry per node type.
- `wrap_nodes` — page-level wrappers (`page.flex`, `page.grid`).
- `types` — shared type names (`HxGap`, `HxColor`, ...) with allowed values.
- `bases` — per rendered element: pass-through attrs and events accepted by its
  nodes.
- `patterns` — recommended native capability usage patterns, each with `name`,
  `when`, `how`, `nodes` and `example`.

The page root is simply the outermost `$hx-flex` or `$hx-grid` node; there is no
separate page node type. Each node entry has `type`, `description`, `element`
(key into `bases`), `fields` (each with exactly one of `required: true` or
`optional: true`, `type`, optional `values`/`default`/`defaultConfig`, and a
description) and `authoring` (`factories`, `call`, optional `notes`, `wraps`,
and ordered `examples` from minimal to fully loaded).

## Why a static file

The vocabulary JSON is a plain asset. It survives tree-shaking, needs no runtime
import, and can be read directly from the published package:

```
@hxbl/page/ai/vocabulary.json
```
