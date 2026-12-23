# Bố cục

Các node bố cục phản chiếu các thành phần bố cục HX. Chúng chấp nhận các prop kích thước, khoảng cách, border và vị trí ô dùng chung được mô tả trong [Khái niệm](/page/concepts), cộng các tùy chọn đặc thù container bên dưới. Các container flex, grid, box, panel và basic truyền model của chúng (được phân giải qua `$field` riêng của chúng trước nếu được đặt) xuống các con.

## Gốc trang

Gốc trang là node `$hx-flex` hoặc `$hx-grid` ngoài cùng. Hãy dựng nó bằng namespace `page` để gốc nhận dấu hiệu `data-hx-page`:

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

Constructor: `flex`, `flex.horizontal`, `flex.vertical`. Gọi `flex(options?, children?)` hoặc `flex(children)`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Được đặt bởi `flex.horizontal` (`dir-x`) và `flex.vertical` (`dir-y`); đừng bao giờ viết tay. |
| `wrap` | `boolean` | `true` | Cho phép các con xuống dòng thành nhiều dòng. |
| `justifyContent` | flex justify value | `'normal'` | Phân bố theo trục chính (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | flex align value | `'normal'` | Căn chỉnh theo trục phụ (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | flex align-content value | `'normal'` | Phân bố các dòng xuống dòng theo trục phụ (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | Token khoảng cách ngang/dọc (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

Constructor `flex` trần để `direction` cho `HxFlex`. Các tùy chọn bố cục cũng xuất hiện dưới dạng thuộc tính `data-hx-*` trên phần tử được render. Các con có thể dùng `flexGrow` và `flexAlignSelf` cho vị trí theo từng ô.

## `grid`

Constructor: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. Gọi `grid(options?, children?)` hoặc `grid(children)`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | Được ghi bởi `grid.c12`/`c15`/`c16`; constructor trần để nó cho `HxGrid`. |
| `justifyItems` | grid justify-items value | `'normal'` | Căn chỉnh các item theo trục nội tuyến (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | grid justify-content value | `'normal'` | Phân bố các cột (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | Căn chỉnh các item theo trục khối. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | Phân bố các hàng. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | Khoảng cách cột và hàng. |

Các con tự đặt vị trí bằng `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` và `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

Constructor: `box(options?, children?)` hoặc `box(children)`.

Một container nhóm `HxBox` với các prop kích thước, khoảng cách, border và ô dùng chung. Nó truyền model đã phân giải xuống các con trực tiếp, nên các input lồng nhau có thể bỏ `$model`.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

Constructor: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

Một panel có thể thu gọn với hàng đầu trang và thân dạng grid. Các con render bên trong `HxGrid` của thân và kế thừa model của panel.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | page content | — | Tiêu đề panel; chấp nhận một node trang lồng nhau. |
| `collapsible` | `boolean` | `false` | Panel có thể thu gọn hay không. |
| `defaultCollapsed` | `boolean` | `false` | Trạng thái thu gọn ban đầu. |
| `restoreScroll` | `boolean` | `true` | Khôi phục vị trí cuộn khi bật/tắt. |
| `headerJustifyContent` | flex justify value | `'space-between'` | Căn chỉnh trục chính của đầu trang. |
| `headerAlignItems`, `headerAlignContent` | flex align values | `'start'` | Căn chỉnh trục phụ của đầu trang. |
| `headerGapX`, `headerGapY` | `HxGap` | — | Khoảng cách đầu trang. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | Token padding đầu trang. |
| `$header` | DOM groups object | — | `$attrs`, `$style`, `$events` của div đầu trang. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Số cột grid của thân. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | grid alignment values | `'normal'` | Căn chỉnh grid thân. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | Khoảng cách thân. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | Token padding thân. |
| `$body` | DOM groups object | — | `$attrs`, `$style`, `$events` của lưới thân. |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

Constructor: `separator(options?)`. Một node lá không có con.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Đường phân cách ngang hoặc dọc. |
| `color` | `HxColor` | — | Token màu đường phân cách. |
| `size` | `HxSize` | — | Độ dài đường (ngang) hoặc chiều cao dọc. |

Khoảng cách dùng `marginX` / `marginY`.

## `basic`

Constructor: `basic(tag, options?, children?)`.

Render một phần tử basic HX ngữ nghĩa. `tag` là một trong `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt`, hoặc `fragment`.

Các phần tử basic không hỗ trợ token kích thước/khoảng cách của HxCommonProps, `$visible` hay `$disabled`; chúng chỉ chấp nhận `$model` và các nhóm `$attrs` / `$style` / `$events`. Trình xử lý `$events` vẫn dùng chữ ký `(event, model, context)`. Tag `fragment` render `HxFragment` và yêu cầu một model (riêng hoặc kế thừa).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

Constructor: `icon(name, options?)`. `name` là một trong 62 preset biểu tượng dựng sẵn (`ICON_NAMES` được xuất khẩu bởi `@hxbl/page`). Biểu tượng là nội dung, tốt nhất nên dùng bên trong nút, nhãn và callout.

Biểu tượng chỉ chấp nhận `marginT`/`marginR`/`marginB`/`marginL`, `$style` và `$attrs` `data-hx-*` (một đối tượng hoặc một mảng tên `data-hx-*`). Chúng không hỗ trợ các prop chung khác, tooltip hay trình xử lý sự kiện. Xem trang [Biểu tượng](/components/icons) để có danh sách preset đầy đủ.

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```
