# Flex

## Базовое использование

Flexbox-контейнер с управлением направлением, выравниванием, промежутками и внутренними отступами. Отрисовывает `<div>`.

```tsx
// Horizontal row, centered items
<HxFlex direction="dir-x" justifyContent="center" alignItems="center" gapX="md">
  <HxButton text="Cancel" />
  <HxButton text="Save" />
</HxFlex>

// Vertical stack with gap
<HxFlex direction="dir-y" gapY="sm" paddingX="lg">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxFlex>

// No-wrap, space-between
<HxFlex wrap={false} justifyContent="space-between" paddingX="md">
  <HxLabel text="Title" />
  <HxButton text="Edit" variant="ghost" />
</HxFlex>

// Alignment examples
<HxFlex alignItems="start">Top-aligned items</HxFlex>
<HxFlex alignItems="stretch">Full-height items</HxFlex>
<HxFlex alignItems="baseline">Baseline-aligned text</HxFlex>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Направление flex (строка / столбец) |
| `wrap` | `boolean` | `true` | Включить `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | Выравнивание по главной оси |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | Выравнивание по поперечной оси |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | Выравнивание многострочных элементов по поперечной оси |
| `border` | `boolean` | `false` | Показать рамку |
| `borderRadius` | `HxBorderRadius` | — | Радиус рамки |
| `gapX` | `HxGap` | — | Горизонтальный промежуток (`column-gap`) |
| `gapY` | `HxGap` | — | Вертикальный промежуток (`row-gap`) |
| `paddingX` | `HxPadding` | — | Горизонтальный внутренний отступ |
| `paddingY` | `HxPadding` | — | Вертикальный внутренний отступ |
| `paddingT` | `HxPadding` | — | Верхний внутренний отступ |
| `paddingB` | `HxPadding` | — | Нижний внутренний отступ |

| `$model` | `HxObject<T>` | — | Реактивная модель (автоматически передаётся дочерним элементам) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели |

Также принимаются все `HxCommonProps`: ограничения ширины/высоты, внешние отступы, рамки, пропсы ячейки flex/grid (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color` и сквозная передача `data-hx-*`.

## Нативные DOM-события

Передаются все стандартные события `<div>`. Как контейнеру разметки, этому компоненту в практике редко нужны слушатели DOM-событий.

## Глобальная конфигурация

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## Вертикальный стек

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxInput} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" style={{width: 240}}>
		<HxInput $model={model} $field="name" placeholder="Name"/>
		<HxInput $model={model} $field="email" placeholder="Email"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm" alignItems="center">
		<HxButton text="Cancel" variant="outline"/>
		<HxButton text="Save"/>
	</HxFlex>
);
```
