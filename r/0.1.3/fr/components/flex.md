# Flex

## Utilisation de base

Conteneur Flexbox avec contrôles de direction, d'alignement, d'espacement et de remplissage. Rendu en `<div>`.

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

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Direction flex (ligne / colonne) |
| `wrap` | `boolean` | `true` | Activer `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | Alignement sur l'axe principal |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | Alignement sur l'axe transversal |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | Alignement transversal multi-lignes |
| `border` | `boolean` | `false` | Afficher une bordure |
| `borderRadius` | `HxBorderRadius` | — | Rayon de bordure |
| `gapX` | `HxGap` | — | Espacement horizontal (`column-gap`) |
| `gapY` | `HxGap` | — | Espacement vertical (`row-gap`) |
| `paddingX` | `HxPadding` | — | Espacement horizontal |
| `paddingY` | `HxPadding` | — | Espacement vertical |
| `paddingT` | `HxPadding` | — | Espacement supérieur |
| `paddingB` | `HxPadding` | — | Espacement inférieur |

| `$model` | `HxObject<T>` | — | Modèle réactif (propagé automatiquement aux enfants) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ du modèle |

Toutes les `HxCommonProps` sont également acceptées : contraintes de largeur/hauteur, marges, bordures, props de cellule flex/grid (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color` et le pass-through `data-hx-*`.

## Événements DOM natifs

Tous les événements `<div>` standard sont transmis. En tant que conteneur de mise en page, les écouteurs d'événements DOM sont rarement nécessaires en pratique.

## Configuration globale

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## Pile verticale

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
