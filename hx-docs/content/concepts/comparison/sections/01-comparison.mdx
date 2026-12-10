# Comparison

HX is not a drop-in replacement for a controlled component library. The difference is easiest to see in three layers: relative to component libraries in general, relative to React libraries specifically, and relative to Vue/Angular libraries whose frameworks already ship reactivity.

## Differences From General Component Libraries

Most component libraries are collections of widgets: each component receives props and emits events, and the application decides where state lives and how it moves between components. HX takes a position on that question — it ships a data layer along with the components and makes binding part of the component API.

| Concern | Component libraries in general | HX |
|---------|-------------------------------|----|
| State ownership | The application's concern; components are mostly stateless | `@hxbl/data` is part of the same package family as the components |
| Data binding | Props and events; two-way binding is left to the app or a form library | `$model` + `$field` on the component itself |
| Cross-component sync | The app passes data down or introduces a shared store | The model emits path-level change events; every component subscribed to that path updates |
| Styling | Varies: CSS/SCSS, class names, CSS-in-JS | `data-hx-*` attributes and CSS custom properties in a cascade layer |
| Extra runtime | Often a styling runtime and/or a form library | No CSS-in-JS runtime, no form library |
| Opinionation | Usually lets you choose state management | Prescribes the model and binding style |

Cross-component sync is not a separate feature layered on top of binding; it falls out of the model's event system. A write through the proxy emits a change event carrying the path, the old value and the new value. Every component subscribed to that path — or to a matching wildcard path — receives the event and updates itself, wherever it sits in the React tree:

```tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
```

No shared context, event bus or parent re-render is involved. That is the piece a general component library leaves to the application: it defines where a value is stored, but not how the rest of the UI hears about the change.

The consequence is a narrower, more opinionated library. Controls, labels, tables and pickers stay consistent for free, but the application adopts the model system rather than plugging HX into an arbitrary state container.

## Differences From React Component Libraries

React component libraries usually follow the controlled-component convention: a component receives `value` and calls `onChange`, and the application stores the value in React state or a store. HX replaces that contract with a mutable proxy model.

| Concern | Typical React component libraries | HX |
|---------|-----------------------------------|----|
| Field value | `value` + `onChange` per field | `$model` + `$field`; the component reads and writes the model |
| State ownership | Lifted into React state, often duplicated in a form library and a server cache | One reactive object; every bound component shares it |
| Updates | A state write re-renders the owning component subtree | Path-level subscriptions; only the components bound to the changed path update |
| Related fields | Handlers read and update other state slices | Any component can read any path at any time |
| Forms | Formik, React Hook Form or hand-written handlers are commonly added | `HxWithCheck` and the form-context APIs are built in |
| Styling | CSS-in-JS or generated class names are common | `data-hx-*` attributes and CSS custom properties |
| Coupling | The UI package is independent of any state library | The components are designed around `@hxbl/data` |

React's render model is unchanged: the model is not React state, and React does not automatically track it. Components subscribe to the paths they use with `ERO.on` and update themselves when those paths change. The closest React mental model is a form library's mutable store — but the same model also backs tables, pickers, panels and plain labels, not just form submission.

## Differences From Vue and Angular Libraries

Vue and Angular already provide reactivity at the framework level, and their component libraries build on it. HX brings a comparable idea to React, but as an explicit, path-addressed model rather than an implicit part of the render system.

| Concern | Vue / Angular component libraries | HX |
|---------|-----------------------------------|----|
| Reactivity source | Vue: `reactive()` / `ref()`; Angular: RxJS observables, form controls, and signals | A proxy model from `@hxbl/data` with path-based change events |
| Binding syntax | Vue: `v-model`; Angular: `[(ngModel)]` or `formControlName` | `$model` + `$field` with a string path |
| Update tracking | Vue tracks dependencies during render; Angular uses change detection, observables or signals | Components subscribe to paths explicitly with `ERO.on`; React state is not involved |
| Validation | Framework form modules or third-party validators | `HxWithCheck` and form-context APIs, separate from the model |
| Framework coupling | Tied to the framework runtime (template compiler, DI, change detection) | The data layer is framework-agnostic; the components are React-only |

A Vue developer will recognize the proxy-based model, but HX does not auto-track dependencies during render: a component must subscribe to the paths it displays. An Angular developer coming from Reactive Forms will recognize the explicit paths and the separation of model and validation, but there is no `FormGroup` object, observable pipeline or dependency injection to learn.

The common thread: Vue and Angular make reactivity a framework primitive; HX packages it as an explicit data layer that React components opt into, one path at a time.
