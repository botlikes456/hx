# Formulareingaben

Formularsteuerknoten binden direkt an ein reaktives Modell: `$field` ist erforderlich und benennt den Pfad zum Lesen/Schreiben, während `$model` weggelassen werden kann, wenn es von einem übergeordneten Container (`flex`, `grid`, `box`, `panel`, `tabs` oder `basic`) geerbt wird. Alle unterstützen `$visible`, `$disabled`, `$change`, die with-label-Felder und die with-check-Felder, die in [Konzepte](/page/concepts) beschrieben sind, sofern nicht anders angegeben.

## `input`

Konstruktoren: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` überlässt `type` an `HxInput`; `input.text` schreibt `text`; `input.pwd` schreibt `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)` und `input.datetime(pattern, options)` sind Format-Input-Fabriken, die unten beschrieben sind; sie sind auch auf demselben `input`-Namespace-Objekt verfügbar.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Reaktives Modell; kann geerbt werden. |
| `$field` | String | erforderlich | Feldpfad zum Binden. |
| `placeholder` | Seiteninhalt | — | Platzhalter, der angezeigt wird, solange das Feld leer ist; Strings behalten `~key`-i18n-Semantik. |
| `prefix`, `suffix` | Seiteninhalt-Arrays | — | Inhalt, der vor/nach dem Eingabefeld innerhalb des HxInputBox-Wrappers angezeigt wird. |
| `selectAll` | `boolean` | `true` | Bei Fokus den gesamten Text auswählen. |
| `emitChangeOnBlur` | `boolean` | `false` | Das Modell nur bei Blur oder Enter aktualisieren; andernfalls `emitChangeDelay` anwenden. |
| `emitChangeDelay` | `number` | `150` | Entprellungsverzögerung in Millisekunden vor dem Commit; negative Werte werden auf `0` begrenzt. |
| `toModel` | `(value, context) => any` | — | Den Anzeigewert in den gespeicherten Modellwert umwandeln. |
| `fromModel` | `(value, context) => string` | — | Den Modellwert in den Anzeigewert umwandeln. |
| `$box` | DOM-Gruppen-Objekt | — | `$attrs` / `$style` / `$events` des HxInputBox-Wrapper-Divs. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check-Felder | — | With-check-Wrapper und Validierungsmeldung. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label-Felder | — | Label-Zeile über dem Eingabefeld. |

Beim Rendern wird die richtige HX-Komponente automatisch gewählt: einfaches `HxInput`, `HxWithCheckInput` oder die entsprechende `HxWithLabel`-/`HxWithLabel(HxWithCheckInput)`-Komposition.

### Eingebettete Präfix- und Suffix-Labels

Für eingebettete Verzierungen umhülle den Inhalt in `label(...)` und übergib die optionalen Styling-Hooks über `$attrs`:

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

- `data-hx-label-input-embed` — jedes eingebettete `HxLabel` innerhalb eines Präfixes/Suffixes.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — nur Text-Labels dieser Seite (niemals Icon-Labels). Benachbarte Text-Labels auf derselben Seite entfernen dupliziertes Padding automatisch.
- `data-hx-label-svg-icon` — reine Icon-eingebettete Labels; nur mit `data-hx-label-input-embed` kombinieren.
- Wenn ein Attribut einen Wert braucht, verwende die Objektform mit `emptyValued` für die Flags.

Dieselben Attribute funktionieren bei `input`- und Format-Input-Knoten, weil alle über `HxInputBox` rendern. Siehe [Input-Komponente](/components/input) und [Format Input](/components/format-input).

## Formatierte Eingaben

Konstruktoren:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

Das Muster ist das erste Argument; `$field` ist in `options` erforderlich. Sie akzeptieren dieselben gemeinsamen Eingabeoptionen wie `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, `$check`-Felder, `$label`-Felder) und außerdem:

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `pattern` | Muster-String oder geparstes Muster | erforderlich | `@n...`, `@i...`- oder `@d...`-Muster. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Modellwertformat für Datetime-Muster; nur bei Datetime-Mustern gültig. |
| `defaultValue` | temporaler Standardwert | — | Standardteile für Datetime-Muster; nur bei Datetime-Mustern gültig. |
| `charPlaceholderOnEmpty` | `boolean` | — | Unterstrich-Platzhalter anzeigen, solange ein Datetime-Muster-Eingabefeld leer ist; nur bei Datetime-Mustern gültig. |

Die Validierung prüft außerdem musterspezifische Optionen: `valueFormat`, `defaultValue` und `charPlaceholderOnEmpty` werden bei Zahlen- und Ganzzahlmustern abgelehnt. Der Knoten rendert `HxFormatInput` oder die with-check-/with-label-Kompositionen nach Bedarf.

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

Für die Mustersyntax siehe die Dokumentation zu [Format Input](/components/format-input).

## `textarea`

Konstruktor: `textarea(options)`. `$field` ist erforderlich; `$model` kann geerbt werden.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Anfängliche sichtbare Zeilen. |
| `autoRows` | `boolean \| number` | — | Automatisches Wachstum; eine Zahl setzt eine Zeilenobergrenze. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | CSS-Resize-Verhalten. |
| `charLimit` | `number` | — | Maximale Zeichenanzahl. |
| `placeholder` | Seiteninhalt | — | Platzhaltertext. |
| `selectAll` | `boolean` | `true` | Bei Fokus den gesamten Text auswählen. |
| `emitChangeOnBlur` | `boolean` | `false` | Nur bei Blur/Enter committen. |
| `emitChangeDelay` | `number` | `150` | Entprellungsverzögerung in Millisekunden. |
| `$box` | DOM-Gruppen-Objekt | — | DOM-Gruppen des Wrapper-Divs; bei Validierung wird `$checkBox` hineingemischt. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check-Felder | — | Validierungswrapper und Meldung. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label-Felder | — | Label-Zeile. |

Rendert `HxTextarea`, `HxWithCheckTextarea` oder die with-label-Komposition. Siehe [Textarea](/components/textarea).

## `checkbox`

Konstruktor: `checkbox(text?, options?)` oder `checkbox(options)`. `$field` ist erforderlich; `$model` kann geerbt werden.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `text` | Seiteninhalt | — | Label-Text, Seitenknoten oder React-Knoten; optionales erstes Konstruktorargument. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Wertpaar für geprüft/ungeprüft. Ein drittes Element ist ein Prädikat, das entscheidet, ob ein Modellwert als geprüft gilt. |
| `enterToSwitchValue` | `boolean` | `false` | Ob Enter den Wert umschaltet. |
| `spaceToSwitchValue` | `boolean` | `true` | Ob Leertaste den Wert umschaltet. |
| `$check`-Felder | with-check-Felder | — | Validierungswrapper und Meldung. |
| `$label`-Felder | with-label-Felder | — | Label-Zeile. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Rendert `HxCheckbox` oder `HxWithCheckCheckbox` mit optionaler with-label-Umhüllung. Siehe [Checkbox](/components/checkbox).

## `radio`

Konstruktor: `radio(text?, options?)` oder `radio(options)`. `$field` ist erforderlich; `$model` kann geerbt werden.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `text` | Seiteninhalt | — | Label-Text, Seitenknoten oder React-Knoten; optionales erstes Konstruktorargument. |
| `values` | `HxRadioValuePair` | `[true, false]` | Wertpaar für ausgewählt/nicht ausgewählt, optional mit Prädikat. |
| `allowUnchecked` | `boolean` | `false` | Das Aufheben der Auswahl eines bereits ausgewählten Radios erlauben. |
| `enterToSwitchValue` | `boolean` | `false` | Ob Enter das Radio auswählt. |
| `spaceToSwitchValue` | `boolean` | `true` | Ob Leertaste das Radio auswählt. |
| `$check`-Felder | with-check-Felder | — | Validierungswrapper und Meldung. |
| `$label`-Felder | with-label-Felder | — | Label-Zeile. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Rendert `HxRadio` oder `HxWithCheckRadio` mit optionaler with-label-Umhüllung. Siehe [Radio](/components/radio).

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
