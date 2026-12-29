# Separator

## Базовое использование

Визуальная разделительная линия. Отрисовывает `<div>`.

```tsx
// Horizontal divider with vertical margin
<HxSeparator direction="dir-x" color="waive" marginY="md" />

// Vertical divider between inline elements
<HxFlex direction="dir-x" alignItems="center">
  <span>Left</span>
  <HxSeparator direction="dir-y" marginX="sm" />
  <span>Right</span>
</HxFlex>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Ориентация. `'dir-x'` = горизонтальная, `'dir-y'` = вертикальная |
| `color` | `HxColor` | — | Цвет линии |
| `size` | токен размера | — | Длина линии (горизонтальная) или высота (вертикальная). Толщина фиксирована — 1px |
| `marginX` | токен размера | `none` | Горизонтальный внешний отступ |
| `marginY` | токен размера | `none` | Вертикальный внешний отступ |
| `$model` | `HxObject<T>` | — | Реактивная модель |

## Нативные DOM-события

Передаются все стандартные события `<div>`. Как визуальный разделитель, на практике он редко нуждается в слушателях DOM-событий.

## Глобальная конфигурация

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## Вертикальный разделитель

#### Demo: advanced

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" alignItems="center" gapX="sm" style={{width: 240}}>
		<span>Left</span>
		<HxSeparator direction="dir-y"/>
		<span>Middle</span>
		<HxSeparator direction="dir-y"/>
		<span>Right</span>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 240}}>
		<span>Above</span>
		<HxSeparator direction="dir-x" color="waive"/>
		<HxFlex direction="dir-x" alignItems="center" gapX="sm">
			<span>Left</span>
			<HxSeparator direction="dir-y"/>
			<span>Right</span>
		</HxFlex>
	</div>
);
```
