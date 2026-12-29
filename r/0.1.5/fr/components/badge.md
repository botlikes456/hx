# Badge

## Utilisation de base

Petite étiquette ou pastille d’indication de statut. Effectue le rendu d’un `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Contenu du badge |
| `color` | `HxColor` | `'primary'` | Couleur du texte et de l’arrière-plan |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Style visuel |
| `size` | `'sm' \| 'std'` | `'sm'` | Variante de taille |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | Rayon des coins. `'round'` = pastille entièrement arrondie |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Remplissage horizontal |
| `valueUseI18N` | `boolean` | `false` | Applique l’i18n à la valeur lue depuis `$model` / `$field` |
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ de modèle pour un texte réactif |

Plus toutes les props de `HxLabel` sauf `opaque` et `borderRadius`. `variant="solid"` (la valeur par défaut) rend le libellé sous-jacent opaque, de sorte que la couleur remplit le badge ; `outline` et `dashed` ne le font pas.

## Événements DOM natifs

Tous les événements standard de `<span>` sont transmis : `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. En pratique, Badge est généralement un élément d’affichage seul.

## Configuration globale

Définit les valeurs par défaut de chaque `HxBadge`. Les valeurs par défaut sont lues au moment du rendu, donc la configuration s’applique globalement et immédiatement ; une prop transmise à un badge est toujours prioritaire.

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## Variantes de statut

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
