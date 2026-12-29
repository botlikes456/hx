# Why Reactive Data

HX components do not follow the controlled-component pattern. A form control is not driven by a `value` prop plus an `onChange` callback; it binds directly to a mutable, proxy-based model from [`@hxbl/data`](/data/overview). The model is the single source of truth, shared by every component that points at it.

This is the main architectural difference between HX and most React component libraries, and it shapes how applications using HX are written.

## The Controlled-Component Baseline

With a controlled component library, the application owns form state in React state. Every field needs a value and a change handler, and related fields need handlers that read and update each other:

```tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
```

The same data often has to be lifted into a parent, passed down again, copied into a form library, and kept in sync with a server cache. Each copy is another place where the value can drift.

## The Reactive Alternative

With HX, the application owns a reactive object. Components read and write it by path:

```tsx
import {reactive} from '@hxbl/data';

const user = reactive({name: '', email: ''});

<HxInput $model={user} $field="name"/>
<HxInput $model={user} $field="email"/>
<HxLabel $model={user} $field="name"/>
```

There is no change handler to write, no object spread on every keystroke, and no second copy of the field values. Typing in either input updates the model; anything else bound to the same path sees the new value. Business logic can read `user.name` directly, at any time, without asking React for the current state.

The trade-off is deliberate: the model lives outside React's render cycle. Mutating it does not re-render the tree by itself — components subscribe to the paths they care about, as described in [Model Binding](/concepts/model-binding).
