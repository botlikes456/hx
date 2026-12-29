# @hxbl/data AI Agent Guide

`@hxbl/data` is a proxy-based reactive data model with path-addressed change
events and zero runtime dependencies. Before writing or reviewing code that
uses this package, read the relevant sections below and confirm every export in
the package README or in the shared catalog (`@hxbl/page/ai/api/index.json` ->
`api/data.json` when `@hxbl/page` is installed).

## Core model

- `reactive(target, options?)` wraps a plain object root in a reactive proxy
  (`ReactiveRoot & T`). Nested objects and arrays become reactive on access.
  Wrap an array root as `{items: [...]}` because the reactive root must be an
  object.
- `ERO` (exposed alias `ExposedReactiveObject`) is the static facade:
  - `ERO.reactive` / `ERO.fake` create roots.
  - `ERO.on(root, path, handle)` / `ERO.off(root, path, handle)` subscribe with
    `pathToRoot` and `handle(event)`; `ERO.changeEventOf` / `ERO.emit` build and
    dispatch events.
  - `ERO.getValue` / `ERO.setValue` / `ERO.setValueSilent` read and write paths.
  - `ERO.revoke(root)` returns the plain underlying object (use before sending
    reactive data to APIs or storing snapshots).
  - `ERO.rootOf` / `ERO.parentOf` / `ERO.pathToRoot` / `ERO.pathToParent` /
    `ERO.pathOf` / `ERO.loosePathOf` navigate the hierarchy.
- Path utilities are typed standalone helpers: `parsePath(path)` splits on
  dots; `get(obj, path)` returns the typed value or `undefined`; `set(obj, path,
  value)` mutates and returns `obj`, creating intermediate objects/arrays and
  deleting properties for `null` values.
- `EventEmitter` (`on`/`off`/`once`/`emit`/`offAll`) is a generic named-event
  emitter. Prefer `ERO.on`/`off` for model paths.

## Path syntax and gotchas

- Dot paths: `'name'`, `'customer.name'`, `'items.[0].name'`. Bracket indices
  are `[0]` segments; relative paths use `./` and `../`, absolute paths start
  with `/`.
- Wildcards: `'user.*'` watches all descendants; `'items.*.name'` watches
  `name` on every array element.
- `'.'` and `'*'` are reserved path characters; a property name containing
  `.` is split into segments and a property named `*` is a wildcard, so neither
  can be addressed literally through path notation.
- Setting a value to `null` deletes the underlying property. Array mutations
  (`push`, `splice`, `sort`, ...) emit change events on the affected paths.
- Subscriptions are path-addressed and boundary-aware: changing a child path
  notifies matching wildcard/ancestor subscriptions; do not expect unrelated
  sibling paths to fire.

## Page and React usage rules

- In `@hxbl/page` code, create the root model with `ERO.reactive({...})` and
  pass it as `$model`; components bind field paths through `$field`. Event
  handlers and monitors receive the resolved model directly.
- Never mirror a reactive model into React `useState` or copy it into local
  state; read and mutate the model directly and let the bound components update.
- Pass `ERO.revoke(model)` (or explicit field values) when sending payloads to
  APIs; do not leak reactive proxies into external services.
- For the complete page DSL and node vocabulary see the `@hxbl/page` AI assets:
  `node_modules/@hxbl/page/dist/ai/bootstrap.md`,
  `nodes/index.json` -> `nodes/<name>.json`, and `api/index.json` ->
  `api/data.json`. In the hx monorepo they live under `hx-page/dist/ai/`.

## Docs

- Package README: `./README.md`
- Documentation site: <https://hxbl.vercel.app/>
- Reference docs: <https://botlikes456.github.io/hx/>
