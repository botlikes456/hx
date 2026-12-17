# Actions

## Utilisation de base

Menu d'actions déroulant — combine un bouton déclencheur avec un popup contenant des éléments d'action.

`tailing` n'accepte que des éléments `HxButton`, à plat ou imbriqués dans des tableaux. Un tableau à plat forme un groupe ; les tableaux imbriqués sont des groupes séparés par un séparateur. Tout autre élément est journalisé puis ignoré. `leading` accepte en plus un `HxLabel` (rendu comme libellé du déclencheur) ou un groupe de boutons (un tableau de `HxButton`, pas un fragment), auquel cas un bouton d'icône « More » (points de suspension) est ajouté pour ouvrir le popup.

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

Les boutons du popup sont forcés en `variant="ghost"` ; `color` n'est injecté que lorsque l'élément n'en définit pas. Un clic sur un élément ferme automatiquement le popup.

## Props

| Prop | Type | Par défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif facultatif |
| `$visible` | `VisiblePropValue<T>` | `true` | Mêmes trois formes que `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Désactive le déclencheur et le retire de l'ordre de tabulation |
| `$change` | `ChangePropValue<T>` | — | Écouteur(s) invoqué(s) avec `(event, model, context)` lorsqu'un chemin surveillé change |
| `color` | `HxColor` | `'primary'` | Couleur du bouton déclencheur |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | Variante du bouton déclencheur |
| `leading` | `HxActionsLeading` | — | Contenu du déclencheur (clic pour basculer le popup) ; par défaut, un bouton « More » (points de suspension) lorsqu'il est omis |
| `tailing` | `HxActionsTailing` | **obligatoire** | Contenu déroulant du popup |
| `zIndex` | `number` | `2000` | z-index du popup ; `configHxActions({zIndex})` remplace la valeur par défaut partagée du popup |
| `gapToEdge` | `number` | `5` | Écart minimal entre le popup et le bord de la fenêtre (px), et non le déclencheur ; partage les valeurs par défaut du popup, `configHxActions({gapToEdge})` les remplace |
| `popupPosition` | `'top' \| 'bottom'` | — | Force le popup sous / au-dessus du déclencheur au lieu de le détecter automatiquement |
| `popupAlignTo` | `'left' \| 'right'` | — | Force l'alignement horizontal avec le déclencheur ; logique, donc s'inverse en RTL |

S'ajoutent les props du conteneur `HxFlex` (padding / margin / border, `alignItems`, `alignContent`, `justifyContent`, `gapY` et les props de cellule flex / grid ; `direction` et `wrap` sont fixés à `dir-x` / no-wrap sur le déclencheur).

## Sous-composants

Les composants internes `HxActionsLeadingContent` / `HxActionsTailingContent` ne sont **pas** exportés par le barrel du paquet. Leurs rôles : `leading` gère l'affichage/masquage, la détection du clic extérieur et les événements clavier ; `tailing` rend le popup et gère le survol via `data-hx-hover`.

La navigation clavier boucle et ignore les éléments désactivés. Le popup est au moins aussi large que le déclencheur (`sameWidthAtMinimum`).

## Navigation clavier

- **Échap** — Ferme le popup
- **Entrée / Espace** — Popup ouvert, sélectionne l'élément actuellement survolé
- **Flèche haut / bas** — Popup fermé, l'ouvre ; popup ouvert, déplace le survol vers l'élément précédent / suivant

## Événements DOM natifs

Tous les événements du bouton déclencheur et du contenu du popup sont transmis. En pratique, l'interaction passe par les événements propres au contenu `leading`/`tailing` (`onClick` sur les éléments de menu), la navigation clavier étant gérée en interne.

## Configuration globale

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## Actions groupées

`leading` accepte un groupe de boutons ; un déclencheur More (points de suspension) est ajouté pour ouvrir le popup.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```
