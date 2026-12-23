# Select

## Grundlegende Verwendung

Dropdown-Auswahl mit optionalem Filtern, Sortieren und Leeren. Verwendet intern `HxPopup` für die Positionierung.

`HxWithCheckSelect` ergänzt die Validierung (siehe [WithCheck](/components/with-check)).

Lange ausgewählte Beschriftungen werden einzeilig mit Auslassungspunkten abgeschnitten.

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pfad des Modellfelds |
| `options` | `HxSelectOptions<T>` | — | Optionsquelle ([siehe Allgemeine Konzepte](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Optionen neu laden, wenn sich der/die angegebenen Pfad(e) ändern |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Was mit dem aktuellen Wert geschieht, wenn sich die Optionen ändern |
| `clearable` | `boolean` | — | Zeigt eine Leeren-/X-Schaltfläche zum Zurücksetzen des Werts; aktiviert auch Entf (und Rücktaste auf dem Mac) |
| `filter` | `boolean \| undefined` | — | Filtereingabe anzeigen. Wenn weggelassen, erscheint sie, sobald die Optionsanzahl `filterWhenOptionExceed` erreicht; `false` deaktiviert sie |
| `sort` | `boolean` | — | Optionen alphabetisch nach Beschriftung sortieren |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | Beschriftung des geschlossenen Steuerelements aus der ausgewählten Option rendern (das `selectedLabel`-Feld einer Option hat weiterhin Vorrang) |
| `placeholder` | `boolean` | `true` | Ob der Platzhaltertext angezeigt wird, wenn nichts ausgewählt ist |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | Platzhaltertext oder i18n-Schlüssel |
| `downIcon` | `ReactNode` | — | Benutzerdefiniertes Dropdown-Symbol |
| `showSelectedOnPopupOpen` | `boolean` | `true` | Beim Öffnen zur aktuellen Auswahl scrollen / sie hervorheben |
| `filterWhenOptionExceed` | `number` | `8` | Filter automatisch aktivieren, wenn die Optionsanzahl **>=** diesem Wert ist (die Konfiguration begrenzt auf mindestens 8) |
| `minPopupWidth` | `number` | — | Mindestbreite des Popups (px) |
| `maxPopupHeight` | `number` | `258` | Maximale Höhe des Popups (px); die Konfiguration begrenzt auf mindestens 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | Popup mindestens so breit wie der Trigger |
| `enterToOpenPopup` | `boolean` | `false` | Enter öffnet das Popup, wenn es geschlossen ist |
| `spaceToOpenPopup` | `boolean` | `true` | Leertaste öffnet das Popup, wenn es geschlossen ist |
| `popupPosition` | `'top' \| 'bottom'` | — | Das Popup unter/über dem Trigger erzwingen, statt automatisch zu erkennen |
| `popupAlignTo` | `'left' \| 'right'` | — | Horizontale Ausrichtung am Trigger erzwingen; logisch, daher spiegelt es sich in RTL |
| `zIndex` | `number` | — | Popup-z-index |
| `gapToEdge` | `number` | — | Mindestabstand zwischen Popup und **Viewport**-Rand (px) |

## Popup-Props (HxSelectPopup)

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | Beschriftung während asynchrone Optionen laden |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | Beschriftung, wenn keine Optionen passen |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | Platzhalter der Filtereingabe |

Das Filtern ist ein Groß-/Kleinschreibungs-unabhängiger Teilstring-Abgleich der Beschriftungen und wird clientseitig über die geladenen Optionen durchgeführt; Eingaben im Filter fragen die Optionsquelle nicht erneut ab. Der Filtertext bleibt bei einem Optionswechsel erhalten: Wenn neue Optionen eintreffen, bleibt der Text und wird erneut auf sie angewendet. Wird bei einem späteren Laden die Optionsanzahl kleiner als `filterWhenOptionExceed`, wird die Filtereingabe ausgeblendet und ihr Text geleert, sodass zuvor verborgene Optionen wiederhergestellt werden.

## Tastaturnavigation

- **Pfeil oben / unten** — Bei geschlossenem Popup öffnet es; bei geöffnetem Popup bewegt es die Hervorhebung (DOM-Attributmanipulation vermeidet Neu-Renderings bei großen Listen). Deaktivierte Optionen werden übersprungen
- **Enter** — Wählt die hervorgehobene Option aus; bei geschlossenem Popup öffnet es nur dann, wenn `enterToOpenPopup` gesetzt ist
- **Leertaste** — Bei geschlossenem Popup öffnet es, wenn `spaceToOpenPopup` gesetzt ist; bei geöffnetem Popup wählt es aus
- **Escape** — Popup schließen
- **Entf** / **Rücktaste (Mac)** — Wert leeren, wenn `clearable`
- **Tab** — Es gibt keinen Fokus-Trap: Am Trigger bewegt Tab den Fokus in die Filtereingabe; im Filter kehrt Shift+Tab zum Trigger zurück und Tab bewegt zum nächsten tabbfähigen Knoten

## Internes Event-System

Die Select-Komponente verwendet `EventEmitter` für die Kommunikation zwischen Trigger und Popup:
- `EvtHxSelect_OptionSelect` — Option angeklickt/ausgewählt
- `EvtHxSelect_HoverPreviousOption` — Pfeil oben
- `EvtHxSelect_HoverNextOption` — Pfeil unten
- `EvtHxSelect_SelectHoverOption` — Enter auf hervorgehobener Option
- `EvtHxSelect_ClosePopup` — Escape oder Klick außerhalb
- `EvtHxSelect_GetSelect` — Trigger fragt nach dem Select-DOM-Knoten
- `EvtHxSelect_GetFilterInput` — Trigger fragt nach dem DOM-Knoten der Filtereingabe

## Native DOM-Events

Die Trigger-Eingabe und das Popup leiten alle Standard-DOM-Events weiter, in der Praxis braucht man sie jedoch selten — die Auswahl wird über die `$model`/`$field`-Bindung verwaltet und die Tastaturnavigation intern behandelt. Verwende `onFocus`/`onBlur`, wenn du den Fokusstatus verfolgen musst.

## Globale Konfiguration

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## Asynchrone Optionen

## Mit Validierung

Die Validierung läuft bei Änderungen. Wähle ein Land und leere es dann über die Schaltfläche ×.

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
