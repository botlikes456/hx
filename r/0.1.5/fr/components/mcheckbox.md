# MCheckbox

## Utilisation de base

Groupe de cases à cocher à sélection multiple. Effectue le rendu d’une liste de cases à cocher depuis une source d’options.

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin du champ de modèle (contient un tableau de valeurs sélectionnées) |
| `options` | `HxSelectOptions<T>` | — | Source d’options — tableau statique, ou fonction renvoyant un tableau / une promesse ([voir Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Recharge les options lorsque le(s) chemin(s) indiqué(s) change(nt) |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Que faire de la valeur courante lorsque les options changent |
| `toModel` | `(value, context) => any` | — | Convertit le tableau affiché des éléments cochés en valeur de modèle |
| `fromModel` | `(value, context) => Array<any>` | — | Convertit la valeur de modèle en tableau affiché des éléments cochés |
| `maxChecked` | `number` | — | Nombre maximal de sélections simultanées. Une fois le plafond atteint, les options non cochées deviennent désactivées ; les options cochées restent actives |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Direction de mise en page |
| `lanes` | `number` | — | Nombre de colonnes de la grille, 1–10 (pour une disposition `dir-x`, ignoré lorsque la direction est verticale) |
| `gapX` | size token | — | Espace horizontal entre les options |
| `gapY` | size token | — | Espace vertical entre les options |
| `enterToSwitchValue` | `boolean` | `false` | La touche Entrée bascule la valeur |
| `spaceToSwitchValue` | `boolean` | `true` | La touche Espace bascule la valeur |
| `$disabled` | `DisabledPropValue<T>` | — | Désactive tout le groupe |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Texte de l’état de chargement |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Texte lorsqu’aucune option n’est disponible |

`option.$disabled` désactive une option individuelle. Une sélection vide est écrite `(void 0)`, et l’égalité de sélection utilise `==` non strict.

## Navigation au clavier

Il n’y a pas de navigation par flèches au niveau du groupe. Chaque option constitue son propre point d’arrêt de tabulation ; Entrée/Espace bascule l’option ayant le focus.

## Rendu

Chaque option effectue le rendu d’un `<span role="checkbox">` ARIA, et non d’un champ natif. Les écouteurs d’événements individuels sont rarement nécessaires : la sélection est gérée par la liaison `$model`/`$field`.

## Configuration globale

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` sont résolus par option à partir des valeurs par défaut des cases à cocher : les configurer via `configHxCheckbox`, et non `configHxMCheckbox`. Une variante `HxWithCheckMCheckbox` pré-enveloppée existe (voir [WithCheck](/components/with-check)).

## Voir aussi

- [HxMRadio](/components/mradio) — variante bouton radio à sélection unique
- [HxSelectOptions](/components/common#select-options) — référence du type options

## Colonnes horizontales

## Avec validation

La validation s’exécute au changement. Décocher toutes les options.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
