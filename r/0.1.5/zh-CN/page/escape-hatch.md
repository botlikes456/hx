# 扩展入口

大多数 HX 组件都有专用的页面节点。另外两个扩展入口覆盖其余情况：`hxc` 用于遵循 HX 属性约定的 HX 组件，`rc` 用于标准 React 组件或原生标签。

## `hxc`

构造函数：`hxc(component, options?, children?)`。

使用页面共享属性渲染 HX React 组件。`component` 为必填（组件类型或标签名）。选项会被自动拆分：

- 存储在节点上的共享 HX 字段：`$model`、`$field`、`$visible`、`$change`、`$disabled`、`$readonly`、`minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`、`paddingX`/`paddingY`/`paddingT`/`paddingB`、`marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`、`border`、`borderRadius`、`flexGrow`/`flexAlignSelf`、`gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`、`$attrs`、`$style`、`$events` 和 `$tooltip`。
- 其他所有选项保留在 `props` 中并原样传给组件。

组件接收 HX 风格属性：`$model`/`$field`、响应式状态、HX 通用布局令牌、DOM 分组和渲染后的提示信息。`$children` 作为页面内容渲染并作为 React 子节点传递。省略 `$model` 时，父级 HX 布局容器可以通过正常的模型传播提供它。`hxc` 本身不是传播边界，但也不会自行添加传播。

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

仅对没有语义构造函数的 HX 组件使用 `hxc`。`hxc` 会校验共享字段、组件存在性、`props` 形状和 DOM 分组。像 `input(...)` 这样的语义构造函数始终是更优选择：它文档化了节点、选择了正确的包装器，并在顶层暴露组件专属属性。

## `rc`

构造函数：`rc(component, props?, children?)`。

用于标准 React 组件或原生标签、不带 HX 属性处理的高级扩展入口。`props` 原样传递；子节点作为页面内容渲染并作为位置子节点传递。`component` 为必填（组件类型、`forwardRef`/`memo` 组件或标签名）。

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` 不解析 HX 属性、`$model`/`$field`、`$attrs`、`$style`、`$events` 或 `$tooltip`；它只传递 `props` 和渲染后的子节点。对于 HX 组件请使用 `hxc`，而对已有语义构造函数的 HX 组件优先使用语义构造函数。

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
