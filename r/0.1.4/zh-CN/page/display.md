# 展示

展示节点渲染只读内容：文本、状态标签、提示横幅和选项显示文本。它们支持共享的 `$model`/`$field` 绑定、响应式状态和 DOM 分组——只要底层组件允许。

## `label`

构造函数：`label(text?, options?)` 或 `label(options)`。当标签通过 `$model`/`$field` 绑定到模型时，可以省略文本。

`label` 渲染 `HxLabel`：静态文本、模型值，或嵌套的页面节点/React 节点。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `text` | 页面内容 | — | 文本、页面节点或 React 节点；以 `~` 开头的字符串是 i18n 键。 |
| `color` | `HxColor` | — | 文本颜色令牌（`primary`、`success`、`warn`、`danger`、`info`、`waive`）。 |
| `opaque` | `boolean` | — | 使用 `color` 渲染不透明背景。 |
| `clickable` | `boolean` | — | 启用可点击样式。 |
| `hoverable` | `boolean` | — | 启用悬停样式。 |
| `hovered` | `boolean` | — | 强制悬停状态，与指针无关。 |
| `active` | `boolean` | — | 将标签标记为激活状态。 |
| `indent` | `boolean` | — | 在两侧内联缩进内容。 |
| `valueUseI18N` | `boolean` | `false` | 对通过 `$model`/`$field` 绑定的值执行 i18n 翻译。 |
| `format` | `HxFormats` | — | 格式化绑定值（`df`、`nf0`、`nf2` 等）；覆盖 i18n 翻译。 |
| `$label`、`$labelTooltip`、`$labelBox` | 带标签字段 | — | 设置 `$label` 或 `$labelTooltip` 时通过 `HxWithLabel` 渲染标签。 |

模型绑定的标签接受 `$model`/`$field`；支持 `$disabled`、`$visible` 和 `$change`。`data-hx-label-single-line-ellipsis` 等场景样式钩子是通过 `$attrs` 传入的可选 `data-hx-*` 属性。底层组件详情参见 [Label 组件](/components/label)。

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

构造函数：`badge(text?, options?)` 或 `badge(options)`。通过 `$model`/`$field` 绑定时可以省略文本。

基于 `HxLabel` 构建的徽章，用于状态标签、计数和标注。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `text` | 页面内容 | — | 徽章文本、页面节点或 React 节点。当设置了 `$model` 和 `$field` 时，徽章文本改为来自模型值。 |
| `color` | `HxColor` | `'primary'` | 徽章颜色主题。 |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | 视觉样式。 |
| `size` | `'sm' \| 'std'` | `'sm'` | 徽章尺寸。 |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | 圆角半径，包括胶囊半径。 |
| `paddingX` | `HxLabelPaddingX` | `'md'` | 水平内边距，包括用于对齐标签缩进的 `text-indent`。 |
| `clickable`、`hoverable`、`hovered`、`active` | `boolean` | — | 交互样式标志。 |
| `indent` | `boolean` | — | 在两侧内联缩进内容。 |
| `valueUseI18N` | `boolean` | `false` | 翻译通过 `$model`/`$field` 绑定的模型值。 |
| `format` | `HxFormats` | — | 格式化绑定值；覆盖 i18n 翻译。 |
| `$label`、`$labelTooltip`、`$labelBox` | 带标签字段 | — | 通过 `HxWithLabel` 包装。 |

徽章支持 `$disabled`、`$visible` 和 `$change`。参见 [Badge 组件](/components/badge)。

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

构造函数：`callout({kind, message, ...options})` 以及预设工厂 `callout.info`、`callout.success`、`callout.question`、`callout.warn`、`callout.error`。

带图标和消息的横幅。基础形式需要 `kind`，它可以是 `HxCalloutKind` 预设值（`info`、`success`、`question`、`warn`、`error`），也可以是自定义图标页面节点/React 节点。预设工厂会填入 kind，只需要 `message`。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| 页面内容 | — | 基础工厂必填。预设类型或自定义图标节点。 |
| `message` | 页面内容 | — | 必填。显示在图标旁边的内容。 |
| `justifyContent`、`alignItems`、`alignContent` | flex 对齐值 | — | 提示横幅容器的 flex 对齐。 |
| `gapX`、`gapY` | `HxGap` | — | 提示横幅内部的间距。 |

它还接受标准的 `HxFlex` 通用属性（尺寸、内边距、外边距、边框、单元格放置）、`$model`、DOM 分组和 `$tooltip`。

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

参见 [Callout 组件](/components/callout)。

## `optionsLabel`

构造函数：`optionsLabel({options, $field, ...options})`。`options` 和 `$field` 为必填；`$model` 可以继承。

渲染模型中选中项（或选中项列表）的显示文本。它接受[选项与选择器](/page/form-options)中描述的共享选项来源：

- `options` — 静态的 `{value, label, selectedLabel?, $visible?, $disabled?}` 数组，或同步/异步函数 `(model, context) => options`。
- `optionsDependsOn` — 其变化会重新加载动态选项的路径。
- `onOptionsChange` — `'none'`、`'clear'` 或映射函数。
- `optionsOnLoadKey`、`noOptionsKey`、`optionNotFoundKey` — 加载中、空和未找到状态的页面内容（默认为 i18n 键 `~HxCommon.SelectOptionsOnLoad`、`~HxCommon.SelectNoOptions` 和 `~HxCommon.SelectOptionNotFound`）。
- `$label`、`$labelTooltip`、`$labelBox` — 带标签包装器。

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

参见 [Options Label 组件](/components/options-label)。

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
