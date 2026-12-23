# Escape Hatches

Most HX components have a dedicated page node. Two escape hatches cover the rest: `hxc` for HX components that follow the HX prop conventions, and `rc` for standard React components or native tags.

## `hxc`

Constructor: `hxc(component, options?, children?)`.

Renders an HX React component with page shared props. `component` is required (a component type or tag name). Options are split automatically:

- Shared HX fields stored on the node: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` and `$tooltip`.
- Every other option stays in `props` and is passed to the component unchanged.

The component receives HX-style props: `$model`/`$field`, reactive state, HX common layout tokens, DOM groups and the rendered tooltip. `$children` are rendered as page content and passed as React children. When `$model` is omitted, parent HX layout containers can provide it through their normal model propagation. `hxc` itself is not a propagation boundary, but it does not add propagation on its own either.

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

Use `hxc` only for HX components that have no semantic constructor. `hxc` validates shared fields, component presence, `props` shape and DOM groups. A semantic constructor such as `input(...)` is always preferable: it documents the node, selects the right wrapper, and exposes the component-specific props at the top level.

## `rc`

Constructor: `rc(component, props?, children?)`.

The advanced escape hatch for a standard React component or native tag without HX prop handling. `props` are passed through as-is; children are rendered as page content and passed as positional children. `component` is required (a component type, `forwardRef`/`memo` component, or tag name).

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` does not resolve HX props, `$model`/`$field`, `$attrs`, `$style`, `$events` or `$tooltip`; it only passes `props` and rendered children. Use `hxc` for HX components, and prefer a semantic constructor for HX components that have one.

#### Demo: escape

```tsx
import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {flex, hxc, label, page, rc, renderPage} from '@hxbl/page';

const model = ERO.reactive({name: 'Ada Lovelace'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		hxc(HxInput, {
			$field: 'name',
			placeholder: 'Name',
			paddingX: 'sm',
			$attrs: {'data-testid': 'escape-hx-input'}
		}),
		flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
			label('Rendered by rc:'),
			rc('strong', {'data-testid': 'escape-rc-text'}, ['rich React content'])
		])
	])
);
```
