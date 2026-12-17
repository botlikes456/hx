# 陈列

陈列之节点，渲染只读之内容：文本、状态之标、提示横幅与选项之显示文本。凡其所本之组件许者，皆受共享之 `$model`/`$field` 系属、响应之态与 DOM 组。

## `label`

构造子：`label(text?, options?)` 或 `label(options)`。标签以 `$model`/`$field` 系于模型时，其文可略。

`label` 渲 `HxLabel`：静态之文、模型之值，或嵌套之页面节点／React 节点。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `text` | 页面内容 | — | 文、页面节点或 React 节点；以 `~` 起之字符串乃 i18n 之键。 |
| `color` | `HxColor` | — | 文字之色记号（`primary`、`success`、`warn`、`danger`、`info`、`waive`）。 |
| `opaque` | `boolean` | — | 以 `color` 渲不透明之底。 |
| `clickable` | `boolean` | — | 启可击之饰。 |
| `hoverable` | `boolean` | — | 启悬停之饰。 |
| `hovered` | `boolean` | — | 强悬停之态，不问指针。 |
| `active` | `boolean` | — | 标标签为活动。 |
| `indent` | `boolean` | — | 内容行内两侧缩之。 |
| `valueUseI18N` | `boolean` | `false` | 于经 `$model`/`$field` 所系之值施 i18n 译制。 |
| `format` | `HxFormats` | — | 格所系之值（`df`、`nf0`、`nf2`，……）；掩 i18n 之译。 |
| `$label`, `$labelTooltip`, `$labelBox` | 附标签之字段 | — | 设 `$label` 或 `$labelTooltip` 时，经 `HxWithLabel` 而渲。 |

系于模型之标签受 `$model`/`$field`；`$disabled`、`$visible` 与 `$change` 皆受。情景之样式钩，如 `data-hx-label-single-line-ellipsis`，乃择入之 `data-hx-*` 属性，经 `$attrs` 传之。所本组件之详，见[标签组件](/components/label)。

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

构造子：`badge(text?, options?)` 或 `badge(options)`。以 `$model`/`$field` 系属时，其文可略。

筑于 `HxLabel` 之徽记，用于状态之标、计数与注记。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `text` | 页面内容 | — | 徽记之文、页面节点或 React 节点。若设 `$model` 与 `$field`，则徽记之文改取自模型之值。 |
| `color` | `HxColor` | `'primary'` | 徽记之色。 |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | 外观之风格。 |
| `size` | `'sm' \| 'std'` | `'sm'` | 徽记之大小。 |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | 圆角，含药丸之圆角。 |
| `paddingX` | `HxLabelPaddingX` | `'md'` | 横之内距，含 `text-indent`，以与标签之缩进齐。 |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | 交互之饰标。 |
| `indent` | `boolean` | — | 内容行内两侧缩之。 |
| `valueUseI18N` | `boolean` | `false` | 译经 `$model`/`$field` 所系之模型值。 |
| `format` | `HxFormats` | — | 格所系之值；掩 i18n 之译。 |
| `$label`, `$labelTooltip`, `$labelBox` | 附标签之字段 | — | 经 `HxWithLabel` 裹之。 |

徽记受 `$disabled`、`$visible` 与 `$change`。见[徽记组件](/components/badge)。

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

构造子：`callout({kind, message, ...options})` 及预设之工厂 `callout.info`、`callout.success`、`callout.question`、`callout.warn`、`callout.error`。

有图标与消息之横幅。本式须 `kind`，可为 `HxCalloutKind` 之预设置（`info`、`success`、`question`、`warn`、`error`），或自定图标之页面节点／React 节点。预设之工厂自补其种，唯须 `message`。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| 页面内容 | — | 本工厂必填。预设之种或自定图标之节点。 |
| `message` | 页面内容 | — | 必填。示于图标旁之内容。 |
| `justifyContent`, `alignItems`, `alignContent` | 弹性对齐值 | — | 提示容器之弹性对齐。 |
| `gapX`, `gapY` | `HxGap` | — | 提示内之间隙。 |

亦受 `HxFlex` 标准之共享属性（尺寸、内距、外距、边、单元格位）、`$model`、DOM 组与 `$tooltip`。

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

见[提示组件](/components/callout)。

## `optionsLabel`

构造子：`optionsLabel({options, $field, ...options})`。`options` 与 `$field` 必填；`$model` 可承传。

渲模型中所选选项（或所选选项之列）之显示文本。受[选器](/page/form-options)所述共享之选项之源：

- `options` —— `{value, label, selectedLabel?, $visible?, $disabled?}` 之静态数组，或同步／异步之函数 `(model, context) => options`。
- `optionsDependsOn` —— 所变则重载动态选项之路径（诸路径）。
- `onOptionsChange` —— `'none'`、`'clear'` 或映之函数。
- `optionsOnLoadKey`、`noOptionsKey`、`optionNotFoundKey` —— 载中、空与未得三态之页面内容（默认乃 i18n 之键 `~HxCommon.SelectOptionsOnLoad`、`~HxCommon.SelectNoOptions` 与 `~HxCommon.SelectOptionNotFound`）。
- `$label`、`$labelTooltip`、`$labelBox` —— 附标签之裹。

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

见[选项标签组件](/components/options-label)。

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
