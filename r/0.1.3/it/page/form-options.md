# Opzioni e selettori di form

Questa pagina copre i controlli basati su opzioni, i selettori data/ora e l'upload. Come gli input di form, si collegano a un modello reattivo tramite `$field` (con `$model` ereditabile), supportano i campi with-check e with-label indicati di seguito e accettano i gruppi DOM e `$tooltip` dove il loro componente lo consente.

## Sorgenti di opzioni condivise

`mCheckbox`, `mRadio`, `select`, `mSelect` e `optionsLabel` condividono un modello di opzioni.

Un'opzione è `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` e `selectedLabel` accettano contenuto di pagina (stringhe, nodi di pagina, nodi React).

`options` è obbligatorio e accetta:

- un array statico di opzioni; oppure
- una funzione provider sincrona/asincrona `(model, context) => options | Promise<options>`.

Il provider riceve il modello e il contesto HX, quindi può leggere il modello collegato. Usa `optionsDependsOn` (un percorso o un array di percorsi) per ricaricare le opzioni dinamiche quando i percorsi del modello cambiano. `onOptionsChange` controlla cosa succede quando le opzioni cambiano: `'none'`, `'clear'` (predefinito) o una funzione di mappatura `(options) => option | undefined`.

I campi di testo per caricamento/vuoto accettano contenuto di pagina e usano come predefinite le chiavi i18n HX: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) e `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Costruttore: `mCheckbox(options)`. `options` e `$field` sono obbligatori.

Gruppo multiplo di checkbox. Il valore del modello collegato è un array di valori selezionati.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `options` | sorgente di opzioni | obbligatorio | Array statico o funzione provider. |
| `$field` | stringa | obbligatorio | Percorso del modello collegato all'array selezionato. |
| `optionsDependsOn` | stringa \| string[] | — | Percorsi che ricaricano le opzioni dinamiche. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Comportamento quando le opzioni cambiano. |
| `toModel` / `fromModel` | funzione | — | Trasforma tra l'array di valori del controllo e il valore memorizzato nel modello. |
| `maxChecked` | `number` | — | Numero massimo di opzioni selezionabili. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Direzione di layout del gruppo. |
| `lanes` | `number` | — | Numero di corsie nel layout. |
| `gapX`, `gapY` | `HxGap` | — | Spazi tra le opzioni. |
| `enterToSwitchValue` | `boolean` | — | Se Invio attiva/disattiva un'opzione. |
| `spaceToSwitchValue` | `boolean` | — | Se Spazio attiva/disattiva un'opzione. |
| `optionsOnLoadKey`, `noOptionsKey` | contenuto di pagina | predefiniti i18n | Testo di caricamento/vuoto. |
| campi `$check` | campi with-check | — | Wrapper di validazione e messaggio. |
| campi `$label` | campi with-label | — | Riga di etichetta. |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

Vedi [MCheckbox](/components/mcheckbox).

## `mRadio`

Costruttore: `mRadio(options)`. `options` e `$field` sono obbligatori.

Gruppo multiplo di radio. Il valore del modello collegato è il valore dell'opzione selezionata.

Accetta gli stessi campi di sorgente di opzioni di `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` predefinito `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, campi `$check` e campi `$label`). `mRadio` non accetta `toModel`/`fromModel` né `maxChecked`.

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

Vedi [MRadio](/components/mradio).

## `select`

Costruttore: `select(options)`. `options` e `$field` sono obbligatori.

Menu a discesa a selezione singola con opzioni statiche, sincrone o asincrone, filtraggio, ordinamento, posizionamento del popup, supporto da tastiera e wrapper opzionali di validazione/etichetta.

Opzioni comuni: `options`, `optionsDependsOn`, `onOptionsChange` (predefinito `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (predefinito `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (predefinito `true`), `filterWhenOptionExceed` (predefinito `8`), `minPopupWidth`, `maxPopupHeight` (predefinito `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (predefinito `true`), `enterToOpenPopup` (predefinito `false`), `spaceToOpenPopup` (predefinito `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), campi `$check` e campi `$label`.

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

Vedi [Select](/components/select).

## `mSelect`

Costruttore: `mSelect(options)`. `options` e `$field` sono obbligatori.

Menu a discesa a selezione multipla. Il valore del modello è un array (o trasformato con `toModel`/`fromModel`). Condivide le opzioni di `select` e aggiunge:

- `compact` — visualizzazione compatta dei valori selezionati.
- `toModel` / `fromModel` — trasforma tra l'array di valori e il valore memorizzato nel modello.
- `selectedLabel` — renderer personalizzato dell'etichetta selezionata.
- `clearable` usa `true` per impostazione predefinita (mentre `select` usa `false`).

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

Vedi [MSelect](/components/mselect).

## Selettori di data e ora

Costruttori: `datetime(options)`, `date(options)`, `time(options)`. `$field` è obbligatorio; `$model` può essere ereditato.

Tutti e tre renderizzano `HxDateTimePicker` (o la composizione with-check / with-label) con un input formattato e un popup calendario/orario. I loro formati di visualizzazione predefiniti dipendono dal tipo:

| Nodo | `displayFormat` predefinito |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

Se `displayFormat`/`availableParts` non coprono una data completa o una sequenza oraria valida, il selettore degrada a `HxFormatInput`. Il formato del valore del modello segue i valori predefiniti di radice datetime/date/time configurati, a meno che non sia impostato `valueFormat`.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `displayFormat` | stringa di formato o funzione | predefinito del tipo | Pattern di visualizzazione Hx (`@d...`), stringa di formato dayjs o funzione che restituisce un ReactNode. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Parti di data/ora disponibili quando `displayFormat` è una stringa di formato o una funzione. |
| `defaultValue` | parti predefinite | — | Usato quando il valore del modello manca e per completare valori parziali. |
| `valueFormat` | `HxDateTimeRelatedFormat` | predefinito configurato | Formato del valore del modello. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Primo giorno della settimana. |
| `weekendDays` | elenco di giorni del weekend | `'default'` | Giorni evidenziati come weekend. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Locale del calendario; `'gregory'` forza il calendario gregoriano. |
| `enterToOpenPopup` | `boolean` | `false` | Se Invio apre il popup. |
| `spaceToOpenPopup` | `boolean` | `true` | Se Spazio apre il popup. |
| `popupPosition` | `'top' \| 'bottom'` | — | Posizionamento del popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Allineamento del popup. |
| `clearable` | `boolean` | `false` | Se il valore può essere cancellato. |
| `placeholder` | `boolean` | `true` | Mostra il testo segnaposto quando è vuoto. |
| `placeholderKey` | contenuto di pagina | `~HxCommon.DtpPlaceholder` | Contenuto del segnaposto. |
| `calendarIcon` | contenuto di pagina | — | Icona calendario personalizzata. |
| `zIndex`, `gapToEdge` | `number` | — | Livello del popup e spazio dal bordo. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | contenuto di pagina | predefiniti i18n | Contenuti dei pulsanti di azione del popup. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Se i cambiamenti di valore vengono sincronizzati subito con il modello o alla conferma. |
| campi `$check` | campi with-check | — | Wrapper di validazione e messaggio. |
| campi `$label` | campi with-label | — | Riga di etichetta. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

Vedi [DateTimePicker](/components/date-time-picker).

## `upload`

Costruttore: `upload(options)`. `upload`, `download` e `$field` sono obbligatori.

Il modello memorizza un array di valori `HxUploadFile`. `read`/`write` trasformano la memorizzazione nel modello; `upload`/`download`/`preview`/`thumbnail` implementano l'IO.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `upload` | funzione | obbligatorio | Carica i file e restituisce le voci di upload-file. |
| `download` | funzione | obbligatorio | Scarica un file memorizzato. |
| `$field` | stringa | obbligatorio | Percorso del modello collegato all'array di file. |
| `color` | `HxUploadColor` | `'primary'` | Schema di colore. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Presentazione come bottone, drag-and-drop o galleria. |
| `maxFileCount` | `number` | — | Numero massimo di file. |
| `maxFileSize` | `number` | — | Dimensione massima del file. |
| `accept` | `string \| string[]` | — | Tipi MIME/estensioni accettati. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Suggerimento di acquisizione nativo. |
| `read` / `write` | funzione | — | Trasforma la memorizzazione nel modello. |
| `preview` / `thumbnail` | funzione | — | Provider di anteprima / miniatura del file. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | contenuto di pagina | predefiniti i18n | Testo del bottone/area di upload. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | campi with-check | — | Validazione; upload supporta `$check` e `$checkMsg` ma **non** `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | campi with-label | — | Riga di etichetta. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

Vedi [Upload](/components/upload).

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```
