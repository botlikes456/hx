# 概念

页面 DSL 是 HX React 组件的声明式形式：每个节点恰好渲染一个 HX 组件，因此一棵页面树在逻辑上等同于用 React/JSX 编写相同的组件。本页解释每个节点共享的约定。

## 页面是普通数据树

构造函数返回带 `$nodeType` 判别字段的普通对象。容器的子节点位于 `$children` 中，始终放在最后。构造函数不会渲染任何内容；渲染只发生在 `renderRoot` / `renderPage` 中。

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

判别字段带有 `$` 前缀，因此永远不会与组件属性或 DOM 属性冲突。`color`、`variant` 和 `$disabled` 等组件属性位于节点的顶层。

容器节点包括 `flex`、`grid`、`box`、`panel`、`basic`、`overlay`、`dialog` 和 `drawer`。其他类似容器的节点（`tabs`、表格单元格）则在其字段中携带嵌套的页面内容。凡是字段类型为 `PageContentOrReactNode` 的内容槽位，都接受字符串、数字、React 元素、数组和嵌套的页面节点。

## 构造函数调用约定

每个构造函数都先接收父级选项、最后接收子节点；在组件无需某部分也能正常工作时，任一部分都可以省略：

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

以内容优先参数的工厂对其标签或消息遵循同样的思路：

| 调用 | 第一个参数 | 说明 |
| --- | --- | --- |
| `button(text, options?)` | 标签文本或内容 | `text` 为必填。 |
| `label(text?, options?)` | 标签文本或内容 | 通过 `$model`/`$field` 绑定时可省略 `text`；`label(options)` 也有效。 |
| `badge(text?, options?)` | 徽章文本或内容 | 通过 `$model`/`$field` 绑定时可省略 `text`；`badge(options)` 也有效。 |
| `checkbox(text?, options?)` / `radio(text?, options?)` | 控件标签文本或内容 | 控件无标签时可省略文本；`checkbox(options)` 也有效。 |
| `basic(tag, options?, children?)` | 语义标签 | `tag` 为 `HxBasicTag` 的值之一或 `fragment`。 |
| `icon(name, options?)` | 预设图标名称 | 使用 62 个内置图标名称之一。 |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | 仅选项 | 格式化变体先接收模式：`input.number(pattern, options)`。 |
| `callout({kind, message, ...})` | 仅选项 | `callout.<kind>({message, ...})` 提供预设类型。 |
| `page.flex.*` / `page.grid.*` | 选项和/或子节点 | 将构建的节点标记为页面根节点。 |

## 属性与四个分组

组件属性在节点顶层扁平化。有四个分组被单独保留，因为它们属于 DOM 关注点或页面级组合，而非组件属性：

- `$attrs` — 渲染元素的透传 DOM 属性。
- `$style` — 内联 CSS（`CSSProperties`）。
- `$events` — 签名为 `(event, model, context)` 的 DOM 事件处理函数。
- `$tooltip` — 文本、页面内容，或 `{content, position, zIndex, showDelay, hideDelay}`。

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

`$attrs` 接受对象或属性名数组：

- 对象形式将 HTML 属性映射为普通值。`data-*` 属性还额外接受一个 `(model, context) => value` 函数，在模型每次变化时重新计算。对于 `data-*` 值，`true` 渲染为空属性值，`false`/`null`/`undefined` 省略该属性，其他值会被字符串化。
- 数组形式是一种简写，适用于所有属性都是空字符串标志的情况，例如 `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`。
- 在对象形式内部，`emptyValued` 列出写成空字符串的属性，因此标志和带值属性可以混在一个对象中：

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

显式属性优先于 `emptyValued` 中的同名项。可用属性名取决于渲染元素；词汇表的 `bases` 部分按元素类型列出它们。

对于自定义样式或定位组件，优先使用 `data-*` 属性而非 `className`。组件还会自动写入自己的 `data-hx-*` 属性（`data-hx-model-path`、`data-hx-visible`、`data-hx-disabled`、包装标记、状态标记等）。不要通过 `$attrs` 传入这些自动生成的属性。

### `$events`

处理函数接收 `(event, model, context)`：

- `event` 是 React 合成事件。
- `model` 是解析后的响应式模型（显式或继承；没有时为 `undefined`）。
- `context` 是 HX 上下文（`overlay`、`checks`、tooltip、层级、主题和语言）。

可用的 `onXxx` 名称取决于渲染元素。按钮和标签的 `onClick` 处理函数受组件重复事件（AEMT）守卫保护：处理函数仍在运行时，第二次点击会被忽略；返回 Promise 的处理函数会一直持有守卫直到其完成。

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

对象形式只接受 `content`、`position`、`zIndex`、`showDelay` 和 `hideDelay`。`content` 可以是文本、页面节点或 React 节点。图标和基础元素只接受其组件所支持的 DOM 分组；详情见各自章节。

## 共享 Hx 属性

每个节点只列出其组件实际接受的共享属性。它们并非在所有节点上都可用。

| 属性 | 形式 | 含义 |
| --- | --- | --- |
| `$model` | `HxObject` | 节点读写所用的响应式模型。容器会将其（或从自身 `$field` 解析出的子模型）传播给直接子节点。 |
| `$field` | 路径字符串 | 相对于节点 `$model` 的字段路径；支持 `a.b`、`a.b.[0]`、`./`、`../` 和 `/abs`。解析后的路径会自动暴露为 `data-hx-model-path`。 |
| `$visible` | `boolean \| (model) => boolean \| monitor` | 元素是否可见（默认 `true`）。隐藏元素会获得 `data-hx-visible="no"`。 |
| `$disabled` | `boolean \| (model) => boolean \| monitor` | 元素是否禁用（默认 `false`）。 |
| `$readonly` | `boolean \| (model) => boolean \| monitor` | 输入框、格式化输入、多行文本和日期时间选择器的只读状态。 |
| `$change` | `{on, handle}` 或规则数组 | 模型变更监听器；返回 `'repaint'`（或包含它的数组）以请求重绘。 |
| 尺寸 | `minWidth`、`width`、`maxWidth`、`minHeight`、`height`、`maxHeight` | 尺寸令牌（`xs`、`sm`、`md`、`lg`、`xl`）。 |
| 内边距 | `paddingX`、`paddingY`、`paddingT`、`paddingB` | 内边距令牌（`xs`、`sm`、`md`、`lg`、`xl`、`none`）。 |
| 外边距 | `marginX`、`marginY`、`marginT`、`marginR`、`marginB`、`marginL` | 外边距令牌（`xs`、`sm`、`md`、`lg`、`xl`、`none`）。 |
| 边框 | `border`、`borderRadius` | 边框标志与圆角令牌。 |
| 单元格放置 | `flexGrow`、`flexAlignSelf`、`gridRow`、`gridRowSpan`、`gridColumn`、`gridColumnSpan`、`gridJustifySelf`、`gridAlignSelf` | flex 或 grid 父容器内的单元格放置。它们在内部映射到组件的 `fGrow` / `gCol` 样式属性。 |

适用性说明：

- `HxStdProps` 组件添加 `$visible` + `$change`；`HxEditProps` 添加 `$disabled`；只读字段添加 `$readonly`；单字段表单组件添加 `$model`/`$field`，其中 `$field` 为必填。
- `HxCommonProps` 添加尺寸、间距、边框和单元格放置属性；节点还可能根据其字段集所列接受 DOM 分组和 `$tooltip`。
- `flex`、`grid`、`panel`、`tabs`、`table` 和 `pagination` 上不存在 `$disabled`。浮层节点不接受尺寸/间距令牌；它们暴露浮层专用字段。
- `basic` 元素只接受 `$model` 和 DOM 分组；`icon` 只接受外边距、`$style` 和 `data-hx-*` 的 `$attrs`。
- `$model` 传播流经 `flex`、`grid`、`box`、`panel`、`tabs` 和 `basic`。显式的子节点 `$model` 会覆盖继承的模型。浮层模板接收传给 `context.overlay.show(id, model)` 的模型。

### 响应式状态形式

布尔、函数和 monitor 形式对 `$visible`、`$disabled` 和 `$readonly` 的工作方式相同：

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

函数形式在挂载时以及函数标识变化时求值，但不会在模型变更时重新求值。模型驱动的状态请使用 monitor 形式。在 monitor 中，`on` 是相对于 `$model` 的路径或路径数组；`handle` 返回新的布尔值；`default` 提供初始值而不调用 `handle`。对于 `$visible`，返回 `undefined` 视为 `true`；对于 `$disabled`/`$readonly` 则视为 `false`。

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

`$change` 接受一条规则或规则数组。它要求 `$model` 能解析并可订阅这些路径。返回 `null`、`undefined`、不返回任何值或任何其他值都表示不重绘。

## 模型绑定与继承

使用 [`@hxbl/data`](/data/overview) 中的 `ERO.reactive` 创建模型，用 `$model` 绑定根容器，并让后代使用 `$field`：

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

带 `$field` 的容器会在传递给子节点之前将该路径解析为子模型；嵌套容器会继续传播。因此后代节点可以省略 `$model`，并使用相对于继承模型的 `$field`。路径语法支持点路径、数组索引（`items.[0].name`）、点相对（`./name`）、父级相对（`../name`）和绝对（`/customer.name`）形式。

当模型被绑定时，渲染元素会获得带解析路径的 `data-hx-model-path`，例如 `data-hx-model-path="customer.name"`。未绑定响应式模型时则省略该属性。

## 带标签与带校验包装器

支持标签和校验的表单节点可以直接接受包装字段，而无需额外的布局节点。

### 带标签字段

`$label`、`$labelTooltip` 和 `$labelBox` 存在于标签和徽章以及受支持的表单字段上。设置 `$label` 或 `$labelTooltip` 时，节点通过 `HxWithLabel` 渲染，在组件上方添加一行标签。两者都未设置时，渲染普通组件并忽略 `$labelBox`。

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` 是页面内容。`icon` 选择 `'required'`（默认）、`'info'`、`'question'`，或任意自定义页面内容/React 节点。

### 带校验字段

`$check`、`alwaysKeepMessageDOM`、`$checkBox` 和 `$checkMsg` 存在于带校验包装器的表单节点上；上传支持 `$check` 和 `$checkMsg`，但不支持 `$checkBox`。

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

`$check` 是一条规则：

- `on` — 要监听的路径；默认是节点的 `$field`。请列出 `handle` 读取的所有字段。
- `handle(event, model, context)` — 返回 `undefined` 表示通过，返回字符串表示错误消息，或返回 `{level: 'warn' | 'error', message: ReactNode}`。
- `scopes` — 限制哪些手动 `context.checks.check(...)` 调度会执行该规则；值变更会忽略它。
- `alwaysKeepMessageDOM` — 始终渲染消息元素以防止布局抖动。

在单个 `handle` 中运行同一字段的多个校验，并返回第一个失败项。

## 国际化

传给组件的字符串若以 `~` 为前缀则是 i18n 键，例如 `label('~Common.Save')`。`~` 前缀通过已安装的 HX 语言包解析；使用 `\~` 转义字面量波浪号。模型绑定的值可以通过 label、badge 和 button 上的 `valueUseI18N` 选择启用翻译。

## 校验与渲染

`validatePage(tree)` 收集发现的每个问题而不是抛出异常。`renderRoot` 和 `renderPage` 先进行校验，然后抛出一个列出所有问题的错误。参见[运行时与校验](/page/runtime)。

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
