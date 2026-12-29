# OptionsLabel

## Grundlegende Verwendung

Anzeigekomponente, die einen gebundenen Wert (einzeln oder Array) zu Options-Labels auflöst. Verwendet dieselbe Options-Pipeline wie `HxSelect` (statisches Array oder synchrone/asynchrone Funktionsoptionen). Rendert `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

Eine passende Option rendert `option.selectedLabel ?? option.label`. Der Wertabgleich ist locker (`==`), sodass ein numerischer Modellwert zu einem numerischen Optionswert passt. Der passende Wert wird außerdem auf dem Attribut `data-hx-options-label-value` abgebildet.

## Zustände (`data-hx-options-label-state`)

| Zustand | Bedingung | Inhalt |
|-------|-----------|---------|
| `loading` | Optionen noch nicht aufgelöst | `optionsOnLoadKey` |
| `no-options` | Optionen zu einem leeren Array aufgelöst | `noOptionsKey` |
| `no-value` | gebundener Wert ist null/undefined | leer |
| `option-found` | einzelner Wert passt, oder jeder Array-Wert passt | passende(s) Label(s), Array mit `,` verbunden |
| `some-option-not-found` | Array mit teilweisen Übereinstimmungen | nur passende Labels, fehlende Werte übersprungen |
| `option-not-found` | einzelner Wert passt nicht, oder Array ohne jede Übereinstimmung | `optionNotFoundKey` (einzeln) / leer (Array) |

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell (erforderlich) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pfad zum anzuzeigenden Wert |
| `options` | `HxSelectOptions<T>` | — | Optionsquelle: statisches Array, synchrone oder asynchrone Funktion |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | Modellpfade, die ein Neuladen der Optionen auslösen |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | Wertanpassung, wenn die Optionen über `optionsDependsOn` neu geladen werden; bei `'clear'` setzt ein Neuladen den Wert auf `null`, wann immer er nicht-null ist (nicht nur, wenn er aus den neuen Optionen verschwindet) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Text des Ladezustands |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Text des Leerzustands |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | Text des Nicht-gefunden-Zustands |

## Globale Konfiguration

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## Array-Werte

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
