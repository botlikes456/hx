# Hành động và cấu trúc

Trang này tài liệu hóa các điều khiển hành động và các node cấu trúc tổ chức dữ liệu: nút, menu thả xuống, thanh nút, tab, bảng và phân trang.

## `button`

Constructor: `button(text, options?)`. `text` là bắt buộc và có thể là chuỗi, node trang hoặc node React.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | Bảng màu. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Kiểu hiển thị. |
| `uppercase` | `boolean` | `true` | Biến đổi chữ hoa. Bị bỏ qua khi chỉ định `$field` trừ khi đặt `valueUseI18N`. |
| `valueUseI18N` | `boolean` | `false` | Dịch văn bản liên kết model khi đặt `$field`. |
| `$model`, `$field` | liên kết model | — | Khi đặt `$field`, văn bản nút được đọc từ trường model và `text` bị bỏ qua. |

Nút hỗ trợ `$visible`, `$disabled`, `$change`, các prop kích thước/khoảng cách/border/ô chung, các nhóm DOM và `$tooltip`. Nhấn được đặt trong `$events.onClick`; trình xử lý nhận `(event, model, context)` và được bảo vệ bởi cơ chế sự kiện lặp lại (AEMT) của thành phần.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

Xem [Button](/components/button).

## `actions`

Constructor: `actions({tailing, leading?, ...options})`. `tailing` là bắt buộc.

Menu hành động thả xuống với trigger có thể cấu hình và các nút hành động được nhóm trong popup.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `tailing` | page content / action groups | bắt buộc | Hành động popup: nút, một nhóm hoặc các nhóm lồng nhau; mảng lồng nhau tạo nhóm ngăn cách bởi đường phân cách. |
| `leading` | page content / action groups | trigger menu chỉ biểu tượng | Nội dung trigger: chuỗi, node trang/node React (`HxLabel`/`HxButton`) hoặc (các) nhóm hành động. |
| `color` | `HxColor` | `'primary'` | Bảng màu trigger. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | Biến thể trigger; `link` không được hỗ trợ. |
| `popupPosition` | `'top' \| 'bottom'` | — | Vị trí popup. |
| `popupAlignTo` | `'left' \| 'right'` | — | Căn chỉnh popup so với trigger. |
| `zIndex`, `gapToEdge` | `number` | — | Lớp popup và khoảng cách mép viewport. |
| `justifyContent`, `alignItems`, `alignContent` | flex alignment values | — | Căn chỉnh container flex của actions. |
| `gapX`, `gapY` | `HxGap` | — | Khoảng cách container flex của actions. |

`actions` hỗ trợ `$visible`, `$change`, `$disabled`, truyền `$model`, các prop kích thước/khoảng cách/border/ô chung, các nhóm DOM và `$tooltip`. Nó không có `$field`.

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

Xem [Actions](/components/actions).

## `buttonBar`

Constructor: `buttonBar(options?)` và `buttonBar.compact(options?)`.

Thanh nút linh hoạt với các nhóm leading và tailing và căn chỉnh tự động. `leading` và `tailing` chấp nhận nội dung trang hoặc mảng nội dung trang.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `leading`, `tailing` | page content or array | — | Nhóm nút leading và tailing. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Hướng bố cục của thanh. |
| `wrap` | `boolean` | `true` | Xuống dòng các nhóm nút thành nhiều dòng. |
| `alignItems`, `alignContent` | flex alignment values | — | Căn chỉnh trục phụ của nội dung thanh. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | Khoảng cách giữa các nút. |
| `compact` | `boolean` | — | Được ghi bởi `buttonBar.compact`; render `HxCompactButtonBar` với padding nội bộ bằng không. |

Việc căn chỉnh là tự động: `space-between` khi có cả hai nhóm, `start` khi chỉ có leading và `end` khi chỉ có tailing. Thanh chấp nhận `$visible`, `$change`, các prop bố cục chung, các nhóm DOM và `$tooltip`; nó không có `$disabled` hay `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

Xem [ButtonBar](/components/button-bar).

## `tabs`

Constructor: `tabs({content, ...options})`. `content` là một mảng mô tả tab không rỗng.

Mỗi mô tả tab là `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. `header` và `body` chấp nhận nội dung trang, nên các node trang có thể được lồng bên trong tab. `$visible`/`$disabled` theo từng tab chấp nhận dạng boolean, hàm và monitor. Node tabs truyền model của nó tới nội dung tab.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | bắt buộc | Mảng không rỗng của `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | Container dùng cho thân tab. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | tab padding tokens | — | Padding bên trong vùng nội dung tab. |
| `restoreScroll` | `boolean` | `true` | Khôi phục vị trí cuộn khi chuyển tab. |

`tabs` cũng chấp nhận các prop border, kích thước/khoảng cách và vị trí ô chung, `$visible`, `$change`, `$model`, các nhóm DOM và `$tooltip`; nó không có `$disabled` hay `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

`contentContainerType: 'grid'` mặc định bọc mỗi thân tab trong một grid 12 cột, nên một thân grid toàn chiều rộng cần `gridColumnSpan: 12` (hoặc đặt `contentContainerType: 'block'`).

Xem [Tabs](/components/tabs).

## `table`

Constructor: `table({headers, columns, $field, ...options})`. `headers`, `columns` và `$field` là bắt buộc; `$model` có thể được kế thừa.

Giá trị model tại `$field` là mảng hàng. Các node trang trong nội dung ô nhận từng hàng làm `$model` của chúng, nên các ô liên kết trường hàng với `$field` tương đối với hàng. Tiêu đề, ô, tùy chọn và khóa i18n chấp nhận nội dung trang.

- `headers` — mảng ô tiêu đề; `title` chấp nhận nội dung trang, cộng các tùy chọn tiêu đề HxTable (`width`, ...).
- `columns` — mảng mục cột `{content}` hoặc hàm `(tableModel, rows, row, rowIndex) => column entries`. Cột có thể là ô thường, ô lồng nhau hoặc ô nhóm full-line.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `headers` | header cells | bắt buộc | Định nghĩa hàng tiêu đề. |
| `columns` | column entries or function | bắt buộc | Trình render ô; nội dung trang nhận từng hàng làm `$model`. |
| `$field` | string | bắt buộc | Đường dẫn model của mảng hàng. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | Khả năng hiển thị đường lưới. |
| `stripeRow` | `boolean` | `true` | Nền hàng xen kẽ. |
| `scrollHeight` | `number` | — | Chiều cao container cuộn. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | Ghim cột đầu/cuối. |
| `rowIndex` | `boolean` | `false` | Hiển thị cột chỉ số hàng. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | Kích thước cột chỉ số hàng. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | nested row options | `32`, `false`, `true` | Bố cục và hành vi hover của hàng lồng nhau. |
| `pagination` | table pagination config | — | Cấu hình `HxPagination` lồng nhau với khóa nội dung trang và `$field`/`$model` riêng. |
| `buttons` | table buttons config | — | Nút footer (`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Giữ hàng đợi xóa qua các trang. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | Bố cục nút footer. |
| `sortColumns` | sort column entries | — | Bật sắp xếp; các mục có `key`, `text` nội dung trang và `defaultMethod` (`asc`/`desc`). |
| `filterColumns` | filter column entries | — | Bật lọc; các mục có `key`, `text` nội dung trang, `type` (`words`, `select`, `m-select`, `range`), `defaultMethod` (`match`, `not-match`, `between`, `not-between`) và `options` trang. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | Chế độ kích hoạt tìm kiếm mờ. |
| `onCriteriaChanged` | function | — | Tải phía server khi tiêu chí sắp xếp/lọc/fuzzy/phân trang thay đổi. |
| `renderPrepare` | function | — | Chuẩn bị hàng phía client cho sắp xếp, lọc, tìm kiếm mờ và phân trang. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | Chế độ render biểu mẫu / bỏ đầu trang. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | Cài đặt lớp popup cho bảng sắp xếp/lọc. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | page content | i18n defaults | Mọi khóa văn bản bảng chấp nhận nội dung trang; mặc định là các khóa `~HxCommon.Table*` / `~HxCommon.*Button`. |
| `$check` fields | with-check fields | — | Wrapper kiểm tra hợp lệ; được kết hợp qua `HxWithCheckWithSupplyOn` vì không có wrapper bảng dựng sẵn. |
| `$label` fields | with-label fields | — | Hàng nhãn. |

Render phía client kết hợp `renderPrepare` với đối tượng `pagination` lồng nhau; render phía server thay hàng qua `onCriteriaChanged`. Bảng không có `$disabled`. Xem [Table](/components/table) để biết hình dạng tiêu chí đầy đủ và hợp đồng chuẩn bị.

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

Constructor: `pagination({$model?, $field?, ...options})`. `$model` là bắt buộc trừ khi được kế thừa; `$field` là tùy chọn.

Model (hoặc đối tượng con tại `$field`) giữ các trường `HxPaginationData`: `pageNumber`, `pageSize`, `totalPages` và `totalItems`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | Các giá trị được cung cấp trong select kích thước trang. |
| `showPageSize` | `boolean` | `false` | Hiển thị bộ chọn kích thước trang. |
| `read` / `write` | function | — | Tùy chỉnh lưu trữ phân trang. |
| `onPageNumberChange` | async callback | — | Callback thay đổi số trang; có thể reject để hoàn tác. |
| `onPageSizeChange` | async callback | — | Callback thay đổi kích thước trang; có thể reject để hoàn tác. |
| `onPageChanged` | async callback | — | Callback thay đổi trang kết hợp. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Vị trí chỉ báo đang tải. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | page content | i18n defaults | Các khóa văn bản total/page. |
| `alignContent` | flex align-content value | — | Bố cục nội dung phân trang. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | Khoảng cách giữa các điều khiển phân trang. |

Node phân trang hỗ trợ `$visible`, `$change`, `$model`/`$field`, các prop flex/bố cục chung, các nhóm DOM và `$tooltip`. Nó không hỗ trợ `$disabled`. Xem [Pagination](/components/pagination).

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
