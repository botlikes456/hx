# Aktionen und Struktur

Diese Seite dokumentiert die Aktionssteuerelemente und die strukturellen Knoten, die Daten organisieren: Buttons, Dropdown-Menüs, Button-Leisten, Tabs, Tabellen und Pagination.

## `button`

Konstruktor: `button(text, options?)`. `text` ist erforderlich und kann ein String, ein Seitenknoten oder ein React-Knoten sein.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Farbschema. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Visueller Stil. |
| `uppercase` | `boolean` | `true` | Text in Großbuchstaben umwandeln. Wird ignoriert, wenn `$field` angegeben ist, es sei denn `valueUseI18N` ist gesetzt. |
| `valueUseI18N` | `boolean` | `false` | Den modellgebundenen Text übersetzen, wenn `$field` gesetzt ist. |
| `$model`, `$field` | Modellbindung | — | Wenn `$field` gesetzt ist, wird der Button-Text aus dem Modellfeld gelesen und `text` ignoriert. |

Buttons unterstützen `$visible`, `$disabled`, `$change`, die gemeinsamen Größen-/Abstands-/Rahmen-/Zell-Props, DOM-Gruppen und `$tooltip`. Klicks gehören in `$events.onClick`; der Handler erhält `(event, model, context)` und ist durch den Schutz vor wiederholten Events der Komponente (AEMT) gesichert.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

Siehe [Button](/components/button).

## `actions`

Konstruktor: `actions({tailing, leading?, ...options})`. `tailing` ist erforderlich.

Ein Dropdown-Aktionsmenü mit konfigurierbarem Trigger und gruppierten Aktions-Buttons in einem Popup.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `tailing` | Seiteninhalt / Aktionsgruppen | erforderlich | Popup-Aktionen: Button(s), eine Gruppe oder verschachtelte Gruppen; verschachtelte Arrays bilden durch Trennzeichen getrennte Gruppen. |
| `leading` | Seiteninhalt / Aktionsgruppen | Nur-Icon-Menü-Trigger | Trigger-Inhalt: String, Seitenknoten/React-Knoten (`HxLabel`/`HxButton`) oder Aktionsgruppe(n). |
| `color` | `HxColor` | `'primary'` | Farbschema des Triggers. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Trigger-Variante; `link` wird nicht unterstützt. |
| `popupPosition` | `'top' \| 'bottom'` | — | Platzierung des Popups. |
| `popupAlignTo` | `'left' \| 'right'` | — | Ausrichtung des Popups relativ zum Trigger. |
| `zIndex`, `gapToEdge` | `number` | — | Popup-Ebene und Abstand zum Viewport-Rand. |
| `justifyContent`, `alignItems`, `alignContent` | Flex-Ausrichtungswerte | — | Ausrichtung des Flex-Containers der Aktionen. |
| `gapX`, `gapY` | `HxGap` | — | Abstände des Flex-Containers der Aktionen. |

`actions` unterstützt `$visible`, `$change`, `$disabled`, `$model`-Weitergabe, die gemeinsamen Größen-/Abstands-/Rahmen-/Zell-Props, DOM-Gruppen und `$tooltip`. Es hat kein `$field`.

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

Siehe [Actions](/components/actions).

## `buttonBar`

Konstruktoren: `buttonBar(options?)` und `buttonBar.compact(options?)`.

Eine flexible Button-Leiste mit führenden und nachgestellten Gruppen und automatischer Ausrichtung. `leading` und `tailing` akzeptieren Seiteninhalt oder Arrays aus Seiteninhalt.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `leading`, `tailing` | Seiteninhalt oder Array | — | Führende und nachgestellte Button-Gruppen. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Layout-Richtung der Leiste. |
| `wrap` | `boolean` | `true` | Button-Gruppen auf mehrere Zeilen umbrechen. |
| `alignItems`, `alignContent` | Flex-Ausrichtungswerte | — | Querachsenausrichtung des Leisteninhalts. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Abstände zwischen Buttons. |
| `compact` | `boolean` | — | Wird von `buttonBar.compact` gesetzt; rendert `HxCompactButtonBar` ohne internes Padding. |

Die Ausrichtung erfolgt automatisch: `space-between`, wenn beide Gruppen vorhanden sind, `start` nur für `leading` und `end` nur für `tailing`. Die Leiste akzeptiert `$visible`, `$change`, gemeinsame Layout-Props, DOM-Gruppen und `$tooltip`; sie hat kein `$disabled` und kein `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

Siehe [ButtonBar](/components/button-bar).

## `tabs`

Konstruktor: `tabs({content, ...options})`. `content` ist ein nicht leeres Array von Tab-Deskriptoren.

Jeder Tab-Deskriptor ist `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` und `body` akzeptieren Seiteninhalt, sodass Seitenknoten in Tabs verschachtelt werden können. Das tab-spezifische `$visible`/`$disabled` akzeptiert Boolean-, Funktions- und Monitor-Formen. Der Tabs-Knoten gibt sein Modell an den Tab-Inhalt weiter.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | erforderlich | Nicht leeres Array von `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Container für den Tab-Body. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | Tab-Padding-Tokens | — | Padding im Tab-Inhaltsbereich. |
| `restoreScroll` | `boolean` | `true` | Scroll-Position beim Tab-Wechsel wiederherstellen. |

`tabs` akzeptiert außerdem die gemeinsamen Rahmen-, Größen-/Abstands- und Zellplatzierungs-Props, `$visible`, `$change`, `$model`, DOM-Gruppen und `$tooltip`; es hat kein `$disabled` und kein `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

Der Standardwert `contentContainerType: 'grid'` hüllt jeden Tab-Body in ein 12-Spalten-Grid, sodass ein voll breiter Body-Grid `gridColumnSpan: 12` benötigt (oder setze `contentContainerType: 'block'`).

Siehe [Tabs](/components/tabs).

## `table`

Konstruktor: `table({headers, columns, $field, ...options})`. `headers`, `columns` und `$field` sind erforderlich; `$model` kann geerbt werden.

Der Modellwert bei `$field` ist das Zeilen-Array. Seitenknoten im Zellinhalt erhalten jede Zeile als ihr `$model`, sodass Zellen Zeilenfelder mit `$field` relativ zur Zeile binden. Kopfzeilen, Zellen, Optionen und i18n-Schlüssel akzeptieren Seiteninhalt.

- `headers` — Array von Kopfzellen; `title` akzeptiert Seiteninhalt sowie die HxTable-Kopfoptionen (`width`, ...).
- `columns` — Array von Spalteneinträgen `{content}` oder eine Funktion `(tableModel, rows, row, rowIndex) => column entries`. Spalten können reguläre Zellen, verschachtelte Zellen oder Gruppen-Vollzeilen-Zellen sein.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `headers` | Kopfzellen | erforderlich | Definitionen der Kopfzeile. |
| `columns` | Spalteneinträge oder Funktion | erforderlich | Zell-Renderer; Seiteninhalt erhält jede Zeile als `$model`. |
| `$field` | String | erforderlich | Modellpfad des Zeilen-Arrays. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Sichtbarkeit der Gitterlinien. |
| `stripeRow` | `boolean` | `true` | Abwechselnder Zeilenhintergrund. |
| `scrollHeight` | `number` | — | Höhe des Scroll-Containers. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Führende/nachgestellte Spalten fixieren. |
| `rowIndex` | `boolean` | `false` | Zeilenindex-Spalte anzeigen. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Größe der Zeilenindex-Spalte. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | Optionen für verschachtelte Zeilen | `32`, `false`, `true` | Layout und Hover-Verhalten verschachtelter Zeilen. |
| `pagination` | Tabellen-Pagination-Konfiguration | — | Verschachtelte `HxPagination`-Konfiguration mit Seiteninhalt-Schlüsseln und eigenem `$field`/`$model`. |
| `buttons` | Tabellen-Button-Konfiguration | — | Fußzeilen-Buttons (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Entfernungswarteschlange über Seiten hinweg behalten. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Layout der Fußzeilen-Buttons. |
| `sortColumns` | Sortierspalten-Einträge | — | Aktiviert Sortierung; Einträge haben `key`, Seiteninhalt `text` und `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | Filterspalten-Einträge | — | Aktiviert Filterung; Einträge haben `key`, Seiteninhalt `text`, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) und Seiten-`options`. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Auslösemodus der Fuzzy-Suche. |
| `onCriteriaChanged` | Funktion | — | Serverseitiger Abruf, wenn sich Sortier-/Filter-/Fuzzy-/Pagination-Kriterien ändern. |
| `renderPrepare` | Funktion | — | Clientseitige Zeilenvorbereitung für Sortierung, Filterung, Fuzzy-Suche und Pagination. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Formular-Rendering / Kopfzeilen-Auslassungsmodi. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Popup-Ebeneneinstellungen für Sortier-/Filter-Panels. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | Seiteninhalt | i18n-Standardwerte | Alle Tabellen-Textschlüssel akzeptieren Seiteninhalt; Standardwerte sind `~HxCommon.Table*`-/`~HxCommon.*Button`-Schlüssel. |
| `$check`-Felder | with-check-Felder | — | Validierungswrapper; zusammengesetzt über `HxWithCheckWithSupplyOn`, da kein vorgefertigter Tabellenwrapper existiert. |
| `$label`-Felder | with-label-Felder | — | Label-Zeile. |

Clientseitiges Rendering kombiniert `renderPrepare` mit dem verschachtelten `pagination`-Objekt; serverseitiges Rendering tauscht Zeilen über `onCriteriaChanged` aus. Die Tabelle hat kein `$disabled`. Siehe [Table](/components/table) für die vollständigen Kriterienformen und den Vorbereitungsvertrag.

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

Konstruktor: `pagination({$model?, $field?, ...options})`. `$model` ist erforderlich, sofern es nicht geerbt wird; `$field` ist optional.

Das Modell (oder das Unterobjekt bei `$field`) hält die Felder von `HxPaginationData`: `pageNumber`, `pageSize`, `totalPages` und `totalItems`.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Werte, die im Seitenmodus-Select angeboten werden. |
| `showPageSize` | `boolean` | `false` | Seitenmodus-Auswahl anzeigen. |
| `read` / `write` | Funktion | — | Speicherung der Pagination anpassen. |
| `onPageNumberChange` | Async-Callback | — | Callback bei Seitenzahl-Änderung; kann ablehnen, um zurückzurollen. |
| `onPageSizeChange` | Async-Callback | — | Callback bei Seitenmodus-Änderung; kann ablehnen, um zurückzurollen. |
| `onPageChanged` | Async-Callback | — | Kombinierter Callback bei Seitenänderung. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Position der Ladeanzeige. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | Seiteninhalt | i18n-Standardwerte | Textschlüssel für Gesamt/Seite. |
| `alignContent` | Flex-align-content-Wert | — | Layout des Pagination-Inhalts. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Abstände zwischen Pagination-Steuerelementen. |

Der Pagination-Knoten unterstützt `$visible`, `$change`, `$model`/`$field`, gemeinsame Flex-/Layout-Props, DOM-Gruppen und `$tooltip`. Er unterstützt kein `$disabled`. Siehe [Pagination](/components/pagination).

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
