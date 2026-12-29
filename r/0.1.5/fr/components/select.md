# Select

## Utilisation de base

Sélecteur déroulant avec filtrage, tri et effacement facultatifs. Utilise `HxPopup` en interne pour le positionnement.

`HxWithCheckSelect` ajoute la validation (voir [WithCheck](/components/with-check)).

Les libellés sélectionnés longs sont tronqués avec une ellipse (sur une seule ligne).

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
/>
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ de modèle |
| `options` | `HxSelectOptions<T>` | — | Source d’options ([voir Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Recharge les options lorsque le(s) chemin(s) indiqué(s) change(nt) |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Que faire de la valeur courante lorsque les options changent |
| `clearable` | `boolean` | — | Affiche un bouton d’effacement/X pour réinitialiser la valeur ; active aussi Delete (et Backspace sur Mac) |
| `filter` | `boolean \| undefined` | — | Affiche le champ de filtre. Lorsqu’il est omis, il apparaît dès que le nombre d’options atteint `filterWhenOptionExceed` ; `false` le désactive |
| `sort` | `boolean` | — | Trie les options par ordre alphabétique selon le libellé |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | Génère le libellé du contrôle fermé à partir de l’option sélectionnée (le champ `selectedLabel` propre à une option reste prioritaire) |
| `placeholder` | `boolean` | `true` | Indique s’il faut afficher le texte du placeholder lorsque rien n’est sélectionné |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | Texte du placeholder ou clé i18n |
| `downIcon` | `ReactNode` | — | Icône déroulante personnalisée |
| `showSelectedOnPopupOpen` | `boolean` | `true` | Fait défiler jusqu’à la sélection courante et la met en évidence à l’ouverture |
| `filterWhenOptionExceed` | `number` | `8` | Active automatiquement le filtre lorsque le nombre d’options est **>=** à cette valeur (la configuration impose au moins 8) |
| `minPopupWidth` | `number` | — | Largeur minimale de la popup (px) |
| `maxPopupHeight` | `number` | `258` | Hauteur maximale de la popup (px) ; la configuration impose au moins 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | Popup au moins aussi large que le déclencheur |
| `enterToOpenPopup` | `boolean` | `false` | Entrée ouvre la popup lorsqu’elle est fermée |
| `spaceToOpenPopup` | `boolean` | `true` | Espace ouvre la popup lorsqu’elle est fermée |
| `popupPosition` | `'top' \| 'bottom'` | — | Force la popup sous / au-dessus du déclencheur au lieu de la détection automatique |
| `popupAlignTo` | `'left' \| 'right'` | — | Force l’alignement horizontal avec le déclencheur ; logique, donc inversé en RTL |
| `zIndex` | `number` | — | z-index de la popup |
| `gapToEdge` | `number` | — | Écart minimal entre la popup et le bord de la **fenêtre d’affichage** (px) |

## Props de la popup (HxSelectPopup)

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Libellé pendant le chargement des options asynchrones |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Libellé lorsqu’aucune option ne correspond |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | Placeholder du champ de filtre |

Le filtrage est une correspondance de sous-chaîne sur le libellé, insensible à la casse, effectuée côté client sur les options chargées ; la saisie dans le filtre ne réinterroge pas la source d’options. Le texte du filtre survit à un changement d’options : lorsque de nouvelles options arrivent, le texte est conservé et réappliqué. Lorsqu’un chargement ultérieur d’options descend sous `filterWhenOptionExceed`, le champ de filtre est masqué et son texte effacé, ce qui restaure les options masquées.

## Navigation au clavier

- **Flèche haut / bas** — Popup fermée, l’ouvre ; popup ouverte, déplace la mise en évidence (la manipulation d’attributs DOM évite les nouveaux rendus sur les grandes listes). Les options désactivées sont ignorées
- **Entrée** — Sélectionne l’option mise en évidence ; popup fermée, l’ouvre uniquement lorsque `enterToOpenPopup` est défini
- **Espace** — Popup fermée, l’ouvre lorsque `spaceToOpenPopup` est défini ; popup ouverte, sélectionne
- **Échap** — Ferme la popup
- **Delete** / **Backspace (Mac)** — Efface la valeur lorsque `clearable` est actif
- **Tab** — Il n’y a pas de piège de focus : sur le déclencheur, Tab déplace le focus dans le champ de filtre ; dans le filtre, Maj+Tab revient au déclencheur et Tab passe au nœud tabbable suivant

## Système d’événements interne

Le sélecteur utilise `EventEmitter` pour la communication entre le déclencheur et la popup :
- `EvtHxSelect_OptionSelect` — option cliquée/sélectionnée
- `EvtHxSelect_HoverPreviousOption` — Flèche haut
- `EvtHxSelect_HoverNextOption` — Flèche bas
- `EvtHxSelect_SelectHoverOption` — Entrée sur l’élément mis en évidence
- `EvtHxSelect_ClosePopup` — Échap ou clic à l’extérieur
- `EvtHxSelect_GetSelect` — le déclencheur demande le nœud DOM du sélecteur
- `EvtHxSelect_GetFilterInput` — le déclencheur demande le nœud DOM du champ de filtre

## Événements DOM natifs

Le champ déclencheur et la popup transmettent tous les événements DOM standard, mais en pratique ils sont rarement nécessaires : la sélection est gérée par la liaison `$model`/`$field`, et la navigation au clavier est gérée en interne. Utiliser `onFocus`/`onBlur` pour suivre l’état de focus.

## Configuration globale

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## Options asynchrones

## Avec validation

La validation s’exécute au changement. Choisir un pays, puis l’effacer avec le bouton ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```
