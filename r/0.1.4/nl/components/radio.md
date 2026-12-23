# Radio

## Basisgebruik

Enkele radioknop gebonden aan een modelfeld.

`HxWithCheckRadio` voegt validatie toe (zie [WithCheck](/components/with-check)).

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | De 1e waarde = aangevinkt, de 2e = niet aangevinkt. Het optionele 3e element `(modelValue) => boolean` wordt alleen aangeroepen wanneer de modelwaarde gelijk is aan geen van de eerste twee |
| `allowUnchecked` | `boolean` | `false` | Sta toe dat een al aangevinkte radio wordt gedeselecteerd; geldt voor klikken en toetsenbord |
| `text` | `ReactNode` | — | Labeltekst naast de radioknop |
| `enterToSwitchValue` | `boolean` | `false` | Enter-toets schakelt |
| `spaceToSwitchValue` | `boolean` | `true` | Spatiebalk schakelt |
| `$visible` | `VisiblePropValue<T>` | `true` | Dezelfde drie vormen als `$disabled`, via `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | Blokkeert klikken en toetsenbord en verwijdert het besturingselement uit de tabvolgorde |
| `$change` | `ChangePropValue<T>` | — | Listener(s) die met `(event, model, context)` worden aangeroepen wanneer een bewaakt pad verandert |

## Rendering en events

Het besturingselement rendert een ARIA `<span role="radio">`, geen native `<input>`. Schakelen roept alleen `ERO.setValue` aan en rendert opnieuw, dus er wordt geen native `change`-event afgevuurd — reageer via `$model` / `$field` of `onClick` op de root.

## Globale configuratie

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## Deselecteren toestaan

## Met validatie

Validatie wordt uitgevoerd bij wijziging. Klik de aangevinkte radio opnieuw om deze te deselecteren.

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
