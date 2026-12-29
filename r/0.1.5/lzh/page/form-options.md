# 选器

此页述依选项之控件、日期／时刻择器与上传。如文牍之输入，皆经 `$field` 系于响应式模型（`$model` 可承传），受下所注附校验与附标签之字段，且凡其组件许者，受 DOM 组与 `$tooltip`。

## 共享之选项之源

`mCheckbox`、`mRadio`、`select`、`mSelect` 与 `optionsLabel` 共一选项之模型。

选项为 `{value, label, selectedLabel?, $visible?, $disabled?}`。`label` 与 `selectedLabel` 受页面内容（字符串、页面节点、React 节点）。

`options` 必填，受：

- 选项之静态数组；或
- 同步／异步之供者函数 `(model, context) => options | Promise<options>`。

供者受模型与 HX 之上文，故得读所系之模型。用 `optionsDependsOn`（一路径或路径之数组），于模型路径变时重载动态选项。`onOptionsChange` 主选项变时之事：`'none'`、`'clear'`（默认）或映之函数 `(options) => option | undefined`。

载中／空之文字段受页面内容，默认乃 HX i18n 之键：`optionsOnLoadKey`（`~HxCommon.SelectOptionsOnLoad`）与 `noOptionsKey`（`~HxCommon.SelectNoOptions`）。

## `mCheckbox`

构造子：`mCheckbox(options)`。`options` 与 `$field` 必填。

多选复选框之组。所系之模型值为所选值之数组。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `options` | 选项之源 | 必填 | 静态数组或供者函数。 |
| `$field` | 字符串 | 必填 | 系于所选数组之模型路径。 |
| `optionsDependsOn` | 字符串 \| 字符串[] | — | 重载动态选项之路径。 |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | 选项变时之行。 |
| `toModel` / `fromModel` | 函数 | — | 转于控件值之数组与所存之模型值之间。 |
| `maxChecked` | `number` | — | 可选之项之最多数。 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | 组之布陈之向。 |
| `lanes` | `number` | — | 布陈之栏数。 |
| `gapX`, `gapY` | `HxGap` | — | 选项之间隙。 |
| `enterToSwitchValue` | `boolean` | — | 回车是否切换一项。 |
| `spaceToSwitchValue` | `boolean` | — | 空格是否切换一项。 |
| `optionsOnLoadKey`, `noOptionsKey` | 页面内容 | i18n 默认 | 载中／空之文。 |
| `$check` 字段 | 附校验之字段 | — | 校验之裹与消息。 |
| `$label` 字段 | 附标签之字段 | — | 标签之行。 |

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

见[多选复选框](/components/mcheckbox)。

## `mRadio`

构造子：`mRadio(options)`。`options` 与 `$field` 必填。

多选单选框之组。所系之模型值为所选选项之值。

受与 `mCheckbox` 相同之选项源字段（`options`、`optionsDependsOn`、`onOptionsChange`、`direction` 默认 `'dir-y'`、`lanes`、`gapX`、`gapY`、`enterToSwitchValue`、`spaceToSwitchValue`、`optionsOnLoadKey`、`noOptionsKey`、`$check` 字段与 `$label` 字段）。`mRadio` 不受 `toModel`/`fromModel` 或 `maxChecked`。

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

见[单选组](/components/mradio)。

## `select`

构造子：`select(options)`。`options` 与 `$field` 必填。

单选之下拉，具静态、同步或异步之选项、过滤、排序、弹层之位、键盘之支持，及可选之校验／标签之裹。

常选项：`options`、`optionsDependsOn`、`onOptionsChange`（默认 `'clear'`）、`clearable`、`filter`、`sort`、`selectedLabel`、`downIcon`、`placeholder`（默认 `true`）、`placeholderKey`（`~HxCommon.SelectPlaceholder`）、`filterPlaceholderKey`（`~HxCommon.SelectFilterPlaceholder`）、`optionsOnLoadKey`、`noOptionsKey`、`showSelectedOnPopupOpen`（默认 `true`）、`filterWhenOptionExceed`（默认 `8`）、`minPopupWidth`、`maxPopupHeight`（默认 `258`）、`zIndex`、`gapToEdge`、`sameWidthAtMinimum`（默认 `true`）、`enterToOpenPopup`（默认 `false`）、`spaceToOpenPopup`（默认 `true`）、`popupPosition`（`top`/`bottom`）、`popupAlignTo`（`left`/`right`）、`$check` 字段与 `$label` 字段。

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

见[择器](/components/select)。

## `mSelect`

构造子：`mSelect(options)`。`options` 与 `$field` 必填。

多选之下拉。模型值为数组（或经 `toModel`/`fromModel` 转之）。共享 `select` 之选项而复加：

- `compact` —— 所选值之紧凑显示。
- `toModel` / `fromModel` —— 转于值之数组与所存之模型值之间。
- `selectedLabel` —— 自定所选标签之渲染。
- `clearable` 默认 `true`（而 `select` 默认 `false`）。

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

见[多选择器](/components/mselect)。

## 日期与时刻择器

构造子：`datetime(options)`、`date(options)`、`time(options)`。`$field` 必填；`$model` 可承传。

三者皆渲 `HxDateTimePicker`（或附校验／附标签之合），具格式化之输入与日历／时刻之弹层。其显示之格式，依类有默认：

| 节点 | 默认之 `displayFormat` |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

若 `displayFormat`/`availableParts` 不覆全日，或不成一合法之时刻之序，则择器降为 `HxFormatInput`。模型值之格式，循所配日期时／日期／时刻根之默认，除非设 `valueFormat`。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `displayFormat` | 格式字符串或函数 | 依类之默认 | Hx 之显示 pattern（`@d...`）、dayjs 之格式字符串，或返 ReactNode 之函数。 |
| `availableParts` | `HxDateTimeRelatedFormat` | — | 当 `displayFormat` 为格式字符串或函数时，可用之日期／时刻之分段。 |
| `defaultValue` | 默认之分段 | — | 模型值缺时用之，亦以补不全之值。 |
| `valueFormat` | `HxDateTimeRelatedFormat` | 所配之默认 | 模型值之格式。 |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | 一周之始日。 |
| `weekendDays` | 周末日之列 | `'default'` | 标为周末之日。 |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | 日历之 locale；`'gregory'` 强用格列高利历。 |
| `enterToOpenPopup` | `boolean` | `false` | 回车是否开弹层。 |
| `spaceToOpenPopup` | `boolean` | `true` | 空格是否开弹层。 |
| `popupPosition` | `'top' \| 'bottom'` | — | 弹层之处。 |
| `popupAlignTo` | `'left' \| 'right'` | — | 弹层之对齐。 |
| `clearable` | `boolean` | `false` | 值能否清。 |
| `placeholder` | `boolean` | `true` | 空时是否示占位之文。 |
| `placeholderKey` | 页面内容 | `~HxCommon.DtpPlaceholder` | 占位之内容。 |
| `calendarIcon` | 页面内容 | — | 自定之日历图标。 |
| `zIndex`, `gapToEdge` | `number` | — | 弹层之层与缘之隙。 |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | 页面内容 | i18n 默认 | 弹层动作钮之内容。 |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | 值之变即同步于模型，或待确认而同步。 |
| `$check` 字段 | 附校验之字段 | — | 校验之裹与消息。 |
| `$label` 字段 | 附标签之字段 | — | 标签之行。 |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

见[日期时择器](/components/date-time-picker)。

## `upload`

构造子：`upload(options)`。`upload`、`download` 与 `$field` 必填。

模型存 `HxUploadFile` 值之数组。`read`/`write` 转模型之所存；`upload`/`download`/`preview`/`thumbnail` 行其 IO。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `upload` | 函数 | 必填 | 上传文件而返上传文件之条目。 |
| `download` | 函数 | 必填 | 下载所存之文件。 |
| `$field` | 字符串 | 必填 | 系于文件数组之模型路径。 |
| `color` | `HxUploadColor` | `'primary'` | 配色。 |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | 按钮、拖放或画廊之呈。 |
| `maxFileCount` | `number` | — | 文件之最多数。 |
| `maxFileSize` | `number` | — | 文件大小之上限。 |
| `accept` | `string \| string[]` | — | 所受之 MIME 型／扩展名。 |
| `capture` | `boolean \| 'environment' \| 'user'` | — | 原生之捕获之示。 |
| `read` / `write` | 函数 | — | 转模型之所存。 |
| `preview` / `thumbnail` | 函数 | — | 文件预览／缩略之供者。 |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | 页面内容 | i18n 默认 | 上传钮／区之文。 |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | 附校验之字段 | — | 校验；上传受 `$check` 与 `$checkMsg`，然**不受** `$checkBox`。 |
| `$label`, `$labelTooltip`, `$labelBox` | 附标签之字段 | — | 标签之行。 |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

见[上传](/components/upload)。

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
