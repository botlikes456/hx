# Box

## Базовое использование

Самый простой контейнер разметки — `<div>` с настраиваемой рамкой, внутренними отступами и радиусом рамки.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель (автоматически передаётся дочерним элементам) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Путь поля модели |
| `border` | `boolean` | `false` | Показывать рамку |
| `borderRadius` | `HxBorderRadius` | — | Токен размера радиуса рамки |
| `paddingX` | `HxPadding` | — | Горизонтальные внутренние отступы |
| `paddingY` | `HxPadding` | — | Вертикальные внутренние отступы |
| `paddingT` | `HxPadding` | — | Верхний внутренний отступ |
| `paddingB` | `HxPadding` | — | Нижний внутренний отступ |

Box объявляет собственные значения по умолчанию для верхнего/нижнего отступов, поэтому они перекрывают `paddingY` — используйте вместо этого `paddingT` и `paddingB` вместе.

Также принимаются все `HxCommonProps`: ограничения ширины/высоты, внешние отступы, пропсы ячейки flex/grid, `color` и сквозная передача `data-hx-*`.

## Нативные DOM-события

Передаются все стандартные события `<div>`: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

На практике контейнерам разметки редко нужны слушатели DOM-событий.

## Глобальная конфигурация

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## Разметка карточки

#### Demo: advanced

```tsx
import {HxBox, HxButton, HxFlex, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 260}}>
		<HxFlex direction="dir-y" gapY="sm" alignItems="start">
			<HxLabel text="Project settings"/>
			<HxLabel text="Manage members and permissions."/>
			<HxButton text="Open"/>
		</HxFlex>
	</HxBox>
);
```


#### Demo: basic

```tsx
import {HxBox, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 240}}>
		<HxLabel text="Boxed content"/>
	</HxBox>
);
```
