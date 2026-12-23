# 选项与选择器

本页涵盖基于选项的控件、日期/时间选择器和上传。与表单输入一样，它们通过 `$field` 绑定到响应式模型（`$model` 可继承），支持下文提到的带校验和带标签字段，并在组件允许的情况下接受 DOM 分组和 `$tooltip`。

## 共享选项来源

`mCheckbox`、`mRadio`、`select`、`mSelect` 和 `optionsLabel` 共享同一种选项模型。

选项为 `{value, label, selectedLabel?, $visible?, $disabled?}`。`label` 和 `selectedLabel` 接受页面内容（字符串、页面节点、React 节点）。

`options` 为必填，接受：

- 静态选项数组；或
- 同步/异步提供函数 `(model, context) => options | Promise<options>`。

提供函数接收模型和 HX 上下文，因此可以读取绑定的模型。使用 `optionsDependsOn`（路径或路径数组）在模型路径变化时重新加载动态选项。`onOptionsChange` 控制选项变化时的行为：`'none'`、`'clear'`（默认）或映射函数 `(options) => option | undefined`。

加载中/空文本字段接受页面内容，默认为 HX i18n 键：`optionsOnLoadKey`（`~HxCommon.SelectOptionsOnLoad`）和 `noOptionsKey`（`~HxCommon.SelectNoOptions`）。

## `mCheckbox`

构造函数：`mCheckbox(options)`。`options` 和 `$field` 为必填。

多选项复选框组。绑定的模型值是选中值的数组。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `options` | 选项来源 | 必填 | 静态数组或提供函数。 |
| `$field` | string | 必填 | 绑定到选中数组的模型路径。 |
| `optionsDependsOn` | string \| string[] | — | 重新加载动态选项的路径。 |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | 选项变化时的行为。 |
| `toModel` / `fromModel` | function | — | 在控件值数组与存储的模型值之间转换。 |
| `maxChecked` | `number` | — | 最多可勾选的选项数。 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | 组的布局方向。 |
| `lanes` | `number` | — | 布局中的泳道数量。 |
| `gapX`、`gapY` | `HxGap` | — | 选项之间的间距。 |
| `enterToSwitchValue` | `boolean` | — | Enter 是否切换选项。 |
| `spaceToSwitchValue` | `boolean` | — | 空格是否切换选项。 |
| `optionsOnLoadKey`、`noOptionsKey` | 页面内容 | i18n 默认值 | 加载中/空文本。 |
| `$check` 字段 | 带校验字段 | — | 校验包装器和消息。 |
| `$label` 字段 | 带标签字段 | — | 标签行。 |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

参见 [MCheckbox](/components/mcheckbox)。

## `mRadio`

构造函数：`mRadio(options)`。`options` 和 `$field` 为必填。

多选项单选组。绑定的模型值是选中选项的值。

它接受与 `mCheckbox` 相同的选项来源字段（`options`、`optionsDependsOn`、`onOptionsChange`、`direction` 默认 `'dir-y'`、`lanes`、`gapX`、`gapY`、`enterToSwitchValue`、`spaceToSwitchValue`、`optionsOnLoadKey`、`noOptionsKey`、`$check` 字段和 `$label` 字段）。`mRadio` 不接受 `toModel`/`fromModel` 或 `maxChecked`。

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

参见 [MRadio](/components/mradio)。

## `select`

构造函数：`select(options)`。`options` 和 `$field` 为必填。

单选下拉框，支持静态、同步或异步选项、筛选、排序、弹出层定位、键盘支持，以及可选的校验/标签包装器。

通用选项：`options`、`optionsDependsOn`、`onOptionsChange`（默认 `'clear'`）、`clearable`、`filter`、`sort`、`selectedLabel`、`downIcon`、`placeholder`（默认 `true`）、`placeholderKey`（`~HxCommon.SelectPlaceholder`）、`filterPlaceholderKey`（`~HxCommon.SelectFilterPlaceholder`）、`optionsOnLoadKey`、`noOptionsKey`、`showSelectedOnPopupOpen`（默认 `true`）、`filterWhenOptionExceed`（默认 `8`）、`minPopupWidth`、`maxPopupHeight`（默认 `258`）、`zIndex`、`gapToEdge`、`sameWidthAtMinimum`（默认 `true`）、`enterToOpenPopup`（默认 `false`）、`spaceToOpenPopup`（默认 `true`）、`popupPosition`（`top`/`bottom`）、`popupAlignTo`（`left`/`right`）、`$check` 字段和 `$label` 字段。

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

参见 [Select](/components/select)。

## `mSelect`

构造函数：`mSelect(options)`。`options` 和 `$field` 为必填。

多选下拉框。模型值是数组（或通过 `toModel`/`fromModel` 转换）。它共享 `select` 的选项并新增：

- `compact` — 紧凑显示选中的值。
- `toModel` / `fromModel` — 在值数组与存储的模型值之间转换。
- `selectedLabel` — 自定义选中标签渲染器。
- `clearable` 默认为 `true`（而 `select` 默认为 `false`）。

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

参见 [MSelect](/components/mselect)。

## 日期和时间选择器

构造函数：`datetime(options)`、`date(options)`、`time(options)`。`$field` 为必填；`$model` 可以继承。

三者都渲染 `HxDateTimePicker`（或带校验 / 带标签组合），带有格式化输入和日历/时间弹出层。其显示格式按类型设置默认值：

| 节点 | 默认 `displayFormat` |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

如果 `displayFormat`/`availableParts` 未覆盖完整日期或有效的时间序列，选择器会降级为 `HxFormatInput`。除非设置了 `valueFormat`，模型值格式遵循配置的 datetime/date/time 根默认值。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `displayFormat` | 格式字符串或函数 | 类型默认值 | Hx 显示模式（`@d...`）、dayjs 格式字符串，或返回 ReactNode 的函数。 |
| `availableParts` | `HxDateTimeRelatedFormat` | — | 当 `displayFormat` 为格式字符串或函数时可用日期/时间部分。 |
| `defaultValue` | 默认部分 | — | 模型值缺失时使用，并用于补全部分值。 |
| `valueFormat` | `HxDateTimeRelatedFormat` | 配置的默认值 | 模型值格式。 |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 一周的第一天。 |
| `weekendDays` | 周末日期列表 | `'default'` | 高亮为周末的日期。 |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | 日历区域设置；`'gregory'` 强制使用公历。 |
| `enterToOpenPopup` | `boolean` | `false` | Enter 是否打开弹出层。 |
| `spaceToOpenPopup` | `boolean` | `true` | 空格是否打开弹出层。 |
| `popupPosition` | `'top' \| 'bottom'` | — | 弹出层位置。 |
| `popupAlignTo` | `'left' \| 'right'` | — | 弹出层对齐方式。 |
| `clearable` | `boolean` | `false` | 值是否可清除。 |
| `placeholder` | `boolean` | `true` | 为空时是否显示占位文本。 |
| `placeholderKey` | 页面内容 | `~HxCommon.DtpPlaceholder` | 占位内容。 |
| `calendarIcon` | 页面内容 | — | 自定义日历图标。 |
| `zIndex`、`gapToEdge` | `number` | — | 弹出层层级和边缘间距。 |
| `startOfDayKey`、`noonOfDayKey`、`endOfDayKey`、`todayKey`、`clearKey`、`confirmKey` | 页面内容 | i18n 默认值 | 弹出层操作按钮内容。 |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | 值变化是立即同步到模型还是在确认时同步。 |
| `$check` 字段 | 带校验字段 | — | 校验包装器和消息。 |
| `$label` 字段 | 带标签字段 | — | 标签行。 |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

参见 [DateTimePicker](/components/date-time-picker)。

## `upload`

构造函数：`upload(options)`。`upload`、`download` 和 `$field` 为必填。

模型存储 `HxUploadFile` 值的数组。`read`/`write` 转换模型存储；`upload`/`download`/`preview`/`thumbnail` 实现 IO。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `upload` | function | 必填 | 上传文件并返回上传文件条目。 |
| `download` | function | 必填 | 下载已存储的文件。 |
| `$field` | string | 必填 | 绑定到文件数组的模型路径。 |
| `color` | `HxUploadColor` | `'primary'` | 配色方案。 |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | 按钮、拖放或图库呈现方式。 |
| `maxFileCount` | `number` | — | 最大文件数。 |
| `maxFileSize` | `number` | — | 最大文件大小。 |
| `accept` | `string \| string[]` | — | 接受的 MIME 类型/扩展名。 |
| `capture` | `boolean \| 'environment' \| 'user'` | — | 原生捕获提示。 |
| `read` / `write` | function | — | 转换模型存储。 |
| `preview` / `thumbnail` | function | — | 文件预览 / 缩略图提供器。 |
| `buttonUploadKey`、`galleryUploadKey`、`dndUploadKey`、`dndDescKey` | 页面内容 | i18n 默认值 | 上传按钮/区域文本。 |
| `$check`、`alwaysKeepMessageDOM`、`$checkMsg` | 带校验字段 | — | 校验；上传支持 `$check` 和 `$checkMsg`，但**不支持** `$checkBox`。 |
| `$label`、`$labelTooltip`、`$labelBox` | 带标签字段 | — | 标签行。 |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

参见 [Upload](/components/upload)。

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```
