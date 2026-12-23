# Среда выполнения и валидация

Конструкторы только строят обычные данные. Среда выполнения валидирует дерево и отрисовывает его в React-элементы HX. Публичные точки входа экспортируются из корня пакета вместе с типами узлов и классом `HxPageRuntime`.

## Отрисовка

### `renderRoot(node, initializer?)`

Валидирует дерево, отрисовывает его и оборачивает результат в `HxRoot`, поэтому возвращённый элемент можно смонтировать напрямую без дополнительной настройки провайдеров. Корневой узел должен быть узлом `$hx-flex` или `$hx-grid` (используйте `page.flex` или `page.grid`, чтобы пометить его как корень страницы).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Валидирует дерево и отрисовывает его без обёртки в `HxRoot`. Используйте его, когда приложение уже предоставляет `HxRoot` (например, внутри оболочки приложения или в demos документации). И `renderRoot`, и `renderPage` принимают необязательный [`PageInitOptions`](#page-initialization). При недопустимом дереве они возвращают элемент `<pre>` вместо исключения; текст элемента перечисляет все проблемы валидации пронумерованными строками `Path=..., Message=...`:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

Отрисовка рекурсивно обходит дерево: узлы страниц передаются зарегистрированному отрисовщику для их `$nodeType`, массивы и слоты содержимого отрисовываются рекурсивно, а React-узлы проходят без изменений.

### Инициализация страницы

`renderRoot(node, initializer?)` и `renderPage(node, initializer?)` принимают объект `PageInitOptions` для асинхронной настройки уровня страницы:

| Опция | Тип | Поведение |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Необязательно. Разрешает текущую авторизацию, передаётся в загрузку модели. |
| `params` | `() => PageParameters` | Необязательно. Синхронно читает параметры страницы, передаётся в загрузку модели. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Необязательно. Загружает модель страницы; результат прикрепляется как корневой `$model` перед отрисовкой. |
| `ReadyPage` | `FC<ReadyPageProps>` | Необязательно. Отрисовывает `{page}`, пока инициализация не завершена. |
| `ErrorPage` | `FC<ErrorPageProps>` | Необязательно. Отрисовывает `{page, error, reload}`, когда `authorize`, `params` или `model` выбрасывает исключение; вызов `reload()` сбрасывает и повторяет инициализацию. |
| `Page` | `FC<PageProps>` | Необязательная расширенная обёртка, заменяющая стандартную `PageWithHxRoot` (для `renderRoot`) или `PageWithoutHxRoot` (для `renderPage`); получает `{page, options}`. |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

Инициализация запускается при монтировании страницы и сбрасывается/повторяется при изменении пропа `page`. `authorize`, `params` и `model` выполняются в этом порядке; ошибка переводит в состояние ошибки и отрисовывает `ErrorPage` вместо страницы. Валидация выполняется до инициализации, поэтому страница, чьи потомки привязывают `$field`, должна иметь заглушку корневой `$model` (как выше) или отключать валидацию.

## Валидация

### `validatePage(tree)`

Валидирует любое дерево, построенное конструкторами или записанное как обычные данные, и собирает все проблемы вместо выброса исключения. Возвращаемый сборщик имеет метод `result()`:

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

Узел без `$nodeType` сообщает путь самого узла:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

Форма результата:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

Пути указывают на проблемный узел и поле: корневой путь — это корневой `$nodeType`; дочерние элементы адресуются как `parent[index] > $hx-child`; вложенные поля используют `parent.field` или `parent > $tooltip > $hx-child`.

Проверки валидации:

- Форма узла, наличие и регистрация `$nodeType`; неизвестные типы узлов сообщают `Unknown node type "..."`.
- Обязательные поля, типы полей, значения перечислений, литеральные значения и значения содержимого (непустые строки, узлы страниц, React-узлы, массивы).
- Реактивное состояние, правила изменений, правила валидации, ключи/позиции/задержки подсказок, DOM-группы (`$attrs`/`$style`/`$events`) и поля with-label/with-check.
- Привязка модели: `$model` обязательна, если только контейнер-предок не предоставляет её через передачу модели; `$field` обязателен на односоставных узлах форм.
- Id шаблонов оверлеев: id должны быть уникальны во всём дереве страницы (если только один и тот же объект узла не указан дважды, что всё равно отклоняется как дубликат), при обходе игнорируются данные модели и React-элементы.

### Переключатели конфигурации

Валидация и консольное сообщение-подсказка ИИ `[hx-page]` включены по умолчанию вне продакшена и отключены в продакшене (`NODE_ENV=production` или `import.meta.env.PROD` / `MODE=production`). В продакшене `validatePage(tree).result()` возвращает `{valid: true, errors: []}` без обхода дерева, а `renderPage` / `renderRoot` отрисовывают напрямую.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

Сообщение-подсказка логируется при каждой валидации или отрисовке независимо от того, успешна ли валидация, и независимо от переключателя валидации.

## Экспорты и типы

Корень пакета (`@hxbl/page`) экспортирует:

- Конструкторы: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Константы: `ICON_NAMES`.
- Среда выполнения: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Типы: типы узлов и опций, такие как `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode`, а также типы узлов/опций для конкретных компонентов.

`HxPageRuntime` — класс, лежащий в основе экспортируемых вспомогательных функций среды выполнения. Он содержит реестр узлов (`register(type, render, validate)`), методы `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, вспомогательные фабрики узлов (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) и общие помощники (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Обычным страницам не нужно вызывать его напрямую; он публичен для расширенных интеграций и работы с пользовательскими узлами.

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
