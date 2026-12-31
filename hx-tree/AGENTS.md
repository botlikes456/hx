# @hxbl/tree AI Agent Guide

`@hxbl/tree` is the HX tree package with two separately importable entries:

- `@hxbl/tree` — the `HxTree` React component and its event bus context.
- `@hxbl/tree/page` — the `$hx-tree` page node for `@hxbl/page`: the `tree(options)`
  factory plus its renderer and validator. Importing this entry registers `$hx-tree`
  with the page runtime.

Import both stylesheets once in the app entry: `@hxbl/components/hx-components.css`
and `@hxbl/tree/hx-tree.css`.

## Component rules

- Tree data is bound through `$model` + `$field` (both required), like HxTable. There is
  no `treeData`/controlled data prop. The model field holds a pure data array.
- Tree data is pure data: a node is the data object itself with `children?` and
  `checked?`. Do not put render content, keys or view state on data nodes. `checked`
  is data and its changes are written back. Extra fields on data objects are allowed.
- Rendering concerns are tree props: required `getKey(node)` and `render(node)`;
  optional `leaf(node)`, `expanded(node)`, `disabled(node)`, and `checkable` (boolean
  or `(node) => boolean | undefined`). Keys are unique non-empty strings or numbers.
- Expanded state is view state kept internally by the tree (initialized through the
  `expanded` predicate). Toggling expand/collapse does not write to data. There is no
  selection state or `onSelect`; clicking a row focuses it and fires `onNodeClick`.
- `disabled` blocks clicking and checking but keeps the node expandable/collapsible
  for browsing.
- A node without `children` and not marked by `leaf(node)` is a lazy-loading candidate
  when `loadData` is provided. `loadData(node)` resolves to child data nodes (or `void`
  when the tree data was updated externally).
- Checkability: tree-level `checkable: true` makes every node checkable; otherwise a
  node is checkable when `checked` is defined, the `checkable` predicate opts it in
  (`false` opts out), or (without `strictCheck`) a child is checkable. Without
  `strictCheck`, a parent derives checked/intermediate state from its checkable
  children and checking cascades through the checkable subtree; ancestor `checked`
  flags are reconciled in the data. `strictCheck: true` disables cascade and
  derivation.
- `checkable` nodes render `HxTriphaseCheckbox` (styled consistently with HxCheckbox).
  `onCheck` reports `checkedKeys`, `halfCheckedKeys`, `node` and `checked`.
- `searchable` renders a borderless search input with a leading icon in the header
  row; the keyword is internal state. `filterTreeNode(node, keyword)` defaults to a
  case-insensitive substring match on string `render` results; matched nodes keep
  their subtree and matched ancestors are force-expanded while filtering. There is no
  `searchValue`/`onSearchValueChange` prop.
- `toolbar` is an array of actions (`'expand-collapse-all' | 'none'`), default `[]`.
  `['expand-collapse-all']` renders Expand all / Collapse all buttons directly after
  the search input. When focus is on a branch node, expand-all/collapse-all operate on
  that node's subtree; otherwise they operate on the whole tree. Expand-all expands
  loaded branch nodes only.
- `noDataKey` is the empty state key/content (default `~HxTree.NoData`),
  rendered left-aligned like the table no-data cell. `searchPlaceholderKey` is the
  search placeholder i18n key/text (default `~HxTree.SearchPlaceholder`).
- The root has a border by default (`border: false` removes it), styled like the
  select popup, and fills its container width. Rows sit in a `data-hx-tree-nodes`
  wrapper so the hover/focus background spans the full horizontal scroll width;
  `scrollHeight` caps the viewport height for vertical scrolling.
- `render` may return any ReactNode (multiline content and arbitrary components). Do
  not wrap the tree chrome in extra layout; use common HX layout props instead.
- The tree has no tree-level disabled state and no `selectable` prop; use the
  `disabled` render predicate.
- Callbacks are only `onNodeClick` and `onCheck` with signature `($model, data, context)`.
  There are no expand/search/select callbacks.
- The exported tree event bus (`HxTreeProvider`, `useHxTree`, `HxTreeContext`,
  `findClosestHxTree`) decouples the controller from header, rows and checkboxes.
  Child components request actions via `useHxTree()` (`toggleExpand`, `expandAll`,
  `collapseAll`, `nodeClick`, `nodeFocus`, `nodeKeyDown`, `check`, `searchValueChange`)
  and the controller subscribes with the matching `on*` / `off*` methods.
- Tree i18n defaults: `HxTreeI18NDefaults` exported from `@hxbl/tree` with the `HxTree`
  namespace (`~HxTree.NoData`, `~HxTree.SearchPlaceholder`); merge into language packs.
  Component defaults: `configHxTree` / `HxTreeDefaults` / `HxTreeSettings`.
- `checked` changes are written back into the reactive model nodes. For custom model
  shapes use `fromModel(value, context)` to map the field value to tree data and
  `toModel(nodes, context)` to map updated data back before the field is written after
  checked changes.
- Keyboard: ArrowUp/Down move, ArrowRight expands or enters children, ArrowLeft
  collapses or goes to the parent, Home/End jump, Enter fires `onNodeClick`, Space
  checks when the node is checkable. Focus outside the tree clears the focused-node
  state.
- Drag-and-drop sorting and virtual scrolling are intentionally not supported. Do not
  add them; ordering is data-driven and large hierarchies use lazy loading.

## Page node rules

- Call `tree(options)` from `@hxbl/tree/page` inside a page tree; the node type is
  `$hx-tree`.
- Data is model-bound like HxTable: `$field` is required and `$model` is supplied on
  the node or inherited from a parent page container. There is no page `treeData`
  prop and no page tree node type with render fields: the model field holds pure data
  nodes (`children?`, `checked?`, plus your own fields), the same `HxTreeNode` data
  contract as the component.
- Rendering follows the component props: `getKey` and `render` are required
  (`render` returns page content — string, page node or React element — and the page
  renderer passes it through `HxPageRuntime.renderContent`); `leaf`, `expanded`,
  `disabled` and `checkable` are optional with the same semantics as the component.
  The `tree` factory is generic over the node type: `tree<OrgNode>({...})`.
- Same behavior fields as the component: `checkable`, `strictCheck`, `searchable`,
  `toolbar`, `searchPlaceholderKey`, `filterTreeNode`, `loadData`, `scrollHeight`,
  `fromModel`, `toModel`, `noDataKey` (page content).
- Callbacks `onNodeClick` and `onCheck` are node function fields with signature
  `($model, data, context)`.
- Standard page fields apply: `$visible`, `$change`, `$attrs`, `$style`, `$events`,
  `$tooltip`, and the common HX layout props.
- Validate the page with `validatePage(pageNode).result()` from `@hxbl/page` before
  rendering. The validator requires the model binding (`$model` unless inherited,
  `$field`), `getKey` and `render`, and validates the prop types and page content
  fields. JSON page trees cannot carry functions, so `$hx-tree` requires the
  TypeScript factory DSL.

## Docs

- Package README: `./README.md`
- Page DSL assets and rules: `@hxbl/page/ai/bootstrap.md` and `@hxbl/page/AGENTS.md`
