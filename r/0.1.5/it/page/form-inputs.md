# Input di form

I nodi di controllo di form si collegano direttamente a un modello reattivo: `$field` è obbligatorio e indica il percorso da leggere/scrivere, mentre `$model` può essere omesso quando è ereditato da un contenitore antenato (`flex`, `grid`, `box`, `panel`, `tabs` o `basic`). Tutti supportano `$visible`, `$disabled`, `$change`, i campi with-label e i campi with-check descritti in [Concetti](/page/concepts), salvo diversa indicazione.

## `input`

Costruttori: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` lascia `type` a `HxInput`; `input.text` scrive `text`; `input.pwd` scrive `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)` e `input.datetime(pattern, options)` sono le factory di format-input descritte di seguito; sono disponibili anche sullo stesso oggetto namespace `input`.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Modello reattivo; può essere ereditato. |
| `$field` | stringa | obbligatorio | Percorso del campo da collegare. |
| `placeholder` | contenuto di pagina | — | Segnaposto mostrato quando è vuoto; le stringhe mantengono la semantica i18n `~key`. |
| `prefix`, `suffix` | array di contenuto di pagina | — | Contenuto mostrato prima/dopo l'input all'interno del wrapper HxInputBox. |
| `selectAll` | `boolean` | `true` | Seleziona tutto il testo al focus. |
| `emitChangeOnBlur` | `boolean` | `false` | Aggiorna il modello solo su blur o Invio; altrimenti applica `emitChangeDelay`. |
| `emitChangeDelay` | `number` | `150` | Ritardo di debounce in millisecondi prima del commit; i valori negativi vengono limitati a `0`. |
| `toModel` | `(value, context) => any` | — | Converte il valore visualizzato nel valore memorizzato nel modello. |
| `fromModel` | `(value, context) => string` | — | Converte il valore del modello nel valore visualizzato. |
| `$box` | oggetto di gruppi DOM | — | `$attrs` / `$style` / `$events` del div wrapper di HxInputBox. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | campi with-check | — | Wrapper with-check e messaggio di validazione. |
| `$label`, `$labelTooltip`, `$labelBox` | campi with-label | — | Riga di etichetta sopra l'input. |

Il render sceglie automaticamente il componente HX corretto: `HxInput` semplice, `HxWithCheckInput` o la composizione corrispondente `HxWithLabel` / `HxWithLabel(HxWithCheckInput)`.

### Etichette embedded in prefisso e suffisso

Per le decorazioni embedded, avvolgi il contenuto in `label(...)` e passa gli hook di stile opt-in tramite `$attrs`:

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — ogni `HxLabel` embedded dentro un prefisso/suffisso.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — solo le etichette di testo di quel lato (mai le etichette con icona). Le etichette di testo adiacenti sullo stesso lato eliminano automaticamente il padding duplicato.
- `data-hx-label-svg-icon` — etichette embedded solo icona; combinalo solo con `data-hx-label-input-embed`.
- Se un attributo richiede un valore, usa la forma a oggetto con `emptyValued` per i flag.

Gli stessi attributi funzionano sui nodi `input` e format-input perché tutti renderizzano tramite `HxInputBox`. Vedi [Componente Input](/components/input) e [Format Input](/components/format-input).

## Input formattati

Costruttori:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

Il pattern è il primo argomento; `$field` è obbligatorio in `options`. Accettano le stesse opzioni comuni di `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, campi `$check`, campi `$label`) e aggiungono:

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `pattern` | stringa di pattern o pattern analizzato | obbligatorio | Pattern `@n...`, `@i...` o `@d...`. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Formato del valore del modello per i pattern datetime; valido solo per i pattern datetime. |
| `defaultValue` | default temporale | — | Parti predefinite del pattern datetime; valido solo per i pattern datetime. |
| `charPlaceholderOnEmpty` | `boolean` | — | Mostra segnaposto con underscore quando un input con pattern datetime è vuoto; valido solo per i pattern datetime. |

La validazione controlla anche le opzioni specifiche dei pattern: `valueFormat`, `defaultValue` e `charPlaceholderOnEmpty` vengono rifiutati sui pattern numerici e interi. Il nodo renderizza `HxFormatInput` o le composizioni with-check / with-label secondo necessità.

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

Per la sintassi dei pattern, vedi la documentazione di [Format Input](/components/format-input).

## `textarea`

Costruttore: `textarea(options)`. `$field` è obbligatorio; `$model` può essere ereditato.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Righe visibili iniziali. |
| `autoRows` | `boolean \| number` | — | Comportamento di auto-espansione; un numero imposta un limite di righe. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | Comportamento di ridimensionamento CSS. |
| `charLimit` | `number` | — | Numero massimo di caratteri. |
| `placeholder` | contenuto di pagina | — | Testo segnaposto. |
| `selectAll` | `boolean` | `true` | Seleziona tutto il testo al focus. |
| `emitChangeOnBlur` | `boolean` | `false` | Esegue il commit solo su blur/Invio. |
| `emitChangeDelay` | `number` | `150` | Ritardo di debounce in millisecondi. |
| `$box` | oggetto di gruppi DOM | — | Gruppi DOM del div wrapper; con la validazione, `$checkBox` viene unito ad esso. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | campi with-check | — | Wrapper di validazione e messaggio. |
| `$label`, `$labelTooltip`, `$labelBox` | campi with-label | — | Riga di etichetta. |

Renderizza `HxTextarea`, `HxWithCheckTextarea` o la composizione with-label. Vedi [Textarea](/components/textarea).

## `checkbox`

Costruttore: `checkbox(text?, options?)` o `checkbox(options)`. `$field` è obbligatorio; `$model` può essere ereditato.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `text` | contenuto di pagina | — | Testo dell'etichetta, nodo di pagina o nodo React; primo argomento opzionale del costruttore. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Coppia di valori selezionato/non selezionato. Un terzo elemento è un predicato che decide se un valore del modello è selezionato. |
| `enterToSwitchValue` | `boolean` | `false` | Se Invio attiva/disattiva il valore. |
| `spaceToSwitchValue` | `boolean` | `true` | Se Spazio attiva/disattiva il valore. |
| campi `$check` | campi with-check | — | Wrapper di validazione e messaggio. |
| campi `$label` | campi with-label | — | Riga di etichetta. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Renderizza `HxCheckbox` o `HxWithCheckCheckbox` con wrap with-label opzionale. Vedi [Checkbox](/components/checkbox).

## `radio`

Costruttore: `radio(text?, options?)` o `radio(options)`. `$field` è obbligatorio; `$model` può essere ereditato.

| Opzione | Tipo | Predefinito | Descrizione |
| --- | --- | --- | --- |
| `text` | contenuto di pagina | — | Testo dell'etichetta, nodo di pagina o nodo React; primo argomento opzionale del costruttore. |
| `values` | `HxRadioValuePair` | `[true, false]` | Coppia di valori selezionato/non selezionato, facoltativamente con un predicato. |
| `allowUnchecked` | `boolean` | `false` | Consente di deselezionare un radio già selezionato. |
| `enterToSwitchValue` | `boolean` | `false` | Se Invio seleziona il radio. |
| `spaceToSwitchValue` | `boolean` | `true` | Se Spazio seleziona il radio. |
| campi `$check` | campi with-check | — | Wrapper di validazione e messaggio. |
| campi `$label` | campi with-label | — | Riga di etichetta. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Renderizza `HxRadio` o `HxWithCheckRadio` con wrap with-label opzionale. Vedi [Radio](/components/radio).

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```
