# OptionsLabel

## Basisgebruik

Weergavecomponent die een gebonden waarde (enkelvoudig of array) omzet in optielabels. Gebruikt dezelfde optiepijplijn als `HxSelect` (statische array of sync-/async-functieopties). Rendert `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

Een overeenkomende optie rendert `option.selectedLabel ?? option.label`. Waardeovereenkomst is los (`==`), dus een numerieke modelwaarde komt overeen met een numerieke optiewaarde. De overeenkomende waarde wordt ook gespiegeld op het attribuut `data-hx-options-label-value`.

## Statussen (`data-hx-options-label-state`)

| Status | Voorwaarde | Inhoud |
|-------|-----------|---------|
| `loading` | opties nog niet opgelost | `optionsOnLoadKey` |
| `no-options` | opties opgelost naar een lege array | `noOptionsKey` |
| `no-value` | gebonden waarde is null/undefined | leeg |
| `option-found` | enkele waarde overeenkomst, of elke arraywaarde overeenkomst | overeenkomend(e) label(s), array gescheiden door `,` |
| `some-option-not-found` | array met gedeeltelijke overeenkomsten | alleen overeenkomende labels, ontbrekende waarden overgeslagen |
| `option-not-found` | enkele waarde zonder overeenkomst, of array zonder enige overeenkomst | `optionNotFoundKey` (enkel) / leeg (array) |

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model (vereist) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar de weer te geven waarde |
| `options` | `HxSelectOptions<T>` | — | Optiebron: statische array, sync- of async-functie |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | Modelpaden die het opnieuw laden van opties activeren |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | Aanpassing van de waarde wanneer de opties opnieuw laden via `optionsDependsOn`; bij `'clear'` zet een herlading de waarde op `null` wanneer deze niet-null is (niet alleen wanneer deze uit de nieuwe opties verdwijnt) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Tekst voor laadstatus |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Tekst voor status geen opties |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | Tekst voor niet-gevonden-status |

## Globale configuratie

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## Arraywaarden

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
