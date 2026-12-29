# MCheckbox

## Grundlegende Verwendung

Mehrfachauswahl-Checkbox-Gruppe. Rendert eine Liste von Checkboxen aus einer Optionsquelle.

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Modellfeldpfad (hält ein Array ausgewählter Werte) |
| `options` | `HxSelectOptions<T>` | — | Optionsquelle — statisches Array oder eine Funktion, die ein Array/Promise liefert ([siehe Allgemein](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Optionen neu laden, wenn sich der/die angegebene(n) Pfad(e) ändern |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Was mit dem aktuellen Wert passiert, wenn sich Optionen ändern |
| `toModel` | `(value, context) => any` | — | Das Array der angezeigten Auswahl in den Modellwert umwandeln |
| `fromModel` | `(value, context) => Array<any>` | — | Den Modellwert in das Array der angezeigten Auswahl umwandeln |
| `maxChecked` | `number` | — | Maximale gleichzeitige Auswahl. Am Limit werden ungeprüfte Optionen deaktiviert; geprüfte bleiben aktiviert |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Layout-Richtung |
| `lanes` | `number` | — | Grid-Spaltenanzahl, 1–10 (für das `dir-x`-Layout, ignoriert bei vertikaler Richtung) |
| `gapX` | Größen-Token | — | Horizontaler Abstand zwischen Optionen |
| `gapY` | Größen-Token | — | Vertikaler Abstand zwischen Optionen |
| `enterToSwitchValue` | `boolean` | `false` | Die Eingabetaste schaltet den Wert um |
| `spaceToSwitchValue` | `boolean` | `true` | Die Leertaste schaltet den Wert um |
| `$disabled` | `DisabledPropValue<T>` | — | Deaktiviert die gesamte Gruppe |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Text des Ladezustands |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Text für leere Optionen |

`option.$disabled` deaktiviert eine einzelne Option. Eine leere Auswahl wird als `(void 0)` geschrieben, und der Auswahlabgleich verwendet den lockeren `==`.

## Tastaturnavigation

Es gibt keine Navigation mit Pfeiltasten auf Gruppenebene. Jede Option ist ihr eigener Tab-Stopp; Enter/Leertaste schaltet die fokussierte Option um.

## Rendering

Jede Option rendert ein ARIA-`<span role="checkbox">`, kein natives Eingabefeld. Einzelne Event-Listener sind selten nötig — die Auswahl wird durch die `$model`/`$field`-Bindung behandelt.

## Globale Konfiguration

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` werden pro Option aus den Checkbox-Standards aufgelöst — konfiguriere sie über `configHxCheckbox`, nicht `configHxMCheckbox`. Eine vorgefertigte `HxWithCheckMCheckbox`-Variante existiert (siehe [WithCheck](/components/with-check)).

## Siehe auch

- [HxMRadio](/components/mradio) — Einzelauswahl-Radio-Variante
- [HxSelectOptions](/components/common#select-options) — Referenz zum Optionstyp

## Horizontale Spuren

## Mit Validierung

Die Validierung läuft bei Änderung. Hebe die Auswahl aller Optionen auf.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
