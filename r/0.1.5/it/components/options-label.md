# OptionsLabel

## Utilizzo base

Componente di visualizzazione che risolve un valore collegato (singolo o array) in etichette di opzioni. Usa la stessa pipeline di opzioni di `HxSelect` (array statico o opzioni come funzione sincrona/asincrona). Renderizza `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

Un'opzione corrispondente renderizza `option.selectedLabel ?? option.label`. Il confronto dei valori è permissivo (`==`), quindi un valore numerico del modello corrisponde a un valore numerico dell'opzione. Il valore corrispondente viene anche rispecchiato sull'attributo `data-hx-options-label-value`.

## Stati (`data-hx-options-label-state`)

| Stato | Condizione | Contenuto |
|-------|-----------|---------|
| `loading` | opzioni non ancora risolte | `optionsOnLoadKey` |
| `no-options` | opzioni risolte in un array vuoto | `noOptionsKey` |
| `no-value` | valore collegato null/undefined | vuoto |
| `option-found` | valore singolo corrispondente o ogni valore dell'array corrispondente | etichetta/e corrispondente/i, array unito con `,` |
| `some-option-not-found` | array con corrispondenze parziali | solo etichette corrispondenti, valori mancanti saltati |
| `option-not-found` | valore singolo senza corrispondenza o array senza alcuna corrispondenza | `optionNotFoundKey` (singolo) / vuoto (array) |

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo (obbligatorio) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del valore da visualizzare |
| `options` | `HxSelectOptions<T>` | — | Sorgente di opzioni: array statico, funzione sincrona o asincrona |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | Percorsi del modello che attivano un ricaricamento delle opzioni |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | Adeguamento del valore quando le opzioni si ricaricano tramite `optionsDependsOn`; con `'clear'`, un ricaricamento imposta il valore a `null` ogni volta che è non null (non solo quando scompare dalle nuove opzioni) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Testo dello stato di caricamento |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Testo dello stato senza opzioni |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | Testo dello stato non trovato |

## Configurazione globale

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## Valori array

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
