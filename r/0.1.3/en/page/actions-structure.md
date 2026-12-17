# Actions and Structure

This page documents the action controls and the structural nodes that organize data: buttons, dropdown menus, button bars, tabs, tables and pagination.

## `button`

Constructor: `button(text, options?)`. `text` is required and may be a string, page node or React node.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Color scheme. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Visual style. |
| `uppercase` | `boolean` | `true` | Uppercase text transform. Ignored when `$field` is specified unless `valueUseI18N` is set. |
| `valueUseI18N` | `boolean` | `false` | Translate the model-bound text when `$field` is set. |
| `$model`, `$field` | model binding | — | When `$field` is set, the button text is read from the model field and `text` is ignored. |

Buttons support `$visible`, `$disabled`, `$change`, the common size/spacing/border/cell props, DOM groups and `$tooltip`. Clicks go in `$events.onClick`; the handler receives `(event, model, context)` and is protected by the component repeated-event (AEMT) guard.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

See [Button](/components/button).

## `actions`

Constructor: `actions({tailing, leading?, ...options})`. `tailing` is required.

A dropdown action menu with a configurable trigger and grouped action buttons in a popup.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `tailing` | page content / action groups | required | Popup actions: button(s), a group or nested groups; nested arrays form groups separated by dividers. |
| `leading` | page content / action groups | icon-only menu trigger | Trigger content: string, page node/React node (`HxLabel`/`HxButton`) or action group(s). |
| `color` | `HxColor` | `'primary'` | Trigger color scheme. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Trigger variant; `link` is not supported. |
| `popupPosition` | `'top' \| 'bottom'` | — | Popup placement. |
| `popupAlignTo` | `'left' \| 'right'` | — | Popup alignment relative to the trigger. |
| `zIndex`, `gapToEdge` | `number` | — | Popup layer and viewport edge gap. |
| `justifyContent`, `alignItems`, `alignContent` | flex alignment values | — | Alignment of the actions flex container. |
| `gapX`, `gapY` | `HxGap` | — | Gaps of the actions flex container. |

`actions` supports `$visible`, `$change`, `$disabled`, `$model` propagation, the common size/spacing/border/cell props, DOM groups and `$tooltip`. It has no `$field`.

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

See [Actions](/components/actions).

## `buttonBar`

Constructors: `buttonBar(options?)` and `buttonBar.compact(options?)`.

A flexible button bar with leading and tailing groups and automatic alignment. `leading` and `tailing` accept page content or arrays of page content.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `leading`, `tailing` | page content or array | — | Leading and tailing button groups. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Layout direction of the bar. |
| `wrap` | `boolean` | `true` | Wrap button groups onto multiple lines. |
| `alignItems`, `alignContent` | flex alignment values | — | Cross-axis alignment of the bar content. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Gaps between buttons. |
| `compact` | `boolean` | — | Written by `buttonBar.compact`; renders `HxCompactButtonBar` with zero internal padding. |

Justification is automatic: `space-between` when both groups exist, `start` for leading only and `end` for tailing only. The bar accepts `$visible`, `$change`, common layout props, DOM groups and `$tooltip`; it has no `$disabled` or `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

See [ButtonBar](/components/button-bar).

## `tabs`

Constructor: `tabs({content, ...options})`. `content` is a non-empty array of tab descriptors.

Each tab descriptor is `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` and `body` accept page content, so page nodes can be nested inside tabs. Per-tab `$visible`/`$disabled` accept boolean, function and monitor forms. The tabs node propagates its model to tab content.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | required | Non-empty array of `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Container used for the tab body. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | tab padding tokens | — | Padding inside the tab content area. |
| `restoreScroll` | `boolean` | `true` | Restore scroll position when switching tabs. |

`tabs` also accepts the common border, size/spacing and cell-placement props, `$visible`, `$change`, `$model`, DOM groups and `$tooltip`; it has no `$disabled` or `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

The default `contentContainerType: 'grid'` wraps each tab body in a 12-column grid, so a full-width body grid needs `gridColumnSpan: 12` (or set `contentContainerType: 'block'`).

See [Tabs](/components/tabs).

## `table`

Constructor: `table({headers, columns, $field, ...options})`. `headers`, `columns` and `$field` are required; `$model` may be inherited.

The model value at `$field` is the row array. Page nodes in cell content receive each row as their `$model`, so cells bind row fields with `$field` relative to the row. Headers, cells, options and i18n keys accept page content.

- `headers` — array of header cells; `title` accepts page content, plus the HxTable header options (`width`, ...).
- `columns` — array of column entries `{content}` or a function `(tableModel, rows, row, rowIndex) => column entries`. Columns can be regular cells, nested cells or group full-line cells.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `headers` | header cells | required | Header row definitions. |
| `columns` | column entries or function | required | Cell renderers; page content receives each row as `$model`. |
| `$field` | string | required | Model path of the row array. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Grid line visibility. |
| `stripeRow` | `boolean` | `true` | Alternating row background. |
| `scrollHeight` | `number` | — | Scroll container height. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Pin leading/trailing columns. |
| `rowIndex` | `boolean` | `false` | Show a row index column. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Row index column sizing. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | nested row options | `32`, `false`, `true` | Nested row layout and hover behavior. |
| `pagination` | table pagination config | — | Nested `HxPagination` configuration with page content keys and its own `$field`/`$model`. |
| `buttons` | table buttons config | — | Footer buttons (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Keep the removal queue across pages. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Footer button layout. |
| `sortColumns` | sort column entries | — | Enables sorting; entries have `key`, page content `text` and `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | filter column entries | — | Enables filtering; entries have `key`, page content `text`, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) and page `options`. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Fuzzy search trigger mode. |
| `onCriteriaChanged` | function | — | Server-side fetch when sort/filter/fuzzy/pagination criteria change. |
| `renderPrepare` | function | — | Client-side row preparation for sorting, filtering, fuzzy search and pagination. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Form rendering / header omission modes. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Popup layer settings for sort/filter panels. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | page content | i18n defaults | All table text keys accept page content; defaults are `~HxCommon.Table*` / `~HxCommon.*Button` keys. |
| `$check` fields | with-check fields | — | Validation wrapper; composed through `HxWithCheckWithSupplyOn` because no pre-built table wrapper exists. |
| `$label` fields | with-label fields | — | Label row. |

Client-side rendering combines `renderPrepare` with the nested `pagination` object; server-side rendering swaps rows through `onCriteriaChanged`. The table has no `$disabled`. See [Table](/components/table) for the full criteria shapes and preparation contract.

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

Constructor: `pagination({$model?, $field?, ...options})`. `$model` is required unless inherited; `$field` is optional.

The model (or the sub-object at `$field`) holds `HxPaginationData` fields: `pageNumber`, `pageSize`, `totalPages` and `totalItems`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Values offered in the page size select. |
| `showPageSize` | `boolean` | `false` | Show the page size selector. |
| `read` / `write` | function | — | Customize pagination storage. |
| `onPageNumberChange` | async callback | — | Page number change callback; may reject to roll back. |
| `onPageSizeChange` | async callback | — | Page size change callback; may reject to roll back. |
| `onPageChanged` | async callback | — | Combined page change callback. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Loading indicator position. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | page content | i18n defaults | Total/page text keys. |
| `alignContent` | flex align-content value | — | Layout of the pagination content. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Gaps between pagination controls. |

The pagination node supports `$visible`, `$change`, `$model`/`$field`, common flex/layout props, DOM groups and `$tooltip`. It does not support `$disabled`. See [Pagination](/components/pagination).

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```
