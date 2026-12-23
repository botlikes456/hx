# MRadio

## Grundlegende Verwendung

Einzelauswahl-Radio-Button-Gruppe. Rendert eine Liste von Radio-Buttons aus einer Optionsquelle.

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
/>
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Modellfeldpfad |
| `options` | `HxSelectOptions<T>` | — | Optionsquelle ([siehe Allgemein](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Optionen neu laden, wenn sich der/die angegebene(n) Pfad(e) ändern |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Was mit dem aktuellen Wert passiert, wenn sich Optionen ändern |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Layout-Richtung |
| `lanes` | `number` | — | Grid-Spaltenanzahl, 1–10 (für das `dir-x`-Layout, ignoriert bei vertikaler Richtung) |
| `gapX` | Größen-Token | — | Horizontaler Abstand zwischen Optionen |
| `gapY` | Größen-Token | — | Vertikaler Abstand zwischen Optionen |
| `enterToSwitchValue` | `boolean` | `false` | Die Eingabetaste schaltet um |
| `spaceToSwitchValue` | `boolean` | `true` | Die Leertaste schaltet um |
| `$disabled` | `DisabledPropValue<T>` | — | Deaktiviert die gesamte Gruppe |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Text des Ladezustands |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Text für leere Optionen |

`option.$disabled` deaktiviert eine einzelne Option. Der Auswahlabgleich ist strikt `===`. Es gibt kein `toModel` / `fromModel` und kein `allowUnchecked` auf Gruppenebene — ein Klick auf die ausgewählte Option hebt sie niemals auf.

## Tastaturnavigation

Es gibt keine Navigation mit Pfeiltasten auf Gruppenebene. Jede Option ist ihr eigener Tab-Stopp; Enter/Leertaste wählt die fokussierte Option aus.

## Rendering

Jede Option rendert ein ARIA-`<span role="radio">`, kein natives Eingabefeld. Einzelne Event-Listener sind selten nötig — die Auswahl wird durch die `$model`/`$field`-Bindung behandelt.

## Globale Konfiguration

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` werden pro Option aus den Radio-Standards aufgelöst — konfiguriere sie über `configHxRadio`, nicht `configHxMRadio`. Eine vorgefertigte `HxWithCheckMRadio`-Variante existiert (siehe [WithCheck](/components/with-check)).

## Siehe auch

- [HxMCheckbox](/components/mcheckbox) — Mehrfachauswahl-Variante
- [HxRadio](/components/radio) — einzelner Radio-Button

## Vertikales Layout

## Mit Validierung

Die Validierung läuft bei Änderung. Wähle Large.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
