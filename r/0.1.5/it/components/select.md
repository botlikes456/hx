# Select

## Utilizzo base

Menu a discesa con filtraggio, ordinamento e cancellazione facoltativi. Usa `HxPopup` internamente per il posizionamento.

`HxWithCheckSelect` aggiunge la validazione (vedi [WithCheck](/components/with-check)).

Le etichette selezionate lunghe vengono troncate con puntini di sospensione (una sola riga).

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |
| `options` | `HxSelectOptions<T>` | — | Sorgente di opzioni ([vedi Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Ricarica le opzioni quando i percorsi indicati cambiano |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Cosa fare con il valore corrente quando le opzioni cambiano |
| `clearable` | `boolean` | — | Mostra un bottone di cancellazione/X per resettare il valore; abilita anche Delete (e Backspace su Mac) |
| `filter` | `boolean \| undefined` | — | Mostra l'input di filtro. Quando omesso, appare una volta che il numero di opzioni raggiunge `filterWhenOptionExceed`; `false` lo disabilita |
| `sort` | `boolean` | — | Ordina le opzioni alfabeticamente per etichetta |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | Renderizza l'etichetta del controllo chiuso dall'opzione selezionata (il campo `selectedLabel` dell'opzione stessa ha comunque la precedenza) |
| `placeholder` | `boolean` | `true` | Se mostrare il testo segnaposto quando non è selezionato nulla |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | Testo segnaposto o chiave i18n |
| `downIcon` | `ReactNode` | — | Icona personalizzata del menu a discesa |
| `showSelectedOnPopupOpen` | `boolean` | `true` | Scorri fino a / evidenzia la selezione corrente all'apertura |
| `filterWhenOptionExceed` | `number` | `8` | Abilita automaticamente il filtro quando il numero di opzioni è **>=** a questo valore (la configurazione lo limita ad almeno 8) |
| `minPopupWidth` | `number` | — | Larghezza minima del popup (px) |
| `maxPopupHeight` | `number` | `258` | Altezza massima del popup (px); la configurazione la limita ad almeno 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | Popup almeno largo quanto il trigger |
| `enterToOpenPopup` | `boolean` | `false` | Invio apre il popup quando è chiuso |
| `spaceToOpenPopup` | `boolean` | `true` | Spazio apre il popup quando è chiuso |
| `popupPosition` | `'top' \| 'bottom'` | — | Forza il popup sotto / sopra il trigger invece del rilevamento automatico |
| `popupAlignTo` | `'left' \| 'right'` | — | Forza l'allineamento orizzontale con il trigger; logico, quindi si rispecchia in RTL |
| `zIndex` | `number` | — | z-index del popup |
| `gapToEdge` | `number` | — | Spazio minimo tra il popup e il bordo della **viewport** (px) |

## Prop del popup (HxSelectPopup)

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Etichetta durante il caricamento delle opzioni asincrone |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Etichetta quando nessuna opzione corrisponde |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | Segnaposto dell'input di filtro |

Il filtraggio è una corrispondenza di sottostringa dell'etichetta senza distinzione tra maiuscole e minuscole, eseguita lato client sulle opzioni caricate; digitare nel filtro non interroga di nuovo la sorgente di opzioni. Il testo del filtro sopravvive a un cambio di opzioni: quando arrivano nuove opzioni il testo resta e viene riapplicato ad esse. Quando un caricamento successivo di opzioni scende sotto `filterWhenOptionExceed`, l'input di filtro viene nascosto e il suo testo cancellato, ripristinando eventuali opzioni nascoste.

## Navigazione da tastiera

- **Freccia su / giù** — Con il popup chiuso, lo apre; con il popup aperto, sposta l'evidenziazione (la manipolazione degli attributi DOM evita ri-render su elenchi grandi). Le opzioni disabilitate vengono saltate
- **Invio** — Seleziona l'opzione evidenziata; con il popup chiuso, lo apre solo quando `enterToOpenPopup` è impostato
- **Spazio** — Con il popup chiuso, lo apre quando `spaceToOpenPopup` è impostato; con il popup aperto, seleziona
- **Esc** — Chiude il popup
- **Delete** / **Backspace (Mac)** — Cancella il valore quando `clearable`
- **Tab** — Non c'è un focus trap: sul trigger, Tab porta il focus nell'input di filtro; nel filtro, Shift+Tab torna al trigger e Tab passa al nodo tabbabile successivo

## Sistema di eventi interno

La select usa `EventEmitter` per la comunicazione trigger-popup:
- `EvtHxSelect_OptionSelect` — opzione cliccata/selezionata
- `EvtHxSelect_HoverPreviousOption` — Freccia su
- `EvtHxSelect_HoverNextOption` — Freccia giù
- `EvtHxSelect_SelectHoverOption` — Invio su quella evidenziata
- `EvtHxSelect_ClosePopup` — Esc o click esterno
- `EvtHxSelect_GetSelect` — il trigger chiede il nodo DOM della select
- `EvtHxSelect_GetFilterInput` — il trigger chiede il nodo DOM dell'input di filtro

## Eventi DOM nativi

L'input trigger e il popup inoltrano tutti gli eventi DOM standard, ma nella pratica raramente ne hai bisogno — la selezione è gestita dal binding `$model`/`$field` e la navigazione da tastiera è gestita internamente. Usa `onFocus`/`onBlur` se devi tracciare lo stato del focus.

## Configurazione globale

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## Opzioni asincrone

## Con validazione

La validazione viene eseguita al cambiamento. Scegli un paese, poi cancellalo con il bottone ×.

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
