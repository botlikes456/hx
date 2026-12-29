# Checkbox

## Grundlegende Verwendung

Einzelne Checkbox, gebunden an ein Modellfeld. Der Wert wird gegen ein konfigurierbares Wertpaar abgeglichen.

`HxWithCheckCheckbox` ergänzt Validierung (siehe [WithCheck](/components/with-check)).

```tsx
// Boolean toggle (checked=true, unchecked=false)
<HxCheckbox $model={form} $field="agreed" text="I agree to the terms" />

// Custom value pair
<HxCheckbox $model={form} $field="status" values={['active', 'inactive']} text="Active" />

// Custom checked test as the 3rd element
<HxCheckbox
  $model={form}
  $field="selectAll"
  values={[true, false, (modelValue) => isPartialSelection(modelValue)]}
  text="Select All"
/>
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Modellfeldpfad |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | Der 1. Wert = geprüft, der 2. = ungeprüft. Das optionale 3. Element `(modelValue) => boolean` wird nur aufgerufen, wenn der Modellwert keinem der ersten beiden entspricht |
| `text` | `ReactNode` | — | Label-Text, der neben der Checkbox angezeigt wird |
| `enterToSwitchValue` | `boolean` | `false` | Die Eingabetaste schaltet den Wert um |
| `spaceToSwitchValue` | `boolean` | `true` | Die Leertaste schaltet den Wert um |

## Rendering und Events

Das Steuerelement rendert ein ARIA-`<span role="checkbox">`, kein natives `<input>`; das Umschalten ruft `ERO.setValue` auf und rendert neu. Folglich wird kein natives `change`-Event ausgelöst — reagiere über `$model` / `$field` oder `onClick` am Root.

`$disabled` blockiert Klick und Tastatur und entfernt das Steuerelement aus der Tab-Reihenfolge. `$visible` ist über `HxEditSingleFieldProps` verfügbar.

Alle Standard-`<div>`-Events werden durchgereicht — häufig verwendet: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Globale Konfiguration

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## Benutzerdefiniertes Wertpaar

## Mit Validierung

Die Validierung läuft bei Änderung. Hebe die Auswahl der Checkbox auf.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({status: 'active'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="status" values={['active', 'inactive']} text="Active"/>
		<HxCheckbox $model={model} $field="status" values={['inactive', 'active']} text="Inactive"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true, subscribed: false});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="agreed" text="I agree to the terms"/>
		<HxCheckbox $model={model} $field="subscribed" text="Subscribe to updates"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckCheckbox
			$model={model}
			$field="agreed"
			text="I agree to the terms"
			$check={{handle: (_event, m) => (m as {agreed?: boolean}).agreed ? void 0 : 'Please accept the terms'}}
		/>
	</div>
);
```
