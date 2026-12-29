# @hxbl/page

`@hxbl/page` — это небольшой читаемый DSL страниц для дизайн-системы HX. Страница описывается как обычное дерево, поэтому код на экране имеет ту же форму, что и страница на экране. Конструкторы возвращают обычные объекты и сами никогда ничего не отрисовывают; `renderRoot` валидирует дерево и отрисовывает его через те же React-компоненты HX, которые описаны в разделе [`@hxbl/components`](/components/overview).

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## Установка

```bash
pnpm add @hxbl/page
```

`@hxbl/components` и `@hxbl/data` подключаются автоматически как зависимости времени выполнения. Импортируйте таблицу стилей компонентов один раз в точке входа приложения, например `import '@hxbl/components/hx-components.css';`. DSL страниц отрисовывает компоненты HX, но не включает их CSS.

## Быстрый старт

Пример строит корневой flex-столбец со строкой действий и отрисовывает его через `renderRoot`. `renderRoot` валидирует дерево, отрисовывает его и оборачивает результат в `HxRoot`, поэтому возвращённый элемент можно смонтировать напрямую. Используйте `renderPage`, когда приложение уже предоставляет `HxRoot`.

## Выбор разметки страницы

Корень страницы должен сначала выбрать режим разметки:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Каждый конструктор сначала принимает опции родителя, а последними — дочерние элементы. Любую часть можно опустить, поэтому `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` и `page.flex.vertical({gapY: 'md'}, [...])` все допустимы.

`page.flex` и `page.grid` строят те же узлы `$hx-flex` и `$hx-grid`, что и вложенные конструкторы `flex` и `grid`; единственное отличие — маркер `data-hx-page`, добавляемый к корневому узлу. Корень страницы — это просто самый внешний flex- или grid-узел; отдельного типа узла страницы нет.

## Опции, пропсы и группы

Объект опций размещает пропсы компонента на верхнем уровне (`gapX`, `alignItems`, `$visible`, `$model`, ...). DOM-атрибуты, CSS, обработчики событий и подсказка — отдельные группы:

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — сквозные DOM-атрибуты, включая реактивные значения `data-*`.
- `$style` — встроенный CSS.
- `$events` — обработчики `onXxx` с сигнатурой `(event, model, context)`.
- `$tooltip` — текст, узел страницы или `{content, position, showDelay, hideDelay}`.

Каждый узел принимает группы, поддерживаемые его отрисовываемым элементом; полные правила и общие пропсы с префиксом `$` см. в разделе [Концепции](/page/concepts).

## Каталог узлов

| Узел | Значение |
| --- | --- |
| `page.flex.vertical(children)` или `(options, children)` | Flex-страница, разложенная сверху вниз. |
| `page.flex.horizontal(children)` или `(options, children)` | Flex-страница, разложенная слева направо. |
| `page.grid(children)` или `(options, children)` | Grid-страница; `page.grid.c12/c15/c16` фиксирует число колонок. |
| `flex` / `flex.horizontal` / `flex.vertical` | Вложенный flex-контейнер. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Вложенный grid-контейнер. |
| `box` | Стилизованный контейнер группировки с передачей модели. |
| `panel` | Сворачиваемая панель с заголовком и grid-телом. |
| `separator` | Горизонтальный/вертикальный разделитель. |
| `basic(tag, options?, children?)` | Семантический базовый элемент (`div`, `section`, `h1`-`h6`, списки, ...) или `fragment`. |
| `icon(name, options?)` | Готовая встроенная SVG-иконка. |
| `label(text?, options?)` / `badge(text?, options?)` | Текстовая подпись и бейдж (привязка к модели, поддержка i18n/форматирования). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Баннер с иконкой и сообщением; `callout.info/success/question/warn/error` задают готовые виды. |
| `optionsLabel({options, $field, ...})` | Отображаемый текст выбранной опции (опций). |
| `button(text, options?)` | Кнопка; `text` — строка, React-узел или узел страницы. |
| `actions({tailing, ...})` | Выпадающее меню действий с нативной поддержкой всплывающего окна/клавиатуры. |
| `buttonBar` / `buttonBar.compact` | Панель кнопок с группами leading/tailing. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Текстовое поле/поле пароля, привязанное к `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Форматированное поле ввода чисел, целых чисел или даты и времени; шаблоны datetime содержат `valueFormat`, `defaultValue` и `charPlaceholderOnEmpty`. |
| `textarea(options)` | Многострочное текстовое поле. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Одиночные элементы checkbox/radio. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Групповые элементы выбора и выпадающие списки с статическими/синхронными/асинхронными опциями. |
| `datetime({...})` / `date({...})` / `time({...})` | Выбор даты и времени, даты и времени с всплывающим календарём/временем; отображаемые значения по умолчанию — `@d/ymd :hns`, `@d/ymd` и `@d:hns`. |
| `upload({upload, download, ...})` | Загрузка кнопкой, перетаскиванием или галереей. |
| `tabs({content, ...})` | Вкладки с заголовками/телами в виде содержимого страницы. |
| `table({headers, columns, ...})` | Таблица данных с сортировкой, фильтрацией, нечётким поиском, пагинацией и действиями в нижней панели. |
| `pagination(options)` | Элемент пагинации с привязкой модели и колбэками. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Шаблоны оверлеев с уникальным id; сокращения с именованным дескриптором привязывают id к имени метода, а готовые варианты используют вложенные дескрипторы или явный `id` при прямых вызовах. |
| `hxc(component, options?, children?)` | Обходной путь для React-компонента HX с общими пропсами страницы. |
| `rc(type, props?, children?)` | Расширенный обходной путь для стандартных React-компонентов/тегов. |

## Карта документации

| Область | Страница | Содержание |
| --- | --- | --- |
| Руководство | [Обзор](/page/overview) | Установка, быстрый старт, корни разметки, каталог узлов. |
| Руководство | [Концепции](/page/concepts) | Деревья обычных данных, общие пропсы, привязка модели, валидация и отрисовка. |
| Разметка | [Разметка](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, токены разметки. |
| Отображение | [Отображение](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Формы | [Поля форм](/page/form-inputs) | `input`, поля с форматированием, `textarea`, `checkbox`, `radio`. |
| Формы | [Опции форм и выбор](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Структура | [Действия и структура](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Оверлей | [Оверлеи](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, именованные дескрипторы, `context.overlay`. |
| Разработка | [Обходные пути](/page/escape-hatch) | `hxc` и `rc`. |
| Разработка | [Среда выполнения и валидация](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, результаты ошибок. |
| Разработка | [AI-словарь](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, схема, руководство и шаблоны. |

## Обычные данные и авторство с помощью ИИ

Поскольку дерево — это обычные данные, его можно проверять, тестировать, хранить и генерировать с помощью ИИ:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Машиночитаемый словарь — это статический JSON-ресурс, поставляемый по пути `@hxbl/page/ai/vocabulary.json`; он доступен без запуска библиотеки и без опоры на экспорты времени выполнения. См. [AI-словарь](/page/ai-vocabulary).

## Лицензия

Некоммерческое использование лицензируется на условиях MIT. Коммерческое использование требует бесплатной регистрации и сертификации. Каждый коммерческий проект должен регистрироваться отдельно. См. [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
