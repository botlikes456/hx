# MRadio

## Utilisation de base

Groupe de boutons radio à sélection unique. Effectue le rendu d’une liste de boutons radio depuis une source d’options.

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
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
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Direction de mise en page |
| `lanes` | `number` | — | Nombre de colonnes de la grille, 1–10 (pour une disposition `dir-x`, ignoré lorsque la direction est verticale) |
| `gapX` | size token | — | Espace horizontal entre les options |
| `gapY` | size token | — | Espace vertical entre les options |
| `enterToSwitchValue` | `boolean` | `false` | La touche Entrée bascule |
| `spaceToSwitchValue` | `boolean` | `true` | La touche Espace bascule |
| `$disabled` | `DisabledPropValue<T>` | — | Désactive tout le groupe |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Texte de l’état de chargement |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Texte lorsqu’aucune option n’est disponible |

`option.$disabled` désactive une option individuelle. L’égalité de sélection est stricte (`===`). Il n’y a pas de `toModel` / `fromModel`, ni de `allowUnchecked` au niveau du groupe : cliquer sur l’option sélectionnée ne la désélectionne jamais.

## Navigation au clavier

Il n’y a pas de navigation par flèches au niveau du groupe. Chaque option constitue son propre point d’arrêt de tabulation ; Entrée/Espace sélectionne l’option ayant le focus.

## Rendu

Chaque option effectue le rendu d’un `<span role="radio">` ARIA, et non d’un champ natif. Les écouteurs d’événements individuels sont rarement nécessaires : la sélection est gérée par la liaison `$model`/`$field`.

## Configuration globale

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` sont résolus par option à partir des valeurs par défaut des boutons radio : les configurer via `configHxRadio`, et non `configHxMRadio`. Une variante `HxWithCheckMRadio` pré-enveloppée existe (voir [WithCheck](/components/with-check)).

## Voir aussi

- [HxMCheckbox](/components/mcheckbox) — variante à sélection multiple
- [HxRadio](/components/radio) — bouton radio unique

## Disposition verticale

## Avec validation

La validation s’exécute au changement. Choisir Large.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
