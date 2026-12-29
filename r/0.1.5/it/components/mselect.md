# MSelect

## Utilizzo base

Menu a discesa a selezione multipla basato sul singolo [Select](/components/select) — stesso popup, filtro e comportamento da tastiera, con semantica di selezione multipla: il valore del modello è un array di valori di opzioni selezionati, le selezioni si attivano/disattivano nel popup e le opzioni selezionate vengono renderizzate come badge rimovibili nell'input.

`HxWithCheckMSelect` aggiunge la validazione (vedi [WithCheck](/components/with-check)).

Il valore del modello può avere qualsiasi forma tramite i convertitori `toModel`/`fromModel`; senza di essi il campo contiene il semplice array di selezione. Una selezione vuota scrive `(void 0)` nel modello.

In modalità compatta le opzioni selezionate vengono renderizzate su una sola riga; le opzioni in overflow si comprimono in un badge `+N`. In modalità predefinita (non compatta) ogni opzione selezionata viene renderizzata come un badge con un bottone di rimozione.

Delete (o Backspace su Mac) sulla **select input** cancella **tutte** le selezioni tramite `clearValue()` — questo percorso richiede `clearable`. Su un singolo **badge** rimuove quella selezione — il bottone di rimozione del badge e Delete / Backspace a livello di badge richiedono solo che il componente non sia `$disabled`, indipendentemente da `clearable`. Le opzioni selezionate sono contrassegnate con un'icona di spunta nel popup e, in modalità compatta, vengono anche ordinate in cima (l'ordinamento delle opzioni, quando abilitato, si applica comunque all'interno di ogni gruppo).

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## Props

Stesse delle [prop di Select](/components/select#props), più:

`clearable` usa `true` per impostazione predefinita per `HxMSelect` (la select singola non ha un valore predefinito); configuralo globalmente con `configHxMSelect({ clearable: false })`.

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | Converte l'array visualizzato delle selezioni nel valore del modello |
| `fromModel` | `(value, context) => Array<any>` | — | Converte il valore del modello nell'array visualizzato delle selezioni |
| `compact` | `boolean` | `false` | Rendering su una sola riga con overflow compresso in un badge `+N`; le opzioni selezionate vengono ordinate in cima nel popup |

Supportate anche (stessi significati di `HxSelect`): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (predefinito `'clear'`), `enterToOpenPopup` (predefinito `false`), `spaceToOpenPopup` (predefinito `true`), `sameWidthAtMinimum` (predefinito `true`).

Non esiste una prop `maxChecked` su `HxMSelect`; solo `HxMCheckbox` limita il numero di selezioni. Il popup resta aperto mentre si attivano/disattivano le opzioni e le opzioni si confrontano con `==` permissivo.

## Prop del popup (HxMSelectPopup)

Stesse delle [prop del popup di Select](/components/select#popup-props-hxselectpopup), con gli stessi valori predefiniti delle chiavi i18n della select singola.

## Navigazione da tastiera

Uguale alla [navigazione da tastiera di Select](/components/select#keyboard-navigation), con due differenze: Delete / Backspace sull'input cancella **tutte** le selezioni (un Delete / Backspace a livello di badge rimuove solo quel badge), e Tab sul trigger porta il focus all'input di filtro solo in modalità compatta o quando non è selezionato nulla — con badge renderizzati i badge partecipano al normale ordine di Tab.

## Sistema di eventi interno

Rispecchia l'`EventEmitter` della select con nomi `EvtHxMSelect_*`:
- `EvtHxMSelect_OptionSelectedChange` — opzione cliccata/attivata (l'input aggiorna il modello)
- `EvtHxMSelect_OptionDeselect` — opzione rimossa tramite il bottone di rimozione del badge (il popup cancella il suo segno attivo)
- `EvtHxMSelect_OptionDeselectAll` — tutte le selezioni cancellate (il popup cancella tutti i segni attivi)
- `EvtHxMSelect_HoverPreviousOption` — Freccia su
- `EvtHxMSelect_HoverNextOption` — Freccia giù
- `EvtHxMSelect_SelectHoverOption` — Invio su quella evidenziata
- `EvtHxMSelect_ClosePopup` — Esc o click esterno
- `EvtHxMSelect_GetSelect` — il trigger chiede il nodo DOM della select
- `EvtHxMSelect_GetFilterInput` — il trigger chiede il nodo DOM dell'input di filtro

## Configurazione globale

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

Disponibile anche tramite l'API delle impostazioni a catena: `HxSettings.mSelect({...})`.

## Opzioni asincrone

## Con validazione

La validazione viene eseguita al cambiamento. Svuota la selezione con il bottone ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
