# 表单输入

表单控件节点直接绑定到响应式模型：`$field` 为必填，指定读写的路径；当从祖先容器（`flex`、`grid`、`box`、`panel`、`tabs` 或 `basic`）继承时，可以省略 `$model`。除非另有说明，它们都支持 `$visible`、`$disabled`、`$change`，以及[概念](/page/concepts)中描述的带标签字段和带校验字段。

## `input`

构造函数：`input(options)`、`input.text(options)`、`input.pwd(options)`。

- `input` 将 `type` 交由 `HxInput` 决定；`input.text` 写入 `text`；`input.pwd` 写入 `password`。
- `input.number(pattern, options)`、`input.integer(pattern, options)` 和 `input.datetime(pattern, options)` 是下文描述的格式化输入工厂；它们也可在同一个 `input` 命名空间对象上使用。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | 响应式模型；可以继承。 |
| `$field` | string | 必填 | 要绑定的字段路径。 |
| `placeholder` | 页面内容 | — | 为空时显示的占位文本；字符串保留 `~key` i18n 语义。 |
| `prefix`、`suffix` | 页面内容数组 | — | 显示在 HxInputBox 包装器内输入框之前/之后的内容。 |
| `selectAll` | `boolean` | `true` | 聚焦时选中所有文本。 |
| `emitChangeOnBlur` | `boolean` | `false` | 仅在失焦或按 Enter 时更新模型；否则应用 `emitChangeDelay`。 |
| `emitChangeDelay` | `number` | `150` | 提交前的防抖延迟（毫秒）；负值会被限制为 `0`。 |
| `toModel` | `(value, context) => any` | — | 将显示值转换为存储的模型值。 |
| `fromModel` | `(value, context) => string` | — | 将模型值转换为显示值。 |
| `$box` | DOM 分组对象 | — | HxInputBox 包装 div 的 `$attrs` / `$style` / `$events`。 |
| `$check`、`alwaysKeepMessageDOM`、`$checkBox`、`$checkMsg` | 带校验字段 | — | 带校验包装器和校验消息。 |
| `$label`、`$labelTooltip`、`$labelBox` | 带标签字段 | — | 输入框上方的标签行。 |

渲染时会自动选择正确的 HX 组件：普通的 `HxInput`、`HxWithCheckInput`，或相应的 `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` 组合。

### 内嵌前缀与后缀标签

对于内嵌装饰，将内容包裹在 `label(...)` 中，并通过 `$attrs` 传入可选样式钩子：

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — 前缀/后缀内的每个内嵌 `HxLabel`。
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — 仅该侧的文本标签（绝不用于图标标签）。同一侧相邻的文本标签会自动去掉重复的内边距。
- `data-hx-label-svg-icon` — 仅含图标的内嵌标签；只能与 `data-hx-label-input-embed` 结合使用。
- 如果任何属性需要值，请使用对象形式，并用 `emptyValued` 列出标志。

这些属性在 `input` 和格式化输入节点上都有效，因为它们都通过 `HxInputBox` 渲染。参见 [Input 组件](/components/input)和[格式化输入](/components/format-input)。

## 格式化输入

构造函数：

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

模式是第一个参数；`options` 中的 `$field` 为必填。它们接受与 `input` 相同的通用输入选项（`placeholder`、`prefix`、`suffix`、`selectAll`、`emitChangeOnBlur`、`emitChangeDelay`、`toModel`、`fromModel`、`$box`、`$check` 字段、`$label` 字段），并新增：

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `pattern` | 模式字符串或已解析模式 | 必填 | `@n...`、`@i...` 或 `@d...` 模式。 |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | 日期时间模式的模型值格式；仅对日期时间模式有效。 |
| `defaultValue` | 时间默认部分 | — | 日期时间模式的默认部分；仅对日期时间模式有效。 |
| `charPlaceholderOnEmpty` | `boolean` | — | 日期时间模式输入为空时显示下划线占位符；仅对日期时间模式有效。 |

校验还会检查模式专属选项：在数字和整数模式上拒绝 `valueFormat`、`defaultValue` 和 `charPlaceholderOnEmpty`。节点会渲染 `HxFormatInput`，或按需渲染带校验/带标签组合。

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

模式语法参见[格式化输入](/components/format-input)文档。

## `textarea`

构造函数：`textarea(options)`。`$field` 为必填；`$model` 可以继承。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | 初始可见行数。 |
| `autoRows` | `boolean \| number` | — | 自动增长行为；数字设置行数上限。 |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | CSS 调整大小行为。 |
| `charLimit` | `number` | — | 最大字符数。 |
| `placeholder` | 页面内容 | — | 占位文本。 |
| `selectAll` | `boolean` | `true` | 聚焦时选中所有文本。 |
| `emitChangeOnBlur` | `boolean` | `false` | 仅在失焦/按 Enter 时提交。 |
| `emitChangeDelay` | `number` | `150` | 防抖延迟（毫秒）。 |
| `$box` | DOM 分组对象 | — | 包装 div 的 DOM 分组；启用校验时，`$checkBox` 会合并进其中。 |
| `$check`、`alwaysKeepMessageDOM`、`$checkBox`、`$checkMsg` | 带校验字段 | — | 校验包装器和消息。 |
| `$label`、`$labelTooltip`、`$labelBox` | 带标签字段 | — | 标签行。 |

渲染 `HxTextarea`、`HxWithCheckTextarea`，或带标签组合。参见 [Textarea](/components/textarea)。

## `checkbox`

构造函数：`checkbox(text?, options?)` 或 `checkbox(options)`。`$field` 为必填；`$model` 可以继承。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `text` | 页面内容 | — | 标签文本、页面节点或 React 节点；可选的首个构造函数参数。 |
| `values` | `HxCheckboxValuePair` | `[true, false]` | 选中/未选中的值对。第三个元素是判定模型值是否选中的谓词。 |
| `enterToSwitchValue` | `boolean` | `false` | Enter 是否切换值。 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格是否切换值。 |
| `$check` 字段 | 带校验字段 | — | 校验包装器和消息。 |
| `$label` 字段 | 带标签字段 | — | 标签行。 |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

渲染 `HxCheckbox` 或 `HxWithCheckCheckbox`，并可选带标签包装。参见 [Checkbox](/components/checkbox)。

## `radio`

构造函数：`radio(text?, options?)` 或 `radio(options)`。`$field` 为必填；`$model` 可以继承。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `text` | 页面内容 | — | 标签文本、页面节点或 React 节点；可选的首个构造函数参数。 |
| `values` | `HxRadioValuePair` | `[true, false]` | 选中/未选中的值对，可选带谓词。 |
| `allowUnchecked` | `boolean` | `false` | 允许清除已选中的单选按钮。 |
| `enterToSwitchValue` | `boolean` | `false` | Enter 是否选中单选按钮。 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格是否选中单选按钮。 |
| `$check` 字段 | 带校验字段 | — | 校验包装器和消息。 |
| `$label` 字段 | 带标签字段 | — | 标签行。 |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

渲染 `HxRadio` 或 `HxWithCheckRadio`，并可选带标签包装。参见 [Radio](/components/radio)。

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```
