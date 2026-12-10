# MSelect

## Utilisation de base

Sélecteur déroulant à sélection multiple basé sur le [Select](/components/select) simple — même popup, même filtrage et même comportement au clavier, avec une sémantique de sélection multiple : la valeur du modèle est un tableau des valeurs d’options sélectionnées, les sélections se basculent dans la popup, et les options sélectionnées sont rendues sous forme de badges supprimables dans le champ de saisie.

`HxWithCheckMSelect` ajoute la validation (voir [WithCheck](/components/with-check)).

La valeur du modèle peut prendre n’importe quelle forme via les convertisseurs `toModel`/`fromModel` ; sans eux, le champ contient le tableau de sélection brut. Une sélection vide écrit `(void 0)` dans le modèle.

En mode compact, les options sélectionnées sont affichées sur une seule ligne ; les options qui débordent sont regroupées dans un badge `+N`. En mode par défaut (non compact), chaque option sélectionnée est affichée sous forme de badge avec un bouton de suppression.

Delete (ou Backspace sur Mac) sur le **champ de saisie du sélecteur** efface **toutes** les sélections via `clearValue()` — ce chemin exige `clearable`. Sur un **badge** individuel, il supprime cette sélection — le bouton de suppression par badge et Delete / Backspace au niveau du badge exigent uniquement que le composant ne soit pas `$disabled`, indépendamment de `clearable`. Les options sélectionnées sont marquées d’une icône de coche dans la popup et, en mode compact, remontent également en tête (le tri des options, lorsqu’il est activé, s’applique toujours au sein de chaque groupe).

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## Props

Identiques aux [props de Select](/components/select#props), plus :

`clearable` vaut `true` par défaut pour `HxMSelect` (le sélecteur simple n’a pas de valeur par défaut) ; le configurer globalement avec `configHxMSelect({ clearable: false })`.

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | Convertit le tableau affiché des éléments sélectionnés en valeur de modèle |
| `fromModel` | `(value, context) => Array<any>` | — | Convertit la valeur de modèle en tableau affiché des éléments sélectionnés |
| `compact` | `boolean` | `false` | Rendu sur une seule ligne avec débordement regroupé dans un badge `+N` ; les options sélectionnées remontent en tête dans la popup |

Également pris en charge (mêmes significations que sur `HxSelect`) : `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (`'clear'` par défaut), `enterToOpenPopup` (`false` par défaut), `spaceToOpenPopup` (`true` par défaut), `sameWidthAtMinimum` (`true` par défaut).

Il n’y a pas de prop `maxChecked` sur `HxMSelect` ; seul `HxMCheckbox` plafonne le nombre de sélections. La popup reste ouverte pendant le basculement des options, et les options sont comparées avec `==` non strict.

## Props de la popup (HxMSelectPopup)

Identiques aux [props de la popup de Select](/components/select#popup-props-hxselectpopup), avec les mêmes clés i18n par défaut que le sélecteur simple.

## Navigation au clavier

Identique à la [navigation au clavier de Select](/components/select#keyboard-navigation), avec deux différences : Delete / Backspace sur le champ efface **toutes** les sélections (un Delete / Backspace au niveau d’un badge ne supprime que ce badge), et Tab sur le déclencheur ne place le focus dans le champ de filtre qu’en mode compact ou lorsque rien n’est sélectionné — avec des badges affichés, les badges participent à l’ordre de tabulation par défaut.

## Système d’événements interne

Reproduit l’`EventEmitter` du sélecteur sous les noms `EvtHxMSelect_*` :
- `EvtHxMSelect_OptionSelectedChange` — option cliquée/basculée (le champ met à jour le modèle)
- `EvtHxMSelect_OptionDeselect` — option supprimée via le bouton de suppression du badge (la popup efface sa marque active)
- `EvtHxMSelect_OptionDeselectAll` — toutes les sélections effacées (la popup efface toutes les marques actives)
- `EvtHxMSelect_HoverPreviousOption` — Flèche haut
- `EvtHxMSelect_HoverNextOption` — Flèche bas
- `EvtHxMSelect_SelectHoverOption` — Entrée sur l’élément mis en évidence
- `EvtHxMSelect_ClosePopup` — Échap ou clic à l’extérieur
- `EvtHxMSelect_GetSelect` — le déclencheur demande le nœud DOM du sélecteur
- `EvtHxMSelect_GetFilterInput` — le déclencheur demande le nœud DOM du champ de filtre

## Configuration globale

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

Également disponible via l’API de réglages chaînée : `HxSettings.mSelect({...})`.

## Options asynchrones

## Avec validation

La validation s’exécute au changement. Effacer la sélection avec le bouton ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
