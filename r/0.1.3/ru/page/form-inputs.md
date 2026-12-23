# Поля форм

Узлы элементов форм привязываются напрямую к реактивной модели: `$field` обязателен и задаёт путь для чтения/записи, а `$model` можно опустить, если он наследуется от контейнера-предка (`flex`, `grid`, `box`, `panel`, `tabs` или `basic`). Все они поддерживают `$visible`, `$disabled`, `$change`, поля with-label и поля with-check, описанные в разделе [Концепции](/page/concepts), если не указано иное.

## `input`

Конструкторы: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` оставляет `type` компоненту `HxInput`; `input.text` задаёт `text`; `input.pwd` задаёт `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)` и `input.datetime(pattern, options)` — фабрики format-input, описанные ниже; они также доступны в том же объекте пространства имён `input`.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Реактивная модель; может наследоваться. |
| `$field` | string | обязателен | Путь поля для привязки. |
| `placeholder` | содержимое страницы | — | Заполнитель, показываемый при пустом поле; строки сохраняют семантику i18n `~key`. |
| `prefix`, `suffix` | массивы содержимого страницы | — | Содержимое до/после поля ввода внутри обёртки HxInputBox. |
| `selectAll` | `boolean` | `true` | Выделять весь текст при фокусе. |
| `emitChangeOnBlur` | `boolean` | `false` | Обновлять модель только при потере фокуса или Enter; иначе применять `emitChangeDelay`. |
| `emitChangeDelay` | `number` | `150` | Задержка debounce в миллисекундах перед фиксацией; отрицательные значения приводятся к `0`. |
| `toModel` | `(value, context) => any` | — | Преобразовать отображаемое значение в хранимое значение модели. |
| `fromModel` | `(value, context) => string` | — | Преобразовать значение модели в отображаемое значение. |
| `$box` | объект DOM-групп | — | `$attrs` / `$style` / `$events` обёртки HxInputBox. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | поля with-check | — | Обёртка with-check и сообщение валидации. |
| `$label`, `$labelTooltip`, `$labelBox` | поля with-label | — | Строка подписи над полем ввода. |

Отрисовка автоматически выбирает нужный компонент HX: обычный `HxInput`, `HxWithCheckInput` или соответствующую композицию `HxWithLabel` / `HxWithLabel(HxWithCheckInput)`.

### Встроенные подписи префикса и суффикса

Для встроенных украшений оберните содержимое в `label(...)` и передайте включающие стилевые хуки через `$attrs`:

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

- `data-hx-label-input-embed` — каждый встроенный `HxLabel` внутри префикса/суффикса.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — только текстовые подписи с соответствующей стороны (никогда не подписи-иконки). Соседние текстовые подписи на одной стороне автоматически убирают дублирующиеся отступы.
- `data-hx-label-svg-icon` — встроенные подписи только с иконкой; используйте только вместе с `data-hx-label-input-embed`.
- Если какому-либо атрибуту нужно значение, используйте форму объекта с `emptyValued` для флагов.

Те же атрибуты работают на узлах `input` и format-input, поскольку все они отрисовываются через `HxInputBox`. См. [Компонент Input](/components/input) и [Format Input](/components/format-input).

## Форматируемые поля ввода

Конструкторы:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

Шаблон — первый аргумент; `$field` обязателен в `options`. Они принимают те же общие опции ввода, что и `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, поля `$check`, поля `$label`) и добавляют:

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `pattern` | строка шаблона или разобранный шаблон | обязателен | Шаблон `@n...`, `@i...` или `@d...`. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Формат значения модели для шаблона даты и времени; допустим только для шаблонов даты и времени. |
| `defaultValue` | временное значение по умолчанию | — | Части даты и времени по умолчанию; допустимы только для шаблонов даты и времени. |
| `charPlaceholderOnEmpty` | `boolean` | — | Показывать подчёркивания-заполнители, пока поле шаблона даты и времени пусто; допустимо только для шаблонов даты и времени. |

Валидация также проверяет опции, специфичные для шаблонов: `valueFormat`, `defaultValue` и `charPlaceholderOnEmpty` отклоняются для числовых и целочисленных шаблонов. Узел отрисовывает `HxFormatInput` или композиции with-check / with-label по необходимости.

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

Синтаксис шаблонов см. в документации [Format Input](/components/format-input).

## `textarea`

Конструктор: `textarea(options)`. `$field` обязателен; `$model` может наследоваться.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Начальное количество видимых строк. |
| `autoRows` | `boolean \| number` | — | Поведение автоматического увеличения; число задаёт предел строк. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | Поведение изменения размера в CSS. |
| `charLimit` | `number` | — | Максимальное количество символов. |
| `placeholder` | содержимое страницы | — | Текст-заполнитель. |
| `selectAll` | `boolean` | `true` | Выделять весь текст при фокусе. |
| `emitChangeOnBlur` | `boolean` | `false` | Фиксировать только при потере фокуса/Enter. |
| `emitChangeDelay` | `number` | `150` | Задержка debounce в миллисекундах. |
| `$box` | объект DOM-групп | — | DOM-группы обёртки; при валидации в неё объединяется `$checkBox`. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | поля with-check | — | Обёртка валидации и сообщение. |
| `$label`, `$labelTooltip`, `$labelBox` | поля with-label | — | Строка подписи. |

Отрисовывает `HxTextarea`, `HxWithCheckTextarea` или композицию with-label. См. [Textarea](/components/textarea).

## `checkbox`

Конструктор: `checkbox(text?, options?)` или `checkbox(options)`. `$field` обязателен; `$model` может наследоваться.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `text` | содержимое страницы | — | Текст подписи, узел страницы или React-узел; необязательный первый аргумент конструктора. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Пара значений отмеченного/неотмеченного состояния. Третий элемент — предикат, решающий, отмечено ли значение модели. |
| `enterToSwitchValue` | `boolean` | `false` | Переключает ли значение клавиша Enter. |
| `spaceToSwitchValue` | `boolean` | `true` | Переключает ли значение клавиша Space. |
| поля `$check` | поля with-check | — | Обёртка валидации и сообщение. |
| поля `$label` | поля with-label | — | Строка подписи. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Отрисовывает `HxCheckbox` или `HxWithCheckCheckbox` с необязательной обёрткой with-label. См. [Checkbox](/components/checkbox).

## `radio`

Конструктор: `radio(text?, options?)` или `radio(options)`. `$field` обязателен; `$model` может наследоваться.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `text` | содержимое страницы | — | Текст подписи, узел страницы или React-узел; необязательный первый аргумент конструктора. |
| `values` | `HxRadioValuePair` | `[true, false]` | Пара значений отмеченного/неотмеченного состояния, необязательно с предикатом. |
| `allowUnchecked` | `boolean` | `false` | Разрешить снятие выбора с уже выбранной радиокнопки. |
| `enterToSwitchValue` | `boolean` | `false` | Выбирает ли радиокнопку клавиша Enter. |
| `spaceToSwitchValue` | `boolean` | `true` | Выбирает ли радиокнопку клавиша Space. |
| поля `$check` | поля with-check | — | Обёртка валидации и сообщение. |
| поля `$label` | поля with-label | — | Строка подписи. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Отрисовывает `HxRadio` или `HxWithCheckRadio` с необязательной обёрткой with-label. См. [Radio](/components/radio).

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
