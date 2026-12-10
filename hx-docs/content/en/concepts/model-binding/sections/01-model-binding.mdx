# Model Binding

The model comes from [`@hxbl/data`](/data/overview); the components bind to it through two props, `$model` and `$field`. This page covers what the model is and the binding rules shared by all components.

## What a Reactive Model Is

`reactive()` wraps a plain object in a `Proxy`. Reads and writes are intercepted, nested objects are wrapped on access, and every change emits an event carrying the old value, the new value, and the path from the root:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

The root object must be an object; arrays are supported as nested properties, not as the root. Paths address the tree with dot notation (`user.name`, `items.[0].name`) and drive both value access (`ERO.getValue` / `ERO.setValue`) and subscriptions (`ERO.on`). See the [`@hxbl/data` overview](/data/overview) for the full data-layer API.

## How Components Use Reactive Data

### The `$model` / `$field` Pattern

Every form-capable component accepts:

- `$model` — a reactive object (`HxObject<T>`).
- `$field` — a path into that object (`ModelPath<T> | HxDataPath`).

The component reads with `ERO.getValue(model, field)` and writes with `ERO.setValue(model, field, value)`, or with `ERO.setValueSilent()` when the write should not emit change events (for example, input debouncing).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### Model Auto-Propagation

`$model` is propagated to descendants through `DOMUtils.interposeToChildren()`. Declare it once on a container and its children can bind with `$field` alone:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

If no ancestor provides `$model`, a bound child receives `undefined` and throws when it reads the field. This is intentional: a control with a `$field` but no model has no value to show or write, so the misconfiguration surfaces immediately instead of rendering an empty input. A `$field` that resolves to `null` is different — the container materializes `{}` in that slot and the child remains bound.

### Field Path Forms

`$field` uses the same notation as `@hxbl/data`, resolved against the component's `$model`:

| Form | Example | Meaning |
|------|---------|---------|
| Dot path | `user.name` | Relative to `$model` |
| Dot-relative | `./name`, `../name` | Descend from / walk up from `$model` |
| Absolute | `/user.name` | From the reactive root; segments still use `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

All three bind the same field. Wildcards (`*`) are event patterns only; they are not accepted in `$field`.

### Reactive State Props

`$visible`, `$disabled` and `$readonly` accept three forms:

- `boolean` — a constant.
- `(model) => boolean` — evaluated at mount and when its identity changes; it is not re-evaluated on model changes, so it suits values that stay static for the lifetime of the parent's render.
- `{on, handle, default}` — a monitor. `on` is a model path or array of paths, `handle(event, model, context)` runs when one of them changes, and `default` supplies the initial value. `$visible` defaults to `true`; `$disabled` and `$readonly` default to `false`.

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

The initial value comes from `default`; `handle` is not executed to derive it. A monitor handler must treat the model as read-only.

### Fine-Grained Subscriptions

Components subscribe to the paths they actually use, through `ERO.on`. `useDataMonitor` translates the state props above into subscriptions on their declared paths and calls `forceUpdate()` only when `visible` / `disabled` / `readonly` actually changes, or when a `$change` handler asks for a repaint. Value bindings subscribe to their `$field` path directly — `HxLabel`, for example, registers a listener on the bound path so external model writes refresh the text.

A mutation therefore wakes the components bound to that path, not the whole React tree. This is why a large model can be shared by many components without turning every keystroke into a tree-wide render. The cost is that the model is not React state: React will not notice a direct mutation unless a component is subscribed to it.
