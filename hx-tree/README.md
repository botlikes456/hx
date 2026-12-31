# @hxbl/tree

> Enterprise tree component and page DSL node for the HX design system.

`@hxbl/tree` ships two entries that can be imported separately:

- `@hxbl/tree` — the `HxTree` React component and its event bus context.
- `@hxbl/tree/page` — the `$hx-tree` page node for `@hxbl/page` (`tree(options)` factory,
  renderer and validator; importing the entry registers the node type).

The tree focuses on read-oriented enterprise scenarios: expand/collapse, checkboxes
with cascade derived/intermediate state, lazy loading, search filtering, toolbar actions
and keyboard navigation. Drag-and-drop sorting and virtual scrolling are intentionally
not supported — ordering belongs to the data or a dedicated management screen, and
large hierarchies are handled with lazy loading or pagination.

## Install

```bash
npm install @hxbl/tree
# or
pnpm add @hxbl/tree
```

`@hxbl/tree` uses the HX design tokens and icons, so import both stylesheets once in
your app entry:

```ts
import '@hxbl/components/hx-components.css';
import '@hxbl/tree/hx-tree.css';
```

## Component usage

Tree data is bound to a reactive model through `$model` + `$field`, like the other
data-driven HX components. The data nodes are pure data: a node is the data object
itself, with `children` for the hierarchy and `checked` for checked data. Rendering
concerns live on the tree props (`getKey`, `render`, `leaf`, `expanded`, `disabled`,
`checkable`), so business data is never mixed with view state or UI content:

```tsx
import {reactive} from '@hxbl/data';
import {HxTree, type HxTreeNode} from '@hxbl/tree';

interface OrgNode extends HxTreeNode {
	id: string;
	name: string;
	children?: OrgNode[];
	checked?: boolean;
}

const model = reactive({
	nodes: [
		{
			id: 'eng',
			name: 'Engineering',
			children: [
				{id: 'fe', name: 'Frontend', checked: true},
				{id: 'be', name: 'Backend'}
			]
		},
		{id: 'ops', name: 'Operations'}
	] as OrgNode[]
});

<HxTree
	$model={model}
	$field="nodes"
	getKey={(node) => node.id}
	render={(node) => node.name}
	checkable
/>;
```

Data node fields (`HxTreeNode`):

| Field | Type | Description |
|---|---|---|
| `children` | `readonly HxTreeNode[]` | Child data nodes. Omitted marks the node as a lazy-loading candidate when `loadData` is provided. |
| `checked` | `boolean` | Checked data state; defining `checked` also makes the node checkable. |

### Render props

| Prop | Type | Default | Description |
|---|---|---|---|
| `getKey` | `(node) => string \| number` | — | Returns the unique key of a data node. |
| `render` | `(node) => ReactNode` | — | Renders the content of a data node. Multiline content and arbitrary components are supported; a string result enables the default search filter. |
| `leaf` | `(node) => boolean` | — | Marks a childless node as a leaf so `loadData` is not attempted. |
| `expanded` | `(node) => boolean` | — | Initial expanded view state of a node. Toggles are kept internally by the tree and are not written to data. |
| `disabled` | `(node) => boolean` | — | Blocks clicking and checking; disabled nodes stay expandable/collapsible for browsing. |
| `checkable` | `boolean \| ((node) => boolean \| undefined)` | `false` | Global checkable switch or per-node predicate. Returning `false` opts a node out, `true` opts it in, `undefined` falls back to `checked` data and child derivation. |

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `$model` | `HxObject<T>` | — | Reactive model holding the tree data array. |
| `$field` | `string` | — | Model field path of the tree data array. |
| `strictCheck` | `boolean` | `false` | Disables parent/child check cascade and derivation. |
| `searchable` | `boolean` | `false` | Renders the search input in the header row. |
| `toolbar` | `('expand-collapse-all' \| 'none')[]` | `[]` | Toolbar actions rendered after the search input. |
| `searchPlaceholderKey` | `ReactNode` | `~HxTree.SearchPlaceholder` | i18n key or text of the search placeholder. |
| `filterTreeNode` | `(node, keyword) => boolean` | string render match | Custom search filter. |
| `loadData` | `(node) => Promise<readonly D[] \| void>` | — | Lazily loads children of a childless non-leaf node. |
| `scrollHeight` | `number` | — | Maximum height in pixels of the scrollable node viewport. |
| `noDataKey` | `ReactNode` | `~HxTree.NoData` | i18n key or content shown when no node is visible. |
| `fromModel` | `(value, context) => readonly D[]` | — | Converts the model field value into tree data. |
| `toModel` | `(nodes, context) => unknown` | — | Converts tree data back into the model field value after checked changes. |
| `border` | `boolean` | `true` | Renders the tree root border. |
| `onNodeClick` | `($model, data, context) => void` | — | Fired when a node row is clicked or activated with Enter; `data` carries `node` and `key`. |
| `onCheck` | `($model, data, context) => void` | — | Fired after check; `data` carries `checkedKeys`, `halfCheckedKeys`, `node` and `checked`. |

Common HX props (`$visible`, `$change`, `$attrs`, `$style`, `$events`, `$tooltip`,
layout/cell props) follow the other HX components. There is no `$disabled` at tree
level; use the `disabled` render prop. When the model field holds a custom shape,
`fromModel(value, context)` maps the field value to tree data and `toModel(nodes,
context)` maps the updated data back before the field is written after checked
changes. Without converters, reactive model nodes are updated in place through their
`checked` field.

Tree i18n defaults live in `HxTreeI18NDefaults` under the `HxTree` namespace
(`~HxTree.NoData`, `~HxTree.SearchPlaceholder`); merge them into the app language pack
with `StdHxLanguages.merge('en', HxTreeI18NDefaults)`. Component defaults are
configured through `configHxTree({...})` (`HxTreeDefaults` / `HxTreeSettings`).

### Behavior

- **Header**: `searchable` renders a borderless search input with a leading icon;
  `toolbar={['expand-collapse-all']}` renders the Expand all / Collapse all buttons
  directly after it. Expand/collapse all operate on the focused branch node when focus
  is on a branch node, otherwise on the whole tree.
- **Interaction**: clicking a node row focuses it and fires `onNodeClick`; there is no
  selection state. Focus outside the tree clears the focused-node state.
- **Search**: the keyword is internal state; matched nodes keep their subtree and
  matched ancestors are force-expanded while filtering.
- **Checkboxes**: render through `HxTriphaseCheckbox` (styled consistently with
  `HxCheckbox`). Without `strictCheck`, a checkable parent derives its
  checked/intermediate state from its checkable children and checking cascades through
  the checkable subtree, reconciling ancestor `checked` data. `checked` changes are
  written back to the model data nodes.
- **Empty**: left aligned like the table no-data cell, using `noDataKey`.
- **Event bus**: the exported `HxTreeProvider`, `useHxTree`, `HxTreeContext` and
  `findClosestHxTree` expose the same context used by the built-in header, rows and
  checkbox. Custom children can emit actions via `useHxTree()` (`toggleExpand`,
  `expandAll`, `collapseAll`, `nodeClick`, `nodeFocus`, `nodeKeyDown`, `check`,
  `searchValueChange`) and subscribe with the matching `on*` / `off*` methods.

### Keyboard

Arrow keys move between visible nodes; ArrowRight expands a collapsed node or moves to
its first child; ArrowLeft collapses an expanded node or moves to its parent; Home/End
jump to the first/last visible node; Enter triggers `onNodeClick`; Space checks the node
when it is checkable.

## Page DSL usage

Importing `@hxbl/tree/page` registers the `$hx-tree` node type with `@hxbl/page`. The
page tree follows the same data/render split as the component: model data nodes are
pure data (`children`/`checked` plus your own fields), and the tree options supply
`getKey` and `render` (plus optional `leaf`, `expanded`, `disabled`, `checkable`):

```ts
import {reactive} from '@hxbl/data';
import {page, label, renderRoot, validatePage} from '@hxbl/page';
import {HxTreeNode} from '@hxbl/tree';
import {tree} from '@hxbl/tree/page';

interface OrgNode extends HxTreeNode {
	id: string;
	name: string;
	children?: OrgNode[];
	checked?: boolean;
	open?: boolean;
}

const model = reactive({
	orgs: [
		{
			id: 'eng',
			name: 'Engineering',
			open: true,
			children: [
				{id: 'fe', name: 'Frontend', checked: true},
				{id: 'be', name: 'Backend'}
			]
		}
	] as OrgNode[]
});

const pageNode = page.flex.vertical({$model: model}, [
	tree<OrgNode>({
		$field: 'orgs',
		getKey: (node) => node.id,
		render: (node) => label(node.name),
		expanded: (node) => node.open === true,
		checkable: true,
		searchable: true,
		toolbar: ['expand-collapse-all'],
		noDataKey: label('No data')
	})
]);

const {valid, errors} = validatePage(pageNode).result();
```

Page tree data lives in a model field like the component; `$field` is required and
`$model` can be supplied on the node or inherited from a parent page container.

Fields of `$hx-tree`:

- Data: `$model` + `$field` bound to a reactive model array of pure data nodes (or a
  custom model shape mapped with `fromModel`/`toModel`).
- Rendering: required `getKey` and `render` (returns page content, rendered by the page
  runtime); optional `leaf`, `expanded`, `disabled`, `checkable` with the same
  semantics as the component.
- Behavior: `checkable`, `strictCheck`, `searchable`, `toolbar`, `searchPlaceholderKey`,
  `filterTreeNode`, `loadData`, `scrollHeight`, `noDataKey` (page content).
- Callbacks: `onNodeClick`, `onCheck` with signature `($model, data, context)`.
- Standard page fields: `$visible`, `$change`, `$attrs`, `$style`, `$events`,
  `$tooltip` and common layout props.

Plain JSON page trees cannot carry functions, so `$hx-tree` requires the TypeScript
factory DSL (`getKey`, `render`, `filterTreeNode`, `loadData` and `on*` callbacks are
functions).

## AI agent guide

See [AGENTS.md](./AGENTS.md).
