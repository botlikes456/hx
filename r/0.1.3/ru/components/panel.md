# Panel

## Базовое использование

Сворачиваемая панель с заголовком и областью основного содержимого.

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели |
| `title` | `ReactNode` | — | Содержимое заголовка |
| `border` | `boolean` | `true` | Показывать рамку панели |
| `borderRadius` | `HxBorderRadius` | `'md'` | Радиус рамки |
| `collapsible` | `boolean` | `false` | Включить переключатель сворачивания/разворачивания |
| `defaultCollapsed` | `boolean` | `false` | Начать в свёрнутом состоянии |
| `restoreScroll` | `boolean` | `true` | Сбрасывать прокрутку тела наверх при сворачивании панели, чтобы при повторном разворачивании она начиналась с исходной позиции |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Число колонок CSS-сетки для содержимого тела |
| `$domHeader` | HTML attributes | — | Дополнительные атрибуты для элемента заголовка |
| `$domBody` | HTML attributes | — | Дополнительные атрибуты для элемента тела |

Пропсы разметки заголовка: `headerJustifyContent` (по умолчанию `'space-between'`), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. Пропсы разметки тела: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (все `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. Всё содержимое тела размещается в CSS-сетке из `bodyColumns` колонок.

`$visible` и `$change` наследуются от `HxStdProps`.

## Подкомпоненты

Эти внутренние компоненты **не** экспортируются из основного модуля пакета.

- **`HxPanelHeader`** — строка заголовка: заголовок плюс отдельная ghost-кнопка сворачивания (`data-hx-panel-collapse-button`). Сам заголовок не кликабелен, и `aria-expanded` не записывается.
- **`HxPanelBody`** — область содержимого тела. Остаётся смонтированной при сворачивании; CSS корня `data-hx-panel-collapsed` скрывает её.
- **`HxPanelProvider`** — событийный контекст: `checkCollapsed`, `collapse`, `expand`, у каждого есть слушатели `on…` / `off…`.

## Клавиатура (режим сворачивания)

- **Enter / Пробел** на **кнопке** сворачивания — переключить сворачивание/разворачивание. Заголовок не является кнопкой и не реагирует на клавиши.

## Нативные DOM-события

Кнопка сворачивания передаёт события кнопки; тело передаёт события `<div>`. Сворачивание/разворачивание в остальном запускается отдельной кнопкой.

## Глобальная конфигурация

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## Сворачиваемая панель

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
