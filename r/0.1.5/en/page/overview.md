# @hxbl/page

`@hxbl/page` is a small, readable page DSL for the HX design system. A page is written as a plain tree, so the code on screen has the same shape as the page on screen. Constructors return plain objects and never render anything themselves; `renderRoot` validates the tree and renders it through the same HX React components documented under [`@hxbl/components`](/components/overview).

```tsx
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

## Install

```bash
pnpm add @hxbl/page
```

`@hxbl/components` and `@hxbl/data` are pulled in automatically as runtime dependencies. Import the component stylesheet once in your app entry, for example `import '@hxbl/components/hx-components.css';`. The page DSL renders HX components but does not bundle their CSS.

## Quick Start

The example builds a flex column root with an action row and renders it with `renderRoot`. `renderRoot` validates the tree, renders it, and wraps the result in `HxRoot`, so the returned element can be mounted directly. Use `renderPage` when the application already provides an `HxRoot`.

## Choosing the Page Layout

The page root must choose its layout mode first:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Every constructor takes parent options first and children last. Either part may be omitted, so `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` and `page.flex.vertical({gapY: 'md'}, [...])` are all valid.

`page.flex` and `page.grid` build the same `$hx-flex` and `$hx-grid` nodes as the nested `flex` and `grid` constructors; the only difference is the `data-hx-page` marker they add to the root node. The page root is simply the outermost flex or grid node — there is no separate page node type.

## Options, Props and Groups

The options object flattens component props at the top level (`gapX`, `alignItems`, `$visible`, `$model`, ...). DOM attributes, CSS, event handlers and the tooltip are separate groups:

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

- `$attrs` — pass-through DOM attributes, including reactive `data-*` values.
- `$style` — inline CSS.
- `$events` — `onXxx` handlers with the `(event, model, context)` signature.
- `$tooltip` — text, a page node, or `{content, position, showDelay, hideDelay}`.

Every node accepts the groups its rendered element supports; see [Concepts](/page/concepts) for the full rules and the shared `$`-prefixed props.

## Node Catalog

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
| `datetime({...})` / `date({...})` / `time({...})` | Date-time, date and time pickers with calendar/time popup; display defaults are `@d/ymd :hns`, `@d/ymd` and `@d:hns`. |
| `upload({upload, download, ...})` | Button, drag-and-drop or gallery upload. |
| `tabs({content, ...})` | Tabs with page content headers/bodies. |
| `table({headers, columns, ...})` | Data table with sorting, filtering, fuzzy search, pagination and footer actions. |
| `pagination(options)` | Pagination control with model binding and callbacks. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Overlay templates with a unique id; named handle shorthands fix the id to the method name, and presets use nested handles or an explicit `id` on direct calls. |
| `hxc(component, options?, children?)` | Escape hatch for an HX React component with page shared props. |
| `rc(type, props?, children?)` | Advanced escape hatch for standard React components/tags. |

## Documentation Map

| Area | Page | Contents |
| --- | --- | --- |
| Guide | [Overview](/page/overview) | Install, quick start, layout roots, node catalog. |
| Guide | [Concepts](/page/concepts) | Plain data trees, shared props, model binding, validation and rendering. |
| Layout | [Layout](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, layout tokens. |
| Display | [Display](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Form | [Form Inputs](/page/form-inputs) | `input`, format inputs, `textarea`, `checkbox`, `radio`. |
| Form | [Form Options and Pickers](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Structure | [Actions and Structure](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Overlay | [Overlays](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, named handles, `context.overlay`. |
| Development | [Escape Hatches](/page/escape-hatch) | `hxc` and `rc`. |
| Development | [Runtime and Validation](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, error results. |
| Development | [AI Vocabulary](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, schema, guide and patterns. |

## Plain Data and AI Authoring

Because the tree is plain data, it can be inspected, tested, stored, and generated by AI:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

The machine-readable vocabulary is a static JSON asset shipped at `@hxbl/page/ai/vocabulary.json`; it is available without running the library and without relying on runtime exports. See [AI Vocabulary](/page/ai-vocabulary).

## License

Non-commercial use is licensed under MIT terms. Commercial use requires free registration and certification. Each commercial project must be registered separately. See [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
