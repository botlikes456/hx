# 文牍

表单控件之节点，直系于响应式模型：`$field` 必填，指所读写之路径，而 `$model` 可于祖先之容器（`flex`、`grid`、`box`、`panel`、`tabs` 或 `basic`）所承时略之。除另有注者外，皆受 `$visible`、`$disabled`、`$change`，及[义理](/page/concepts)所述附标签与附校验之字段。

## `input`

构造子：`input(options)`、`input.text(options)`、`input.pwd(options)`。

- `input` 留 `type` 于 `HxInput`；`input.text` 书 `text`；`input.pwd` 书 `password`。
- `input.number(pattern, options)`、`input.integer(pattern, options)` 与 `input.datetime(pattern, options)` 乃下所述格式化输入之工厂；亦见于同一 `input` 命名空间之对象。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | 响应式模型；可承传。 |
| `$field` | 字符串 | 必填 | 所系之字段路径。 |
| `placeholder` | 页面内容 | — | 空时所显之占位；字符串仍循 `~key` 之 i18n 义。 |
| `prefix`, `suffix` | 页面内容数组 | — | 示于输入前后、`HxInputBox` 裹内之内容。 |
| `selectAll` | `boolean` | `true` | 聚焦时尽选其文。 |
| `emitChangeOnBlur` | `boolean` | `false` | 唯失焦或回车时更新模型；否则用 `emitChangeDelay`。 |
| `emitChangeDelay` | `number` | `150` | 提交前防抖之延，以毫秒计；负值钳于 `0`。 |
| `toModel` | `(value, context) => any` | — | 转显示之值为所存之模型值。 |
| `fromModel` | `(value, context) => string` | — | 转模型之值为显示之值。 |
| `$box` | DOM 组对象 | — | `HxInputBox` 裹 div 之 `$attrs` / `$style` / `$events`。 |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | 附校验之字段 | — | 附校验之裹与校验之消息。 |
| `$label`, `$labelTooltip`, `$labelBox` | 附标签之字段 | — | 输入之上标签之行。 |

渲染自择其正之 HX 组件：朴素之 `HxInput`、`HxWithCheckInput`，或相应之 `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` 之合。

### 嵌于前后之标签

为嵌饰，宜以 `label(...)` 裹其内容，而经 `$attrs` 传择入之样式钩：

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

- `data-hx-label-input-embed` —— 前／后中之每一嵌入 `HxLabel`。
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` —— 唯彼侧之文本标签（图标之标签不与）。同侧相邻之文本标签，自去重复之内距。
- `data-hx-label-svg-icon` —— 唯图标之嵌入标签；独与 `data-hx-label-input-embed` 并用。
- 若有何属性须值，则用对象之式，而于 `emptyValued` 列其无值之标。

同此诸属性，亦行于 `input` 与格式化输入之节点，以其皆经 `HxInputBox` 而渲。见[输入组件](/components/input)与[格式化输入](/components/format-input)。

## 格式化输入

构造子：

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

pattern 为首元；`options` 中 `$field` 必填。受与 `input` 相同之常选项（`placeholder`、`prefix`、`suffix`、`selectAll`、`emitChangeOnBlur`、`emitChangeDelay`、`toModel`、`fromModel`、`$box`、`$check` 字段、`$label` 字段），而复加：

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `pattern` | pattern 字符串或已解之 pattern | 必填 | `@n...`、`@i...` 或 `@d...` 之 pattern。 |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | 日期时 pattern 之模型值格式；唯效于日期时 pattern。 |
| `defaultValue` | 时之默认 | — | 日期时 pattern 之默认分段；唯效于日期时 pattern。 |
| `charPlaceholderOnEmpty` | `boolean` | — | 日期时 pattern 之输入为空时示下划线之占位；唯效于日期时 pattern。 |

校验亦核 pattern 专有之选项：`valueFormat`、`defaultValue` 与 `charPlaceholderOnEmpty` 于数、整数之 pattern 见拒。节点渲 `HxFormatInput`，或按需渲附校验／附标签之合。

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

pattern 之语法，见[格式化输入](/components/format-input)之文档。

## `textarea`

构造子：`textarea(options)`。`$field` 必填；`$model` 可承传。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | 初显之行数。 |
| `autoRows` | `boolean \| number` | — | 自长之行；为数则定行数之上限。 |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | CSS 之 resize 之行。 |
| `charLimit` | `number` | — | 字之最多数。 |
| `placeholder` | 页面内容 | — | 占位之文。 |
| `selectAll` | `boolean` | `true` | 聚焦时尽选其文。 |
| `emitChangeOnBlur` | `boolean` | `false` | 唯失焦／回车时提交。 |
| `emitChangeDelay` | `number` | `150` | 防抖之延，以毫秒计。 |
| `$box` | DOM 组对象 | — | 裹 div 之 DOM 组；具校验时，`$checkBox` 并入其中。 |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | 附校验之字段 | — | 校验之裹与消息。 |
| `$label`, `$labelTooltip`, `$labelBox` | 附标签之字段 | — | 标签之行。 |

渲 `HxTextarea`、`HxWithCheckTextarea`，或附标签之合。见[多行文](/components/textarea)。

## `checkbox`

构造子：`checkbox(text?, options?)` 或 `checkbox(options)`。`$field` 必填；`$model` 可承传。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `text` | 页面内容 | — | 标签之文、页面节点或 React 节点；构造子可选之首元。 |
| `values` | `HxCheckboxValuePair` | `[true, false]` | 选／未选之值对。第三元为断词，定模型值是选与否。 |
| `enterToSwitchValue` | `boolean` | `false` | 回车是否切换其值。 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格是否切换其值。 |
| `$check` 字段 | 附校验之字段 | — | 校验之裹与消息。 |
| `$label` 字段 | 附标签之字段 | — | 标签之行。 |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

渲 `HxCheckbox` 或 `HxWithCheckCheckbox`，可附附标签之裹。见[复选框](/components/checkbox)。

## `radio`

构造子：`radio(text?, options?)` 或 `radio(options)`。`$field` 必填；`$model` 可承传。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `text` | 页面内容 | — | 标签之文、页面节点或 React 节点；构造子可选之首元。 |
| `values` | `HxRadioValuePair` | `[true, false]` | 选／未选之值对，可附断词。 |
| `allowUnchecked` | `boolean` | `false` | 许去已选之单选框之选。 |
| `enterToSwitchValue` | `boolean` | `false` | 回车是否择此单选框。 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格是否择此单选框。 |
| `$check` 字段 | 附校验之字段 | — | 校验之裹与消息。 |
| `$label` 字段 | 附标签之字段 | — | 标签之行。 |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

渲 `HxRadio` 或 `HxWithCheckRadio`，可附附标签之裹。见[单选框](/components/radio)。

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
