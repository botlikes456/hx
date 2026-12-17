# Concepts

The page DSL is the declarative form of the HX React components: every node renders exactly one HX component, so a page tree is logically identical to writing the same components in React/JSX. This page explains the conventions shared by every node.

## A Page Is a Plain Data Tree

Constructors return plain objects with a `$nodeType` discriminator. Container children live in `$children`, always last. No constructor renders anything; rendering happens only in `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

The discriminator is `$`-prefixed so it can never collide with a component prop or a DOM attribute. Component props such as `color`, `variant` and `$disabled` sit at the top level of the node.

Container nodes are `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` and `drawer`. Other container-like nodes (`tabs`, table cells) carry nested page content in their fields instead. Content slots accept strings, numbers, React elements, arrays and nested page nodes wherever the field type is `PageContentOrReactNode`.

## Constructor Calling Conventions

Every constructor takes parent options first and children last; either part may be omitted where the component makes sense without it:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Factories with a content-first argument follow the same idea for their label or message:

| Call | First argument | Notes |
| --- | --- | --- |
| `button(text, options?)` | label text or content | `text` is required. |
| `label(text?, options?)` | label text or content | Omit `text` when bound through `$model`/`$field`; `label(options)` is also valid. |
| `badge(text?, options?)` | badge text or content | Omit `text` when bound through `$model`/`$field`; `badge(options)` is also valid. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | control label text or content | Omit the text when the control is unlabeled; `checkbox(options)` is also valid. |
| `basic(tag, options?, children?)` | semantic tag | `tag` is one of the `HxBasicTag` values or `fragment`. |
| `icon(name, options?)` | preset icon name | Uses one of the 62 built-in icon names. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | options only | Format variants take the pattern first: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | options only | `callout.<kind>({message, ...})` supplies the preset kind. |
| `page.flex.*` / `page.grid.*` | options and/or children | Marks the built node as the page root. |

## Props and the Four Groups

Component props are flattened at the top level of a node. Four groups are kept apart because they are DOM concerns or page-level composition rather than component props:

- `$attrs` — pass-through DOM attributes of the rendered element.
- `$style` — inline CSS (`CSSProperties`).
- `$events` — DOM event handlers with the `(event, model, context)` signature.
- `$tooltip` — text, page content, or `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` accepts an object or an array of attribute names:

- The object form maps HTML attributes to plain values. `data-*` attributes additionally accept a `(model, context) => value` function, recomputed from the model on every change. For `data-*` values, `true` renders as an empty attribute value, `false`/`null`/`undefined` omit the attribute, and other values are stringified.
- The array form is shorthand when every attribute is an empty-string flag, for example `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- Inside the object form, `emptyValued` lists attributes written as the empty string, so flags and valued attributes can be mixed in one object:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Explicit properties take precedence over the same name in `emptyValued`. The available attribute names depend on the rendered element; the vocabulary's `bases` section lists them per element type.

For custom styling or locating components, prefer `data-*` attributes over `className`. Components also write their own `data-hx-*` attributes automatically (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, wrapper markers, state markers, ...). Do not pass those generated attributes through `$attrs`.

### `$events`

Handlers receive `(event, model, context)`:

- `event` is the React synthetic event.
- `model` is the resolved reactive model (explicit or inherited; `undefined` when none).
- `context` is the HX context (`overlay`, `checks`, tooltip, hierarchy, theme and language).

The available `onXxx` names depend on the rendered element. Button and label `onClick` handlers are protected by the component repeated-event (AEMT) guard: while a handler is still running, a second click is ignored; a promise-returning handler holds the guard until it settles.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

The object form accepts exactly `content`, `position`, `zIndex`, `showDelay` and `hideDelay`. `content` may be text, a page node or a React node. Icons and basic elements accept only the DOM groups their component supports; see their sections for details.

## Shared Hx Props

Each node lists only the shared props its component actually accepts. They are not available on every node.

| Prop | Forms | Meaning |
| --- | --- | --- |
| `$model` | `HxObject` | Reactive model the node reads and writes. Containers propagate it (or the sub-model resolved from their own `$field`) to direct children. |
| `$field` | path string | Field path relative to the node's `$model`; supports `a.b`, `a.b.[0]`, `./`, `../` and `/abs`. The resolved path is exposed automatically as `data-hx-model-path`. |
| `$visible` | boolean \| `(model) => boolean` \| monitor | Whether the element is visible (default `true`). Hidden elements get `data-hx-visible="no"`. |
| `$disabled` | boolean \| `(model) => boolean` \| monitor | Whether the element is disabled (default `false`). |
| `$readonly` | boolean \| `(model) => boolean` \| monitor | Read-only state on input, format-input, textarea and datetime pickers. |
| `$change` | `{on, handle}` \| array of rules | Model-change listener; return `'repaint'` (or an array containing it) to request a repaint. |
| Sizes | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Size tokens (`xs`, `sm`, `md`, `lg`, `xl`). |
| Padding | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Padding tokens (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Margin | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Margin tokens (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Border | `border`, `borderRadius` | Border flag and radius token. |
| Cell placement | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Cell placement inside a flex or grid parent. They map to the component's `fGrow` / `gCol` style props internally. |

Applicability notes:

- `HxStdProps` components add `$visible` + `$change`; `HxEditProps` adds `$disabled`; read-only fields add `$readonly`; single-field form components add `$model`/`$field` with `$field` required.
- `HxCommonProps` adds the size, spacing, border and cell-placement props; nodes may also accept the DOM groups and `$tooltip` as listed on their field set.
- `$disabled` is absent on `flex`, `grid`, `panel`, `tabs`, `table` and `pagination`. Overlay nodes do not take size/spacing tokens; they expose overlay-specific fields instead.
- `basic` elements accept only `$model` and the DOM groups; `icon` accepts margins, `$style` and `data-hx-*` `$attrs` only.
- `$model` propagation passes through `flex`, `grid`, `box`, `panel`, `tabs` and `basic`. An explicit child `$model` overrides the inherited one. Overlay templates receive the model passed to `context.overlay.show(id, model)`.

### Reactive state forms

The boolean, function and monitor forms work the same way for `$visible`, `$disabled` and `$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

The function form is evaluated at mount and when the function identity changes, but it is not re-evaluated on model changes. Use the monitor form for model-driven state. In a monitor, `on` is a path or array of paths relative to `$model`; `handle` returns the new boolean; `default` supplies the initial value without calling `handle`. An `undefined` return is treated as `true` for `$visible` and `false` for `$disabled`/`$readonly`.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` accepts a rule or an array of rules. It requires `$model` to resolve and subscribe to the paths. Return `null`, `undefined`, nothing or any other value for no repaint.

## Model Binding and Inheritance

Create a model with `ERO.reactive` from [`@hxbl/data`](/data/overview), bind the root container with `$model`, and let descendants use `$field`:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

A container with `$field` resolves that path as a sub-model before passing it to children; nested containers continue the propagation. Descendant nodes can therefore omit `$model` and use `$field` relative to the inherited model. Path syntax supports dot paths, array indexes (`items.[0].name`), dot-relative (`./name`), parent-relative (`../name`) and absolute (`/customer.name`) forms.

When a model is bound, the rendered element gets `data-hx-model-path` with the resolved path, for example `data-hx-model-path="customer.name"`. It is omitted when no reactive model is bound.

## With-Label and With-Check Wrappers

Form nodes that support labeling and validation accept the wrapper fields directly instead of requiring extra layout nodes.

### With-label fields

`$label`, `$labelTooltip` and `$labelBox` exist on label and badge and on the supported form fields. With `$label` or `$labelTooltip`, the node renders through `HxWithLabel`, adding a label row above the component. Without either, the plain component renders and `$labelBox` is ignored.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` is page content. `icon` selects `'required'` (default), `'info'`, `'question'`, or any custom page content/React node.

### With-check fields

`$check`, `alwaysKeepMessageDOM`, `$checkBox` and `$checkMsg` exist on form nodes with a with-check wrapper; upload supports `$check` and `$checkMsg` but not `$checkBox`.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` is a single rule:

- `on` — path(s) to monitor; defaults to the node `$field`. List every field `handle` reads.
- `handle(event, model, context)` — return `undefined` to pass, a string for an error message, or `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — limits which manual `context.checks.check(...)` dispatches run the rule; value changes ignore it.
- `alwaysKeepMessageDOM` — always render the message element to prevent layout shift.

Run several checks of one field inside one `handle` and return the first failure.

## Internationalization

Strings passed to components are i18n keys when prefixed with `~`, for example `label('~Common.Save')`. The `~` prefix is resolved through the installed HX language pack; escape a literal tilde with `\~`. Model-bound values can opt into translation with `valueUseI18N` on label, badge and button.

## Validation and Rendering

`validatePage(tree)` collects every problem it finds instead of throwing. `renderRoot` and `renderPage` validate first and return a `<pre>` error element listing every problem when the tree is invalid. See [Runtime and Validation](/page/runtime).

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
