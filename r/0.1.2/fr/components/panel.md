# Panel

## Utilisation de base

Panneau repliable avec titre d'en-tête et zone de contenu.

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Props

| Prop | Type | Par défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ de modèle |
| `title` | `ReactNode` | — | Contenu du titre d'en-tête |
| `border` | `boolean` | `true` | Affiche la bordure du panneau |
| `borderRadius` | `HxBorderRadius` | `'md'` | Rayon de bordure |
| `collapsible` | `boolean` | `false` | Active le basculement replier/déplier |
| `defaultCollapsed` | `boolean` | `false` | Démarre replié |
| `restoreScroll` | `boolean` | `true` | Réinitialise le défilement du corps en haut lors du repli, afin que le dépliage reparte de la position initiale |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Colonnes de grille CSS pour le contenu du corps |
| `$domHeader` | HTML attributes | — | Attributs supplémentaires sur l'élément d'en-tête |
| `$domBody` | HTML attributes | — | Attributs supplémentaires sur l'élément de corps |

Props de mise en page de l'en-tête : `headerJustifyContent` (`'space-between'` par défaut), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. Props de mise en page du corps : `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (tous `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. Tout le contenu du corps est placé dans une grille CSS de `bodyColumns` colonnes.

`$visible` et `$change` sont héritées de `HxStdProps`.

## Sous-composants

Ces composants internes ne sont **pas** exportés par le barrel du paquet.

- **`HxPanelHeader`** — Ligne d'en-tête : titre plus un bouton dédié de repli en variante ghost (`data-hx-panel-collapse-button`). L'en-tête/titre lui-même n'est pas cliquable et aucun `aria-expanded` n'est écrit.
- **`HxPanelBody`** — Zone de contenu du corps. Elle reste montée lorsqu'elle est repliée ; le CSS `data-hx-panel-collapsed` de la racine la masque.
- **`HxPanelProvider`** — Contexte piloté par événements : `checkCollapsed`, `collapse`, `expand`, chacun avec des écouteurs `on…` / `off…`.

## Clavier (mode repliable)

- **Entrée / Espace** sur le **bouton** de repli — Bascule replier/déplier. Le titre n'est pas un bouton et ne répond pas aux touches.

## Événements DOM natifs

Le bouton de repli transmet les événements de bouton ; le corps transmet les événements `<div>`. Le repli/dépliage est sinon déclenché par le bouton dédié.

## Configuration globale

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## Panneau repliable

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
