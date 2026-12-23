# Layout

Layout nodes mirror the HX layout components. They accept the shared size, spacing, border and cell-placement props described in [Concepts](/page/concepts), plus the container-specific options below. Flex, grid, box, panel and basic containers propagate their model (resolved through their own `$field` first when set) to their children.

## Page Roots

A page root is an outermost `$hx-flex` or `$hx-grid` node. Build it with the `page` namespace so the root gets the `data-hx-page` marker:

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

Constructors: `flex`, `flex.horizontal`, `flex.vertical`. Call `flex(options?, children?)` or `flex(children)`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Set by `flex.horizontal` (`dir-x`) and `flex.vertical` (`dir-y`); never write it by hand. |
| `wrap` | `boolean` | `true` | Allow children to wrap onto multiple lines. |
| `justifyContent` | flex justify value | `'normal'` | Main-axis distribution (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | flex align value | `'normal'` | Cross-axis alignment (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | flex align-content value | `'normal'` | Cross-axis distribution of wrapped lines (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Horizontal/vertical gap tokens (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

The bare `flex` constructor leaves `direction` to `HxFlex`. Layout options also appear as `data-hx-*` attributes on the rendered element. Children can use `flexGrow` and `flexAlignSelf` for per-cell placement.

## `grid`

Constructors: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Call `grid(options?, children?)` or `grid(children)`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Written by `grid.c12`/`c15`/`c16`; the bare constructor leaves it to `HxGrid`. |
| `justifyItems` | grid justify-items value | `'normal'` | Inline-axis alignment of items (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | grid justify-content value | `'normal'` | Distribution of columns (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Block-axis alignment of items. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Distribution of rows. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Column and row gaps. |

Children place themselves with `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` and `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Constructor: `box(options?, children?)` or `box(children)`.

A `HxBox` grouping container with the shared size, spacing, border and cell props. It propagates its resolved model to its direct children, so nested inputs may omit `$model`.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Constructor: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

A collapsible panel with a header row and a grid body. Children render inside the body `HxGrid` and inherit the panel model.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | page content | — | Panel title; accepts a nested page node. |
| `collapsible` | `boolean` | `false` | Whether the panel can collapse. |
| `defaultCollapsed` | `boolean` | `false` | Initial collapsed state. |
| `restoreScroll` | `boolean` | `true` | Restore scroll position when toggling. |
| `headerJustifyContent` | flex justify value | `'space-between'` | Header main-axis alignment. |
| `headerAlignItems`, `headerAlignContent` | flex align values | `'start'` | Header cross-axis alignment. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Header gaps. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Header padding tokens. |
| `$header` | DOM groups object | — | `$attrs`, `$style`, `$events` of the header div. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Grid column count of the body. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | grid alignment values | `'normal'` | Body grid alignment. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Body gaps. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Body padding tokens. |
| `$body` | DOM groups object | — | `$attrs`, `$style`, `$events` of the body grid. |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

Constructor: `separator(options?)`. A leaf node with no children.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Horizontal or vertical divider. |
| `color` | `HxColor` | — | Divider color token. |
| `size` | `HxSize` | — | Line length (horizontal) or vertical height. |

Spacing uses `marginX` / `marginY`.

## `basic`

Constructor: `basic(tag, options?, children?)`.

Renders a semantic HX basic element. `tag` is one of `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt`, or `fragment`.

Basic elements do not support the HxCommonProps size/spacing tokens, `$visible` or `$disabled`; they accept only `$model` and the `$attrs` / `$style` / `$events` groups. `$events` handlers still use the `(event, model, context)` signature. The `fragment` tag renders `HxFragment` and requires a model (own or inherited).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Constructor: `icon(name, options?)`. `name` is one of the 62 built-in icon presets (`ICON_NAMES` exported by `@hxbl/page`). Icons are content, best used inside buttons, labels and callouts.

Icons accept only `marginT`/`marginR`/`marginB`/`marginL`, `$style`, and `data-hx-*` `$attrs` (an object or an array of `data-hx-*` names). They do not support other common props, tooltips or event handlers. See the [Icons](/components/icons) page for the full preset list.

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```
