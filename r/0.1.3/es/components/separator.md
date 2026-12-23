# Separator

## Uso básico

Línea divisoria visual. Renderiza `<div>`.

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

## Props

| Prop | Tipo | Valor predeterminado | Descripción |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Orientación. `'dir-x'` = horizontal, `'dir-y'` = vertical |
| `color` | `HxColor` | — | Color de la línea |
| `size` | size token | — | Longitud de la línea (horizontal) o altura (vertical). El grosor está fijado en 1px |
| `marginX` | size token | `none` | Margen horizontal |
| `marginY` | size token | `none` | Margen vertical |
| `$model` | `HxObject<T>` | — | Modelo reactivo |

## Eventos DOM nativos

Todos los eventos estándar de `<div>` se reenvían. Como divisor visual, en la práctica rara vez se necesitan escuchas de eventos DOM.

## Configuración global

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```


## Divisor vertical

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
