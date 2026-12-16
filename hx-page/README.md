# @hxbl/page

A small, readable page DSL for the HX design system. A page is written as a tree,
so the code on screen has the same shape as the page on screen.

## Install

```bash
npm install @hxbl/page
# or
pnpm add @hxbl/page
```

`@hxbl/components` and `@hxbl/data` are pulled in automatically as runtime dependencies.
Import the component stylesheet once in your app entry (for example `import '@hxbl/components/hx-components.css';`); the page DSL renders HX components but does not bundle their CSS.

## Quick Start

```ts
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

`renderRoot` validates the tree, renders it, and wraps the result in `HxRoot`, so
the returned element can be mounted directly. Use `renderPage` when the
application already provides an `HxRoot`.

## Choosing the Page Layout

The page root must choose its layout mode first:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Every constructor takes parent options first and children last. Either part may
be omitted, so `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})`
and `page.flex.vertical({gapY: 'md'}, [...])` are all valid.

The options object flattens the component props (`gapX`, `alignItems`,
`$visible`, `$model`, ...) at the top level. DOM attributes, CSS, event handlers
and the tooltip are separate groups:

```ts
flex.vertical(
	{
		gapY: 'md',
		attrs: {'data-testid': 'orders', className: 'orders'},
		style: {minHeight: '100vh'},
		events: {onClick: (event, model, context) => (void 0)},
		tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `attrs` — pass-through DOM attributes, including reactive `data-*` values.
- `style` — inline CSS.
- `events` — `onXxx` handlers with the `(event, model, context)` signature.
- `tooltip` — text, a page node, or `{content, position, showDelay, hideDelay}`.

`page.flex.horizontal` and `page.flex.vertical` accept the `HxFlex` props except
`direction`, which the variant sets (`dir-x` / `dir-y`); the bare `page.flex`
constructor leaves `direction` to `HxFlex`, which defaults to `dir-x`.

`page.grid` accepts the `HxGrid` props except `columns`; use `page.grid.c12`,
`page.grid.c15` or `page.grid.c16` to fix the column count. The bare
`page.grid` constructor leaves `columns` to `HxGrid`, which defaults to 12.

`button` takes the label first (`text`, a string or a `PageContentNode`) and an
optional options object second. Component props such as `color`, `variant` and
`$disabled` are top level in that object; DOM events go in `events`, and
`onClick` uses the same `(event, model, context)` signature as the components.
Clicks are protected by the component's repeated-event (AEMT) guard, so a second
click while the handler is still running is ignored.

## Vocabulary

| Node | Meaning |
| --- | --- |
| `page.flex.vertical(children)` or `(options, children)` | Flex page laid out top to bottom. |
| `page.flex.horizontal(children)` or `(options, children)` | Flex page laid out left to right. |
| `page.grid(children)` or `(options, children)` | Grid page; `page.grid.c12/c15/c16` fixes the column count. |
| `flex` / `flex.horizontal` / `flex.vertical` | Nested flex container. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Nested grid container. |
| `box` | Styled grouping container with model propagation. |
| `panel` | Collapsible panel with header and grid body. |
| `separator` | Horizontal/vertical divider. |
| `basic(tag, options?, children?)` | Semantic basic element (`div`, `section`, `h1`-`h6`, lists, ...) or `fragment`. |
| `icon(name, options?)` | Built-in SVG icon preset. |
| `label(text?, options?)` / `badge(text?, options?)` | Text label and badge (model-bound, i18n/format capable). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Icon + message callout banner; `callout.info/success/question/warn/error` supply preset kinds. |
| `optionsLabel({options, $field, ...})` | Display text of the selected option(s). |
| `button(text, options?)` | Button; `text` is a string, React node or page node. |
| `actions({tailing, ...})` | Dropdown action menu with native popup/keyboard support. |
| `buttonBar` / `buttonBar.compact` | Button bar with leading/tailing groups. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Text/password input bound to `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Number, integer or datetime formatted input; datetime patterns own `valueFormat`, `defaultValue` and `charPlaceholderOnEmpty`. |
| `textarea(options)` | Multiline text input. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Single checkbox/radio controls. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Option-based multi controls and dropdowns with static/sync/async options. |
| `datetime({...})` / `date({...})` / `time({...})` | Date-time, date and time pickers with calendar/time popup; default display formats are `@d/ymd :hns`, `@d/ymd` and `@d:hns`. |
| `upload({upload, download, ...})` | Button, drag-and-drop or gallery upload. |
| `tabs({content, ...})` | Tabs with page content headers/bodies. |
| `table({headers, columns, ...})` | Data table with sorting, filtering, fuzzy search, pagination and footer actions. |
| `pagination(options)` | Pagination control with model binding and callbacks. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Overlay templates with a unique id; named handle shorthands (`dialog.edit(...)`, `drawer.filters(...)`, `overlay.detail(...)`, `alert.<handle>(...)`, `toast.<handle>(...)`) fix the id to the method name, and presets use nested handles (`alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`) or an explicit `id` on direct calls. Trigger with `context.overlay.show(id, model)` from event handlers. |
| `hxc(component, options?, children?)` | Escape hatch for an HX React component: supports `$model`/`$field`, HX common/shared props, reactive state, DOM groups, tooltip and children; component-specific props stay in `props`. |
| `rc(type, props?, children?)` | Advanced escape hatch for standard React components/tags; prefer a semantic constructor or `hxc` for HX components. |

Every node accepts component props at the top level plus the separated groups
`$attrs`, `$style`, `$events` and `$tooltip` where the component supports them.
Form fields also accept the native `$check` validation wrapper and the
`$label`/`$labelTooltip` wrapper. Not every shared Hx prop applies to every
component: check the node's field list in the vocabulary (for example
`$disabled` is absent on `flex`/`grid`/`panel`/`tabs`/`table`/`pagination`,
and overlay nodes do not take size/spacing tokens).

### Layout options

| Option | Meaning |
| --- | --- |
| `gapX` | Horizontal space between children (or grid columns). |
| `gapY` | Vertical space between children (or grid rows). |
| `alignItems` | Cross-axis alignment: `normal`, `start`, `end`, `center`, `stretch`, `baseline`. |
| `justifyContent` | Main-axis distribution: `normal`, `start`, `end`, `center`, `space-between`, `space-around`, `space-evenly` (grid also accepts `stretch`). |
| `alignContent` | Cross-axis distribution of wrapped lines: `normal`, `start`, `end`, `center`, `stretch`, `space-between`, `space-around` (grid also accepts `space-evenly`). |
| `wrap` | Allow flex children to wrap onto multiple lines. |

Option names follow the Hx convention: `gapX` / `gapY`, and the same
`X` / `Y` / `T` / `B` / `L` / `R` suffix scheme for future spacing options.

## Data Model

Constructors return plain objects and never render anything themselves:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   type: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   children: [{type: '$hx-button', text: 'Save'}]
// }
```

Because the tree is plain data, it can be inspected, tested, stored, and generated
by AI. The page root is simply the outermost `$hx-flex` or `$hx-grid` node; there
is no separate page node type. The machine-readable vocabulary is a static JSON
asset, `ai/vocabulary.json`.

## For AI

The vocabulary is shipped as a plain JSON asset, so it is available without
running the library and without relying on runtime exports:

```
@hxbl/page/ai/vocabulary.json
```

It contains the node types, their fields (`required`, `type`, `values`,
`description`), how each node is authored (`authoring.factories`,
`authoring.call`), the shared type values (`types`) and the per-element
attribute and event lists (`bases`), a complete example, and a `guide` field
that explains how to read the file. The JSON is the single AI artifact: nothing
about the vocabulary is exported at runtime.

### Where the vocabulary comes from

Each component node accepts three kinds of fields, and the vocabulary is
assembled accordingly:

- **Component props** — generated at build time by
  `ai/generate-fields.ts` from the component prop types
  (`HxExtFlexProps`, ...): names, type text and the JSDoc descriptions of the
  source interfaces, plus per-node corrections (button's required `text`).
  The result is committed as one file per node under `ai/spec/`
  (`flex.ts`, `grid.ts`, `button.ts`), alongside the generated `bases.ts`
  (per-element attrs and events) and `types.ts` (shared type names like
  `HxGap` with their allowed values, resolved once instead of per field);
  a build refreshes them, so a prop change without a regeneration shows up
  as a git diff.
- **Shared Hx props and DOM groups** — described once in
  `ai/spec/common.ts`: `$model` / `$field` / `$visible` / `$change` /
  `$disabled`, size and spacing tokens, cell position props, and the
  `attrs` / `style` / `events` / `tooltip` groups. The generator lists which
  shared props each node inherits.
- **Authoring semantics** — written per node in `ai/builder/<node>.ts`:
  description, element reference, factory list, call syntax and variant notes
  (for example `flex.horizontal` fixing `direction`).

`test/ai-spec.test.ts` asserts that every node's field list covers exactly its
generated fields plus the shared entries — nothing missing, nothing extra.

## Project Layout

```
src/
  model/
    components/
      flex/            # types.ts, node.ts, render.ts, validate.ts
      grid/
      button/
      rc/
      hxc/
      tooltip/         # tooltip helpers shared by multiple components
      utils/           # validation helpers shared by multiple components
      index.ts
    page.ts         # page entry namespace
    types.ts        # PredefinedPageContentNode union + shared types
    index.ts
  runtime/
    types.ts        # runtime node, validation and shared DOM-group types
    rt.ts           # HxPageRuntime, validatePage, renderPage, renderRoot
    index.ts
  index.ts
ai/               # AI vocabulary: spec content + builder -> dist/ai/vocabulary.json
  spec/           # spec content: per-node fields, bases, shared types, common fields
  builder/        # composes the spec content into one NodeSpec per node
  types.ts        # the contract of the ai tree
  vocabulary.ts   # assembles NODES / the vocabulary from the specs
  write.ts        # writes dist/ai/vocabulary.json
  generate-fields.ts  # derives the generated content from the component prop types
  tsconfig.json   # type-checks the ai tree (it lives outside src)
  README.md
```

Each `model/components/<name>/` directory owns its own `types.ts`, `node.ts`,
`render.ts` and `validate.ts`. `node.ts` calls
`HxPageRuntime.register(...)` at module load, so loading the model populates the
runtime registry without a central list. `runtime` does not import `model`.
Shared validation helpers live in `model/components/utils/`, and the AI
vocabulary lives entirely under `ai/` (see above).

## Validation

`validatePage(tree)` collects every problem it finds instead of throwing:

```ts
const {valid, errors} = validatePage({
	type: '$hx-flex',
	direction: 'dir-y',
	children: [{type: '$hx-button'}]
}).result();

// valid === false
// errors === [{path: '$hx-flex[0] > $hx-button', message: 'Property[text] must be a non-empty string.'}]
```

`renderRoot` / `renderPage` call it automatically and throw one error listing
every problem.

## Custom Components

Use `hxc` for an HX component that does not have a semantic constructor yet, and `rc` for standard React components or native tags:

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({
	$model: form
}, [hxc(HxInput, {$field: 'name', paddingX: 'sm'})]);
```

## Native capabilities and AI patterns

Prefer the native HX features instead of reimplementing them with custom React
state or markup: `ERO.reactive` models with container `$model` propagation and
`$field` bindings, `$check` validation with `$label`/`$labelTooltip`, reactive
`$visible`/`$disabled`/`$readonly`/`$change`, native `$tooltip`, overlay
templates triggered via `context.overlay.show(id, model)` from the event-handler `context` using direct ids or named handles such as `dialog.edit(...)`, table criteria/pagination, dynamic option sources, and the DOM groups
`$attrs`/`$style`/`$events`. The shipped vocabulary contains a `patterns` array
with use cases, recommended scenarios and examples; `ai/README.md` documents
the same guidance.

## License

Non-commercial use is licensed under MIT terms. Commercial use requires free
registration and certification. See [LICENSE](./LICENSE) for details.
