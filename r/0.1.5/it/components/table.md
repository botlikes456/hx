# Table

## Utilizzo base

Tabella dati con supporto a intestazioni multi-riga, unione di celle, righe annidate, righe di gruppo e una colonna facoltativa con l'indice delle righe. Renderizza `<div>` con un layout CSS grid.

```tsx
// Basic table: each cell binds to a field of the row model
const model = ERO.reactive({
    employees: [
        {id: 'A001', name: 'Alice', department: 'Engineering'},
        {id: 'A002', name: 'Bob', department: 'Marketing'}
    ]
});

<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', width: 64},
        {title: 'Name'},
        {title: 'Department'}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="department"/>}
    ]}/>
```

```tsx
// Multi-row header with merged cells
<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', rows: 2, width: 64},
        {title: 'Person', cols: 3},
        {title: 'Score', rows: 2, width: 100},
        {title: 'Name', row: 2},
        {title: 'Age', row: 2},
        {title: 'Department', row: 2}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="age"/>},
        {content: <HxLabel $field="department"/>},
        {content: <HxLabel $field="score"/>}
    ]}/>
```

```tsx
// With row index column
<HxTable $model={model} $field="employees" rowIndex rowIndexMinWidth={48}
         headers={headers} columns={columns}/>
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | Celle di intestazione; devono formare una matrice completa (vedi sotto) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | Celle di colonna o funzione che le restituisce per ogni riga di dati |
| `fixedStartColumns` | `number` | — | Numero di colonne iniziali fisse (sticky) al bordo inline-start durante lo scorrimento orizzontale; `0` è trattato come disattivato |
| `fixedEndColumns` | `number` | — | Numero di colonne finali fisse (sticky) al bordo inline-end durante lo scorrimento orizzontale; `0` è trattato come disattivato |
| `rowIndex` | `boolean` | `false` | Mostra una colonna con l'indice delle righe |
| `rowIndexMinWidth` | `number` | `40` | Larghezza minima in px della colonna indice righe |
| `rowIndexMaxWidth` | `number` | `48` | Larghezza massima in px della colonna indice righe; ignorata quando è minore di `rowIndexMinWidth` |
| `border` | `boolean` | `true` | Mostra il bordo |
| `borderRadius` | `HxBorderRadius` | `'md'` | Raggio del bordo |
| `columnGridLines` | `boolean` | `false` | Mostra le linee della griglia tra le colonne |
| `rowGridLines` | `boolean` | `false` | Mostra le linee della griglia tra le righe di dati (vedi [Linee della griglia](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | Mostra lo sfondo alternato delle righe |
| `scrollHeight` | `number` | — | Altezza massima di intestazione e corpo in px; quando il contenuto la supera appare una barra di scorrimento verticale e l'intestazione resta fissa in cima durante lo scorrimento |
| `renderAsForm` | `boolean` | `false` | Accetta un oggetto come singola riga per simulare il rendering di un form; spesso usato con `ignoreHeaders`. Un oggetto viene renderizzato come una riga, un array come righe standard con hover disattivato, e null/undefined è trattato come un array (la riga no-data viene mostrata quando è vuoto) |
| `nestedRow` | `boolean` | `false` | Se la tabella può contenere celle annidate; deve essere `true` quando una funzione `columns` restituisce celle contenenti una cella annidata (gli array `columns` statici vengono rilevati automaticamente) |
| `nestedRowOperatorWidth` | `number` | `32` | Larghezza in px della colonna dell'operatore espandi/comprimi quando non condivide la colonna indice righe |
| `nestedRowHover` | `boolean` | `false` | Se la riga annidata ha un proprio evidenziamento hover. Quando `true` (con `nestedRowIndependentHover`): il passaggio sulla cella annidata la evidenzia insieme alla cella operatore; quando `true` (senza indipendenza): la cella annidata si unisce all'evidenziamento standard della riga; quando `false`: il passaggio sulla cella annidata evidenzia invece le celle standard |
| `nestedRowIndependentHover` | `boolean` | `true` | Se l'hover della riga annidata funziona indipendentemente dalle celle standard (in entrambe le direzioni); le celle di gruppo hanno sempre hover indipendente |
| `ignoreHeaders` | `boolean` | `false` | Salta il render dell'intestazione (la prima riga della griglia è una riga del corpo) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | Testo o chiave i18n per la riga no-data |
| `pagination` | `HxTablePaginationProps<PT>` | — | Renderizza una barra di paginazione nel piè di pagina ([vedi sotto](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | Bottoni di azione del piè di pagina e contenuto personalizzato ([vedi sotto](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | Layout del piè di pagina: `'page-end'` mette la paginazione alla fine e i bottoni all'inizio, `'page-start'` li scambia |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Se la coda di rimozione mantiene le righe selezionate su altre pagine; `false` mantiene in coda solo le righe della pagina corrente |
| `sortColumns` | `HxTableSortColumns` | — | Colonne ordinabili e direzioni iniziali ([vedi sotto](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | Colonne di filtro e valori iniziali ([vedi sotto](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | Modalità di attivazione della ricerca fuzzy: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([vedi sotto](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | Testo o chiave i18n per il segnaposto dell'input fuzzy ([vedi sotto](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index del popup di ordinamento |
| `sortPopupGapToEdge` | `number` | — | Spazio minimo tra il popup di ordinamento e il bordo della viewport |
| `filterPopupZIndex` | `number` | — | z-index del popup di filtro |
| `filterPopupGapToEdge` | `number` | — | Spazio minimo tra il popup di filtro e il bordo della viewport |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | Gestore di cambiamento per i criteri di paginazione/ordinamento/filtro — l'aggancio di fetch, facoltativo — resolve accetta il cambiamento, reject lo annulla ([vedi sotto](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | Deriva le righe da renderizzare dal modello e dai criteri correnti ([vedi sotto](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **Obbligatorio.** Modello reattivo (auto-propagato ai figli) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **Obbligatorio.** Percorso del campo del modello |

## HxTableHeaderCell

| Campo | Tipo | Descrizione |
|-------|------|-------------|
| `title` | `ReactNode` | Titolo dell'intestazione |
| `width` | `string \| number` | Larghezza della traccia della colonna. Un numero produce `minmax(<n>px, auto)` (un minimo, quindi la colonna può crescere); una stringa contenente una chiamata a funzione CSS (`minmax()`, `fit-content()`, `calc()`, …), che termina con `fr` o contiene `auto` viene usata come traccia così com'è; altre stringhe diventano il minimo di una traccia `minmax(<width>, auto)` |
| `indent` | `HxPadding` | Padding inline per la cella |
| `row` | `number` | Numero di riga (base 1); obbligatorio per le celle non nella prima riga |
| `col` | `number` | Numero di colonna (base 1); predefinito all'ordine di dichiarazione |
| `rows` | `number` | Numero di righe occupate dalla cella; richiesto solo quando >= 2 |
| `cols` | `number` | Numero di colonne occupate dalla cella; richiesto solo quando >= 2 |

Non ci sono campi `tipTitle` / `tipContent`; incorpora un tooltip nel nodo `title` se necessario. `minWidth` e `maxWidth` sono dichiarati nel tipo ma **non vengono applicati** dal layout — solo `width` controlla il dimensionamento.

L'intestazione deve formare una matrice. I vuoti vengono riempiti automaticamente con celle assist di supporto; le celle sovrapposte vengono ignorate con un errore registrato in console.

## HxTableColumnCell

Ogni elemento di `columns` (o restituito dalla funzione `columns`) descrive una cella del corpo per ogni riga di dati: `content` (renderizzato con il modello della riga interposto), `indent` per il padding inline e gli stessi campi di fusione della cella di intestazione: `row`, `col`, `rows`, `cols`. Il numero di colonne deve corrispondere a `headerColumnCount`; le celle unite devono restare all'interno della matrice dell'intestazione.

## Righe annidate e righe di gruppo

Quando `columns` è una funzione, le celle restituite possono aggiungere righe extra sotto una specifica riga di dati. Questo è invisibile a un array `columns` statico — le celle di gruppo di solito si applicano solo ad alcune righe, non a tutte.

### Cella annidata

Aggiungere un elemento con `nested: true` (tipo `HxTableNestedCell`) alla fine dell'array restituito aggiunge una riga annidata espandibile sotto ogni riga di dati. La cella annidata occupa tutte le colonne tranne la prima (la cella dell'operatore espandi/comprimi):

```tsx
const columns: HxTableColumnCells = [
    {content: <HxLabel $field="id"/>},
    {content: <HxLabel $field="name"/>},
    {content: <HxLabel $field="department"/>},
    {
        nested: true,
        content: <HxLabel $field="detail"/>
    }
];
```

- L'operatore espandi/comprimi (+/−) condivide la colonna indice righe quando `rowIndex` è attivo; altrimenti viene inserita come prima colonna una colonna operatore di `nestedRowOperatorWidth` px.
- Quando l'operatore condivide la colonna indice righe, il passaggio su di esso sostituisce il numero di riga con l'icona dell'operatore; il numero di riga è mostrato altrimenti.
- La riga annidata si comprime ad altezza zero; espanderla fa crescere la riga. Quando una tabella con celle annidate non ha una colonna `rowIndex`, `nestedRow` deve essere impostato a `true` (con `rowIndex` attivo o con un array `columns` statico viene rilevato automaticamente).

### Celle di gruppo

Aggiungere un ulteriore array alla fine delle celle restituite aggiunge una riga di gruppo sotto la riga standard. L'array contiene celle di gruppo standard (semplici `HxTableColumnCell`, che seguono la griglia delle colonne della tabella, inclusa la colonna indice righe / operatore) e facoltativamente celle di gruppo a riga intera:

- **Cella di gruppo standard** — un semplice `HxTableColumnCell`; posizionata sulla griglia delle colonne come una riga ordinaria, supporta l'unione `cols` / `rows` e `content`.
- **Cella di gruppo a riga intera** — dichiarata con `fullLine: true` (tipo `HxTableGroupFullLineCell`); occupa automaticamente tutte le colonne, ignora `col` / `cols` ed è sempre sticky al bordo inline-start (la sua larghezza è impostata alla larghezza totale della tabella così resta intatta durante lo scorrimento orizzontale).
- Quando una cella di gruppo occupa più righe (`rows >= 2` o più celle a riga intera impilate), le celle che iniziano in una riga diversa dalla prima devono impostare `row` (base 1, **che riparte da 1 all'interno delle celle di gruppo**, indipendentemente da quante righe occupino le celle standard).
- Celle standard e celle a riga intera possono essere mescolate: le celle standard formano la prima riga del gruppo, poi ogni cella a riga intera occupa un'intera riga successiva.
- Le celle di gruppo vengono aggiunte dopo la cella annidata (quando esistono entrambe) e una riga di gruppo si applica solo alla riga di dati che l'ha prodotta.

```tsx
// "columns" function appending group rows under low/high-score rows
const columns: HxTableColumnCellsFunc = ($model, array, row, rowIndex) => {
    const score = row.score as number;
    const stdCells: HxTableColumnCells = [
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="score"/>}
    ];
    if (score < 80) {
        // standard group cells following the column grid
        return [...stdCells, [
            {content: 'Remark', cols: 2},
            {content: `Low score (${score}), attention required`, cols: 4}
        ]];
    }
    if (score >= 90) {
        // full-line group cell grabbing all columns
        return [...stdCells, [
            {fullLine: true, content: `Excellent score (${score})`}
        ]];
    }
    return stdCells;
};
```

## Scorrimento verticale

Impostare `scrollHeight` limita l'altezza del contenuto della tabella (intestazione e corpo) in px; quando il contenuto la supera appare una barra di scorrimento verticale. L'intestazione resta visibile durante lo scorrimento: le celle di intestazione si fissano in cima al contenitore scorrevole (le celle di ogni riga di intestazione mantengono il proprio offset sticky, supportando intestazioni multi-riga). Le colonne possono anche andare in overflow orizzontale quando la loro larghezza totale supera la larghezza della tabella; l'intestazione scorre insieme orizzontalmente. Quando `rowIndex` è attivo, la colonna indice righe si fissa al bordo inline-start durante lo scorrimento orizzontale (la sua cella di intestazione si sovrappone alle altre celle sticky-top dell'intestazione, che impilano sopra le celle normali del corpo). `fixedStartColumns` / `fixedEndColumns` mantengono fisse le prime/ultime N colonne ai bordi inline-start / inline-end allo stesso modo (misurate per colonna della griglia, quindi funzionano con intestazioni multi-riga e celle unite); il confine dell'ultima colonna fissa è disegnato con il colore del bordo più forte `--hx-border-color-fix` per distinguersi dalle linee normali della griglia. La riga no-data occupa tutte le colonne e si fissa anche al bordo inline-start, mantenendo intatta la propria area hover durante lo scorrimento.

### Colonne fisse

`fixedStartColumns` e `fixedEndColumns` contano le colonne della griglia, inclusa la colonna indice righe. L'esempio fissa all'inizio le colonne indice righe e ID e alla fine Score; scorri la tabella lateralmente per vederle restare al loro posto.

## Linee della griglia

`columnGridLines` e `rowGridLines` disegnano bordi sottili sui bordi interni della griglia:

- **Linee delle colonne** — passano tra le colonne; il bordo esterno dell'ultima colonna non ha linea.
- **Linee delle righe** (`rowGridLines`) — passano tra le righe di dati. Nessuna linea viene disegnata sul bordo inferiore dell'ultima riga di dati — quel confine è già il bordo inferiore della tabella e una linea di riga lo raddoppierebbe.
- Una cella che non raggiunge la fine del blocco del proprio template di riga (una cella unita verticalmente occupa più righe della griglia dei suoi vicini) renderizza sempre il proprio bordo inferiore. Questo è il confine della cella stessa, non una linea della griglia, quindi nessuna impostazione lo attiva/disattiva; resta visibile anche dentro l'ultima riga di dati perché il suo fondo è l'interno di un'unione verticale, non il bordo inferiore della tabella.

## Paginazione, ordinamento e filtro

Paginazione, ordinamento e filtro formano un'unica **pipeline di criteri**: le prop le dichiarano e due funzioni le guidano.

- `pagination` / `sortColumns` / `filterColumns` — dichiarano la barra del piè di pagina, le colonne ordinabili e le colonne di filtro, insieme ai loro criteri iniziali (valori di paginazione letti dal modello di paginazione, direzioni di ordinamento dal `defaultMethod` di ogni colonna, valori di filtro dal `defaultValue` di ogni colonna).
- `fuzzyFilter` — modalità di attivazione del filtro fuzzy: `'none'` non renderizza alcun input fuzzy; `'enter'` esegue il commit solo con Invio; `'enter+blur'` esegue il commit anche al blur quando il testo è cambiato (così il testo visibile corrisponde sempre ai criteri applicati dopo aver lasciato il campo); `'change'` esegue il commit con debounce mentre si digita (comodo lato client, dispendioso lato server). Le pressioni di Invio sono IME-safe (l'Invio che conferma una composizione non esegue il commit) e con debounce, quindi pressioni rapide si riducono a un solo cambiamento. I debounce di `'change'` e Invio sono a 200 ms; il commit al blur di `'enter+blur'` scatta immediatamente e solo quando il testo differisce dall'ultimo valore confermato.
- `fuzzyPlaceholderKey` — testo o chiave i18n mostrato nell'input fuzzy; impostabile anche tramite `configHxTable`. Il predefinito (`~HxCommon.TableFuzzyPlaceholder`) termina con "enter to search" — quando la modalità `fuzzyFilter` non esegue il commit con Invio (`'change'`), adegua il testo tramite `configHxTable` o questa prop; è preferibile mantenere una formulazione globale anziché override per tabella.
- `onCriteriaChanged` — gestore di cambiamento, eseguito a ogni cambiamento dei criteri. Facoltativo: la barra di paginazione viene renderizzata dalla dichiarazione `pagination` e la toolbar dalle dichiarazioni `sortColumns` / `filterColumns` / `fuzzyFilter`, indipendentemente da questo gestore. Senza di esso non viene recuperato nulla — i cambiamenti dei criteri restano locali (slicing lato client e `renderPrepare`); forniscilo per tabelle lato server.
- `renderPrepare` — deriva le righe da renderizzare dal modello e dai criteri correnti.

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` inizializzano la pipeline al primo render; cambiarli in un render successivo è supportato. La tabella riconcilia i criteri applicati: le voci le cui definizioni restano vengono mantenute, le voci le cui definizioni sono scomparse (o il cui tipo di filtro è cambiato) vengono rimosse, fuzzy/paginazione vengono eliminati quando scompaiono le loro dichiarazioni e la paginazione viene inizializzata quando appare. Quando i criteri applicati sono effettivamente cambiati, un cambiamento dei criteri `'props-change'` viene emesso tramite `onCriteriaChanged` e toolbar e corpo si ridisegnano. Mantieni comunque le dichiarazioni statiche quando possibile — ogni cambiamento costa un fetch quando è fornito un gestore, e oggetti ricreati inline attivano la riconciliazione (economica) a ogni ri-render dell'host.

### La pipeline dei criteri

Ogni cambiamento (dimensione pagina, numero pagina, ordinamento, filtro, fuzzy o cambiamento delle prop di dichiarazione) produce uno snapshot dei criteri `HxTableDataCriteria` — la parte cambiata più tutto ciò che è stato accumulato finora:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

Lo snapshot viene passato a `onCriteriaChanged($model, data, context)`:

- **Lo snapshot è mutabile** — le modifiche fatte nel gestore (ad esempio il ricalcolo di `totalPages` dopo un fetch) vengono mantenute nei criteri applicati.
- **Resolve** per accettare: i criteri si aggiornano e il corpo della tabella si ri-renderizza con essi.
- **Reject** per annullare: l'interazione viene annullata e i criteri precedenti restano.

Al render, il corpo esegue `renderPrepare($model, data, context)` con i criteri correnti e poi affetta le righe restituite in base ai valori del modello di paginazione — un numero di pagina fuori intervallo ripiega sull'ultima pagina (25 elementi, pagina 5, dimensione 10 → gli ultimi 5 elementi).

Cambiare pagina — per numero o dimensione — ripristina anche la posizione di scorrimento del contenuto in cima e all'inline-start. I cambiamenti di filtro, ordinamento e fuzzy mantengono la posizione corrente: i loro insiemi di risultati di solito cambiano sul posto e il browser limita la posizione solo quando il nuovo contenuto non si estende più così lontano.

### onCriteriaChanged

Il gestore di cambiamento, eseguito per **ogni** cambiamento dei criteri — dimensione pagina, numero pagina, ordinamento, filtro, fuzzy e cambiamenti delle prop di dichiarazione (`type: 'props-change'`). Resolve accetta il cambiamento; reject lo annulla e lo riporta indietro (un fetch fallito mantiene la pagina precedente). Lo snapshot è mutabile e dopo il render successivo del corpo la tabella confronta la paginazione dei criteri con il modello di paginazione e scrive silenziosamente le differenze — così le correzioni che fai su `data.pagination` (totali, numero di pagina corretto) finiscono sulla barra del piè di pagina senza lavoro extra.

Come scriverlo dipende da dove vivono i dati:

- **Lato server** (il modello contiene una pagina): recupera le nuove righe nel modello, poi correggi i totali sullo snapshot — e il numero di pagina quando la pagina richiesta li supera.

```tsx
const onCriteriaChanged: HxTableOnCriteriaChanged<Model> = async (_, data) => {
    const {pageNumber = 1, pageSize = 10} = data.pagination!;
    const {rows, total} = await fetchApi('/api/employees', {pageNumber, pageSize});
    model.employees = rows;
    data.pagination!.totalItems = total;
    data.pagination!.totalPages = Math.ceil(total / pageSize);
    if (pageNumber > data.pagination!.totalPages) {
        data.pagination!.pageNumber = 1;
    }
};
// renderPrepare omitted — resolving the promise is the whole contract
```

- **Lato client** (il modello contiene tutto): di solito basta resolvere — ordinamento, filtro, fuzzy e cambiamenti del numero di pagina non cambiano mai l'insieme dei dati, e i cambiamenti della dimensione di pagina vengono sistemati automaticamente finché `totalItems` è ancora uguale alla lunghezza dell'intero insieme di dati (vedi la nota sotto `renderPrepare`). Il lavoro vero vive in `renderPrepare` (sotto).
- **Ibrido** (righe recuperate dal server, fuzzy/filtro/ordinamento applicati localmente alla pagina corrente): risolvi e lascia che `renderPrepare` faccia il lavoro locale.

Note: poiché il modello contiene una sola pagina, lo slicing lato server limita `pageNumber` a `1`, quindi la colonna indice righe riparte da `1` su ogni pagina — solo la modalità lato client la continua tra le pagine. Un gestore che non corregge mai i totali lascia la barra di paginazione sui valori precedenti.

### Concorrenza

Solo una richiesta di cambiamento dei criteri è in volo alla volta. Lo snapshot dei criteri viene letto dai criteri applicati quando il cambiamento inizia e riscritto dopo che `onCriteriaChanged` si risolve, e le risposte remote possono tornare in un ordine diverso da quello di invio. Un secondo cambiamento che arriva mentre il primo è ancora in corso viene quindi **rifiutato immediatamente**: la sua callback riceve `false` con un errore, i criteri applicati non vengono toccati e il corpo non viene ridisegnato.

Rifiutare anziché mettere in coda: una coda finirebbe comunque con "la prima richiesta riesce, la seconda fallisce", e non c'è uno stato finale difendibile a cui ripiegare — il target della seconda richiesta non è mai stato applicato, mentre il controllo che l'ha avviato lo mostra già.

Cosa fa ciascuna sorgente quando viene rifiutata:

- **Paginazione** — `HxPagination` riporta il numero di pagina / la dimensione di pagina al valore che avevano prima dell'interazione, così il valore mostrato corrisponde sempre ai criteri applicati. Mentre il proprio cambiamento è in corso copre anche la barra con un overlay di caricamento (`pointer-events: auto`) e imposta `data-hx-temporary-paralysis` sulle select del numero di pagina e della dimensione di pagina, così un secondo cambiamento non può comunque essere avviato dalla UI.
- **Ordinamento / filtro** — il popup resta aperto e nulla viene applicato; lo stato di modifica locale rimane, così l'utente può confermare di nuovo più tardi. La cancellazione di ordinamento/filtro si comporta allo stesso modo.
- **Fuzzy** — vedi [la divergenza fuzzy](#the-fuzzy-divergence).

Un cambiamento delle prop di dichiarazione (`type: 'props-change'`) non è volutamente bloccato da questa guardia: è un cambiamento importante e bloccarlo lascerebbe la tabella su criteri obsoleti. Può sovrapporsi a una richiesta utente avviata nella stessa finestra; questo è accettato.

### L'overlay di rifiuto

Ogni cambiamento rifiutato mostra l'overlay `HxTableCriteriaChangeRequestRejected`, esportato da `@hxbl/components`. Mostrare un overlay il cui id non ha template è un no-op silenzioso, quindi non costa nulla finché l'applicazione non aderisce:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- Viene mostrato un overlay per operazione rifiutata — un click su un confirm di un popup, o un commit fuzzy con debounce per finestra di 200 ms.
- Il `$model` dell'overlay porta `{type}` (`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …), così il template può variare il messaggio per sorgente.
- Imposta un ritardo di chiusura: senza di esso, le operazioni rifiutate accumulano toast che l'utente deve chiudere a mano.

### La divergenza fuzzy

Fuzzy è l'unica sorgente la cui intenzione non può essere annullata, perché l'intenzione vive nel campo di input e appartiene alla digitazione dell'utente. Il campo mantiene due valori: il testo e `lastCommittedValue`, il testo il cui commit è stato tentato. Il commit avanza `lastCommittedValue` **prima** di chiamare `fuzzyChange`, quindi avanza anche quando il cambiamento non viene applicato.

Ciò lascia due modi per raggiungere lo stesso stato sullo schermo — il campo mostra il testo X mentre i criteri fuzzy applicati contengono ancora un valore più vecchio:

- **Rifiutato dalla guardia** — la richiesta non raggiunge mai `onCriteriaChanged`.
- **Inviato e fallito** — la richiesta è partita ed è fallita; il corpo mantiene i dati del testo fuzzy precedente.

Entrambi si autocorreggono al prossimo commit fuzzy riuscito: modificando il testo (la modalità `'change'` esegue il commit al debounce successivo) o premendo di nuovo Invio. Nota che `'enter+blur'` **non** ritenta al blur dopo un commit rifiutato o fallito: il gestore di blur salta quando il testo è uguale a `lastCommittedValue`, che è già avanzato. È necessario modificare il testo o premere Invio.

La divergenza è indipendente dalla concorrenza — qualsiasi richiesta fuzzy fallita lascia lo stesso stato — quindi è una proprietà del trigger fuzzy, non della guardia in volo.

### renderPrepare

Deriva le righe che il corpo renderizza applicando filtro, ordinamento e paginazione. Viene eseguita a **ogni render del corpo** e riceve l'oggetto criteri **vivo** — non una copia — ed è questo che fa funzionare il contratto di paginazione sotto. Parole e criteri fuzzy arrivano **analizzati** — array `and` / `or` di termini, non il testo digitato — quindi `renderPrepare` implementa la semantica di corrispondenza da solo (il popup di filtro li ri-serializza in testo solo per la visualizzazione). La tabella affetta inoltre le righe restituite in base ai valori del modello di paginazione; un numero di pagina fuori intervallo ripiega sull'ultima pagina (25 elementi, pagina 5, dimensione 10 → gli ultimi 5 elementi).

- **Lato server**: di solito non impostata — il modello contiene già le righe da mostrare; impostala solo per elaborazioni extra per render sulle righe recuperate.
- **Lato client**: applica filtro e ordinamento sull'intero insieme di dati in memoria, restituisci le righe corrispondenti e correggi la paginazione filtrata (il contratto sotto).

```tsx
const model = ERO.reactive({
    employees: [...],
    pagination: {pageNumber: 1, pageSize: 5, totalPages: 2, totalItems: 8}
});

<HxTable
    $model={model}
    $field="employees"
    headers={headers}
    columns={columns}
    rowIndex
    pagination={{ $model: model, $field: 'pagination', allowedPageSizes: [5, 10] }}
    onCriteriaChanged={async () => {
        // resolving is enough — the filtered totals are fixed in renderPrepare
    }}
    renderPrepare={(_, criteria) => {
        let rows = applyFilterAndSort(model.employees, criteria);
        if (criteria.pagination != null) {
            // fix the filtered pagination by MUTATING criteria.pagination in place
            criteria.pagination.totalItems = rows.length;
            criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / (criteria.pagination.pageSize ?? 5)));
            criteria.pagination.pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
        }
        return rows;
    }}/>
```

- **Ibrido**: fuzzy/filtro/ordinamento si applicano solo alla pagina corrente; restituisci le righe elaborate e lascia intatta `criteria.pagination`.

Il contratto di correzione della paginazione: scrivi i totali filtrati e un numero di pagina valido per l'intervallo **modificando `criteria.pagination` sul posto** — non sostituire mai l'oggetto. Dopo che `renderPrepare` restituisce, la tabella confronta la paginazione dei criteri con il modello di paginazione e riscrive silenziosamente qualsiasi differenza, poi ridisegna la barra del piè di pagina — il `pageSize` dei criteri viene prima allineato al valore corrente del modello di paginazione, così la riscrittura non lo cambia mai; dopo che un filtro sostituisce l'insieme di righe, la barra mostra la pagina e i totali corretti senza lavoro extra. Mantieni la correzione idempotente (`renderPrepare` gira a ogni render): limita, non resettare — un `pageNumber = 1` incondizionato inghiottirebbe la navigazione tra pagine. E una volta che i totali filtrati vivono nel modello di paginazione, la correzione automatica della dimensione di pagina non corrisponde più (`totalItems` non è più uguale alla lunghezza dell'intero insieme di dati) — il limite sopra copre già quel percorso.

### Dichiarazioni di ordinamento e filtro

- `sortColumns`: `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. `key` identifica la colonna nei criteri di ordinamento; `defaultMethod` imposta la direzione iniziale.
- `filterColumns`: `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. `type` seleziona l'editor del popup e la forma del valore: `words` — testo libero in cui gli spazi separano alternative e le virgole le combinano con and, i valori predefiniti sono trimmati e resi minuscoli con vuoto che significa nessun valore; `select` / `m-select` — scegli da `options` (un `options` mancante declassa la colonna a `words`), valori di opzione singoli o multipli; `range` — due valori che definiscono un intervallo (`between` = all'interno, `not-between` = all'esterno); i limiti sono trimmati con vuoto che significa nessun valore, e una riga di intervallo con entrambi i limiti vuoti viene eliminata quando il popup di filtro conferma. `defaultMethod` usa come predefinito `match` (`between` per `range`); `defaultValue` imposta i criteri iniziali.
- `fuzzyFilter`: `HxTableFuzzyFilterMode`, predefinito `'none'` — modalità di attivazione del filtro fuzzy (`'none'` / `'enter'` / `'enter+blur'` / `'change'`, vedi la riga delle prop sopra per la semantica). Può anche essere impostata globalmente tramite `configHxTable`. Qualsiasi sia la modalità, il testo confermato viene analizzato con la sintassi delle parole (spazi = alternative, virgole = and) in `HxTableFuzzyCriteria` e guida la pipeline dei criteri come qualsiasi altra interazione.

### Barra degli strumenti

La toolbar viene renderizzata sopra il contenuto quando almeno uno tra `sortColumns` / `filterColumns` (array non vuoti) o `fuzzyFilter !== 'none'` è dichiarato; altrimenti non viene renderizzata alcuna toolbar. Ha due righe:

- **Riga dei criteri** — l'input fuzzy (quando abilitato), il bottone di ordinamento e il bottone di filtro.
- **Riga dei criteri applicati** — viene renderizzata quando i criteri di ordinamento o filtro sono attivi: un badge per ogni colonna di ordinamento applicata (con icona asc/desc) e per ogni filtro applicato (etichetta del metodo + valore), più un bottone di cancellazione dei criteri. La cancellazione rimuove i criteri di ordinamento e filtro ma mantiene il testo fuzzy; il tipo di criteri emesso dipende da cosa era presente (`'clear-sort-and-filter'`, `'sort-change'` o `'filter-change'`).

Il popup di ordinamento modifica un elenco ordinato di colonne: attivazione asc/desc per colonna, spostamento su/giù e cancellazione per riga, una select per aggiungere colonne e bottoni confirm / cancel / clear. Confirm applica un `'sort-change'` e chiude il popup solo quando il gestore si risolve — un `onCriteriaChanged` rifiutato lascia il popup aperto con le modifiche in sospeso. Il popup di filtro lo rispecchia: una select per aggiungere colonne, un menu a discesa del metodo limitato dal tipo di colonna (`match` / `not-match` rispetto a `between` / `not-between`), un editor del valore per tipo (input di testo, `HxSelect` / `HxMSelect` o due input di limite dell'intervallo), righe di intervallo tutte vuote eliminate alla conferma e confirm / cancel / clear con lo stesso comportamento di chiusura al resolve.

### Chiavi i18n di toolbar e popup

| Prop | Predefinito | Scopo |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | Select per aggiungere colonne nel popup di ordinamento, nessuna colonna rimasta |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | Etichetta per aggiungere colonne nel popup di ordinamento |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | Select del popup di ordinamento, opzioni vuote |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | chiavi `Apply` / `Discard` / `Clear` | Bottoni del piè di pagina del popup di ordinamento |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | Etichette del metodo per words/select/m-select |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | Etichette del metodo per range |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | Select per aggiungere colonne nel popup di filtro, nessuna colonna rimasta |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | Segnaposto dell'input del valore words |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | Etichetta per aggiungere colonne nel popup di filtro |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | Select del popup di filtro, opzioni vuote |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | chiavi `Apply` / `Discard` / `Clear` | Bottoni del piè di pagina del popup di filtro |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | Bottone di cancellazione della riga dei criteri applicati |

### Barra del piè di pagina

`footerLayout` posiziona la barra di paginazione e i bottoni di azione su lati opposti del piè di pagina: `'page-end'` (predefinito) mette la paginazione alla fine e i bottoni all'inizio, `'page-start'` li scambia. Il piè di pagina viene renderizzato solo dopo l'inizializzazione del layout della tabella, insieme a intestazione e corpo; quando non ci sono né paginazione né bottoni di piè di pagina, il piè di pagina viene nascosto.

Le prop di paginazione vengono inoltrate a `HxPagination` ([vedi HxPagination](/components/pagination)), tranne `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` — non sono accettate qui e vengono instradate tramite `onCriteriaChanged`. `keepPageNumberWhenSizeChange` (predefinito `true`) controlla l'adeguamento automatico del numero di pagina a un cambio lato client della dimensione di pagina — `true` mantiene la pagina corrente (limitata all'ultima pagina quando va fuori intervallo), `false` torna sempre a pagina 1; l'adeguamento si applica finché `totalItems` è ancora uguale alla lunghezza dell'intero insieme di dati (vedi la nota sotto `renderPrepare`). In modalità lato client la colonna indice righe continua tra le pagine; in modalità lato server riparte da `1` per pagina. In modalità lato client, `totalPages` / `totalItems` devono essere presenti nel modello di paginazione prima del render.

`buttons` abilita le azioni integrate; ciascuna viene renderizzata solo quando è abilitata (e due o più vengono raggruppate in una barra di bottoni):

| Campo | Tipo | Descrizione |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | Aggiunge una riga al modello — un oggetto vuoto o l'oggetto restituito dalla factory — e la renderizza sul posto |
| `removeSelectedRows` | `boolean` | Rimuove le righe nella coda di rimozione |
| `removeRenderedRows` | `boolean` | Rimuove le righe attualmente renderizzate (la pagina corrente) |
| `removeAllRows` | `boolean` | Svuota il modello |
| `custom` | `ReactNode` | Contenuto extra renderizzato accanto ai bottoni integrati |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | Chiave i18n o nodo per l'etichetta di ciascun bottone; i valori predefiniti globali vivono in `HxTableDefaults` e `configHxTable` |

Le righe selezionate per la rimozione vivono in una coda di rimozione a livello di tabella esposta tramite `HxTableContext`: `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)` e `askRenderedRows(callback)`. `HxTableBodyRowContext` espone `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()` e `remove()` per il contenuto renderizzato dentro una riga. La coda viene potata sull'insieme di dati corrente ogni volta che viene interrogata; `acrossPagesRemoveQueue` decide inoltre se le righe selezionate su altre pagine restano in essa o se restano solo quelle della pagina corrente.

I controlli di selezione di riga e intestazione sono forniti come componenti predefiniti, pensati per l'uso diretto in `columns` / `headers`:

- `HxTableRowSelectToRemoveQueue` — una checkbox per una cella di riga che attiva/disattiva l'appartenenza di quella riga alla coda di rimozione; `HxTableRowSelectToCategory({name})` fa lo stesso per una categoria con nome.
- `HxTableHeaderSelectToRemoveQueue` — una checkbox select-all per l'intestazione della colonna di selezione, che copre le righe della pagina corrente; ri-deriva il proprio stato quando le righe vengono selezionate, aggiunte, rimosse o cambia la pagina. `HxTableHeaderSelectToCategory({name})` lo rispecchia per una categoria.

La selezione può essere guidata da due prospettive e ognuna ascolta l'evento dell'altra:

- **Prospettiva delle righe** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` modificano righe concrete, di solito una riga. Un controllo che agisce così (la checkbox di riga) ascolta gli eventi renderizzati, `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`.
- **Prospettiva delle righe renderizzate** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` modificano ogni riga attualmente renderizzata. Un controllo che agisce così (la checkbox select-all dell'intestazione) ascolta gli eventi di riga, `onSelectToRemoveQueue` / `onSelectToCategory`.

Un cambiamento quindi non torna mai al lato che l'ha avviato: la selezione in blocco non emette gli eventi di riga e la selezione di una singola riga non emette gli eventi renderizzati.

Le categorie con nome sono esposte tramite `HxTableContext` come `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)` e `clearRowsOfCategory(name?)`; `HxTableBodyRowContext` espone lo stesso insieme con ambito alla riga corrente.

## Hover delle righe

Passare il mouse su qualsiasi cella del corpo evidenzia l'intera riga di dati a cui appartiene (una riga mantiene lo sfondo hover anche attraverso celle unite verticalmente). La riga sotto il puntatore resta anche evidenziata quando ci si sposta tra le sue celle.

Quando esistono celle annidate o di gruppo, la riga si divide in tre zone hover, ciascuna evidenziabile da sola:

- **Celle standard** (inclusa la cella indice righe / operatore) sono sempre evidenziate insieme come un'unica riga.
- **Celle di gruppo** hanno sempre hover indipendente: il passaggio su una cella di gruppo evidenzia solo le celle di gruppo di quella riga, mai le celle standard sopra o la cella annidata sotto.
- **Cella annidata**: controllata dalle due prop di hover.

  | `nestedRowIndependentHover` | `nestedRowHover` | Hover sulla riga standard | Hover sulla cella annidata |
  |---|---|---|---|
  | `true` (predefinito) | `true` | Solo celle standard | Cella annidata + cella operatore |
  | `true` (predefinito) | `false` | Solo celle standard | Celle standard (come l'hover sulla riga standard) |
  | `false` | `true` | Celle standard + cella annidata | Celle standard + cella annidata (un'unica zona) |
  | `false` | `false` | Solo celle standard | Celle standard (come l'hover sulla riga standard) |

## Contesti della tabella

La tabella partecipa alla catena di contesti della gerarchia (vedi [Hooks](/components/hooks)): `HxTableProvider`, `HxTableBodyProvider` e i `HxTableBodyRowProvider` / `HxTableBodyCellProvider` per riga / per cella registrano `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext` e `HxTableBodyCellContext`. La radice della tabella, il marcatore di inizio del corpo e ogni cella del corpo collegano i propri elementi DOM, così le ricerche lato DOM da dentro una cella risolvono i contesti di cella e tabella; i livelli riga e corpo sono raggiungibili solo attraverso la catena React (né una riga né il corpo hanno un proprio nodo DOM).

`HxTableBodyContext` possiede lo stato di espansione delle righe annidate, con chiave l'oggetto riga grezzo di `ERO.revoke` — dati di riga con proxy e grezzi della stessa riga condividono una voce. `useHxTableBody` espone `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`; i contesti di riga e cella espongono `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` per il contenuto renderizzato dentro una cella che deve interrogare e attivare/disattivare la propria riga — gli operatori espandi/comprimi nella colonna indice righe delegano agli stessi metodi. `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` risolvono i contesti da un `HxContext`.

## Comportamento aggiuntivo

- `fixedStartColumns` conta la colonna indice righe come colonna 1 della griglia.
- `renderAsForm` disattiva l'hover delle righe.
- `pagination` inoltra ogni `HxPaginationProps` tranne le tre callback di cambiamento: `$model` (predefinito al modello della tabella), `$field`, `read`, `write`, `allowedPageSizes` (predefinito `[20]`), `showPageSize`, `loading` e le chiavi i18n.
- `configHxTable` accetta anche `headerCellIndent` / `bodyCellIndent` (predefinito `'sm'`).
- Il barrel esporta `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, ogni tipo in `table/types.ts` e la catena di contesti — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell`, più i tipi di contesto e criteri che definiscono. `HxTableBody`, `HxTableToolbar`, `HxTableFooter` e gli altri componenti interni non sono esportati.

## Eventi DOM nativi

Tutti gli eventi standard di `<div>` vengono inoltrati tramite `HxHtmlElementProps`.

## Configurazione globale

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## Larghezze delle colonne

Ogni colonna dichiara una `width` e la tabella non ne dichiara nessuna: la tabella è esattamente la somma delle larghezze delle colonne (48 + 90 + 140 + 160 + 80 = 518) e non si estende al contenitore.

## Larghezza fissa della tabella

Le stesse colonne, ma la tabella stessa dichiara `width: 700px`. Le larghezze dichiarate diventano minime: i restanti 180px vengono divisi equamente tra le quattro colonne di dati (a ciascuna +45), mentre la colonna dell'indice di riga resta limitata a 48.

## Intestazioni multi-riga

Le intestazioni si uniscono attraverso `rows` / `cols`; le celle nelle righe di intestazione successive dichiarano la propria `row` di partenza. La griglia le unisce in titoli di colonna raggruppati.

## Righe annidate

Aggiungere una cella `{nested: true}` trasforma ogni riga dati in una riga espandibile. Con `rowIndex` attivo, l'operatore +/− condivide la colonna dell'indice di riga.

## Righe di gruppo

Una funzione `columns` può aggiungere celle di gruppo sotto righe specifiche: le celle standard seguono la griglia delle colonne, le celle `fullLine` occupano l'intera larghezza.

## Paginazione

`pagination` collega un paginatore di piè di pagina alla tabella. Lo slicing avviene nel corpo della tabella; `renderPrepare` restituisce le righe complete (filtrate) e fissa i totali sull'oggetto criteri sul posto.

## Bottoni di piè di pagina integrati

`buttons` abilita le azioni predefinite di piè di pagina — vengono renderizzate come barra di bottoni e agiscono direttamente sul modello collegato: `addInlineRow` (aggiunge una riga, facoltativamente da una factory), `removeSelectedRows` (la coda di rimozione riempita dalle checkbox delle righe), `removeRenderedRows` (la pagina corrente) e `removeAllRows`. `custom` inserisce contenuto extra accanto ad esse.

## Scorrimento orizzontale

Con colonne iniziali fisse, la griglia scorre orizzontalmente mentre le prime colonne restano fisse. Una cella di gruppo a riga intera occupa la larghezza dello scrollport e resta fissa al bordo inline-start, così l'etichetta rimane visibile mentre il contenuto scorre sotto di essa.

#### Demo: add-remove

```tsx
import {ERO} from '@hxbl/data';
import {
	HxButton,
	HxLabel,
	HxTable,
	HxTableHeaderSelectToRemoveQueue,
	HxTableRowSelectToRemoveQueue
} from '@hxbl/components';

let sequence = 3;

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		buttons={{
			addInlineRow: () => {
				const current = sequence++;
				return {id: `A${String(current).padStart(3, '0')}`, name: `Employee ${current}`, department: 'Engineering'};
			},
			removeSelectedRows: true,
			removeRenderedRows: true,
			removeAllRows: true,
			custom: <HxButton text="Export" variant="ghost"/>
		}}
	/>
);
```


#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: fixed-columns

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', location: 'Shanghai', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', location: 'Beijing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', location: 'Shenzhen', score: 85}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			fixedEndColumns={1}
			headers={[
				{title: 'ID', width: 120},
				{title: 'Name', width: 160},
				{title: 'Department', width: 200},
				{title: 'Location', width: 180},
				{title: 'Score', width: 90}
			]}
			columns={[
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="department"/>},
				{content: <HxLabel $field="location"/>},
				{content: <HxLabel $field="score"/>}
			]}
		/>
	</div>
);
```


#### Demo: fixed-table-width

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		style={{width: 700}}
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: grid-lines

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85},
		{id: 'A004', name: 'David', department: 'Engineering', score: 64}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		style={{width: 640}}
		columnGridLines
		rowGridLines
		stripeRow={false}
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: groups

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Score', width: 100}
		]}
		columns={(_model, _rows, row) => {
			const std = [
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="score"/>},
				{nested: true, content: <HxLabel $field="detail"/>}
			];
			const score = (row as {score?: number}).score ?? 0;
			if (score < 80) {
				return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
			}
			if (score >= 90) {
				return [...std, [{fullLine: true, content: `Excellent score (${score})`}]] as unknown as HxTableRtColumnCells;
			}
			return std as unknown as HxTableRtColumnCells;
		}}
	/>
);
```


#### Demo: horizontal-scroll

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			headers={[
				{title: 'ID', width: 180},
				{title: 'Name', width: 260},
				{title: 'Department', width: 260},
				{title: 'Score', width: 140}
			]}
			columns={(_model, _rows, row) => {
				const std = [
					{content: <HxLabel $field="id"/>},
					{content: <HxLabel $field="name"/>},
					{content: <HxLabel $field="department"/>},
					{content: <HxLabel $field="score"/>},
					{nested: true, content: <HxLabel $field="detail"/>}
				];
				const score = (row as {score?: number}).score ?? 0;
				if (score < 80) {
					return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
				}
				return std as unknown as HxTableRtColumnCells;
			}}
		/>
	</div>
);
```


#### Demo: multiheader

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', age: 32, department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', age: 41, department: 'Marketing', score: 78}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', rows: 2, width: 64},
			{title: 'Person', cols: 3},
			{title: 'Score', rows: 2, width: 100},
			{title: 'Name', row: 2},
			{title: 'Age', row: 2},
			{title: 'Department', row: 2}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="age"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: nested

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', detail: 'Joined 2019 · Team lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', detail: 'Joined 2021 · Remote · Part-time'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{nested: true, content: <HxLabel $field="detail"/>}
		]}
	/>
);
```


#### Demo: pagination

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const employees = Array.from({length: 23}, (_, index) => ({
	id: `A${String(index + 1).padStart(3, '0')}`,
	name: `Employee ${index + 1}`,
	department: index % 2 === 0 ? 'Engineering' : 'Marketing'
}));

const model = ERO.reactive({
	employees,
	pagination: {pageNumber: 1, pageSize: 5, totalPages: 5, totalItems: employees.length}
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		rowIndex
		pagination={{$model: model, $field: 'pagination', allowedPageSizes: [5, 10]}}
		onCriteriaChanged={async () => void 0}
	/>
);
```


#### Demo: select-category

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToCategory, HxTableRowSelectToCategory} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToCategory name="approve"/>, width: 40},
			{title: <HxTableHeaderSelectToCategory name="archive"/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToCategory name="approve"/>},
			{content: <HxTableRowSelectToCategory name="archive"/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: select-remove

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToRemoveQueue, HxTableRowSelectToRemoveQueue} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: sort-filter

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

interface Person {
	id: string;
	name: string;
	department: string;
	score: number;
}

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Engineering', score: 85},
		{id: 'A004', name: 'David', department: 'Finance', score: 64},
		{id: 'A005', name: 'Eve', department: 'Marketing', score: 96}
	]
});

const cellText = (row: Person, key: string) => String((row as unknown as Record<string, unknown>)[key] ?? '').toLowerCase();
const matchesFuzzy = (row: Person, fuzzy: unknown) => {
	const contains = (term: unknown) => cellText(row, 'name').includes(String(term).toLowerCase())
		|| cellText(row, 'department').includes(String(term).toLowerCase())
		|| cellText(row, 'id').includes(String(term).toLowerCase());
	const groups = Array.isArray(fuzzy) ? fuzzy : [fuzzy];
	return groups.some(group => Array.isArray(group) ? group.every(contains) : contains(group));
};
const matchesFilter = (row: Person, filter: {key: string; method?: string; value?: unknown}) => {
	const method = filter.method ?? 'match';
	const value = filter.value;
	if (method === 'between' || method === 'not-between') {
		const [low, high] = (Array.isArray(value) ? value : []) as Array<string | undefined>;
		const number = Number((row as unknown as Record<string, unknown>)[filter.key]);
		const inRange = (low == null || low === '' || number >= Number(low)) && (high == null || high === '' || number <= Number(high));
		return method === 'between' ? inRange : !inRange;
	}
	const terms = (Array.isArray(value) ? value.flat() : [value]).filter(term => term != null && String(term).trim() !== '');
	if (terms.length === 0) {
		return true;
	}
	const hit = terms.some(term => cellText(row, filter.key).includes(String(term).toLowerCase()));
	return method === 'match' ? hit : !hit;
};

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
		sortColumns={[
			{key: 'name', text: 'Name'},
			{key: 'score', text: 'Score', defaultMethod: 'desc'}
		]}
		filterColumns={[
			{
				key: 'department', text: 'Department', type: 'select',
				options: [
					{value: 'Engineering', label: 'Engineering'},
					{value: 'Marketing', label: 'Marketing'},
					{value: 'Finance', label: 'Finance'}
				]
			},
			{key: 'score', text: 'Score', type: 'range'}
		]}
		fuzzyFilter="enter+blur"
		onCriteriaChanged={async () => void 0}
		renderPrepare={(tableModel, criteria) => {
			let rows = [...tableModel.employees] as unknown as Array<Person>;
			const sort = criteria.sort?.[0];
			if (sort != null) {
				const direction = sort.method === 'desc' ? -1 : 1;
				rows.sort((left, right) => {
					const a = (left as unknown as Record<string, unknown>)[sort.key];
					const b = (right as unknown as Record<string, unknown>)[sort.key];
					if (typeof a === 'number' && typeof b === 'number') {
						return (a - b) * direction;
					}
					return String(a).localeCompare(String(b)) * direction;
				});
			}
			if (criteria.fuzzy != null) {
				rows = rows.filter(row => matchesFuzzy(row, criteria.fuzzy));
			}
			for (const filter of criteria.filter ?? []) {
				rows = rows.filter(row => matchesFilter(row, filter));
			}
			// the preparer's row type is generic; the demo rows are structurally compatible
			return rows as never[];
		}}
	/>
);
```
