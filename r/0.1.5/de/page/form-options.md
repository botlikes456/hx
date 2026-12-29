# Formularoptionen und Picker

Diese Seite behandelt die optionsbasierten Steuerelemente, Datums-/Uhrzeit-Picker und Upload. Wie die Formulareingaben binden sie über `$field` an ein reaktives Modell (mit vererbbarem `$model`), unterstützen die unten genannten with-check- und with-label-Felder und akzeptieren die DOM-Gruppen und `$tooltip`, wo ihre Komponente es erlaubt.

## Gemeinsame Optionsquellen

`mCheckbox`, `mRadio`, `select`, `mSelect` und `optionsLabel` teilen sich ein Optionsmodell.

Eine Option ist `{value, label, selectedLabel?, $visible?, $disabled?}`. `label` und `selectedLabel` akzeptieren Seiteninhalt (Strings, Seitenknoten, React-Knoten).

`options` ist erforderlich und akzeptiert:

- ein statisches Array von Optionen; oder
- eine synchrone/asynchrone Provider-Funktion `(model, context) => options | Promise<options>`.

Der Provider erhält das Modell und den HX-Kontext, sodass er das gebundene Modell lesen kann. Verwende `optionsDependsOn` (einen Pfad oder ein Array von Pfaden), um dynamische Optionen neu zu laden, wenn sich Modellpfade ändern. `onOptionsChange` steuert, was beim Ändern der Optionen passiert: `'none'`, `'clear'` (Standard) oder eine Zuordnungsfunktion `(options) => option | undefined`.

Die Textfelder für Laden/Leer akzeptieren Seiteninhalt und verwenden standardmäßig HX-i18n-Schlüssel: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) und `noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

Konstruktor: `mCheckbox(options)`. `options` und `$field` sind erforderlich.

Checkbox-Gruppe mit mehreren Optionen. Der gebundene Modellwert ist ein Array ausgewählter Werte.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `options` | Optionsquelle | erforderlich | Statisches Array oder Provider-Funktion. |
| `$field` | String | erforderlich | Modellpfad, gebunden an das Array der Auswahl. |
| `optionsDependsOn` | String \| String[] | — | Pfade, die dynamische Optionen neu laden. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | Verhalten beim Ändern der Optionen. |
| `toModel` / `fromModel` | Funktion | — | Zwischen Steuerwert-Array und gespeichertem Modellwert umwandeln. |
| `maxChecked` | `number` | — | Maximale Anzahl auswählbarer Optionen. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Layout-Richtung der Gruppe. |
| `lanes` | `number` | — | Anzahl der Spuren im Layout. |
| `gapX`, `gapY` | `HxGap` | — | Abstände zwischen Optionen. |
| `enterToSwitchValue` | `boolean` | — | Ob Enter eine Option umschaltet. |
| `spaceToSwitchValue` | `boolean` | — | Ob die Leertaste eine Option umschaltet. |
| `optionsOnLoadKey`, `noOptionsKey` | Seiteninhalt | i18n-Standardwerte | Text für Laden/Leer. |
| `$check`-Felder | with-check-Felder | — | Validierungswrapper und Meldung. |
| `$label`-Felder | with-label-Felder | — | Label-Zeile. |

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

Siehe [MCheckbox](/components/mcheckbox).

## `mRadio`

Konstruktor: `mRadio(options)`. `options` und `$field` sind erforderlich.

Radio-Gruppe mit mehreren Optionen. Der gebundene Modellwert ist der Wert der ausgewählten Option.

Sie akzeptiert dieselben Optionsquellen-Felder wie `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` Standard `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, `$check`-Felder und `$label`-Felder). `mRadio` akzeptiert kein `toModel`/`fromModel` und kein `maxChecked`.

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

Siehe [MRadio](/components/mradio).

## `select`

Konstruktor: `select(options)`. `options` und `$field` sind erforderlich.

Einzelauswahl-Dropdown mit statischen, synchronen oder asynchronen Optionen, Filterung, Sortierung, Popup-Positionierung, Tastaturunterstützung und optionalen Validierungs-/Label-Wrappern.

Gemeinsame Optionen: `options`, `optionsDependsOn`, `onOptionsChange` (Standard `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (Standard `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (Standard `true`), `filterWhenOptionExceed` (Standard `8`), `minPopupWidth`, `maxPopupHeight` (Standard `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (Standard `true`), `enterToOpenPopup` (Standard `false`), `spaceToOpenPopup` (Standard `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), `$check`-Felder und `$label`-Felder.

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

Siehe [Select](/components/select).

## `mSelect`

Konstruktor: `mSelect(options)`. `options` und `$field` sind erforderlich.

Mehrfachauswahl-Dropdown. Der Modellwert ist ein Array (oder mit `toModel`/`fromModel` umgewandelt). Es teilt die Optionen von `select` und ergänzt:

- `compact` — kompakte Anzeige der ausgewählten Werte.
- `toModel` / `fromModel` — zwischen dem Wert-Array und dem gespeicherten Modellwert umwandeln.
- `selectedLabel` — benutzerdefinierter Renderer für das ausgewählte Label.
- `clearable` ist standardmäßig `true` (während `select` standardmäßig `false` ist).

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

Siehe [MSelect](/components/mselect).

## Datums- und Uhrzeit-Picker

Konstruktoren: `datetime(options)`, `date(options)`, `time(options)`. `$field` ist erforderlich; `$model` kann geerbt werden.

Alle drei rendern `HxDateTimePicker` (oder die with-check-/with-label-Komposition) mit einem formatierten Eingabefeld und einem Kalender-/Uhrzeit-Popup. Ihre Anzeigeformate haben je nach Art Standardwerte:

| Knoten | Standard-`displayFormat` |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

Wenn `displayFormat`/`availableParts` kein vollständiges Datum oder keine gültige Zeitfolge abdecken, degradiert der Picker zu `HxFormatInput`. Das Modellwertformat folgt den konfigurierten Standardwerten der Wurzel für Datetime/Datum/Uhrzeit, sofern `valueFormat` nicht gesetzt ist.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `displayFormat` | Format-String oder Funktion | Standard der Art | Hx-Anzeigemuster (`@d...`), dayjs-Format-String oder eine Funktion, die ein ReactNode liefert. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | Verfügbare Datums-/Uhrzeitteile, wenn `displayFormat` ein Format-String oder eine Funktion ist. |
| `defaultValue` | Standardteile | — | Wird verwendet, wenn der Modellwert fehlt, und zum Vervollständigen partieller Werte. |
| `valueFormat` | `HxDateTimeRelatedFormat` | konfigurierter Standard | Modellwertformat. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Erster Wochentag. |
| `weekendDays` | Wochenendtage-Liste | `'default'` | Tage, die als Wochenende hervorgehoben werden. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Kalender-Locale; `'gregory'` erzwingt den gregorianischen Kalender. |
| `enterToOpenPopup` | `boolean` | `false` | Ob Enter das Popup öffnet. |
| `spaceToOpenPopup` | `boolean` | `true` | Ob die Leertaste das Popup öffnet. |
| `popupPosition` | `'top' \| 'bottom'` | — | Platzierung des Popups. |
| `popupAlignTo` | `'left' \| 'right'` | — | Ausrichtung des Popups. |
| `clearable` | `boolean` | `false` | Ob der Wert geleert werden kann. |
| `placeholder` | `boolean` | `true` | Platzhaltertext anzeigen, wenn leer. |
| `placeholderKey` | Seiteninhalt | `~HxCommon.DtpPlaceholder` | Platzhalterinhalt. |
| `calendarIcon` | Seiteninhalt | — | Benutzerdefiniertes Kalender-Icon. |
| `zIndex`, `gapToEdge` | `number` | — | Popup-Ebenen und Randabstand. |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | Seiteninhalt | i18n-Standardwerte | Inhalte der Popup-Aktions-Buttons. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Ob Wertänderungen sofort oder bei Bestätigung ins Modell synchronisiert werden. |
| `$check`-Felder | with-check-Felder | — | Validierungswrapper und Meldung. |
| `$label`-Felder | with-label-Felder | — | Label-Zeile. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

Siehe [DateTimePicker](/components/date-time-picker).

## `upload`

Konstruktor: `upload(options)`. `upload`, `download` und `$field` sind erforderlich.

Das Modell speichert ein Array von `HxUploadFile`-Werten. `read`/`write` transformieren die Modellspeicherung; `upload`/`download`/`preview`/`thumbnail` implementieren IO.

| Option | Typ | Standard | Beschreibung |
| --- | --- | --- | --- |
| `upload` | Funktion | erforderlich | Dateien hochladen und Upload-Dateieinträge zurückgeben. |
| `download` | Funktion | erforderlich | Eine gespeicherte Datei herunterladen. |
| `$field` | String | erforderlich | Modellpfad, gebunden an das Datei-Array. |
| `color` | `HxUploadColor` | `'primary'` | Farbschema. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | Button-, Drag-and-Drop- oder Galerie-Darstellung. |
| `maxFileCount` | `number` | — | Maximale Dateianzahl. |
| `maxFileSize` | `number` | — | Maximale Dateigröße. |
| `accept` | `string \| string[]` | — | Akzeptierte MIME-Typen/Erweiterungen. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | Nativer Capture-Hinweis. |
| `read` / `write` | Funktion | — | Modellspeicherung transformieren. |
| `preview` / `thumbnail` | Funktion | — | Vorschau-/Thumbnail-Provider für Dateien. |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | Seiteninhalt | i18n-Standardwerte | Upload-Button-/Bereichstext. |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | with-check-Felder | — | Validierung; upload unterstützt `$check` und `$checkMsg`, aber **nicht** `$checkBox`. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label-Felder | — | Label-Zeile. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

Siehe [Upload](/components/upload).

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
