# Checkbox

## Basic Usage

Single checkbox bound to a model field. Value is matched against a configurable value pair.

`HxWithCheckCheckbox` adds validation (see [WithCheck](/components/with-check)).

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

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactive model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Model field path |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | The 1st value = checked, 2nd = unchecked. The optional 3rd element `(modelValue) => boolean` is only called when the model value equals neither of the first two |
| `text` | `ReactNode` | — | Label text displayed beside the checkbox |
| `enterToSwitchValue` | `boolean` | `false` | Enter key toggles value |
| `spaceToSwitchValue` | `boolean` | `true` | Space key toggles value |

## Rendering and Events

The control renders an ARIA `<span role="checkbox">`, not a native `<input>`; toggling calls `ERO.setValue` and re-renders. Consequently no native `change` event fires — react through `$model` / `$field` or `onClick` on the root.

`$disabled` blocks click and keyboard and removes the control from the tab order. `$visible` is available through `HxEditSingleFieldProps`.

All standard `<div>` events are forwarded — commonly used: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Global Config

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## Custom Value Pair

## With Validation

Validation runs on change. Uncheck the box.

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
