# Separator

## Utilizzo base

Linea divisoria visiva. Renderizza `<div>`.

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Orientamento. `'dir-x'` = orizzontale, `'dir-y'` = verticale |
| `color` | `HxColor` | — | Colore della linea |
| `size` | token di dimensione | — | Lunghezza della linea (orizzontale) o altezza (verticale). Lo spessore è fisso a 1px |
| `marginX` | token di dimensione | `none` | Margine orizzontale |
| `marginY` | token di dimensione | `none` | Margine verticale |
| `$model` | `HxObject<T>` | — | Modello reattivo |

## Eventi DOM nativi

Tutti gli eventi standard di `<div>` vengono inoltrati. Essendo un divisore visivo, i listener di eventi DOM raramente sono necessari nella pratica.

## Configurazione globale

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## Divisore verticale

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
