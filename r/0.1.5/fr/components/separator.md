# Separator

## Utilisation de base

Ligne de séparation visuelle. Effectue le rendu d’un `<div>`.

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

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Orientation. `'dir-x'` = horizontal, `'dir-y'` = vertical |
| `color` | `HxColor` | — | Couleur de la ligne |
| `size` | size token | — | Longueur de la ligne (horizontale) ou hauteur (verticale). L’épaisseur est fixée à 1px |
| `marginX` | size token | `none` | Marge horizontale |
| `marginY` | size token | `none` | Marge verticale |
| `$model` | `HxObject<T>` | — | Modèle réactif |

## Événements DOM natifs

Tous les événements standard de `<div>` sont transmis. En tant que séparateur visuel, les écouteurs d’événements DOM sont rarement nécessaires en pratique.

## Configuration globale

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## Séparateur vertical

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
