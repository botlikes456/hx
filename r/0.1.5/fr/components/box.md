# Box

## Utilisation de base

Le conteneur de mise en page le plus simple — un `<div>` avec bordure, espacement et rayon de bordure configurables.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif (propagé automatiquement aux enfants) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ du modèle |
| `border` | `boolean` | `false` | Afficher une bordure |
| `borderRadius` | `HxBorderRadius` | — | Token de taille du rayon de bordure |
| `paddingX` | `HxPadding` | — | Espacement horizontal |
| `paddingY` | `HxPadding` | — | Espacement vertical |
| `paddingT` | `HxPadding` | — | Espacement supérieur |
| `paddingB` | `HxPadding` | — | Espacement inférieur |

Box déclare ses propres valeurs par défaut d'espacement supérieur et inférieur, si bien que `paddingY` est masqué par celles-ci — utiliser plutôt `paddingT` et `paddingB` ensemble.

Toutes les `HxCommonProps` sont également acceptées : contraintes de largeur/hauteur, marges, props de cellule flex/grid, `color` et le pass-through `data-hx-*`.

## Événements DOM natifs

Tous les événements `<div>` standard sont transmis : `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

En pratique, les conteneurs de mise en page ont rarement besoin d'écouteurs d'événements DOM.

## Configuration globale

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## Mise en page de carte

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
