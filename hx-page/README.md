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

## Quick Start

```ts
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	],
	{gapY: 'md'}
);

const element = renderRoot(ordersPage);
```

`renderRoot` validates the tree, renders it, and wraps the result in `HxRoot`, so
the returned element can be mounted directly. Use `renderPage` when the
application already provides an `HxRoot`.

## Choosing the Page Layout

The page root must choose its layout mode first:

```ts
page.flex.vertical([...], {gapY: 'md'});   // flex column
page.flex.horizontal([...], {gapX: 'md'}); // flex row
page.grid([...], {columns: 12, gapX: 'md'}); // 12/15/16-column grid
```

`page.flex.horizontal` and `page.flex.vertical` also accept `align`, `gapX`,
`gapY` and `wrap`. `page.grid` accepts `columns`, `gapX`, `gapY` and `align`.

## Vocabulary

| Node | Meaning |
| --- | --- |
| `page.flex.vertical(children, options?)` | Flex page laid out top to bottom. |
| `page.flex.horizontal(children, options?)` | Flex page laid out left to right. |
| `page.grid(children, options?)` | Grid page. Options: `columns` (12, 15, 16), `gapX`, `gapY`, `align`. |
| `flex.horizontal(children, options?)` | Nested flex row. |
| `flex.vertical(children, options?)` | Nested flex column. |
| `grid(children, options?)` | Nested grid. Options: `columns` (12, 15, 16), `gapX`, `gapY`, `align`. |
| `button(text, options?)` | Button. Options: `variant`, `color`, `disabled`, `onPress`. |
| `component(type, props?, children?)` | Advanced escape hatch; prefer a semantic constructor when one exists. |

### Layout options

| Option | Meaning |
| --- | --- |
| `gapX` | Horizontal space between children (or grid columns). |
| `gapY` | Vertical space between children (or grid rows). |
| `align` | Cross-axis alignment: `start`, `center`, `end`, `stretch`. |
| `wrap` | Allow flex children to wrap onto multiple lines. |

Option names follow the Hx convention: `gapX` / `gapY`, and the same
`X` / `Y` / `T` / `B` / `L` / `R` suffix scheme for future spacing options.

## Data Model

Constructors return plain objects and never render anything themselves:

```ts
page.flex.vertical([button('Save')], {gapY: 'md'});
// {
//   type: '$hx-flex',
//   direction: 'dir-y',
//   children: [{type: '$hx-button', text: 'Save'}],
//   gapY: 'md'
// }
```

Because the tree is plain data, it can be inspected, tested, stored, and generated
by AI. The page root is simply the outermost `$hx-flex` or `$hx-grid` node; there
is no separate page node type. The machine-readable vocabulary is a static JSON
file, `ai/vocabulary.json`, also exported at runtime as `PAGE_VOCABULARY` / `NODES`.

## For AI

The vocabulary is shipped as a plain JSON asset, so it is available without
running the library and without relying on runtime exports:

```
@hxbl/page/ai/vocabulary.json
```

It contains the node types, their fields (`required`, `values`, `description`),
and a complete example. `NODES` exposes the same data at runtime.

`NODE_TYPES` is intentionally not exported: it would only be
`NODES.map((node) => node.type)`, so nothing is lost when it is absent from a
bundle.

## Project Layout

```
src/
  model/
    components/
      flex/            # types.ts, node.ts, render.ts, validate.ts, ai.ts
      grid/
      button/
      component/
      validate-utils.ts  # validation helpers shared by multiple components
      index.ts
    page.ts         # page entry namespace
    types.ts        # PredefinedPageContentNode union + shared types
    index.ts
  runtime/
    types.ts        # runtime node and validation types
    rt.ts           # HxPageRuntime, validatePage, renderPage, renderRoot
    index.ts
  ai/
    index.ts        # aggregates every component AI spec
    README.md
  index.ts
```

Each `model/components/<name>/` directory owns its own `types.ts`, `node.ts`,
`render.ts`, `validate.ts` and `ai.ts`. `node.ts` calls
`HxPageRuntime.register(...)` at module load, so loading the model populates the
runtime registry without a central list. `runtime` does not import `model`.
Shared validation helpers live in `model/components/validate-utils.ts`.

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

Use `component` only for a component that does not have a semantic constructor yet:

```ts
import {HxTable} from '@hxbl/components';
import {component, page} from '@hxbl/page';

const tree = page.flex.vertical([component(HxTable, {columns, rows})]);
```

## License

Non-commercial use is licensed under MIT terms. Commercial use requires free
registration and certification. See [LICENSE](./LICENSE) for details.
