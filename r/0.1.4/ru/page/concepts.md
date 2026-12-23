# Концепции

DSL страниц — декларативная форма React-компонентов HX: каждый узел отображает ровно один компонент HX, поэтому дерево страницы логически идентично записи тех же компонентов на React/JSX. На этой странице описаны соглашения, общие для всех узлов.

## Страница — это обычное дерево данных

Конструкторы возвращают обычные объекты с дискриминатором `$nodeType`. Дочерние элементы контейнеров находятся в `$children` и всегда идут последними. Ни один конструктор ничего не отрисовывает; отрисовка происходит только в `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Дискриминатор начинается с `$`, поэтому он никогда не конфликтует с пропсом компонента или DOM-атрибутом. Пропсы компонента, такие как `color`, `variant` и `$disabled`, находятся на верхнем уровне узла.

Узлы-контейнеры: `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` и `drawer`. Остальные узлы, похожие на контейнеры (`tabs`, ячейки таблицы), содержат вложенное содержимое страницы в своих полях. Слоты содержимого принимают строки, числа, React-элементы, массивы и вложенные узлы страницы везде, где тип поля равен `PageContentOrReactNode`.

## Соглашения о вызове конструкторов

Каждый конструктор сначала принимает опции родителя, а последними — дочерние элементы; любую часть можно опустить там, где компонент имеет смысл без неё:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Фабрики с первым аргументом-содержимым следуют той же идее для своей подписи или сообщения:

| Вызов | Первый аргумент | Примечания |
| --- | --- | --- |
| `button(text, options?)` | текст или содержимое подписи | `text` обязателен. |
| `label(text?, options?)` | текст или содержимое подписи | Опустите `text`, если привязка идёт через `$model`/`$field`; `label(options)` также допустим. |
| `badge(text?, options?)` | текст или содержимое бейджа | Опустите `text`, если привязка идёт через `$model`/`$field`; `badge(options)` также допустим. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | текст или содержимое подписи элемента | Опустите текст, если у элемента нет подписи; `checkbox(options)` также допустим. |
| `basic(tag, options?, children?)` | семантический тег | `tag` — одно из значений `HxBasicTag` или `fragment`. |
| `icon(name, options?)` | имя готовой иконки | Использует одно из 62 встроенных имён иконок. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | только опции | Варианты с форматом принимают шаблон первым: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | только опции | `callout.<kind>({message, ...})` задаёт готовый вид. |
| `page.flex.*` / `page.grid.*` | опции и/или дочерние элементы | Помечает построенный узел как корень страницы. |

## Пропсы и четыре группы

Пропсы компонента размещаются на верхнем уровне узла. Четыре группы выделены отдельно, поскольку они относятся к DOM или композиции страницы, а не к пропсам компонента:

- `$attrs` — сквозные DOM-атрибуты отрисовываемого элемента.
- `$style` — встроенный CSS (`CSSProperties`).
- `$events` — обработчики DOM-событий с сигнатурой `(event, model, context)`.
- `$tooltip` — текст, содержимое страницы или `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` принимает объект или массив имён атрибутов:

- Форма объекта сопоставляет HTML-атрибуты обычным значениям. Атрибуты `data-*` дополнительно принимают функцию `(model, context) => value`, которая пересчитывается по модели при каждом изменении. Для значений `data-*` значение `true` отрисовывается как пустое значение атрибута, `false`/`null`/`undefined` опускают атрибут, а остальные значения приводятся к строке.
- Форма массива — сокращение для случая, когда каждый атрибут является флагом с пустой строкой, например `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- Внутри формы объекта `emptyValued` перечисляет атрибуты, записываемые пустой строкой, поэтому флаги и атрибуты со значениями можно смешивать в одном объекте:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Явные свойства имеют приоритет над одноимёнными атрибутами в `emptyValued`. Доступные имена атрибутов зависят от отрисовываемого элемента; раздел `bases` словаря перечисляет их для каждого типа элемента.

Для собственных стилей или поиска компонентов предпочитайте атрибуты `data-*` вместо `className`. Компоненты также автоматически записывают собственные атрибуты `data-hx-*` (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, маркеры обёрток, маркеры состояния, ...). Не передавайте эти генерируемые атрибуты через `$attrs`.

### `$events`

Обработчики получают `(event, model, context)`:

- `event` — синтетическое событие React.
- `model` — разрешённая реактивная модель (явная или унаследованная; `undefined`, если её нет).
- `context` — контекст HX (`overlay`, `checks`, подсказки, иерархия, тема и язык).

Доступные имена `onXxx` зависят от отрисовываемого элемента. Обработчики `onClick` кнопки и подписи защищены механизмом повторных событий компонента (AEMT): пока обработчик ещё выполняется, повторный клик игнорируется; обработчик, возвращающий промис, удерживает защиту до его завершения.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

Форма объекта принимает ровно `content`, `position`, `zIndex`, `showDelay` и `hideDelay`. `content` может быть текстом, узлом страницы или React-узлом. Иконки и базовые элементы принимают только DOM-группы, поддерживаемые их компонентом; подробности см. в их разделах.

## Общие пропсы Hx

Каждый узел перечисляет только те общие пропсы, которые действительно принимает его компонент. Они доступны не на каждом узле.

| Проп | Формы | Значение |
| --- | --- | --- |
| `$model` | `HxObject` | Реактивная модель, которую узел читает и изменяет. Контейнеры передают её (или подмодель, разрешённую по собственному `$field`) непосредственным дочерним элементам. |
| `$field` | строка пути | Путь поля относительно `$model` узла; поддерживает `a.b`, `a.b.[0]`, `./`, `../` и `/abs`. Разрешённый путь автоматически публикуется как `data-hx-model-path`. |
| `$visible` | boolean \| `(model) => boolean` \| монитор | Видимость элемента (по умолчанию `true`). Скрытые элементы получают `data-hx-visible="no"`. |
| `$disabled` | boolean \| `(model) => boolean` \| монитор | Отключён ли элемент (по умолчанию `false`). |
| `$readonly` | boolean \| `(model) => boolean` \| монитор | Состояние только для чтения для полей ввода, format-input, textarea и выбора даты и времени. |
| `$change` | `{on, handle}` \| массив правил | Слушатель изменений модели; верните `'repaint'` (или массив, содержащий его), чтобы запросить перерисовку. |
| Размеры | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Токены размера (`xs`, `sm`, `md`, `lg`, `xl`). |
| Отступы | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Токены внутренних отступов (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Внешние отступы | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Токены внешних отступов (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Рамка | `border`, `borderRadius` | Флаг рамки и токен радиуса. |
| Размещение ячейки | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Размещение ячейки внутри flex- или grid-родителя. Внутренне они сопоставляются со стилевыми пропсами компонента `fGrow` / `gCol`. |

Примечания по применимости:

- Компоненты `HxStdProps` добавляют `$visible` + `$change`; `HxEditProps` добавляет `$disabled`; поля только для чтения добавляют `$readonly`; односоставные формы-компоненты добавляют `$model`/`$field`, причём `$field` обязателен.
- `HxCommonProps` добавляет пропсы размера, отступов, рамки и размещения ячейки; узлы также могут принимать DOM-группы и `$tooltip` согласно перечисленному для них набору полей.
- `$disabled` отсутствует у `flex`, `grid`, `panel`, `tabs`, `table` и `pagination`. Узлы overlay не принимают токены размера и отступов; вместо этого они предоставляют поля, специфичные для overlay.
- Элементы `basic` принимают только `$model` и DOM-группы; `icon` принимает только отступы, `$style` и `$attrs` вида `data-hx-*`.
- `$model` передаётся сквозь `flex`, `grid`, `box`, `panel`, `tabs` и `basic`. Явный `$model` дочернего элемента переопределяет унаследованный. Шаблоны overlay получают модель, переданную в `context.overlay.show(id, model)`.

### Реактивные формы состояния

Логические, функциональные и мониторные формы работают одинаково для `$visible`, `$disabled` и `$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

Функциональная форма вычисляется при монтировании и при смене идентичности функции, но не пересчитывается при изменениях модели. Для состояния, управляемого моделью, используйте форму монитора. В мониторе `on` — путь или массив путей относительно `$model`; `handle` возвращает новое логическое значение; `default` задаёт начальное значение без вызова `handle`. Возврат `undefined` трактуется как `true` для `$visible` и как `false` для `$disabled`/`$readonly`.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` принимает правило или массив правил. Для разрешения и подписки на пути требуется `$model`. Верните `null`, `undefined`, ничего или любое другое значение, чтобы не запрашивать перерисовку.

## Привязка модели и наследование

Создайте модель с помощью `ERO.reactive` из [`@hxbl/data`](/data/overview), привяжите корневой контейнер через `$model`, а потомкам разрешите использовать `$field`:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

Контейнер с `$field` разрешает этот путь как подмодель перед передачей дочерним элементам; вложенные контейнеры продолжают передачу. Поэтому узлы-потомки могут опускать `$model` и использовать `$field` относительно унаследованной модели. Синтаксис путей поддерживает точечные пути, индексы массивов (`items.[0].name`), относительные точечные (`./name`), относительные к родителю (`../name`) и абсолютные (`/customer.name`) формы.

Когда модель привязана, отрисованный элемент получает `data-hx-model-path` с разрешённым путём, например `data-hx-model-path="customer.name"`. Если реактивная модель не привязана, атрибут опускается.

## Обёртки With-Label и With-Check

Узлы форм, поддерживающие подписи и валидацию, принимают поля обёрток напрямую, без необходимости в дополнительных узлах разметки.

### Поля with-label

`$label`, `$labelTooltip` и `$labelBox` доступны на label и badge, а также на поддерживаемых полях форм. С `$label` или `$labelTooltip` узел отрисовывается через `HxWithLabel`, добавляя строку подписи над компонентом. Без обоих отрисовывается обычный компонент, а `$labelBox` игнорируется.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` — содержимое страницы. `icon` выбирает `'required'` (по умолчанию), `'info'`, `'question'` или произвольное пользовательское содержимое страницы/React-узел.

### Поля with-check

`$check`, `alwaysKeepMessageDOM`, `$checkBox` и `$checkMsg` доступны на узлах форм с обёрткой with-check; upload поддерживает `$check` и `$checkMsg`, но не `$checkBox`.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` — это одно правило:

- `on` — путь или пути для мониторинга; по умолчанию `$field` узла. Перечислите все поля, которые читает `handle`.
- `handle(event, model, context)` — верните `undefined` для успешной проверки, строку для сообщения об ошибке или `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — ограничивает, при каких ручных вызовах `context.checks.check(...)` правило выполняется; изменения значений его игнорируют.
- `alwaysKeepMessageDOM` — всегда отрисовывать элемент сообщения, чтобы избежать смещения разметки.

Выполняйте несколько проверок одного поля внутри одного `handle` и возвращайте первую неудачную.

## Интернационализация

Строки, передаваемые компонентам, являются ключами i18n, если начинаются с `~`, например `label('~Common.Save')`. Префикс `~` разрешается через установленный языковой пакет HX; экранируйте литеральную тильду как `\~`. Значения, привязанные к модели, могут включить перевод с помощью `valueUseI18N` у label, badge и button.

## Валидация и отрисовка

`validatePage(tree)` собирает все найденные проблемы, а не выбрасывает исключение. `renderRoot` и `renderPage` сначала выполняют валидацию и при недопустимом дереве возвращают элемент-ошибку `<pre>` со списком всех проблем. См. [Среда выполнения и валидация](/page/runtime).

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
