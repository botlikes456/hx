# MCheckbox

## Utilizzo base

Gruppo multiplo di checkbox. Renderizza un elenco di checkbox da una sorgente di opzioni.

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello (contiene un array di valori selezionati) |
| `options` | `HxSelectOptions<T>` | — | Sorgente di opzioni — array statico o funzione che restituisce un array / promise ([vedi Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Ricarica le opzioni quando i percorsi indicati cambiano |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Cosa fare con il valore corrente quando le opzioni cambiano |
| `toModel` | `(value, context) => any` | — | Converte l'array visualizzato delle selezioni nel valore del modello |
| `fromModel` | `(value, context) => Array<any>` | — | Converte il valore del modello nell'array visualizzato delle selezioni |
| `maxChecked` | `number` | — | Numero massimo di selezioni simultanee. Al limite, le opzioni non selezionate vengono disabilitate; quelle selezionate restano abilitate |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Direzione di layout |
| `lanes` | `number` | — | Numero di colonne della griglia, 1–10 (per il layout `dir-x`, ignorato quando la direzione è verticale) |
| `gapX` | token di dimensione | — | Spazio orizzontale tra le opzioni |
| `gapY` | token di dimensione | — | Spazio verticale tra le opzioni |
| `enterToSwitchValue` | `boolean` | `false` | Il tasto Invio attiva/disattiva il valore |
| `spaceToSwitchValue` | `boolean` | `true` | Il tasto Spazio attiva/disattiva il valore |
| `$disabled` | `DisabledPropValue<T>` | — | Disabilita l'intero gruppo |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Testo dello stato di caricamento |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Testo senza opzioni |

`option.$disabled` disabilita una singola opzione. Una selezione vuota viene scritta come `(void 0)` e l'uguaglianza delle selezioni usa `==` permissivo.

## Navigazione da tastiera

Non c'è navigazione con le frecce a livello di gruppo. Ogni opzione è un proprio tab stop; Invio/Spazio attiva/disattiva l'opzione focalizzata.

## Rendering

Ogni opzione renderizza uno `<span role="checkbox">` ARIA, non un input nativo. I listener di eventi individuali raramente sono necessari — la selezione è gestita dal binding `$model`/`$field`.

## Configurazione globale

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` vengono risolti per opzione dai valori predefiniti della checkbox — configurali tramite `configHxCheckbox`, non `configHxMCheckbox`. Esiste una variante pre-avvolta `HxWithCheckMCheckbox` (vedi [WithCheck](/components/with-check)).

## Vedi anche

- [HxMRadio](/components/mradio) — variante radio a selezione singola
- [HxSelectOptions](/components/common#select-options) — riferimento del tipo di opzioni

## Corsie orizzontali

## Con validazione

La validazione viene eseguita al cambiamento. Deseleziona ogni opzione.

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
