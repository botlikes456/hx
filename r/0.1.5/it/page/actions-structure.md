# Azioni e struttura

Questa pagina documenta i controlli di azione e i nodi strutturali che organizzano i dati: bottoni, menu a discesa, barre di bottoni, schede, tabelle e paginazione.

## `button`

Costruttore: `button(text, options?)`. `text` è obbligatorio e può essere una stringa, un nodo di pagina o un nodo React.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Schema di colore. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Stile visivo. |
| `uppercase` | `boolean` | `true` | Trasformazione del testo in maiuscolo. Ignorata quando è specificato `$field` a meno che `valueUseI18N` non sia impostato. |
| `valueUseI18N` | `boolean` | `false` | Traduce il testo collegato al modello quando è impostato `$field`. |
| `$model`, `$field` | binding del modello | — | Quando `$field` è impostato, il testo del bottone viene letto dal campo del modello e `text` viene ignorato. |

I bottoni supportano `$visible`, `$disabled`, `$change`, le prop comuni di dimensione/spaziatura/bordo/cella, i gruppi DOM e `$tooltip`. I click vanno in `$events.onClick`; il gestore riceve `(event, model, context)` ed è protetto dalla guardia di eventi ripetuti (AEMT) del componente.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

Vedi [Button](/components/button).

## `actions`

Costruttore: `actions({tailing, leading?, ...options})`. `tailing` è obbligatorio.

Un menu di azioni a discesa con un trigger configurabile e bottoni di azione raggruppati in un popup.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `tailing` | contenuto di pagina / gruppi di azioni | obbligatorio | Azioni del popup: bottoni, un gruppo o gruppi annidati; gli array annidati formano gruppi separati da divisori. |
| `leading` | contenuto di pagina / gruppi di azioni | trigger del menu solo icona | Contenuto del trigger: stringa, nodo di pagina/nodo React (`HxLabel`/`HxButton`) o gruppi di azioni. |
| `color` | `HxColor` | `'primary'` | Schema di colore del trigger. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Variante del trigger; `link` non è supportato. |
| `popupPosition` | `'top' \| 'bottom'` | — | Posizionamento del popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Allineamento del popup rispetto al trigger. |
| `zIndex`, `gapToEdge` | `number` | — | Livello del popup e spazio dal bordo della viewport. |
| `justifyContent`, `alignItems`, `alignContent` | valori di allineamento flex | — | Allineamento del contenitore flex delle azioni. |
| `gapX`, `gapY` | `HxGap` | — | Spazi del contenitore flex delle azioni. |

`actions` supporta `$visible`, `$change`, `$disabled`, la propagazione di `$model`, le prop comuni di dimensione/spaziatura/bordo/cella, i gruppi DOM e `$tooltip`. Non ha `$field`.

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

Vedi [Actions](/components/actions).

## `buttonBar`

Costruttori: `buttonBar(options?)` e `buttonBar.compact(options?)`.

Una barra di bottoni flessibile con gruppi iniziali e finali e allineamento automatico. `leading` e `tailing` accettano contenuto di pagina o array di contenuto di pagina.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `leading`, `tailing` | contenuto di pagina o array | — | Gruppi di bottoni iniziali e finali. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Direzione di layout della barra. |
| `wrap` | `boolean` | `true` | Manda i gruppi di bottoni a capo su più righe. |
| `alignItems`, `alignContent` | valori di allineamento flex | — | Allineamento del contenuto della barra sull'asse trasversale. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Spazi tra i bottoni. |
| `compact` | `boolean` | — | Scritto da `buttonBar.compact`; renderizza `HxCompactButtonBar` con padding interno zero. |

La giustificazione è automatica: `space-between` quando esistono entrambi i gruppi, `start` solo con leading e `end` solo con tailing. La barra accetta `$visible`, `$change`, le prop comuni di layout, i gruppi DOM e `$tooltip`; non ha `$disabled` né `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

Vedi [ButtonBar](/components/button-bar).

## `tabs`

Costruttore: `tabs({content, ...options})`. `content` è un array non vuoto di descrittori di scheda.

Ogni descrittore di scheda è `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` e `body` accettano contenuto di pagina, quindi nodi di pagina possono essere annidati dentro le schede. `$visible`/`$disabled` per scheda accettano le forme booleana, funzione e monitor. Il nodo tabs propaga il proprio modello al contenuto delle schede.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | obbligatorio | Array non vuoto di `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Contenitore usato per il corpo della scheda. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | token di padding delle schede | — | Padding all'interno dell'area di contenuto della scheda. |
| `restoreScroll` | `boolean` | `true` | Ripristina la posizione di scorrimento cambiando scheda. |

`tabs` accetta anche le prop comuni di bordo, dimensione/spaziatura e posizionamento nella cella, `$visible`, `$change`, `$model`, i gruppi DOM e `$tooltip`; non ha `$disabled` né `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

Il valore predefinito `contentContainerType: 'grid'` avvolge ogni corpo di scheda in una griglia a 12 colonne, quindi una griglia di corpo a larghezza piena necessita di `gridColumnSpan: 12` (oppure imposta `contentContainerType: 'block'`).

Vedi [Tabs](/components/tabs).

## `table`

Costruttore: `table({headers, columns, $field, ...options})`. `headers`, `columns` e `$field` sono obbligatori; `$model` può essere ereditato.

Il valore del modello in `$field` è l'array di righe. I nodi di pagina nel contenuto delle celle ricevono ogni riga come proprio `$model`, quindi le celle collegano i campi della riga con `$field` relativo alla riga. Intestazioni, celle, opzioni e chiavi i18n accettano contenuto di pagina.

- `headers` — array di celle di intestazione; `title` accetta contenuto di pagina, più le opzioni di intestazione di HxTable (`width`, ...).
- `columns` — array di voci di colonna `{content}` o una funzione `(tableModel, rows, row, rowIndex) => column entries`. Le colonne possono essere celle normali, celle annidate o celle di gruppo a riga intera.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `headers` | celle di intestazione | obbligatorio | Definizioni della riga di intestazione. |
| `columns` | voci di colonna o funzione | obbligatorio | Renderer delle celle; il contenuto di pagina riceve ogni riga come `$model`. |
| `$field` | stringa | obbligatorio | Percorso del modello dell'array di righe. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Visibilità delle linee della griglia. |
| `stripeRow` | `boolean` | `true` | Sfondo alternato delle righe. |
| `scrollHeight` | `number` | — | Altezza del contenitore scorrevole. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Fissa le colonne iniziali/finali. |
| `rowIndex` | `boolean` | `false` | Mostra una colonna con l'indice delle righe. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Dimensionamento della colonna indice righe. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | opzioni righe annidate | `32`, `false`, `true` | Layout e comportamento hover delle righe annidate. |
| `pagination` | configurazione di paginazione della tabella | — | Configurazione `HxPagination` annidata con chiavi di contenuto di pagina e proprio `$field`/`$model`. |
| `buttons` | configurazione bottoni della tabella | — | Bottoni di piè di pagina (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Mantiene la coda di rimozione tra le pagine. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Layout dei bottoni di piè di pagina. |
| `sortColumns` | voci di colonna di ordinamento | — | Abilita l'ordinamento; le voci hanno `key`, `text` come contenuto di pagina e `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | voci di colonna di filtro | — | Abilita il filtraggio; le voci hanno `key`, `text` come contenuto di pagina, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) e `options` di pagina. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Modalità di attivazione della ricerca fuzzy. |
| `onCriteriaChanged` | funzione | — | Fetch lato server quando cambiano i criteri di ordinamento/filtro/fuzzy/paginazione. |
| `renderPrepare` | funzione | — | Preparazione lato client delle righe per ordinamento, filtraggio, ricerca fuzzy e paginazione. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Modalità di rendering come form / omissione dell'intestazione. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Impostazioni di livello del popup per i pannelli di ordinamento/filtro. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | contenuto di pagina | predefiniti i18n | Tutte le chiavi di testo della tabella accettano contenuto di pagina; i valori predefiniti sono chiavi `~HxCommon.Table*` / `~HxCommon.*Button`. |
| campi `$check` | campi with-check | — | Wrapper di validazione; composto tramite `HxWithCheckWithSupplyOn` perché non esiste un wrapper tabella predefinito. |
| campi `$label` | campi with-label | — | Riga di etichetta. |

Il rendering lato client combina `renderPrepare` con l'oggetto `pagination` annidato; il rendering lato server sostituisce le righe tramite `onCriteriaChanged`. La tabella non ha `$disabled`. Vedi [Table](/components/table) per le forme complete dei criteri e il contratto di preparazione.

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

Costruttore: `pagination({$model?, $field?, ...options})`. `$model` è obbligatorio a meno che non sia ereditato; `$field` è facoltativo.

Il modello (o il sotto-oggetto in `$field`) contiene i campi `HxPaginationData`: `pageNumber`, `pageSize`, `totalPages` e `totalItems`.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Valori offerti nella select della dimensione di pagina. |
| `showPageSize` | `boolean` | `false` | Mostra il selettore della dimensione di pagina. |
| `read` / `write` | funzione | — | Personalizza la memorizzazione della paginazione. |
| `onPageNumberChange` | callback asincrona | — | Callback di cambiamento del numero di pagina; può rifiutare per annullare. |
| `onPageSizeChange` | callback asincrona | — | Callback di cambiamento della dimensione di pagina; può rifiutare per annullare. |
| `onPageChanged` | callback asincrona | — | Callback combinata di cambiamento di pagina. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Posizione dell'indicatore di caricamento. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | contenuto di pagina | predefiniti i18n | Chiavi di testo di totale/pagina. |
| `alignContent` | valore flex align-content | — | Layout del contenuto della paginazione. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Spazi tra i controlli di paginazione. |

Il nodo pagination supporta `$visible`, `$change`, `$model`/`$field`, le prop comuni di layout flex, i gruppi DOM e `$tooltip`. Non supporta `$disabled`. Vedi [Pagination](/components/pagination).

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```
