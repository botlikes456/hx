# Опции форм и выбор

На этой странице описаны элементы управления на основе опций, выбор даты и времени и загрузка файлов. Как и обычные поля форм, они привязываются к реактивной модели через `$field` (при этом `$model` может наследоваться), поддерживают поля with-check и with-label, указанные ниже, и принимают DOM-группы и `$tooltip` там, где их допускает компонент.

## Общие источники опций

`mCheckbox`, `mRadio`, `select`, `mSelect` и `optionsLabel` используют одну модель опций.

Опция — это `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` и `selectedLabel` принимают содержимое страницы (строки, узлы страниц, React-узлы).

`options` обязателен и принимает:

- статический массив опций; или
- синхронную/асинхронную функцию-провайдер `(model, context) => options | Promise<options>`.

Провайдер получает модель и контекст HX, поэтому он может читать привязанную модель. Используйте `optionsDependsOn` (путь или массив путей), чтобы перезагружать динамические опции при изменении путей модели. `onOptionsChange` управляет тем, что происходит при изменении опций: `'none'`, `'clear'` (по умолчанию) или функция сопоставления `(options) => option | undefined`.

Поля текста загрузки и пустого списка принимают содержимое страницы и по умолчанию используют ключи i18n HX: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) и `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Конструктор: `mCheckbox(options)`. `options` и `$field` обязательны.

Группа флажков с несколькими опциями. Значение привязанной модели — массив выбранных значений.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `options` | источник опций | обязателен | Статический массив или функция-провайдер. |
| `$field` | string | обязателен | Путь модели, привязанный к массиву выбранных значений. |
| `optionsDependsOn` | string \| string[] | — | Пути, при изменении которых перезагружаются динамические опции. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Поведение при изменении опций. |
| `toModel` / `fromModel` | function | — | Преобразование между массивом значений элемента управления и хранимым значением модели. |
| `maxChecked` | `number` | — | Максимальное количество опций, которые можно отметить. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Направление разметки группы. |
| `lanes` | `number` | — | Количество дорожек в разметке. |
| `gapX`, `gapY` | `HxGap` | — | Промежутки между опциями. |
| `enterToSwitchValue` | `boolean` | — | Переключает ли опцию клавиша Enter. |
| `spaceToSwitchValue` | `boolean` | — | Переключает ли опцию клавиша Space. |
| `optionsOnLoadKey`, `noOptionsKey` | содержимое страницы | значения i18n по умолчанию | Текст загрузки/пустого списка. |
| поля `$check` | поля with-check | — | Обёртка валидации и сообщение. |
| поля `$label` | поля with-label | — | Строка подписи. |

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

См. [MCheckbox](/components/mcheckbox).

## `mRadio`

Конструктор: `mRadio(options)`. `options` и `$field` обязательны.

Группа радиокнопок с несколькими опциями. Значение привязанной модели — значение выбранной опции.

Она принимает те же поля источника опций, что и `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` по умолчанию `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, поля `$check` и поля `$label`). `mRadio` не принимает `toModel`/`fromModel` и `maxChecked`.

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

См. [MRadio](/components/mradio).

## `select`

Конструктор: `select(options)`. `options` и `$field` обязательны.

Выпадающий список одиночного выбора со статическими, синхронными или асинхронными опциями, фильтрацией, сортировкой, позиционированием всплывающего окна, поддержкой клавиатуры и необязательными обёртками валидации/подписи.

Общие опции: `options`, `optionsDependsOn`, `onOptionsChange` (по умолчанию `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (по умолчанию `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (по умолчанию `true`), `filterWhenOptionExceed` (по умолчанию `8`), `minPopupWidth`, `maxPopupHeight` (по умолчанию `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (по умолчанию `true`), `enterToOpenPopup` (по умолчанию `false`), `spaceToOpenPopup` (по умолчанию `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), поля `$check` и поля `$label`.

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

См. [Select](/components/select).

## `mSelect`

Конструктор: `mSelect(options)`. `options` и `$field` обязательны.

Выпадающий список множественного выбора. Значение модели — массив (или преобразуется с помощью `toModel`/`fromModel`). Он разделяет опции `select` и добавляет:

- `compact` — компактное отображение выбранных значений.
- `toModel` / `fromModel` — преобразование между массивом значений и хранимым значением модели.
- `selectedLabel` — пользовательский рендерер подписи выбранного значения.
- `clearable` по умолчанию равно `true` (у `select` по умолчанию `false`).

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

См. [MSelect](/components/mselect).

## Выбор даты и времени

Конструкторы: `datetime(options)`, `date(options)`, `time(options)`. `$field` обязателен; `$model` может наследоваться.

Все три отрисовывают `HxDateTimePicker` (или композицию with-check / with-label) с форматированным полем ввода и всплывающим календарём/выбором времени. Их форматы отображения по умолчанию зависят от вида:

| Узел | `displayFormat` по умолчанию |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

Если `displayFormat`/`availableParts` не покрывают полную дату или корректную последовательность времени, выбор вырождается в `HxFormatInput`. Формат значения модели следует настроенным по умолчанию форматам корня datetime/date/time, если не задан `valueFormat`.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `displayFormat` | строка формата или функция | значение вида по умолчанию | Шаблон отображения Hx (`@d...`), строка формата dayjs или функция, возвращающая ReactNode. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Доступные части даты/времени, когда `displayFormat` — строка формата или функция. |
| `defaultValue` | части по умолчанию | — | Используется, когда значение модели отсутствует, и для дополнения частичных значений. |
| `valueFormat` | `HxDateTimeRelatedFormat` | настроенное значение по умолчанию | Формат значения модели. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Первый день недели. |
| `weekendDays` | список выходных дней | `'default'` | Дни, выделяемые как выходные. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Локаль календаря; `'gregory'` принудительно включает григорианский календарь. |
| `enterToOpenPopup` | `boolean` | `false` | Открывает ли Enter всплывающее окно. |
| `spaceToOpenPopup` | `boolean` | `true` | Открывает ли Space всплывающее окно. |
| `popupPosition` | `'top' \| 'bottom'` | — | Размещение всплывающего окна. |
| `popupAlignTo` | `'left' \| 'right'` | — | Выравнивание всплывающего окна. |
| `clearable` | `boolean` | `false` | Можно ли очистить значение. |
| `placeholder` | `boolean` | `true` | Показывать текст-заполнитель, когда поле пустое. |
| `placeholderKey` | содержимое страницы | `~HxCommon.DtpPlaceholder` | Содержимое заполнителя. |
| `calendarIcon` | содержимое страницы | — | Пользовательская иконка календаря. |
| `zIndex`, `gapToEdge` | `number` | — | Слой всплывающего окна и отступ от края экрана. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | содержимое страницы | значения i18n по умолчанию | Содержимое кнопок действий всплывающего окна. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Синхронизируются ли изменения значения с моделью сразу или по подтверждению. |
| поля `$check` | поля with-check | — | Обёртка валидации и сообщение. |
| поля `$label` | поля with-label | — | Строка подписи. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

См. [DateTimePicker](/components/date-time-picker).

## `upload`

Конструктор: `upload(options)`. `upload`, `download` и `$field` обязательны.

Модель хранит массив значений `HxUploadFile`. `read`/`write` преобразуют хранилище модели; `upload`/`download`/`preview`/`thumbnail` реализуют ввод-вывод.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `upload` | function | обязателен | Загружает файлы и возвращает записи загружаемых файлов. |
| `download` | function | обязателен | Загружает сохранённый файл. |
| `$field` | string | обязателен | Путь модели, привязанный к массиву файлов. |
| `color` | `HxUploadColor` | `'primary'` | Цветовая схема. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Кнопка, перетаскивание или галерея. |
| `maxFileCount` | `number` | — | Максимальное количество файлов. |
| `maxFileSize` | `number` | — | Максимальный размер файла. |
| `accept` | `string \| string[]` | — | Принимаемые MIME-типы/расширения. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Подсказка для захвата. |
| `read` / `write` | function | — | Преобразование хранилища модели. |
| `preview` / `thumbnail` | function | — | Провайдеры предпросмотра / миниатюр. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | содержимое страницы | значения i18n по умолчанию | Текст кнопки/области загрузки. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | поля with-check | — | Валидация; upload поддерживает `$check` и `$checkMsg`, но **не** `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | поля with-label | — | Строка подписи. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

См. [Upload](/components/upload).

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
