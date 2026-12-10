# Limitations

Reactive binding is deliberately small: it moves values, it does not replace React state or a validation system. These are the constraints to design around.

## Model Constraints

- **The root must be an object.** `reactive([])` throws; wrap arrays in an object (`reactive({items: []})`).
- **`.` and `*` are reserved path characters.** A property whose name contains `.` is split into segments, and a property named `*` is treated as a wildcard, so neither can be addressed literally.
- **Mutate through the proxy.** `ERO.revoke()` returns the underlying plain object; changes made to that object do not emit events. The same applies to any detached copy.
- **Long paths are strings.** Paths are not checked against the model type at runtime. Reading a mistyped path returns `undefined`; writing one materializes the path it was given, so a typo can create unintended structure instead of failing.

## Silent Writes

`ERO.setValueSilent()` defaults to `mute-all`: the write is applied but no change events fire. Pass `'loud'` or `'mute-leaf'` when some listeners must still run. Input components use the silent form for debounced typing, so binding logic must not assume every keystroke produces an event.

## React Integration

- **Do not mirror the model into React state.** Keeping a `useState` copy of the same data recreates the synchronization problem the model exists to avoid. Use React state for UI-only concerns (`open`, `hovered`, local drafts) and the reactive model for business data.
- **The model is not a validation engine.** Binding gives you value propagation, not rules. Use [`HxWithCheck`](/components/with-check) and the form-context APIs for validation.
- **Mutations are not render requests.** A component re-renders when a path it subscribes to changes. Writing to a path that nothing displays is correct and cheap, but it will not update arbitrary React components that read the model during render.
