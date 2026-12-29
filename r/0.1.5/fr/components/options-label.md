# OptionsLabel

## Utilisation de base

Composant d'affichage qui résout une valeur liée (unique ou tableau) en libellés d'options. Utilise le même pipeline d'options que `HxSelect` (tableau statique ou options sous forme de fonction sync/async). Rendu en `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

Une option correspondante rend `option.selectedLabel ?? option.label`. La correspondance des valeurs est souple (`==`), de sorte qu'une valeur de modèle numérique correspond à une valeur d'option numérique. La valeur correspondante est aussi reflétée dans l'attribut `data-hx-options-label-value`.

## États (`data-hx-options-label-state`)

| État | Condition | Contenu |
|-------|-----------|---------|
| `loading` | options pas encore résolues | `optionsOnLoadKey` |
| `no-options` | options résolues en tableau vide | `noOptionsKey` |
| `no-value` | la valeur liée est null/undefined | vide |
| `option-found` | valeur unique correspondante, ou toutes les valeurs du tableau correspondent | libellé(s) correspondant(s), tableau joint avec `,` |
| `some-option-not-found` | tableau avec correspondances partielles | libellés correspondants uniquement, valeurs manquantes ignorées |
| `option-not-found` | valeur unique sans correspondance, ou tableau sans aucune correspondance | `optionNotFoundKey` (unique) / vide (tableau) |

## Props

| Prop | Type | Défaut | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modèle réactif (obligatoire) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Chemin vers la valeur à afficher |
| `options` | `HxSelectOptions<T>` | — | Source des options : tableau statique, fonction sync ou async |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | Chemins du modèle qui déclenchent un rechargement des options |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | Ajustement de la valeur lorsque les options sont rechargées via `optionsDependsOn` ; avec `'clear'`, un rechargement met la valeur à `null` chaque fois qu'elle est non nulle (pas seulement lorsqu'elle disparaît des nouvelles options) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Texte de l'état de chargement |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Texte de l'état sans options |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | Texte de l'état introuvable |

## Configuration globale

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## Valeurs de tableau

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```
