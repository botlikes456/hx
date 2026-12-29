# Grid

## Utilisation de base

Conteneur CSS Grid. Rendu en `<div>`. Les enfants définissent le placement de leur cellule avec `gCols` (span), `gCol` (début), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf` ; les attributs équivalents `data-hx-grid-cell-*` fonctionnent aussi.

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

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | Nombre de colonnes de la grille |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | Alignement sur l'axe inline d'un élément dans sa propre cellule |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Répartition sur l'axe inline des pistes de la grille |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | Alignement sur l'axe de bloc d'un élément dans sa ligne |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Répartition sur l'axe de bloc des lignes |
| `border` | `boolean` | `false` | Afficher une bordure |
| `borderRadius` | `HxBorderRadius` | — | Rayon de bordure |
| `gapX` | `HxGap` | `'md'` | Espacement horizontal |
| `gapY` | `HxGap` | — | Espacement vertical |
| `paddingX` / `paddingY` | `HxPadding` | — | Espacement horizontal / vertical |
| `paddingT` | `HxPadding` | — | Espacement supérieur |
| `paddingB` | `HxPadding` | — | Espacement inférieur |
| `$model` | `HxObject<T>` | — | Modèle réactif (propagé automatiquement aux enfants) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ du modèle |

## Événements DOM natifs

Tous les événements `<div>` standard sont transmis. En tant que conteneur de mise en page, les écouteurs d'événements DOM sont rarement nécessaires en pratique.

## Configuration globale

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## Colonnes centrées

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
