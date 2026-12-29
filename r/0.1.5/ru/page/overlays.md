# Оверлеи

Узлы оверлеев описывают шаблоны `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert` и `HxToast`. Они не видны, пока их не покажут. Каждый шаблон регистрируется по уникальному строковому id; `validatePage` сообщает о дублирующихся id.

## Шаблоны и именованные дескрипторы

- Прямые конструкторы принимают явный `id`: `dialog({id: 'edit', ...}, children)`.
- Сокращения с именованным дескриптором фиксируют id равным имени метода: `dialog.edit(options, children?)` регистрирует id `'edit'`, `drawer.filters(...)` — `'filters'`, а `overlay.detail(...)` — `'detail'`.
- Базовые дескрипторы alert и toast работают так же: `alert.confirm(...)` и `toast.notice(...)` регистрируют эти имена методов.
- Готовые дескрипторы alert и toast используют вложенные методы: `alert.question.deleteConfirm(...)` регистрирует id `'deleteConfirm'`, `toast.info.infoToast(...)` — `'infoToast'`. Псевдоним готового варианта сохраняет поведение: `const infoToast = toast.info; infoToast.customHandle(...)`.
- Прямые вызовы готовых вариантов (например, `alert.question({...})` или `toast.success({...})`) по-прежнему требуют явного уникального `id`, чтобы несколько экземпляров никогда не конфликтовали.

Запускайте шаблоны из обработчиков событий, третий аргумент которых — `HxContext`:

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- `context.overlay.show(id, model)` отрисовывает шаблон и передаёт `model` его содержимому. Модель внедряется в содержимое, поэтому узлы страницы внутри оверлея могут опускать `$model` и привязывать `$field` относительно показанной модели.
- Скрывайте снаружи с помощью `context.overlay.hide(instanceHandle, callback?)`, используя нативный дескриптор экземпляра, передаваемый в колбэк показа.
- Для действий закрытия, отрисовываемых внутри содержимого оверлея, импортируйте `findClosestHxOverlayInstance` из `@hxbl/components` и вызывайте `findClosestHxOverlayInstance(context)?.hide(...)`. Он проходит по иерархии контекстов до ближайшего экземпляра оверлея, поэтому работает только внутри содержимого оверлея и возвращает `undefined` вне оверлеев; не используйте его как общую замену нативного дескриптора экземпляра.

Узлы оверлеев принимают DOM-группы и `$tooltip` там, где их отрисовываемое содержимое это поддерживает, а `$model` доступен на узле шаблона. Они не наследуют токены размера/отступов `HxCommonProps`.

## `overlay`

Конструктор: `overlay({id, role, ...options}, children?)` или `overlay.<handle>({role, ...options}, children?)`. В базовой фабрике обязательны `id` и `role`; сокращение с дескриптором само задаёт `id`.

Базовый шаблон оверлея с явной ролью. Поля:

| Опция | Тип | Описание |
| --- | --- | --- |
| `id` | `string` | Обязательный уникальный id шаблона при прямых вызовах. |
| `role` | `HxOverlayRole` | Обязательная роль: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Токен ширины оверлея. |
| `maxHeight` | `HxSize` | Токен максимальной высоты оверлея. |
| `autoGrabFocus` | `boolean` | Захватывать фокус при открытии. |
| `zIndex` | `number` | Порядок в стеке порталов. |
| `hideOnClickBackdrop` | `boolean` | Закрывать при клике по подложке. |
| `hideOnEscape` | `boolean` | Закрывать по Escape. |
| `tabTrap` | `boolean` | Удерживать фокус клавиатуры внутри оверлея. |

Дочерние элементы принимают содержимое страницы и получают показанную модель. DOM-группы и `$tooltip` применяются к контейнеру содержимого оверлея.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Конструктор: `dialog({id, ...options}, children?)` или `dialog.<handle>({...options}, children?)`. При прямых вызовах `id` обязателен.

Шаблон модального диалога с ролью `"dialog"`. Он отрисовывает `HxDialog` и принимает `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` и `tabTrap`. Дочерние элементы получают показанную модель; DOM-группы и `$tooltip` применяются к контейнеру содержимого диалога.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Конструктор: `drawer({id, position?, ...options}, children?)` или `drawer.<handle>({position?, ...options}, children?)`. При прямых вызовах `id` обязателен.

Шаблон выдвижной панели у края, отрисовываемый с помощью `HxDrawer`. Он принимает те же поля отображения, что и `dialog`, плюс `position`:

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Край выдвижной панели. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Конструкторы: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, готовый вариант `alert.<preset>({id, message, ...options})` и готовый дескриптор `alert.<preset>.<handle>({message, ...options})`.

Шаблон оверлея предупреждения: базовый `HxAlert` или готовые варианты `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` и `HxQuestionAlert`. Готовые виды: `info`, `success`, `warn`, `error` и `question`. Прямые вызовы требуют `id`; именованные методы базовых и готовых дескрипторов используют имя метода как id.

| Опция | Тип | Описание |
| --- | --- | --- |
| `id` | `string` | Обязательный уникальный id при прямых вызовах. |
| `kind` | `HxCalloutKind \| page content` | Готовый вид или пользовательская иконка; обязателен в базовой фабрике. |
| `message` | page content | Обязательное основное сообщение. |
| `leadingFooter`, `tailingFooter` | page content | Пользовательские кнопки нижней панели; только в базовой фабрике. |
| `confirm` | function | Колбэк OK у готовых вариантов `info`, `success`, `warn` и `error`. |
| `yes` | function | Обязательный колбэк подтверждения в `alert.question`. |
| `no` | function | Необязательный колбэк отмены в `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | overlay display fields | Параметры размера, фокуса и наложения. |

Закрытие alert следует семантике компонента: alert не закрывается по клику на подложку или Escape. Готовые варианты заменяют собранные вручную нижние панели. Для подтверждений используйте `alert.question`.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Конструкторы: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, готовый вариант `toast.<preset>({id, message, ...options})` и готовый дескриптор `toast.<preset>.<handle>({message, ...options})`.

Шаблон уведомления toast: базовый `HxToast` или готовые варианты `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` и `HxErrorToast`. Готовые виды: `info`, `success`, `question`, `warn` и `error`. Прямые вызовы требуют `id`; методы-дескрипторы используют имя метода как id.

| Опция | Тип | По умолчанию | Описание |
| --- | --- | --- | --- |
| `id` | `string` | required on direct calls | Уникальный id. |
| `type` | `HxCalloutKind \| page content` | — | Готовый вид или пользовательская иконка в базовой фабрике. |
| `message` | page content | — | Обязательное сообщение. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Угол уведомления. |
| `dismissDelay` | `boolean \| number` | — | Переключатель или задержка автоскрытия. |
| `onDismissed` | function | — | Колбэк закрытия. |
| `leadingFooter`, `tailingFooter` | page content | — | Пользовательские нижние панели; только в базовой фабрике. |
| `zIndex` | `number` | — | Порядок в стеке порталов. |

Готовые toast отрисовывают кнопку Dismiss. `info`, `success`, `question` и `warn` по умолчанию закрываются автоматически; `error` остаётся открытым. Toast не поддерживает общие пропсы разметки.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

У toast нет полей `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. См. [Overlay](/components/overlay), [Alert](/components/alert) и [Toast](/components/toast).

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```
