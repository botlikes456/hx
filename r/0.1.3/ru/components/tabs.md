# Tabs

## Базовое использование

Содержимое с вкладками, навигацией в заголовке и переключением тела. Каждая вкладка задаётся объектом в массиве `content`.

Индикатор активной вкладки и прокрутка заголовка используют логические смещения. В направлении RTL вкладки располагаются справа налево, индикатор позиционируется от края inline-start (справа), а выпадающий список «ещё» при переполнении прикрепляется к краю inline-end (слева).

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель, передаётся во все тела вкладок |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь вложенного поля модели |
| `content` | `HxTab[]` | **обязательно** | Массив определений вкладок |
| `border` | `boolean` | `false` | Показывать рамку вокруг полосы заголовка и области содержимого; при включении скользящий индикатор активной вкладки скрывается |
| `borderRadius` | `HxTabsBorderRadius` | — | Радиус скругления |
| `contentPaddingX` | `HxTabsPaddingX` | — | Горизонтальные внутренние отступы тела. Значение по умолчанию 12px применяется, только если не заданы ни `padding-x`, ни `padding-y` |
| `contentPaddingT` | `HxTabsPaddingT` | — | Верхний внутренний отступ тела |
| `contentPaddingB` | `HxTabsPaddingB` | — | Нижний внутренний отступ тела |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | CSS display для содержимого тела вкладки |
| `restoreScroll` | `boolean` | `true` | Восстанавливать позицию прокрутки при возвращении на ранее просмотренную вкладку |

## Определение HxTab

Каждый элемент `content`:

| Проп | Тип | Обязателен | Описание |
|------|------|----------|-------------|
| `mark` | `string` | нет | Уникальный идентификатор для программной навигации и значения `data-hx-tab-mark` |
| `header` | `ReactNode` | нет | Содержимое, отрисовываемое в заголовке вкладки |
| `body` | `ReactNode` | нет | Содержимое, отрисовываемое при активной вкладке |
| `defaultActive` | `boolean` | нет | Вкладка, активная изначально; иначе активна первая вкладка |
| `$visible` | `VisiblePropValue<T>` | нет | Логическое значение, функция, вычисляемая при монтировании / повторной отрисовке родителя, или монитор `{on, handle}`. Скрытые вкладки всё равно отрисовываются с `data-hx-visible="no"`; их тела остаются смонтированными (неактивные тела имеют `display: none`), поэтому состояние вкладок сохраняется. Скрытые вкладки никогда не попадают в выпадающий список «ещё» при переполнении и не могут быть активированы, в том числе через `active()`. Когда активная вкладка становится скрытой, активация автоматически переходит к ближайшей доступной вкладке |
| `$disabled` | `DisabledPropValue<T>` | нет | Логическое значение, функция, вычисляемая при монтировании / повторной отрисовке родителя, или монитор `{on, handle}` — вкладку нельзя выбрать; активная вкладка, ставшая отключённой, автоматически переходит таким же образом |

## Подкомпоненты

Внутренние `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` **не** экспортируются из основного модуля пакета.

- **`HxTabsHeader`** — ряд заголовков вкладок, включая скользящий индикатор активной вкладки и селектор «ещё» при переполнении
- **`HxTabsBody`** — контейнер для всех тел вкладок
- **`HxTabHeader`** — отдельный заголовок вкладки (переключение кликом или с клавиатуры)
- **`HxTabBody`** — отдельное тело вкладки; неактивные тела остаются смонтированными и скрываются через `display: none`

## Навигация с клавиатуры

- **Enter / Space** — активировать заголовок вкладки в фокусе
- **Tab** — переместить фокус в строку заголовков / содержимое активной вкладки в обычном порядке браузера

Навигации стрелками влево/вправо на уровне группы нет. Каждый заголовок — отдельная точка остановки Tab.

## Хуки

- `useHxTabs()` — событийный контекст контейнера: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, каждый со слушателями `on…` / `off…`
- `useHxTabHeader()` — событийный контекст заголовка вкладки: `checkActive`, `active`, только регистрация слушателей
- `useHxTabBody()` — событийный контекст тела вкладки: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — позволяет компоненту внутри вкладки активировать вкладку самостоятельно

Эти хуки экспортируются из основного модуля пакета. Извне поддерева вкладок получите их через иерархию: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (см. [Hooks](/components/hooks#usehxhierarchy)).

## Нативные DOM-события

Передаются все события. На практике переключение вкладок обрабатывается внутри через клики по заголовкам и навигацию с клавиатуры. `onClick` на заголовках вкладок доступен, но обычно не нужен — реагируйте через привязки `$model` или общий контекст.

## Глобальная конфигурация

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## Отключённая вкладка

## Без рамки

По умолчанию `border` выключен: отображается скользящий индикатор активной вкладки, а рамка вокруг заголовка или тела не рисуется.

## Переполнение вкладок «ещё»

Когда в заголовке не хватает места, оставшиеся вкладки сворачиваются в выпадающий список «ещё», прикреплённый к inline-end (левому краю в RTL).

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```
