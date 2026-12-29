# Checkbox

## Basisgebruik

Enkele checkbox gebonden aan een modelfeld. De waarde wordt vergeleken met een configureerbaar waardepaar.

`HxWithCheckCheckbox` voegt validatie toe (zie [WithCheck](/components/with-check)).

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | De 1e waarde = aangevinkt, de 2e = niet aangevinkt. Het optionele 3e element `(modelValue) => boolean` wordt alleen aangeroepen wanneer de modelwaarde niet gelijk is aan een van de eerste twee |
| `text` | `ReactNode` | — | Labeltekst naast de checkbox |
| `enterToSwitchValue` | `boolean` | `false` | Enter-toets schakelt de waarde |
| `spaceToSwitchValue` | `boolean` | `true` | Spatiebalk schakelt de waarde |

## Rendering en events

Het besturingselement rendert een ARIA `<span role="checkbox">`, geen native `<input>`; schakelen roept `ERO.setValue` aan en rendert opnieuw. Daardoor wordt er geen native `change`-event afgevuurd — reageer via `$model` / `$field` of `onClick` op de root.

`$disabled` blokkeert klikken en toetsenbord en verwijdert het besturingselement uit de tabvolgorde. `$visible` is beschikbaar via `HxEditSingleFieldProps`.

Alle standaard `<div>`-events worden doorgegeven — vaak gebruikt: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Globale configuratie

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## Aangepast waardepaar

## Met validatie

Validatie wordt uitgevoerd bij wijziging. Vink het vakje uit.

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
