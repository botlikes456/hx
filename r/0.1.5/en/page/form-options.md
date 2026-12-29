# Form Options and Pickers

This page covers the option-based controls, date/time pickers and upload. Like the form inputs, they bind to a reactive model through `$field` (with `$model` inheritable), support the with-check and with-label fields noted below, and accept the DOM groups and `$tooltip` where their component allows them.

## Shared Option Sources

`mCheckbox`, `mRadio`, `select`, `mSelect` and `optionsLabel` share one option model.

An option is `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` and `selectedLabel` accept page content (strings, page nodes, React nodes).

`options` is required and accepts:

- a static array of options; or
- a sync/async provider function `(model, context) => options | Promise<options>`.

The provider receives the model and the HX context, so it can read the bound model. Use `optionsDependsOn` (a path or array of paths) to reload dynamic options when model paths change. `onOptionsChange` controls what happens when the options change: `'none'`, `'clear'` (default) or a mapping function `(options) => option | undefined`.

The loading/empty text fields accept page content and default to HX i18n keys: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) and `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Constructor: `mCheckbox(options)`. `options` and `$field` are required.

Multi-option checkbox group. The bound model value is an array of selected values.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | option source | required | Static array or provider function. |
| `$field` | string | required | Model path bound to the selected array. |
| `optionsDependsOn` | string \| string[] | — | Paths that reload dynamic options. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Behavior when options change. |
| `toModel` / `fromModel` | function | — | Transform between control value array and stored model value. |
| `maxChecked` | `number` | — | Maximum number of options that can be checked. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Layout direction of the group. |
| `lanes` | `number` | — | Number of lanes in the layout. |
| `gapX`, `gapY` | `HxGap` | — | Gaps between options. |
| `enterToSwitchValue` | `boolean` | — | Whether Enter toggles an option. |
| `spaceToSwitchValue` | `boolean` | — | Whether Space toggles an option. |
| `optionsOnLoadKey`, `noOptionsKey` | page content | i18n defaults | Loading/empty text. |
| `$check` fields | with-check fields | — | Validation wrapper and message. |
| `$label` fields | with-label fields | — | Label row. |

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

See [MCheckbox](/components/mcheckbox).

## `mRadio`

Constructor: `mRadio(options)`. `options` and `$field` are required.

Multi-option radio group. The bound model value is the selected option value.

It accepts the same option-source fields as `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` default `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, `$check` fields and `$label` fields). `mRadio` does not accept `toModel`/`fromModel` or `maxChecked`.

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

See [MRadio](/components/mradio).

## `select`

Constructor: `select(options)`. `options` and `$field` are required.

Single-select dropdown with static, sync or async options, filtering, sorting, popup positioning, keyboard support and optional validation/label wrappers.

Common options: `options`, `optionsDependsOn`, `onOptionsChange` (default `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (default `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (default `true`), `filterWhenOptionExceed` (default `8`), `minPopupWidth`, `maxPopupHeight` (default `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (default `true`), `enterToOpenPopup` (default `false`), `spaceToOpenPopup` (default `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), `$check` fields and `$label` fields.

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

See [Select](/components/select).

## `mSelect`

Constructor: `mSelect(options)`. `options` and `$field` are required.

Multi-select dropdown. The model value is an array (or transformed with `toModel`/`fromModel`). It shares the `select` options and adds:

- `compact` — compact display of selected values.
- `toModel` / `fromModel` — transform between the value array and the stored model value.
- `selectedLabel` — custom selected label renderer.
- `clearable` defaults to `true` (where `select` defaults to `false`).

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

See [MSelect](/components/mselect).

## Date and Time Pickers

Constructors: `datetime(options)`, `date(options)`, `time(options)`. `$field` is required; `$model` may be inherited.

All three render `HxDateTimePicker` (or the with-check / with-label composition) with a formatted input and calendar/time popup. Their display formats default by kind:

| Node | Default `displayFormat` |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

If `displayFormat`/`availableParts` do not cover a full date or a valid time sequence, the picker degrades to `HxFormatInput`. The model value format follows the configured datetime/date/time root defaults unless `valueFormat` is set.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `displayFormat` | format string or function | kind default | Hx display pattern (`@d...`), dayjs format string, or a function returning a ReactNode. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Available date/time parts when `displayFormat` is a format string or function. |
| `defaultValue` | default parts | — | Used when the model value is missing and to complete partial values. |
| `valueFormat` | `HxDateTimeRelatedFormat` | configured default | Model value format. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | First day of the week. |
| `weekendDays` | weekend day list | `'default'` | Days highlighted as weekend. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Calendar locale; `'gregory'` forces the Gregorian calendar. |
| `enterToOpenPopup` | `boolean` | `false` | Whether Enter opens the popup. |
| `spaceToOpenPopup` | `boolean` | `true` | Whether Space opens the popup. |
| `popupPosition` | `'top' \| 'bottom'` | — | Popup placement. |
| `popupAlignTo` | `'left' \| 'right'` | — | Popup alignment. |
| `clearable` | `boolean` | `false` | Whether the value can be cleared. |
| `placeholder` | `boolean` | `true` | Show placeholder text when empty. |
| `placeholderKey` | page content | `~HxCommon.DtpPlaceholder` | Placeholder content. |
| `calendarIcon` | page content | — | Custom calendar icon. |
| `zIndex`, `gapToEdge` | `number` | — | Popup layering and edge gap. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | page content | i18n defaults | Popup action button contents. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Whether value changes sync to the model immediately or on confirm. |
| `$check` fields | with-check fields | — | Validation wrapper and message. |
| `$label` fields | with-label fields | — | Label row. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

See [DateTimePicker](/components/date-time-picker).

## `upload`

Constructor: `upload(options)`. `upload`, `download` and `$field` are required.

The model stores an array of `HxUploadFile` values. `read`/`write` transform model storage; `upload`/`download`/`preview`/`thumbnail` implement IO.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `upload` | function | required | Upload files and return upload-file entries. |
| `download` | function | required | Download a stored file. |
| `$field` | string | required | Model path bound to the file array. |
| `color` | `HxUploadColor` | `'primary'` | Color scheme. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Button, drag-and-drop or gallery presentation. |
| `maxFileCount` | `number` | — | Maximum number of files. |
| `maxFileSize` | `number` | — | Maximum file size. |
| `accept` | `string \| string[]` | — | Accepted MIME types/extensions. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Native capture hint. |
| `read` / `write` | function | — | Transform model storage. |
| `preview` / `thumbnail` | function | — | File preview / thumbnail providers. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | page content | i18n defaults | Upload button/area text. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | with-check fields | — | Validation; upload supports `$check` and `$checkMsg` but **not** `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | Label row. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

See [Upload](/components/upload).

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
