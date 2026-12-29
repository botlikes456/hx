# Separator

## Basisgebruik

Visuele scheidingslijn. Rendert `<div>`.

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Oriëntatie. `'dir-x'` = horizontaal, `'dir-y'` = verticaal |
| `color` | `HxColor` | — | Lijnkleur |
| `size` | size token | — | Lijnlengte (horizontaal) of hoogte (verticaal). Dikte is vast op 1px |
| `marginX` | size token | `none` | Horizontale marge |
| `marginY` | size token | `none` | Verticale marge |
| `$model` | `HxObject<T>` | — | Reactief model |

## Native DOM-events

Alle standaard `<div>`-events worden doorgegeven. Als visuele scheidingslijn zijn DOM-eventlisteners in de praktijk zelden nodig.

## Globale configuratie

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## Verticale scheiding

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
