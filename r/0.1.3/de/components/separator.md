# Separator

## Grundlegende Verwendung

Visuelle Trennlinie. Rendert `<div>`.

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Ausrichtung. `'dir-x'` = horizontal, `'dir-y'` = vertikal |
| `color` | `HxColor` | — | Linienfarbe |
| `size` | Größen-Token | — | Linienlänge (horizontal) oder Höhe (vertikal). Die Dicke ist fest auf 1px |
| `marginX` | Größen-Token | `none` | Horizontaler Abstand |
| `marginY` | Größen-Token | `none` | Vertikaler Abstand |
| `$model` | `HxObject<T>` | — | Reaktives Modell |

## Native DOM-Events

Alle Standard-`<div>`-Events werden weitergeleitet. Als visueller Trenner sind DOM-Event-Listener in der Praxis selten nötig.

## Globale Konfiguration

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## Vertikaler Trenner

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
