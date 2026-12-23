# Radio

## Grundlegende Verwendung

Einzelnes Radio-Steuerelement, das an ein Modellfeld gebunden ist.

`HxWithCheckRadio` ergänzt die Validierung (siehe [WithCheck](/components/with-check)).

```tsx
<HxRadio $model={form} $field="gender" values={['male', 'female']} text="Male" />

// Allow deselect by clicking the already-checked radio
<HxRadio
  $model={form} $field="option"
  values={['A', undefined]}
  allowUnchecked
  text="Option A"
/>
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pfad des Modellfelds |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | Der 1. Wert = ausgewählt, der 2. = nicht ausgewählt. Das optionale 3. Element `(modelValue) => boolean` wird nur aufgerufen, wenn der Modellwert weder dem ersten noch dem zweiten entspricht |
| `allowUnchecked` | `boolean` | `false` | Erlaubt das Abwählen eines bereits ausgewählten Radios; gilt für Klick und Tastatur |
| `text` | `ReactNode` | — | Beschriftungstext neben dem Radio-Steuerelement |
| `enterToSwitchValue` | `boolean` | `false` | Enter-Taste schaltet um |
| `spaceToSwitchValue` | `boolean` | `true` | Leertaste schaltet um |
| `$visible` | `VisiblePropValue<T>` | `true` | Dieselben drei Formen wie `$disabled`, über `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | Blockiert Klick und Tastatur und entfernt das Steuerelement aus der Tab-Reihenfolge |
| `$change` | `ChangePropValue<T>` | — | Listener, die mit `(event, model, context)` aufgerufen werden, wenn sich ein beobachteter Pfad ändert |

## Rendering und Events

Das Steuerelement rendert ein ARIA-`<span role="radio">`, kein natives `<input>`. Das Umschalten ruft nur `ERO.setValue` auf und rendert neu, sodass kein natives `change`-Event feuert — reagiere über `$model` / `$field` oder `onClick` am Wurzelelement.

## Globale Konfiguration

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## Abwählen erlauben

## Mit Validierung

Die Validierung läuft bei Änderungen. Klicke das ausgewählte Radio erneut an, um die Auswahl aufzuheben.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="option" values={['A', void 0]} allowUnchecked text="Option A"/>
		<HxRadio $model={model} $field="option" values={['B', void 0]} allowUnchecked text="Option B"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({gender: 'male'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="gender" values={['male', void 0]} text="Male"/>
		<HxRadio $model={model} $field="gender" values={['female', void 0]} text="Female"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckRadio
			$model={model}
			$field="option"
			values={['A', void 0]} allowUnchecked text="Choose A"
			$check={{handle: (_event, m) => (m as {option?: string}).option ? void 0 : 'An option is required'}}
		/>
	</div>
);
```
