# @hxbl/page

> This project is written by AI.

A small, readable page DSL for the HX design system. A page is written as a tree,
so the code on screen has the same shape as the page on screen.

## For AI agents

**Before writing, reviewing or fixing any page code, read
`@hxbl/page/ai/bootstrap.md` first** (installed at
`node_modules/@hxbl/page/dist/ai/bootstrap.md`; in this monorepo
`hx-page/dist/ai/bootstrap.md`). It contains the compact MUST/SHOULD rules with
stable ids, both output modes, workflow and CLI. Then load only what the task
needs:

- `@hxbl/page/ai/nodes/index.json` → `nodes/<name>.json` — resolved node fields,
  types, defaults, bases and authoring (no `shared_fields` join needed).
- `@hxbl/page/ai/patterns/index.json` → `patterns/<name>.json` — scenario,
  runtime and workflow recipes.
- `@hxbl/page/ai/reference.json` — exact metrics and behavior rules.
- `@hxbl/page/ai/page-examples.json` — four complete design JSON → DSL pages.
- `@hxbl/page/ai/api/index.json` → `api/<package>.json` — every public runtime
  export of `@hxbl/data`, `@hxbl/components` and `@hxbl/page`.
- `@hxbl/page/ai/schema.json` — JSON Schema for plain JSON page trees.
- `@hxbl/page/ai/vocabulary.json` — combined grammar with `rules`, `guide`,
  `nodes`, `shared_fields`, `field_types`, `types`, `bases` and `files`.

Together they are the single source of truth for nodes, fields, defaults,
layout metrics, i18n/theming rules, complete page examples, the required
page-design workflow and every public runtime export. Also read
[`AGENTS.md`](./AGENTS.md) for the workflow checklist. The package ships the
`hx-page-ai` CLI (`npx hx-page-ai node $hx-table`, `pattern`, `api`, `rules`,
`schema`, `validate page.json`, `init`, `skills`).

Strict unknown-field validation is enabled outside production: `validatePage`
reports `Property[<field>] is not a valid field of <nodeType>` with valid fields
and a `Did you mean` suggestion. Disable with
`configHxPageValidation({strict: false})`. Do not guess node names, fields or
props from memory and do not rely only on runtime exports. When AI guidance is
enabled the runtime logs a guidance message pointing back to the bootstrap and
vocabulary.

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
is no separate page node type. The machine-readable vocabulary is a set of static
JSON assets under `ai/`, written by the build to `dist/ai/`.

## For AI

The AI assets are shipped as plain JSON, Markdown and schema files, available
without running the library:

```
@hxbl/page/ai/bootstrap.md           # compact MUST/SHOULD rules, output modes, workflow, CLI
@hxbl/page/ai/vocabulary.json        # combined grammar + rules + files pointers
@hxbl/page/ai/nodes/index.json       # compact index → nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns.json          # all patterns (also patterns/index.json → patterns/<name>.json)
@hxbl/page/ai/reference.json         # structured reference topics
@hxbl/page/ai/page-examples.json     # four design JSON → DSL examples
@hxbl/page/ai/api.json               # all exports (also api/index.json → api/<package>.json)
@hxbl/page/ai/schema.json            # JSON Schema for plain JSON page trees
```

Each file has its own `version`, `description` and `how_to_use`. Per-node,
per-pattern and per-package files are generated from the same source, so an AI
can load only the relevant slice instead of the full 700 KB asset set.
`vocabulary.json` contains:

- `how_to_use` — file map and reading order.
- `rules` — stable-id MUST/SHOULD rules (same list rendered in `bootstrap.md`).
- `guide` — how to read the file: tree rules, DOM groups, `$model` propagation,
  default omission, overlay templates, shared field resolution and type aliases.
- `nodes` / `shared_fields` / `field_types` / `wrap_nodes` / `types` / `bases` —
  node types with field entries merged over `shared_fields[entry.ref ?? entry.name]`
  (`required`/`optional`, `type`, `values`, `default`, `defaultConfig`),
  authoring factories, shared types and per-element attrs/events.
- `catalog` / `composition` — node/component inventory and composition-only
  exports.
- `files` — pointers (including compact `index` files), counts and usage notes.
- `skill_materialization` — guidance for materializing patterns/reference into
  host-project skills (or run `hx-page-ai skills`).

The split files contain:

- `patterns.json` — scenario/workflow recipes with `tags`, `related`, `kind`
  (`page-dsl`, `runtime`, `workflow`), `exampleFormat` (`dsl`, `typescript`,
  `questions`), `when`, `how`, `nodes` and `example`.
- `reference.json` — structured topics: `tokens`, `containers`, `components`,
  `data-model`, `styling`, `i18n`, `styling-hooks`, `field-semantics`,
  `native-capabilities`, `type-shapes`.
- `page-examples.json` — four complete `design` JSON -> `dsl` pages (list,
  detail/edit, create form, dashboard).
- `api.json` — every public runtime export of `@hxbl/data`, `@hxbl/components`
  and `@hxbl/page` grouped by package and usage scenario, with `when`, `rules`,
  `examples` and each export's `name`, `kind` and optional summary.

When validation fails, `renderPage` / `renderRoot` return a `<pre>` element
listing every problem (`Path=...`, `Message=...`) instead of throwing. Page
validation, **strict unknown-field checking** and AI guidance are enabled by
default outside production and disabled/skipped in production
(`NODE_ENV=production` or `import.meta.env.PROD`/`MODE=production`); override
with `configHxPageValidation({enabled, strict})` (`undefined` restores the
default). Strict mode reports unknown fields with the valid field list and a
suggestion (`Did you mean "..."?`). Each validation or render logs a `[hx-page]`
AI guidance message pointing to the bootstrap and vocabulary, regardless of
whether validation succeeds; toggle it with
`configHxPageAiGuidance({enabled: true | false})`. Start with `bootstrap.md`,
then load the index/file matching the task (`nodes/index.json`,
`patterns/index.json`, `reference.json`, `page-examples.json`,
`api/index.json` or `schema.json`) or the combined `vocabulary.json`. The assets
must stay self-contained and duplicate-free against the acceptance standard in
`ai/README.md`; `test/ai-spec.test.ts`, `test/ai-api.test.ts`,
`test/ai-assets.test.ts`, `test/ai-strict-validation.test.ts` and
`test/ai-pattern-examples.test.ts` guard the machine-checkable parts.

### Where the vocabulary comes from

Each node is described in its own directory under `ai/components/<name>/`:
`fields.ts` lists the node's component fields, shared prop groups, DOM groups
and defaults; `builder.ts` documents the node (description, factories, call
syntax, examples) and registers its `NodeSpec`. Shared prop descriptions live in
`ai/spec/common.ts`, shared type values and element bases in `ai/spec/`, and
`ai/builder/std.ts` composes the final field list. Structured reference data,
page examples, the three-package API catalog, rules, bootstrap, schema and
skill materialization live in `ai/reference.ts`, `ai/page-examples.ts`,
`ai/api.ts`, `ai/rules.ts`, `ai/bootstrap.ts` and `ai/vocabulary.ts`; the build
writes the split assets (including `nodes/`, `patterns/`, `api/`, `bootstrap.md`
and `schema.json`) to `dist/ai/`. `ai/cli.mjs` is the `hx-page-ai` CLI.

`test/ai-spec.test.ts` asserts every node's field list covers its field table
and shared entries exactly, that pattern examples parse, and that every page
example DSL validates and renders. `test/ai-pattern-examples.test.ts` evaluates
and validates every page-dsl pattern example against the runtime validator.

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
    node-fields.ts  # allowed top-level field names for strict unknown-field validation
    index.ts
  index.ts
ai/               # AI vocabulary: split assets -> dist/ai/ (JSON, bootstrap.md, schema.json, nodes/, patterns/, api/)
  rules.ts        # stable-id MUST/SHOULD rules -> bootstrap.md + vocabulary.rules
  bootstrap.ts    # compact bootstrap.md instructions
  cli.mjs         # hx-page-ai CLI (node/pattern/api/rules/schema/validate/init/skills)
  components/     # one directory per node: fields.ts, builder.ts, index.ts
  spec/           # shared field descriptions, element bases, shared types
  builder/        # composeFields helper
  reference.ts    # structured reference topics, catalog and composition data
  page-examples.ts # complete design JSON -> DSL examples
  types.ts        # the contract of the ai tree
  api.ts          # complete public runtime export catalog for the three packages
  vocabulary.ts   # assembles NODES, guide, rules, patterns, reference, examples, split assets and schema
  write.ts        # writes the combined JSON assets plus bootstrap.md, schema.json, nodes/, patterns/, api/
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
