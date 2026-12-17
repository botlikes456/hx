# 旁门

HX 之组件，多有其专有之页面节点。其余者，则有二旁门：`hxc` 以待循 HX 属性之约之 HX 组件，`rc` 以标准 React 组件或原生之标签。

## `hxc`

构造子：`hxc(component, options?, children?)`。

渲染 HX React 组件，而兼页面共享之属性。`component` 必填（组件之型或标签之名）。选项自析：

- 存于节点之共享 HX 字段：`$model`、`$field`、`$visible`、`$change`、`$disabled`、`$readonly`、`minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`、`paddingX`/`paddingY`/`paddingT`/`paddingB`、`marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`、`border`、`borderRadius`、`flexGrow`/`flexAlignSelf`、`gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`、`$attrs`、`$style`、`$events` 与 `$tooltip`。
- 其余之选项，留于 `props`，而以原样传于组件。

组件受 HX 式之属性：`$model`/`$field`、响应之态、HX 共享之布陈记号、DOM 组与所渲之提示。`$children` 以页面内容渲之，而作 React 之子传之。略 `$model` 时，父之 HX 布陈容器可循其常之模型传布而供之。`hxc` 自身非传布之界，然亦不自加传布。

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

唯于无义理之构造子之 HX 组件，乃用 `hxc`。`hxc` 校验共享之字段、组件之在、`props` 之形与 DOM 组。如 `input(...)` 之语义构造子，恒为较胜：述其节点，择其正之裹，而显其组件专有之属性于顶层。

## `rc`

构造子：`rc(component, props?, children?)`。

标准 React 组件或原生标签之进阶旁门，不施 HX 属性之理事。`props` 以原样传之；子以页面内容渲之，而作位次之子传之。`component` 必填（组件之型、`forwardRef`/`memo` 之组件，或标签之名）。

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` 不解 HX 之属性、`$model`/`$field`、`$attrs`、`$style`、`$events` 或 `$tooltip`；唯传 `props` 与所渲之子。HX 组件用 `hxc`；若 HX 组件有语义构造子，则宜用其语义构造子。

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
