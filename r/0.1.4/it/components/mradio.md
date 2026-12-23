# MRadio

## Utilizzo base

Gruppo di radio a selezione singola. Renderizza un elenco di radio da una sorgente di opzioni.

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |
| `options` | `HxSelectOptions<T>` | — | Sorgente di opzioni ([vedi Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Ricarica le opzioni quando i percorsi indicati cambiano |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Cosa fare con il valore corrente quando le opzioni cambiano |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Direzione di layout |
| `lanes` | `number` | — | Numero di colonne della griglia, 1–10 (per il layout `dir-x`, ignorato quando la direzione è verticale) |
| `gapX` | token di dimensione | — | Spazio orizzontale tra le opzioni |
| `gapY` | token di dimensione | — | Spazio verticale tra le opzioni |
| `enterToSwitchValue` | `boolean` | `false` | Invio attiva/disattiva |
| `spaceToSwitchValue` | `boolean` | `true` | Spazio attiva/disattiva |
| `$disabled` | `DisabledPropValue<T>` | — | Disabilita l'intero gruppo |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Testo dello stato di caricamento |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Testo senza opzioni |

`option.$disabled` disabilita una singola opzione. L'uguaglianza delle selezioni usa `===` stretto. Non ci sono `toModel` / `fromModel` e non c'è `allowUnchecked` a livello di gruppo — cliccare l'opzione selezionata non la deseleziona mai.

## Navigazione da tastiera

Non c'è navigazione con le frecce a livello di gruppo. Ogni opzione è un proprio tab stop; Invio/Spazio seleziona l'opzione focalizzata.

## Rendering

Ogni opzione renderizza uno `<span role="radio">` ARIA, non un input nativo. I listener di eventi individuali raramente sono necessari — la selezione è gestita dal binding `$model`/`$field`.

## Configurazione globale

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` vengono risolti per opzione dai valori predefiniti del radio — configurali tramite `configHxRadio`, non `configHxMRadio`. Esiste una variante pre-avvolta `HxWithCheckMRadio` (vedi [WithCheck](/components/with-check)).

## Vedi anche

- [HxMCheckbox](/components/mcheckbox) — variante a selezione multipla
- [HxRadio](/components/radio) — singolo radio

## Layout verticale

## Con validazione

La validazione viene eseguita al cambiamento. Scegli Large.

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
