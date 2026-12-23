# Checkbox

## Utilizzo base

Checkbox singolo collegato a un campo del modello. Il valore viene confrontato con una coppia di valori configurabile.

`HxWithCheckCheckbox` aggiunge la validazione (vedi [WithCheck](/components/with-check)).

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | Il 1° valore = selezionato, il 2° = non selezionato. Il 3° elemento facoltativo `(modelValue) => boolean` viene chiamato solo quando il valore del modello non è uguale a nessuno dei primi due |
| `text` | `ReactNode` | — | Testo dell'etichetta mostrato accanto alla checkbox |
| `enterToSwitchValue` | `boolean` | `false` | Il tasto Invio attiva/disattiva il valore |
| `spaceToSwitchValue` | `boolean` | `true` | Il tasto Spazio attiva/disattiva il valore |

## Rendering ed eventi

Il controllo renderizza uno `<span role="checkbox">` ARIA, non un `<input>` nativo; il toggle chiama `ERO.setValue` e ri-renderizza. Di conseguenza non viene emesso alcun evento `change` nativo — reagisci tramite `$model` / `$field` o `onClick` sulla radice.

`$disabled` blocca click e tastiera e rimuove il controllo dall'ordine di tabulazione. `$visible` è disponibile tramite `HxEditSingleFieldProps`.

Tutti gli eventi standard di `<div>` vengono inoltrati — usati di frequente: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Configurazione globale

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## Coppia di valori personalizzata

## Con validazione

La validazione viene eseguita al cambiamento. Deseleziona la casella.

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
