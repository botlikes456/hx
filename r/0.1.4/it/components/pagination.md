# Pagination

## Utilizzo base

Controllo di navigazione tra pagine con selettore facoltativo della dimensione di pagina.

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **Obbligatorio.** Modello reattivo; una copia normalizzata interna guida il rendering e le modifiche vengono riscritte su di esso (o tramite `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello per `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | Opzioni disponibili per la dimensione di pagina. L'attuale `pageSize` viene unito e l'elenco viene ordinato |
| `showPageSize` | `boolean` | `false` | Conta solo con una sola dimensione: renderizza la dimensione come testo di sola lettura. Con più di una dimensione il selettore viene sempre renderizzato |
| `gapX` | `HxGap` | `'xs'` | Spazio orizzontale tra i controlli |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | Mappa una forma del modello non standard sui dati di paginazione |
| `write` | `($model, data, context) => void` | — | Scrittura personalizzata (sostituisce la scrittura predefinita sul modello) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | Testo o chiave i18n dopo il numero di pagina, ad esempio il `/` in `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | Testo o chiave i18n dopo il numero della dimensione di pagina, ad esempio `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | Testo o chiave i18n prima del conteggio totale degli elementi, ad esempio `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | Testo o chiave i18n dopo il conteggio totale degli elementi, ad esempio `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | Testo o chiave i18n tra il conteggio totale e la dimensione di pagina, ad esempio `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Mostra un indicatore rotante sopra il controllo mentre una callback di cambiamento è in corso (posizione `start` / `end`) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | Callback asincrona al cambio di pagina; il cambiamento viene annullato se rifiuta |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | Callback asincrona al cambio della dimensione di pagina; il cambiamento viene annullato se rifiuta |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | Eseguita una volta dopo che un cambio di numero/dimensione di pagina è stato applicato e riscritto; gli errori vengono registrati e non annullano mai il cambiamento |

## Note di rendering

Il bottone pagina precedente è disabilitato a pagina 1; il bottone pagina successiva non viene renderizzato sull'ultima pagina. Il totale degli elementi viene renderizzato con il formato `nf0` con separatore delle migliaia.

## Callback di cambiamento

`onPageNumberChange` / `onPageSizeChange` ricevono uno **snapshot semplice** dei dati interni di paginazione come `data`. Modificare `totalPages` / `totalItems` sullo snapshot dentro la callback è il modo supportato per riflettere i risultati del server — i campi modificati vengono riscritti automaticamente in `$model` e il controllo si ridisegna. Una callback di dimensione di pagina può anche azzerare `pageNumber` (ad esempio tornare a pagina 1 dopo aver cambiato la dimensione); modificare il campo che ha attivato il cambiamento stesso non ha effetto. Quando la promise restituita rifiuta, il campo trigger torna al suo valore precedente sia nel modello interno sia in `$model`.

Mentre una callback è in corso il controllo blocca ulteriori interazioni con un overlay a dimensione piena (inclusi i click del mouse). La prop `loading` controlla solo se l'indicatore rotante è visibile in quella finestra — il blocco delle interazioni si applica in tutte le modalità. L'input da tastiera su un popup già aperto non è coperto dall'overlay.

`onPageChanged` scatta dopo che `onPageNumberChange` / `onPageSizeChange` si è risolta e lo snapshot (eventualmente modificato) è stato riscritto in `$model`, una volta per interazione riuscita. A differenza delle altre due callback, il suo rifiuto non annulla nulla — il cambiamento resta applicato e l'errore viene registrato in console. Usala per lavori successivi che non devono porre veto al cambiamento, come aggiornare il corpo di una tabella collegato allo stesso modello di paginazione (`HxTable` collega l'aggiornamento del corpo tramite questa callback).

## Rendering condizionale

- I bottoni precedente/successiva e il menu a discesa del numero di pagina vengono renderizzati solo quando `totalPages > 1`.
- Il selettore della dimensione di pagina viene renderizzato quando l'elenco unito delle dimensioni ha più di una voce. Con esattamente una voce, `showPageSize` mostra invece il testo della dimensione in sola lettura.
- L'etichetta total-comma viene renderizzata solo quando esiste un elemento di dimensione di pagina.

## Modello interno (`HxPaginationData`)

| Campo | Tipo | Descrizione |
|-------|------|-------------|
| `pageSize` | `number` | Elementi per pagina |
| `pageNumber` | `number` | Pagina corrente (base 1) |
| `totalPages` | `number` | Numero totale di pagine |
| `totalItems` | `number` | Numero totale di elementi |

> **Non collegare listener `ERO.on` ai campi dei dati di paginazione.** Il componente sincronizza il proprio stato di pagina interno e il modello in più passaggi a ogni cambiamento, quindi i listener dei campi riceverebbero diversi eventi per interazione e osserverebbero valori intermedi. Reagisci invece ai cambiamenti di paginazione tramite `onPageNumberChange` / `onPageSizeChange` — scattano una volta per interazione, dopo che il modello è stato scritto, e il loro rifiuto attiva un annullamento al valore precedente.

## Utilità

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## Configurazione globale

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## Selettore dimensione pagina

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```
