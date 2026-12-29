# Runtime and Validation

Constructors only build plain data. The runtime validates the tree and renders it into HX React elements. The public entry points are exported from the package root along with the node types and the `HxPageRuntime` class.

## Rendering

### `renderRoot(node, initializer?)`

Validates the tree, renders it, and wraps the result in `HxRoot`, so the returned element can be mounted directly without additional provider setup. The root node must be a `$hx-flex` or `$hx-grid` node (use `page.flex` or `page.grid` to mark it as the page root).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Validates the tree and renders it without wrapping in `HxRoot`. Use it when the application already provides an `HxRoot` (for example inside an app shell or the docs demos). Both `renderRoot` and `renderPage` accept optional [`PageInitOptions`](#page-initialization). When the tree is invalid they return a `<pre>` element instead of throwing; the element's text lists every validation problem as numbered `Path=..., Message=...` lines:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

Rendering walks the tree recursively: page nodes dispatch to the registered renderer for their `$nodeType`, arrays and content slots are rendered recursively, and React nodes pass through unchanged.

### Page Initialization

`renderRoot(node, initializer?)` and `renderPage(node, initializer?)` accept a `PageInitOptions` object for page-level async setup:

| Option | Type | Behavior |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Optional. Resolves the current authorization, passed to the model fetch. |
| `params` | `() => PageParameters` | Optional. Synchronously reads page parameters, passed to the model fetch. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Optional. Fetches the page model; the result is attached as the root `$model` before rendering. |
| `ReadyPage` | `FC<ReadyPageProps>` | Optional. Renders `{page}` while initialization is pending. |
| `ErrorPage` | `FC<ErrorPageProps>` | Optional. Renders `{page, error, reload}` when `authorize`, `params` or `model` throws; calling `reload()` resets and retries initialization. |
| `Page` | `FC<PageProps>` | Optional advanced wrapper replacing the default `PageWithHxRoot` (for `renderRoot`) or `PageWithoutHxRoot` (for `renderPage`); receives `{page, options}`. |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

Initialization runs when the page mounts and resets/re-runs whenever the `page` prop changes. `authorize`, `params` and `model` run in that order; a failure sets the error state and renders `ErrorPage` instead of the page. Validation runs before initialization, so a page whose descendants bind `$field` should carry a placeholder root `$model` (as above) or disable validation.

## Validation

### `validatePage(tree)`

Validates any tree produced by constructors or written as plain data and collects every problem instead of throwing. The returned collector has `result()`:

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

A node without a `$nodeType` reports the node path itself:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

The result shape is:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

Paths identify the failing node and field: the root path is the root `$nodeType`; children are addressed as `parent[index] > $hx-child`; nested fields use `parent.field` or `parent > $tooltip > $hx-child`.

Validation checks:

- Node shape and `$nodeType` presence and registration; unknown node types report `Unknown node type "..."`.
- Required fields, field types, enum values, literal values and content values (non-empty strings, page nodes, React nodes, arrays).
- Reactive state, change rules, validation rules, tooltip keys/positions/delays, DOM groups (`$attrs`/`$style`/`$events`) and with-label/with-check fields.
- Model binding: `$model` is required unless an ancestor container provides it through model propagation; `$field` is required on single-field form nodes.
- Overlay template ids: ids must be unique across the whole page tree (unless the same node object is referenced twice, which is still rejected as a duplicate), ignoring model data and React elements during the walk.

### Configuration Switches

Validation and the `[hx-page]` AI guidance console message are enabled by default outside production and disabled in production (`NODE_ENV=production` or `import.meta.env.PROD` / `MODE=production`). In production, `validatePage(tree).result()` returns `{valid: true, errors: []}` without walking the tree, and `renderPage` / `renderRoot` render directly.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

The guidance message is logged on each validation or render regardless of whether validation succeeds or fails, independently of the validation switch.

## Exports and Types

The package root (`@hxbl/page`) exports:

- Constructors: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Constants: `ICON_NAMES`.
- Runtime: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Types: node and option types such as `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode`, and the component-specific node/options types.

`HxPageRuntime` is the class behind the exported runtime helpers. It holds the node registry (`register(type, render, validate)`), the `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode` methods, node factory helpers (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) and shared helpers (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Standard pages do not need to call it directly; it is public for advanced integrations and custom node work.

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
