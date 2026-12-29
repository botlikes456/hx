# MSelect

## Grundlegende Verwendung

Mehrfachauswahl-Dropdown auf Basis des einzelnen [Select](/components/select) — dasselbe Popup, Filter- und Tastaturverhalten, mit Mehrfachauswahl-Semantik: Der Modellwert ist ein Array ausgewählter Optionswerte, Auswahlen werden im Popup umgeschaltet, und ausgewählte Optionen rendern als entfernbare Badges im Eingabefeld.

`HxWithCheckMSelect` ergänzt Validierung (siehe [WithCheck](/components/with-check)).

Der Modellwert kann über `toModel`/`fromModel`-Konverter jede Form haben; ohne sie hält das Feld das einfache Auswahl-Array. Eine leere Auswahl schreibt `(void 0)` ins Modell.

Im kompakten Modus rendern ausgewählte Optionen auf einer einzigen Zeile; überlaufende Optionen kollabieren zu einem `+N`-Badge. Im Standardmodus (nicht kompakt) rendert jede ausgewählte Option als Badge mit Entfernen-Button.

Delete (oder Backspace auf dem Mac) auf dem **Select-Eingabefeld** leert **alle** Auswahlen über `clearValue()` — dieser Pfad erfordert `clearable`. Auf einem einzelnen **Badge** entfernt es diese eine Auswahl — der Badge-Entfernen-Button und Delete / Backspace auf Badge-Ebene erfordern nur, dass die Komponente nicht `$disabled` ist, unabhängig von `clearable`. Ausgewählte Optionen sind im Popup mit einem Häkchen-Icon markiert, und im kompakten Modus sortieren sie außerdem nach oben (die Optionssortierung, wenn aktiviert, gilt weiterhin innerhalb jeder Gruppe).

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

Wie die [Select-Props](/components/select#props), plus:

`clearable` ist standardmäßig `true` für `HxMSelect` (der einzelne Select hat keinen Standard); konfiguriere es global mit `configHxMSelect({ clearable: false })`.

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | Das Array der ausgewählten Anzeige in den Modellwert umwandeln |
| `fromModel` | `(value, context) => Array<any>` | — | Den Modellwert in das Array der ausgewählten Anzeige umwandeln |
| `compact` | `boolean` | `false` | Einzeiliges Rendering mit zu einem `+N`-Badge kollabiertem Überlauf; ausgewählte Optionen sortieren im Popup nach oben |

Ebenfalls unterstützt (gleiche Bedeutung wie bei `HxSelect`): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (Standard `'clear'`), `enterToOpenPopup` (Standard `false`), `spaceToOpenPopup` (Standard `true`), `sameWidthAtMinimum` (Standard `true`).

Es gibt keine `maxChecked`-Prop bei `HxMSelect`; nur `HxMCheckbox` begrenzt die Auswahlanzahl. Das Popup bleibt beim Umschalten von Optionen offen, und Optionen vergleichen mit lockerem `==`.

## Popup-Props (HxMSelectPopup)

Wie die [Select-Popup-Props](/components/select#popup-props-hxselectpopup), mit denselben i18n-Schlüssel-Standardwerten wie beim einzelnen Select.

## Tastaturnavigation

Wie die [Select-Tastaturnavigation](/components/select#keyboard-navigation), mit zwei Unterschieden: Delete / Backspace im Eingabefeld leert **alle** Auswahlen (Delete / Backspace auf Badge-Ebene entfernt nur dieses Badge), und Tab am Trigger fokussiert das Filter-Eingabefeld nur im kompakten Modus oder wenn nichts ausgewählt ist — mit gerenderten Badges nehmen die Badges an der Standard-Tab-Reihenfolge teil.

## Internes Event-System

Spiegelt den `EventEmitter` des Select unter den Namen `EvtHxMSelect_*`:
- `EvtHxMSelect_OptionSelectedChange` — Option geklickt/umgeschaltet (Eingabefeld aktualisiert das Modell)
- `EvtHxMSelect_OptionDeselect` — Option über den Badge-Entfernen-Button entfernt (Popup löscht seine aktive Markierung)
- `EvtHxMSelect_OptionDeselectAll` — alle Auswahlen geleert (Popup löscht alle aktiven Markierungen)
- `EvtHxMSelect_HoverPreviousOption` — Pfeil hoch
- `EvtHxMSelect_HoverNextOption` — Pfeil runter
- `EvtHxMSelect_SelectHoverOption` — Enter auf der hervorgehobenen Option
- `EvtHxMSelect_ClosePopup` — Escape oder Klick außerhalb
- `EvtHxMSelect_GetSelect` — Trigger fragt nach dem Select-DOM-Knoten
- `EvtHxMSelect_GetFilterInput` — Trigger fragt nach dem Filter-Eingabefeld-DOM-Knoten

## Globale Konfiguration

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

Auch über die verkettete Settings-API verfügbar: `HxSettings.mSelect({...})`.

## Asynchrone Optionen

## Mit Validierung

Die Validierung läuft bei Änderung. Leere die Auswahl mit der ×-Schaltfläche.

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
