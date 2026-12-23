# Grid

## Базовое использование

Контейнер CSS Grid. Отрисовывает `<div>`. Дочерние элементы задают размещение в ячейке с помощью `gCols` (ширина), `gCol` (начало), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf`; также работают эквивалентные атрибуты `data-hx-grid-cell-*`.

```tsx
// Standard 12-column layout
<HxGrid columns={12} gapX="md" gapY="md">
  <HxDiv gCols={4}>Sidebar</HxDiv>
  <HxDiv gCols={8}>Main Content</HxDiv>
</HxGrid>

// 15-column with center alignment
<HxGrid columns={15} gapX="sm" justifyContent="center">
  <HxDiv gCols={5}>Column A</HxDiv>
  <HxDiv gCols={10}>Column B</HxDiv>
</HxGrid>

// With border, centered items
<HxGrid columns={12} border borderRadius="md" gapX="md" gapY="md">
  <HxDiv gCols={6}>Left</HxDiv>
  <HxDiv gCols={6}>Right</HxDiv>
</HxGrid>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | Количество колонок сетки |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | Выравнивание элемента внутри его ячейки по inline-оси |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Распределение дорожек сетки по inline-оси |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | Выравнивание элемента внутри его строки по блочной оси |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Распределение строк по блочной оси |
| `border` | `boolean` | `false` | Показать рамку |
| `borderRadius` | `HxBorderRadius` | — | Радиус рамки |
| `gapX` | `HxGap` | `'md'` | Горизонтальный промежуток |
| `gapY` | `HxGap` | — | Вертикальный промежуток |
| `paddingX` / `paddingY` | `HxPadding` | — | Горизонтальный / вертикальный внутренний отступ |
| `paddingT` | `HxPadding` | — | Верхний внутренний отступ |
| `paddingB` | `HxPadding` | — | Нижний внутренний отступ |
| `$model` | `HxObject<T>` | — | Реактивная модель (автоматически передаётся дочерним элементам) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели |

## Нативные DOM-события

Передаются все стандартные события `<div>`. Как контейнеру разметки, этому компоненту в практике редко нужны слушатели DOM-событий.

## Глобальная конфигурация

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## Центрированные колонки

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {background: 'var(--hx-bg-color-hover)', padding: '8px 12px', borderRadius: 4};

export default () => (
	<HxGrid $model={model} columns={15} gapX="sm" justifyContent="center" style={{width: 420}}>
		<div data-hx-grid-cell-cols="5" style={cell}>5 / 15</div>
		<div data-hx-grid-cell-cols="10" style={cell}>10 / 15</div>
	</HxGrid>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {
	background: 'var(--hx-bg-color-hover)',
	padding: '8px 12px',
	borderRadius: 4
};

export default () => (
	<HxGrid $model={model} columns={12} gapX="sm" gapY="sm" style={{width: 420}}>
		<div data-hx-grid-cell-cols="4" style={cell}>4 / 12</div>
		<div data-hx-grid-cell-cols="8" style={cell}>8 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
	</HxGrid>
);
```
