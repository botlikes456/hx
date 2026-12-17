# 操作与结构

本页记录操作控件以及组织数据的结构节点：按钮、下拉菜单、按钮栏、标签页、表格和分页。

## `button`

构造函数：`button(text, options?)`。`text` 为必填，可以是字符串、页面节点或 React 节点。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | 配色方案。 |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | 视觉样式。 |
| `uppercase` | `boolean` | `true` | 大写文本转换。指定 `$field` 时忽略，除非设置了 `valueUseI18N`。 |
| `valueUseI18N` | `boolean` | `false` | 设置 `$field` 时翻译模型绑定的文本。 |
| `$model`、`$field` | 模型绑定 | — | 设置 `$field` 时，按钮文本从模型字段读取并忽略 `text`。 |

按钮支持 `$visible`、`$disabled`、`$change`，通用尺寸/间距/边框/单元格属性，DOM 分组和 `$tooltip`。点击处理放在 `$events.onClick` 中；处理函数接收 `(event, model, context)`，并受组件重复事件（AEMT）守卫保护。

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

参见 [Button](/components/button)。

## `actions`

构造函数：`actions({tailing, leading?, ...options})`。`tailing` 为必填。

带可配置触发器和弹出层中分组操作按钮的下拉操作菜单。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `tailing` | 页面内容 / 操作组 | 必填 | 弹出层操作：按钮、组或嵌套组；嵌套数组形成由分隔线分隔的组。 |
| `leading` | 页面内容 / 操作组 | 仅图标菜单触发器 | 触发器内容：字符串、页面节点/React 节点（`HxLabel`/`HxButton`）或操作组。 |
| `color` | `HxColor` | `'primary'` | 触发器配色方案。 |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | 触发器变体；不支持 `link`。 |
| `popupPosition` | `'top' \| 'bottom'` | — | 弹出层位置。 |
| `popupAlignTo` | `'left' \| 'right'` | — | 相对于触发器的弹出层对齐。 |
| `zIndex`、`gapToEdge` | `number` | — | 弹出层层级和视口边缘间距。 |
| `justifyContent`、`alignItems`、`alignContent` | flex 对齐值 | — | 操作 flex 容器的对齐。 |
| `gapX`、`gapY` | `HxGap` | — | 操作 flex 容器的间距。 |

`actions` 支持 `$visible`、`$change`、`$disabled`、`$model` 传播，通用尺寸/间距/边框/单元格属性，DOM 分组和 `$tooltip`。它没有 `$field`。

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

参见 [Actions](/components/actions)。

## `buttonBar`

构造函数：`buttonBar(options?)` 和 `buttonBar.compact(options?)`。

带前置和后置组并自动对齐的灵活按钮栏。`leading` 和 `tailing` 接受页面内容或页面内容数组。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `leading`、`tailing` | 页面内容或数组 | — | 前置和后置按钮组。 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 按钮栏的布局方向。 |
| `wrap` | `boolean` | `true` | 将按钮组换行到多行。 |
| `alignItems`、`alignContent` | flex 对齐值 | — | 按钮栏内容的交叉轴对齐。 |
| `gapX`、`gapY` | `HxGap` | `'xs'` | 按钮之间的间距。 |
| `compact` | `boolean` | — | 由 `buttonBar.compact` 写入；渲染内部内边距为零的 `HxCompactButtonBar`。 |

对齐是自动的：两组都存在时为 `space-between`，仅有前置组时为 `start`，仅有后置组时为 `end`。按钮栏支持 `$visible`、`$change`、通用布局属性、DOM 分组和 `$tooltip`；它没有 `$disabled` 或 `$field`。

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

参见 [ButtonBar](/components/button-bar)。

## `tabs`

构造函数：`tabs({content, ...options})`。`content` 是非空的标签页描述数组。

每个标签页描述为 `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`。`header` 和 `body` 接受页面内容，因此页面节点可以嵌套在标签页内。每个标签页的 `$visible`/`$disabled` 接受布尔、函数和 monitor 形式。tabs 节点会将其模型传播给标签页内容。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | 必填 | 非空的 `{mark, header, body, defaultActive, $visible, $disabled}` 数组。 |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | 用于标签页主体的容器。 |
| `contentPaddingX`、`contentPaddingT`、`contentPaddingB` | 标签页内边距令牌 | — | 标签页内容区内部的内边距。 |
| `restoreScroll` | `boolean` | `true` | 切换标签页时恢复滚动位置。 |

`tabs` 还接受通用边框、尺寸/间距和单元格放置属性、`$visible`、`$change`、`$model`、DOM 分组和 `$tooltip`；它没有 `$disabled` 或 `$field`。

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

默认的 `contentContainerType: 'grid'` 会把每个标签页主体包裹在 12 列网格中，因此占满整行的主体网格需要设置 `gridColumnSpan: 12`（或使用 `contentContainerType: 'block'`）。

参见 [Tabs](/components/tabs)。

## `table`

构造函数：`table({headers, columns, $field, ...options})`。`headers`、`columns` 和 `$field` 为必填；`$model` 可以继承。

`$field` 处的模型值是行数组。单元格内容中的页面节点会接收每一行作为其 `$model`，因此单元格使用相对于行的 `$field` 绑定行字段。表头、单元格、选项和 i18n 键都接受页面内容。

- `headers` — 表头单元格数组；`title` 接受页面内容，另有 HxTable 表头选项（`width` 等）。
- `columns` — 列条目 `{content}` 数组，或函数 `(tableModel, rows, row, rowIndex) => column entries`。列可以是普通单元格、嵌套单元格或分组整行单元格。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `headers` | 表头单元格 | 必填 | 表头行定义。 |
| `columns` | 列条目或函数 | 必填 | 单元格渲染器；页面内容接收每一行作为 `$model`。 |
| `$field` | string | 必填 | 行数组的模型路径。 |
| `columnGridLines`、`rowGridLines` | `boolean` | `false` | 网格线可见性。 |
| `stripeRow` | `boolean` | `true` | 交替行背景。 |
| `scrollHeight` | `number` | — | 滚动容器高度。 |
| `fixedStartColumns`、`fixedEndColumns` | `number` | — | 固定前置/后置列。 |
| `rowIndex` | `boolean` | `false` | 显示行索引列。 |
| `rowIndexMinWidth`、`rowIndexMaxWidth` | `number` | `40`、`48` | 行索引列尺寸。 |
| `nestedRow`、`nestedRowOperatorWidth`、`nestedRowHover`、`nestedRowIndependentHover` | 嵌套行选项 | `32`、`false`、`true` | 嵌套行布局和悬停行为。 |
| `pagination` | 表格分页配置 | — | 嵌套的 `HxPagination` 配置，带页面内容键及其自身的 `$field`/`$model`。 |
| `buttons` | 表格按钮配置 | — | 页脚按钮（`addInlineRow`、`removeSelectedRows`、`removeRenderedRows`、`removeAllRows`、`custom`）。 |
| `acrossPagesRemoveQueue` | `boolean` | `true` | 跨页保留移除队列。 |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | 页脚按钮布局。 |
| `sortColumns` | 排序列条目 | — | 启用排序；条目包含 `key`、页面内容 `text` 和 `defaultMethod`（`asc`/`desc`）。 |
| `filterColumns` | 筛选列条目 | — | 启用筛选；条目包含 `key`、页面内容 `text`、`type`（`words`、`select`、`m-select`、`range`）、`defaultMethod`（`match`、`not-match`、`between`、`not-between`）和页面 `options`。 |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | 模糊搜索触发模式。 |
| `onCriteriaChanged` | function | — | 排序/筛选/模糊/分页条件变化时的服务端获取。 |
| `renderPrepare` | function | — | 客户端行准备，用于排序、筛选、模糊搜索和分页。 |
| `renderAsForm`、`ignoreHeaders` | `boolean` | — | 表单渲染 / 省略表头模式。 |
| `sortPopupZIndex`、`sortPopupGapToEdge`、`filterPopupZIndex`、`filterPopupGapToEdge` | `number` | — | 排序/筛选面板的弹出层层级设置。 |
| `noDataKey`、`fuzzyPlaceholderKey`、`sortPopupConfirmKey`、... | 页面内容 | i18n 默认值 | 所有表格文本键接受页面内容；默认为 `~HxCommon.Table*` / `~HxCommon.*Button` 键。 |
| `$check` 字段 | 带校验字段 | — | 校验包装器；因为没有预构建的表格包装器，所以通过 `HxWithCheckWithSupplyOn` 组合。 |
| `$label` 字段 | 带标签字段 | — | 标签行。 |

客户端渲染将 `renderPrepare` 与嵌套的 `pagination` 对象结合；服务端渲染通过 `onCriteriaChanged` 替换行。表格没有 `$disabled`。完整条件结构与准备契约参见 [Table](/components/table)。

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

构造函数：`pagination({$model?, $field?, ...options})`。除非继承，否则 `$model` 为必填；`$field` 可选。

模型（或 `$field` 处的子对象）持有 `HxPaginationData` 字段：`pageNumber`、`pageSize`、`totalPages` 和 `totalItems`。

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | 每页条数选择框中提供的值。 |
| `showPageSize` | `boolean` | `false` | 显示每页条数选择器。 |
| `read` / `write` | function | — | 自定义分页存储。 |
| `onPageNumberChange` | async callback | — | 页码变化回调；可以 reject 以回滚。 |
| `onPageSizeChange` | async callback | — | 每页条数变化回调；可以 reject 以回滚。 |
| `onPageChanged` | async callback | — | 组合的页面变化回调。 |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | 加载指示器位置。 |
| `ofTotalPagesKey`、`perPageKey`、`totalItemsKey1`、`totalItemsKey2`、`totalCommaKey` | 页面内容 | i18n 默认值 | 总计/分页文本键。 |
| `alignContent` | flex align-content 值 | — | 分页内容的布局。 |
| `gapX`、`gapY` | `HxGap` | `gapX: 'xs'` | 分页控件之间的间距。 |

分页节点支持 `$visible`、`$change`、`$model`/`$field`、通用 flex/布局属性、DOM 分组和 `$tooltip`。它不支持 `$disabled`。参见 [Pagination](/components/pagination)。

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
