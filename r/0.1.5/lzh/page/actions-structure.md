# 动作与结构

此页述动作之控与组织数据之结构节点：按钮、下拉菜单、按钮栏、标签页、表与分页。

## `button`

构造子：`button(text, options?)`。`text` 必填，可为字符串、页面节点或 React 节点。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | 配色。 |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | 外观之风格。 |
| `uppercase` | `boolean` | `true` | 大写之文变。设 `$field` 时见略，除非设 `valueUseI18N`。 |
| `valueUseI18N` | `boolean` | `false` | 设 `$field` 时，译系于模型之文。 |
| `$model`, `$field` | 模型系属 | — | 设 `$field` 时，按钮之文自模型字段读之，而 `text` 见略。 |

按钮受 `$visible`、`$disabled`、`$change`、共享之尺寸／间隙／边／单元格位之属性、DOM 组与 `$tooltip`。击事书于 `$events.onClick`；处理器受 `(event, model, context)`，而为组件重复事件（AEMT）之护所护。

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

见[按钮](/components/button)。

## `actions`

构造子：`actions({tailing, leading?, ...options})`。`tailing` 必填。

下拉之操作菜单，具可配之触发器与弹层中分群之操作钮。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `tailing` | 页面内容／动作之群 | 必填 | 弹层之动作：钮、群或嵌套之群；嵌套之数组成群，以分隔相间。 |
| `leading` | 页面内容／动作之群 | 唯图标之菜单触发器 | 触发器之内容：字符串、页面节点／React 节点（`HxLabel`/`HxButton`）或动作之群。 |
| `color` | `HxColor` | `'primary'` | 触发器之配色。 |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | 触发器之变；`link` 不受。 |
| `popupPosition` | `'top' \| 'bottom'` | — | 弹层之处。 |
| `popupAlignTo` | `'left' \| 'right'` | — | 弹层相对于触发器之对齐。 |
| `zIndex`, `gapToEdge` | `number` | — | 弹层之层与视口缘之隙。 |
| `justifyContent`, `alignItems`, `alignContent` | 弹性对齐值 | — | 动作弹性容器之对齐。 |
| `gapX`, `gapY` | `HxGap` | — | 动作弹性容器之间隙。 |

`actions` 受 `$visible`、`$change`、`$disabled`、`$model` 之传布、共享之尺寸／间隙／边／单元格位之属性、DOM 组与 `$tooltip`。无 `$field`。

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

见[操作菜单](/components/actions)。

## `buttonBar`

构造子：`buttonBar(options?)` 与 `buttonBar.compact(options?)`。

可伸之按钮栏，具首、尾二组与自动之对齐。`leading` 与 `tailing` 受页面内容或页面内容之数组。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `leading`, `tailing` | 页面内容或数组 | — | 首、尾之按钮组。 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 栏之布陈之向。 |
| `wrap` | `boolean` | `true` | 许按钮组折于多行。 |
| `alignItems`, `alignContent` | 弹性对齐值 | — | 栏内容之交叉轴对齐。 |
| `gapX`, `gapY` | `HxGap` | `'xs'` | 按钮之间隙。 |
| `compact` | `boolean` | — | 由 `buttonBar.compact` 书之；渲内距为零之 `HxCompactButtonBar`。 |

对齐乃自定：二组俱在则 `space-between`，唯首则 `start`，唯尾则 `end`。栏受 `$visible`、`$change`、共享之布陈属性、DOM 组与 `$tooltip`；无 `$disabled` 或 `$field`。

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

见[按钮栏](/components/button-bar)。

## `tabs`

构造子：`tabs({content, ...options})`。`content` 为非空之标签页描述数组。

每一标签页之描述为 `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`。`header` 与 `body` 受页面内容，故页面节点可嵌于标签页之内。每页之 `$visible`/`$disabled` 受布尔、函数与监视三形。标签页之节点传其模型于标签页之内容。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | 必填 | `{mark, header, body, defaultActive, $visible, $disabled}` 之非空数组。 |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | 标签页体所用之容器。 |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | 标签页之内距记号 | — | 标签页内容区内之内距。 |
| `restoreScroll` | `boolean` | `true` | 切换标签页时复滚之位置。 |

`tabs` 亦受共享之边、尺寸／间隙与单元格位之属性、`$visible`、`$change`、`$model`、DOM 组与 `$tooltip`；无 `$disabled` 或 `$field`。

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

默认 `contentContainerType: 'grid'` 以十二列之格裹每标签页之体，故满行主体之格须设 `gridColumnSpan: 12`（或用 `contentContainerType: 'block'`）。

见[标签页](/components/tabs)。

## `table`

构造子：`table({headers, columns, $field, ...options})`。`headers`、`columns` 与 `$field` 必填；`$model` 可承传。

`$field` 处之模型值为行之数组。单元格内容中之页面节点，各受其行为 `$model`，故单元格以相对于行之 `$field` 系于行字段。表头、单元格、选项与 i18n 之键，皆受页面内容。

- `headers` —— 表头单元格之数组；`title` 受页面内容，另有 `HxTable` 表头之选项（`width`，……）。
- `columns` —— 列条目 `{content}` 之数组，或函数 `(tableModel, rows, row, rowIndex) => column entries`。列可为常格、嵌套之格，或群之满行格。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `headers` | 表头单元格 | 必填 | 表头行之定义。 |
| `columns` | 列条目或函数 | 必填 | 单元格之渲染；页面内容各受其行为 `$model`。 |
| `$field` | 字符串 | 必填 | 行数组之模型路径。 |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | 格线之显隐。 |
| `stripeRow` | `boolean` | `true` | 隔行异底。 |
| `scrollHeight` | `number` | — | 滚动容器之高。 |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | 钉首／尾之列。 |
| `rowIndex` | `boolean` | `false` | 示行序数之列。 |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | 行序数列之尺寸。 |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | 嵌套行之选项 | `32`, `false`, `true` | 嵌套行之布陈与悬停之行。 |
| `pagination` | 表之分页之配 | — | 嵌套之 `HxPagination` 配置，具页面内容之键及其自有之 `$field`/`$model`。 |
| `buttons` | 表之钮之配 | — | 页脚之钮（`addInlineRow`、`removeSelectedRows`、`removeRenderedRows`、`removeAllRows`、`custom`）。 |
| `acrossPagesRemoveQueue` | `boolean` | `true` | 移除之队跨页而存。 |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | 页脚钮之布陈。 |
| `sortColumns` | 排序列之条目 | — | 启排序；条目具 `key`、页面内容之 `text` 与 `defaultMethod`（`asc`/`desc`）。 |
| `filterColumns` | 筛选列之条目 | — | 启筛选；条目具 `key`、页面内容之 `text`、`type`（`words`、`select`、`m-select`、`range`）、`defaultMethod`（`match`、`not-match`、`between`、`not-between`）与页面之 `options`。 |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | 模糊搜索之触发式。 |
| `onCriteriaChanged` | 函数 | — | 排序／筛选／模糊／分页之条件变时，自服务端取之。 |
| `renderPrepare` | 函数 | — | 客户端为排序、筛选、模糊搜索与分页而备其行。 |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | 表单之渲／略表头之二式。 |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | 排序／筛选之板弹层之层之设。 |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | 页面内容 | i18n 默认 | 凡表之文字键皆受页面内容；默认乃 `~HxCommon.Table*` / `~HxCommon.*Button` 之键。 |
| `$check` 字段 | 附校验之字段 | — | 校验之裹；因无预制之表之裹，故经 `HxWithCheckWithSupplyOn` 合之。 |
| `$label` 字段 | 附标签之字段 | — | 标签之行。 |

客户端之渲，合 `renderPrepare` 与嵌套之 `pagination` 对象；服务端之渲，经 `onCriteriaChanged` 换其行。表无 `$disabled`。全条件之形与备行之法，见[表](/components/table)。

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

构造子：`pagination({$model?, $field?, ...options})`。`$model` 必填，除非承传；`$field` 可略。

模型（或 `$field` 处之子对象）存 `HxPaginationData` 之字段：`pageNumber`、`pageSize`、`totalPages` 与 `totalItems`。

| 选项 | 类型 | 默认 | 释义 |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | 页大小择器所供之值。 |
| `showPageSize` | `boolean` | `false` | 示页大小之择器。 |
| `read` / `write` | 函数 | — | 自定分页之所存。 |
| `onPageNumberChange` | 异步回调 | — | 页号变之回调；可拒以回滚。 |
| `onPageSizeChange` | 异步回调 | — | 页大小变之回调；可拒以回滚。 |
| `onPageChanged` | 异步回调 | — | 合之页变回调。 |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | 载中示之之处。 |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | 页面内容 | i18n 默认 | 总页／总数之文键。 |
| `alignContent` | 弹性 align-content 值 | — | 分页内容之布陈。 |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | 分页诸控之间隙。 |

分页之节点受 `$visible`、`$change`、`$model`/`$field`、共享之弹性／布陈属性、DOM 组与 `$tooltip`。不受 `$disabled`。见[分页](/components/pagination)。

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
