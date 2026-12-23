# @hxbl/page

> This project is written by AI.

A small, readable page DSL for the HX design system. A page is written as a tree,
so the code on screen has the same shape as the page on screen.

## For AI agents

**Before writing, reviewing or fixing any page code, read
`@hxbl/page/ai/vocabulary.json`** (installed as
`node_modules/@hxbl/page/dist/ai/vocabulary.json`; in this monorepo build/read
`hx-page/dist/ai/vocabulary.json`). It is the single source of truth for nodes,
fields, defaults, layout metrics, i18n/theming rules, complete page examples and
the required page-design workflow. Also read [`AGENTS.md`](./AGENTS.md) for the
short workflow checklist.

Do not guess node names or props from memory and do not rely only on runtime
exports. When AI guidance is enabled the runtime logs a guidance message pointing
back to the vocabulary.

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

### Page Initialization

`renderRoot(node, initializer?)` and `renderPage(node, initializer?)` accept a
`PageInitOptions` object:

```ts
const element = renderRoot(ordersPage, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: (params, auth) => api.loadOrder(params.orderId, auth),
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => /* render error + retry button calling reload */
		button('Retry', {$events: {onClick: reload}}),
	Page: CustomPage // advanced: replace the default wrapper component
});
```

- `authorize` — optional async function returning the current authorization; passed to `params`/`model` flow.
- `params` — optional synchronous function returning page parameters.
- `model` — optional async `(params, auth) => model`; the result is attached as the page root `$model` before rendering.
- `ReadyPage` — optional component rendered while initialization is pending; receives `{page}`.
- `ErrorPage` — optional component rendered when `authorize`, `params` or `model` fails; receives `{page, error, reload}`, and `reload()` retries initialization.
- `Page` — advanced custom wrapper replacing the default `PageWithHxRoot` (for `renderRoot`) or `PageWithoutHxRoot` (for `renderPage`); receives `{page, options}`.

When the `page` prop changes, initialization resets and runs again. Validation
runs before initialization, so a page whose descendants bind `$field` should
carry a placeholder root `$model` (for example `ERO.reactive({})`) or disable
validation; an invalid tree renders a `<pre>` error element (listing `Path=...` /
`Message=...` lines) instead of throwing.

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
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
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
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Overlay templates with a unique id; named handle shorthands (`dialog.edit(...)`, `drawer.filters(...)`, `overlay.detail(...)`, `alert.<handle>(...)`, `toast.<handle>(...)`) fix the id to the method name, and presets use nested handles (`alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`) or an explicit `id` on direct calls. Trigger with `context.overlay.show(id, model)` from event handlers; hide from outside with `context.overlay.hide(instanceHandle, callback)` using the native handle passed to the show callback, or `findClosestHxOverlayInstance(context)?.hide(...)` inside overlay content. |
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
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Because the tree is plain data, it can be inspected, tested, stored, and generated
by AI. The page root is simply the outermost `$hx-flex` or `$hx-grid` node; there
is no separate page node type. The machine-readable vocabulary is a static JSON
asset, `ai/vocabulary.json`.

## For AI

The vocabulary is shipped as a plain JSON asset, available without running the
library:

```
@hxbl/page/ai/vocabulary.json
```

It is the single AI artifact: the library's runtime API is the DSL constructors
and render/validate functions, while all AI-facing guidance ships as JSON and
`AGENTS.md`. The file contains:

- `guide` — how to read the file: tree rules, DOM groups, `$model` propagation,
  default omission, overlay templates, patterns and references.
- `nodes` / `wrap_nodes` / `types` / `bases` — node types, fields
  (`required`/`optional`, `type`, `values`, `default`, `defaultConfig`),
  authoring factories, shared types and per-element attrs/events.
- `patterns` — scenario/workflow recipes with `tags`, `related`, `kind`
  (`page-dsl`, `runtime`, `workflow`), `exampleFormat` (`dsl`, `typescript`,
  `questions`), `when`, `how`, `nodes` and `example`; `guide` ends with a
  generated pattern index.
- `reference` — structured topics: `tokens`, `containers`, `components`,
  `data-model`, `styling`, `i18n`, `styling-hooks`, `field-semantics`,
  `native-capabilities`, `runtime`, `host-apis`, `type-shapes`, `skills`, `manifest`.
- `catalog` / `composition` — node/component inventory and composition-only
  exports.
- `page_examples` — four complete `design` JSON -> `dsl` pages (list,
  detail/edit, create form, dashboard).
- `skill_materialization` — guidance for materializing patterns/reference into
  host-project skills.

When validation fails, `renderPage` / `renderRoot` return a `<pre>` element
listing every problem (`Path=...`, `Message=...`) instead of throwing. Page
validation is enabled by default outside production and skipped in production
(`NODE_ENV=production` or `import.meta.env.PROD`/`MODE=production`); override
with `configHxPageValidation({enabled: true | false})` (`enabled: undefined`
restores the default). Each validation or render also logs a `[hx-page]` AI
guidance message pointing to the vocabulary and `AGENTS.md`, regardless of
whether validation succeeds. AI guidance (console message) follows the same
dev-on/prod-off default and `configHxPageAiGuidance({enabled: true | false})`.
Start with `guide`, then the relevant `patterns`, then `reference`/`nodes`
detail; use `page_examples` as complete references. The vocabulary must stay
self-contained against the acceptance standard in `ai/README.md` (correct DSL
usage, discoverable native capabilities, reliable/extensible styling and
layout, and a complete spec/chat delivery workflow); `test/ai-spec.test.ts`
guards the machine-checkable parts of that standard.

### Where the vocabulary comes from

Each node is described in its own directory under `ai/components/<name>/`:
`fields.ts` lists the node's component fields, shared prop groups, DOM groups
and defaults; `builder.ts` documents the node (description, factories, call
syntax, examples) and registers its `NodeSpec`. Shared prop descriptions live in
`ai/spec/common.ts`, shared type values and element bases in `ai/spec/`, and
`ai/builder/std.ts` composes the final field list. Structured reference data,
page examples and skill materialization live in `ai/reference.ts`,
`ai/page-examples.ts` and `ai/vocabulary.ts`; the build writes everything to
`dist/ai/vocabulary.json`.

`test/ai-spec.test.ts` asserts every node's field list covers its field table
and shared entries exactly, that pattern examples parse, and that every page
example DSL validates and renders.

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
    page/
      page.ts       # page entry namespace
      index.ts
    types.ts        # PredefinedPageContentNode union + shared types
    index.ts
  runtime/
    types.ts        # runtime node, validation and shared DOM-group types
    rt.ts           # HxPageRuntime, validatePage, renderPage, renderRoot
    index.ts
  index.ts
ai/               # AI vocabulary: node fields/builders + reference + examples -> dist/ai/vocabulary.json
  components/     # one directory per node: fields.ts, builder.ts, index.ts
  spec/           # shared field descriptions, element bases, shared types
  builder/        # composeFields helper
  reference.ts    # structured reference topics, catalog and composition data
  page-examples.ts # complete design JSON -> DSL examples
  types.ts        # the contract of the ai tree
  vocabulary.ts   # assembles NODES, guide, patterns and the vocabulary
  write.ts        # writes dist/ai/vocabulary.json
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
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{path: '$hx-flex[0] > $hx-button', message: 'Property[text] must be a non-empty string, a page node or a React element.'}]
```

`renderRoot` / `renderPage` call it automatically and return a `<pre>` error
element listing every problem when the tree is invalid.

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

## Documentation

- Site: <https://hxbl.vercel.app/>
- Documentation: <https://botlikes456.github.io/hx/>
- Storybook: <https://hxbl-storybook.vercel.app/page/>

## License

Non-commercial use is licensed under MIT terms. Commercial use requires free
registration and certification. See [LICENSE](./LICENSE) for details.
