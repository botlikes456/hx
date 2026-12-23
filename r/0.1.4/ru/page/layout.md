# Разметка

Узлы разметки повторяют компоненты разметки HX. Они принимают общие пропсы размера, отступов, рамки и размещения ячейки, описанные в [Концепциях](/page/concepts), а также приведённые ниже параметры контейнеров. Контейнеры flex, grid, box, panel и basic передают свою модель (сначала разрешённую через собственный `$field`, если он задан) дочерним элементам.

## Корни страниц

Корень страницы — это внешний узел `$hx-flex` или `$hx-grid`. Постройте его с помощью пространства имён `page`, чтобы корень получил маркер `data-hx-page`:

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

Конструкторы: `flex`, `flex.horizontal`, `flex.vertical`. Вызов: `flex(options?, children?)` или `flex(children)`.

| Параметр | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Задаётся `flex.horizontal` (`dir-x`) и `flex.vertical` (`dir-y`); никогда не указывайте его вручную. |
| `wrap` | `boolean` | `true` | Разрешить перенос дочерних элементов на несколько строк. |
| `justifyContent` | flex justify value | `'normal'` | Распределение по главной оси (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | flex align value | `'normal'` | Выравнивание по поперечной оси (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | flex align-content value | `'normal'` | Распределение перенесённых строк по поперечной оси (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Токены горизонтального/вертикального промежутка (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

Конструктор `flex` без уточнений оставляет `direction` на усмотрение `HxFlex`. Параметры разметки также отображаются как атрибуты `data-hx-*` на отрисованном элементе. Дочерние элементы могут использовать `flexGrow` и `flexAlignSelf` для размещения отдельной ячейки.

## `grid`

Конструкторы: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Вызов: `grid(options?, children?)` или `grid(children)`.

| Параметр | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Задаётся `grid.c12`/`c15`/`c16`; конструктор без уточнений оставляет его на усмотрение `HxGrid`. |
| `justifyItems` | grid justify-items value | `'normal'` | Выравнивание элементов по inline-оси (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | grid justify-content value | `'normal'` | Распределение колонок (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Выравнивание элементов по блочной оси. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Распределение строк. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Промежутки между колонками и строками. |

Дочерние элементы размещают себя с помощью `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` и `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Конструктор: `box(options?, children?)` или `box(children)`.

Группирующий контейнер `HxBox` с общими пропсами размера, отступов, рамки и ячейки. Он передаёт разрешённую модель непосредственным дочерним элементам, поэтому вложенные поля ввода могут опускать `$model`.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Конструктор: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

Сворачиваемая панель со строкой заголовка и телом в виде сетки. Дочерние элементы отрисовываются внутри `HxGrid` тела и наследуют модель панели.

| Параметр | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `title` | page content | — | Заголовок панели; принимает вложенный узел страницы. |
| `collapsible` | `boolean` | `false` | Можно ли сворачивать панель. |
| `defaultCollapsed` | `boolean` | `false` | Начальное состояние сворачивания. |
| `restoreScroll` | `boolean` | `true` | Восстанавливать позицию прокрутки при переключении. |
| `headerJustifyContent` | flex justify value | `'space-between'` | Выравнивание заголовка по главной оси. |
| `headerAlignItems`, `headerAlignContent` | flex align values | `'start'` | Выравнивание заголовка по поперечной оси. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Промежутки заголовка. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Токены внутренних отступов заголовка. |
| `$header` | DOM groups object | — | `$attrs`, `$style`, `$events` для div заголовка. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Количество колонок сетки тела. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | grid alignment values | `'normal'` | Выравнивание сетки тела. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Промежутки тела. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Токены внутренних отступов тела. |
| `$body` | DOM groups object | — | `$attrs`, `$style`, `$events` для сетки тела. |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

Конструктор: `separator(options?)`. Листовой узел без дочерних элементов.

| Параметр | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Горизонтальный или вертикальный разделитель. |
| `color` | `HxColor` | — | Токен цвета разделителя. |
| `size` | `HxSize` | — | Длина линии (горизонтальный) или высота (вертикальный). |

Отступы задаются через `marginX` / `marginY`.

## `basic`

Конструктор: `basic(tag, options?, children?)`.

Отрисовывает семантический базовый элемент HX. `tag` — один из `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt` или `fragment`.

Базовые элементы не поддерживают токены размера и отступов HxCommonProps, `$visible` или `$disabled`; они принимают только `$model` и группы `$attrs` / `$style` / `$events`. Обработчики `$events` по-прежнему используют сигнатуру `(event, model, context)`. Тег `fragment` отрисовывает `HxFragment` и требует модель (собственную или унаследованную).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Конструктор: `icon(name, options?)`. `name` — один из 62 встроенных пресетов иконок (`ICON_NAMES`, экспортируемый `@hxbl/page`). Иконки — это содержимое, которое лучше всего использовать внутри кнопок, подписей и callout.

Иконки принимают только `marginT`/`marginR`/`marginB`/`marginL`, `$style` и `data-hx-*` `$attrs` (объект или массив имён `data-hx-*`). Они не поддерживают другие общие пропсы, подсказки или обработчики событий. Полный список пресетов см. на странице [Icons](/components/icons).

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```
