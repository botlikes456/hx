# Действия и структура

На этой странице описаны элементы управления действиями и структурные узлы, организующие данные: кнопки, выпадающие меню, панели кнопок, вкладки, таблицы и пагинация.

## `button`

Конструктор: `button(text, options?)`. `text` обязателен и может быть строкой, узлом страницы или React-узлом.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Цветовая схема. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Визуальный стиль. |
| `uppercase` | `boolean` | `true` | Верхний регистр текста. Игнорируется при указании `$field`, если не задан `valueUseI18N`. |
| `valueUseI18N` | `boolean` | `false` | Переводить текст, привязанный к модели, когда задан `$field`. |
| `$model`, `$field` | привязка модели | — | Когда задан `$field`, текст кнопки читается из поля модели, а `text` игнорируется. |

Кнопки поддерживают `$visible`, `$disabled`, `$change`, общие пропсы размера/отступов/рамки/ячейки, DOM-группы и `$tooltip`. Клики передаются в `$events.onClick`; обработчик получает `(event, model, context)` и защищён механизмом повторных событий компонента (AEMT).

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

См. [Button](/components/button).

## `actions`

Конструктор: `actions({tailing, leading?, ...options})`. `tailing` обязателен.

Выпадающее меню действий с настраиваемым триггером и сгруппированными кнопками действий во всплывающем окне.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `tailing` | содержимое страницы / группы действий | обязательно | Действия во всплывающем окне: кнопка(и), группа или вложенные группы; вложенные массивы образуют группы, разделённые разделителями. |
| `leading` | содержимое страницы / группы действий | триггер-меню только с иконкой | Содержимое триггера: строка, узел страницы/React-узел (`HxLabel`/`HxButton`) или группа(ы) действий. |
| `color` | `HxColor` | `'primary'` | Цветовая схема триггера. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Вариант триггера; `link` не поддерживается. |
| `popupPosition` | `'top' \| 'bottom'` | — | Размещение всплывающего окна. |
| `popupAlignTo` | `'left' \| 'right'` | — | Выравнивание всплывающего окна относительно триггера. |
| `zIndex`, `gapToEdge` | `number` | — | Слой всплывающего окна и отступ от края области просмотра. |
| `justifyContent`, `alignItems`, `alignContent` | значения выравнивания flex | — | Выравнивание flex-контейнера действий. |
| `gapX`, `gapY` | `HxGap` | — | Промежутки flex-контейнера действий. |

`actions` поддерживает `$visible`, `$change`, передачу `$disabled`, `$model`, общие пропсы размера/отступов/рамки/ячейки, DOM-группы и `$tooltip`. У него нет `$field`.

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

См. [Actions](/components/actions).

## `buttonBar`

Конструкторы: `buttonBar(options?)` и `buttonBar.compact(options?)`.

Гибкая панель кнопок с группами leading и tailing и автоматическим выравниванием. `leading` и `tailing` принимают содержимое страницы или массивы содержимого страницы.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `leading`, `tailing` | содержимое страницы или массив | — | Группы кнопок в начале и в конце. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Направление разметки панели. |
| `wrap` | `boolean` | `true` | Переносить группы кнопок на несколько строк. |
| `alignItems`, `alignContent` | значения выравнивания flex | — | Выравнивание содержимого панели по поперечной оси. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Промежутки между кнопками. |
| `compact` | `boolean` | — | Записывается `buttonBar.compact`; отрисовывает `HxCompactButtonBar` с нулевыми внутренними отступами. |

Распределение автоматическое: `space-between`, когда есть обе группы, `start` только для leading и `end` только для tailing. Панель принимает `$visible`, `$change`, общие пропсы разметки, DOM-группы и `$tooltip`; у неё нет `$disabled` или `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

См. [ButtonBar](/components/button-bar).

## `tabs`

Конструктор: `tabs({content, ...options})`. `content` — непустой массив дескрипторов вкладок.

Каждый дескриптор вкладки — `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` и `body` принимают содержимое страницы, поэтому узлы страниц можно вкладывать во вкладки. По-вкладочные `$visible`/`$disabled` принимают логическую, функциональную и мониторную формы. Узел tabs передаёт свою модель содержимому вкладок.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | обязательно | Непустой массив `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Контейнер, используемый для тела вкладок. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | токены отступов вкладок | — | Внутренние отступы в области содержимого вкладки. |
| `restoreScroll` | `boolean` | `true` | Восстанавливать позицию прокрутки при переключении вкладок. |

`tabs` также принимает общие пропсы рамки, размера/отступов и размещения ячейки, `$visible`, `$change`, `$model`, DOM-группы и `$tooltip`; у него нет `$disabled` или `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

Значение по умолчанию `contentContainerType: 'grid'` оборачивает тело каждой вкладки в 12-колоночную сетку, поэтому сетка тела на всю ширину требует `gridColumnSpan: 12` (или задайте `contentContainerType: 'block'`).

См. [Tabs](/components/tabs).

## `table`

Конструктор: `table({headers, columns, $field, ...options})`. `headers`, `columns` и `$field` обязательны; `$model` может быть унаследован.

Значение модели по `$field` — массив строк. Узлы страниц в содержимом ячеек получают каждую строку как свою `$model`, поэтому ячейки привязывают поля строки через `$field` относительно строки. Заголовки, ячейки, опции и ключи i18n принимают содержимое страницы.

- `headers` — массив ячеек заголовка; `title` принимает содержимое страницы, а также опции заголовка HxTable (`width`, ...).
- `columns` — массив записей столбцов `{content}` или функция `(tableModel, rows, row, rowIndex) => column entries`. Столбцы могут быть обычными ячейками, вложенными ячейками или групповыми полноширинными ячейками.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `headers` | ячейки заголовка | обязательно | Определения строки заголовков. |
| `columns` | записи столбцов или функция | обязательно | Отрисовщики ячеек; содержимое страницы получает каждую строку как `$model`. |
| `$field` | string | обязательно | Путь модели к массиву строк. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Видимость линий сетки. |
| `stripeRow` | `boolean` | `true` | Чередующийся фон строк. |
| `scrollHeight` | `number` | — | Высота контейнера прокрутки. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Закрепить начальные/конечные столбцы. |
| `rowIndex` | `boolean` | `false` | Показывать столбец индекса строки. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Размеры столбца индекса строки. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | опции вложенных строк | `32`, `false`, `true` | Разметка и поведение наведения вложенных строк. |
| `pagination` | конфигурация пагинации таблицы | — | Конфигурация вложенного `HxPagination` с ключами содержимого страницы и собственными `$field`/`$model`. |
| `buttons` | конфигурация кнопок таблицы | — | Кнопки нижней панели (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Сохранять очередь удаления между страницами. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Разметка кнопок нижней панели. |
| `sortColumns` | записи столбцов сортировки | — | Включает сортировку; записи имеют `key`, содержимое страницы `text` и `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | записи столбцов фильтрации | — | Включает фильтрацию; записи имеют `key`, содержимое страницы `text`, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) и страницу `options`. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Режим запуска нечёткого поиска. |
| `onCriteriaChanged` | функция | — | Серверная загрузка при изменении критериев сортировки/фильтрации/нечёткого поиска/пагинации. |
| `renderPrepare` | функция | — | Клиентская подготовка строк для сортировки, фильтрации, нечёткого поиска и пагинации. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Режимы отрисовки формы / скрытия заголовков. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Настройки слоя всплывающих панелей сортировки/фильтрации. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | содержимое страницы | значения i18n по умолчанию | Все текстовые ключи таблицы принимают содержимое страницы; по умолчанию используются ключи `~HxCommon.Table*` / `~HxCommon.*Button`. |
| `$check` поля | поля with-check | — | Обёртка валидации; compose через `HxWithCheckWithSupplyOn`, поскольку готовой обёртки таблицы нет. |
| `$label` поля | поля with-label | — | Строка подписи. |

Клиентская отрисовка сочетает `renderPrepare` с вложенным объектом `pagination`; серверная отрисовка заменяет строки через `onCriteriaChanged`. У таблицы нет `$disabled`. Полные формы критериев и контракт подготовки см. в [Table](/components/table).

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

Конструктор: `pagination({$model?, $field?, ...options})`. `$model` обязателен, если не унаследован; `$field` необязателен.

Модель (или подобъект по `$field`) содержит поля `HxPaginationData`: `pageNumber`, `pageSize`, `totalPages` и `totalItems`.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Значения, предлагаемые в выборе размера страницы. |
| `showPageSize` | `boolean` | `false` | Показывать выбор размера страницы. |
| `read` / `write` | функция | — | Настроить хранение пагинации. |
| `onPageNumberChange` | асинхронный колбэк | — | Колбэк изменения номера страницы; может отклонить, чтобы откатить. |
| `onPageSizeChange` | асинхронный колбэк | — | Колбэк изменения размера страницы; может отклонить, чтобы откатить. |
| `onPageChanged` | асинхронный колбэк | — | Объединённый колбэк изменения страницы. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Положение индикатора загрузки. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | содержимое страницы | значения i18n по умолчанию | Текстовые ключи итогов/страницы. |
| `alignContent` | значение flex align-content | — | Разметка содержимого пагинации. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Промежутки между элементами управления пагинацией. |

Узел pagination поддерживает `$visible`, `$change`, `$model`/`$field`, общие пропсы flex/разметки, DOM-группы и `$tooltip`. Он не поддерживает `$disabled`. См. [Pagination](/components/pagination).

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```
