# Khái niệm

DSL trang là dạng khai báo của các thành phần React HX: mỗi node render đúng một thành phần HX, nên một cây trang có logic tương đương với việc viết cùng các thành phần đó trong React/JSX. Trang này giải thích các quy ước dùng chung cho mọi node.

## Một trang là một cây dữ liệu thuần

Các constructor trả về đối tượng thuần với một bộ phân biệt `$nodeType`. Các con của container nằm trong `$children`, luôn ở cuối. Không constructor nào render gì; việc render chỉ xảy ra trong `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Bộ phân biệt có tiền tố `$` để không bao giờ xung đột với prop thành phần hay thuộc tính DOM. Các prop thành phần như `color`, `variant` và `$disabled` nằm ở cấp cao nhất của node.

Các node container là `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` và `drawer`. Các node giống container khác (`tabs`, ô bảng) thay vào đó mang nội dung trang lồng nhau trong các trường của chúng. Các slot nội dung chấp nhận chuỗi, số, phần tử React, mảng và node trang lồng nhau bất cứ nơi nào kiểu trường là `PageContentOrReactNode`.

## Quy ước gọi constructor

Mọi constructor nhận tùy chọn cha trước và con sau; một trong hai phần có thể bị bỏ trống ở nơi thành phần vẫn hợp lý nếu không có:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

Các factory có đối số đầu là nội dung theo cùng ý tưởng cho nhãn hoặc thông điệp của chúng:

| Call | First argument | Notes |
| --- | --- | --- |
| `button(text, options?)` | văn bản hoặc nội dung nhãn | `text` là bắt buộc. |
| `label(text?, options?)` | văn bản hoặc nội dung nhãn | Bỏ `text` khi liên kết qua `$model`/`$field`; `label(options)` cũng hợp lệ. |
| `badge(text?, options?)` | văn bản hoặc nội dung badge | Bỏ `text` khi liên kết qua `$model`/`$field`; `badge(options)` cũng hợp lệ. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | văn bản hoặc nội dung nhãn điều khiển | Bỏ văn bản khi điều khiển không có nhãn; `checkbox(options)` cũng hợp lệ. |
| `basic(tag, options?, children?)` | tag ngữ nghĩa | `tag` là một trong các giá trị `HxBasicTag` hoặc `fragment`. |
| `icon(name, options?)` | tên preset biểu tượng | Dùng một trong 62 tên biểu tượng dựng sẵn. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | chỉ tùy chọn | Các biến thể định dạng nhận mẫu trước: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | chỉ tùy chọn | `callout.<kind>({message, ...})` cung cấp kind dựng sẵn. |
| `page.flex.*` / `page.grid.*` | tùy chọn và/hoặc con | Đánh dấu node đã dựng là gốc trang. |

## Props và bốn nhóm

Các prop thành phần được làm phẳng ở cấp cao nhất của node. Bốn nhóm được giữ riêng vì chúng là mối quan tâm DOM hoặc thành phần cấp trang chứ không phải prop thành phần:

- `$attrs` — thuộc tính DOM truyền thẳng qua của phần tử được render.
- `$style` — CSS nội tuyến (`CSSProperties`).
- `$events` — trình xử lý sự kiện DOM với chữ ký `(event, model, context)`.
- `$tooltip` — văn bản, nội dung trang, hoặc `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` chấp nhận một đối tượng hoặc một mảng tên thuộc tính:

- Dạng đối tượng ánh xạ thuộc tính HTML tới giá trị thuần. Thuộc tính `data-*` ngoài ra còn chấp nhận một hàm `(model, context) => value`, được tính lại từ model ở mỗi thay đổi. Với giá trị `data-*`, `true` render thành giá trị thuộc tính rỗng, `false`/`null`/`undefined` bỏ thuộc tính, và các giá trị khác được chuyển thành chuỗi.
- Dạng mảng là viết tắt khi mọi thuộc tính là cờ chuỗi rỗng, ví dụ `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- Bên trong dạng đối tượng, `emptyValued` liệt kê các thuộc tính được ghi là chuỗi rỗng, nên cờ và thuộc tính có giá trị có thể trộn trong một đối tượng:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

Các thuộc tính tường minh được ưu tiên hơn cùng tên trong `emptyValued`. Các tên thuộc tính khả dụng phụ thuộc vào phần tử được render; phần `bases` của từ vựng liệt kê chúng theo từng loại phần tử.

Để styling tùy chỉnh hoặc định vị thành phần, hãy ưu tiên thuộc tính `data-*` hơn `className`. Các thành phần cũng tự động ghi thuộc tính `data-hx-*` của riêng chúng (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, dấu hiệu wrapper, dấu hiệu trạng thái, ...). Đừng truyền những thuộc tính được sinh đó qua `$attrs`.

### `$events`

Trình xử lý nhận `(event, model, context)`:

- `event` là sự kiện tổng hợp React.
- `model` là model reactive đã phân giải (tường minh hoặc kế thừa; `undefined` khi không có).
- `context` là ngữ cảnh HX (`overlay`, `checks`, tooltip, hierarchy, theme và ngôn ngữ).

Các tên `onXxx` khả dụng phụ thuộc vào phần tử được render. Trình xử lý `onClick` của nút và nhãn được bảo vệ bởi cơ chế sự kiện lặp lại (AEMT) của thành phần: khi một trình xử lý vẫn đang chạy, lần nhấn thứ hai bị bỏ qua; trình xử lý trả về promise giữ cơ chế bảo vệ cho đến khi promise hoàn tất.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

Dạng đối tượng chấp nhận đúng `content`, `position`, `zIndex`, `showDelay` và `hideDelay`. `content` có thể là văn bản, một node trang hoặc một node React. Biểu tượng và phần tử basic chỉ chấp nhận các nhóm DOM mà thành phần của chúng hỗ trợ; xem các mục của chúng để biết chi tiết.

## Props Hx dùng chung

Mỗi node chỉ liệt kê các prop dùng chung mà thành phần của nó thực sự chấp nhận. Chúng không khả dụng trên mọi node.

| Prop | Forms | Meaning |
| --- | --- | --- |
| `$model` | `HxObject` | Model reactive mà node đọc và ghi. Các container truyền nó (hoặc sub-model được phân giải từ `$field` riêng của chúng) xuống các con trực tiếp. |
| `$field` | chuỗi đường dẫn | Đường dẫn trường tương đối với `$model` của node; hỗ trợ `a.b`, `a.b.[0]`, `./`, `../` và `/abs`. Đường dẫn đã phân giải được phơi bày tự động dưới dạng `data-hx-model-path`. |
| `$visible` | boolean \| `(model) => boolean` \| monitor | Phần tử có hiển thị hay không (mặc định `true`). Phần tử ẩn nhận `data-hx-visible="no"`. |
| `$disabled` | boolean \| `(model) => boolean` \| monitor | Phần tử có bị vô hiệu hóa hay không (mặc định `false`). |
| `$readonly` | boolean \| `(model) => boolean` \| monitor | Trạng thái chỉ đọc trên input, format-input, textarea và picker ngày giờ. |
| `$change` | `{on, handle}` \| mảng quy tắc | Trình lắng nghe thay đổi model; trả về `'repaint'` (hoặc một mảng chứa nó) để yêu cầu vẽ lại. |
| Kích thước | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | Token kích thước (`xs`, `sm`, `md`, `lg`, `xl`). |
| Padding | `paddingX`, `paddingY`, `paddingT`, `paddingB` | Token padding (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Margin | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | Token margin (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |
| Border | `border`, `borderRadius` | Cờ border và token bo góc. |
| Vị trí ô | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | Vị trí ô bên trong cha flex hoặc grid. Chúng ánh xạ nội bộ tới các prop style `fGrow` / `gCol` của thành phần. |

Ghi chú áp dụng:

- Các thành phần `HxStdProps` thêm `$visible` + `$change`; `HxEditProps` thêm `$disabled`; các trường chỉ đọc thêm `$readonly`; các thành phần biểu mẫu một trường thêm `$model`/`$field` với `$field` bắt buộc.
- `HxCommonProps` thêm các prop kích thước, khoảng cách, border và vị trí ô; các node cũng có thể chấp nhận các nhóm DOM và `$tooltip` như liệt kê trong tập trường của chúng.
- `$disabled` vắng mặt trên `flex`, `grid`, `panel`, `tabs`, `table` và `pagination`. Các node overlay không nhận token kích thước/khoảng cách; chúng phơi bày các trường đặc thù overlay thay thế.
- Phần tử `basic` chỉ chấp nhận `$model` và các nhóm DOM; `icon` chỉ chấp nhận margin, `$style` và `$attrs` `data-hx-*`.
- Cơ chế truyền `$model` đi qua `flex`, `grid`, `box`, `panel`, `tabs` và `basic`. `$model` tường minh của con ghi đè cái được kế thừa. Mẫu overlay nhận model được truyền cho `context.overlay.show(id, model)`.

### Dạng trạng thái reactive

Các dạng boolean, hàm và monitor hoạt động giống nhau cho `$visible`, `$disabled` và `$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

Dạng hàm được đánh giá khi mount và khi danh tính hàm thay đổi, nhưng nó không được đánh giá lại khi model thay đổi. Dùng dạng monitor cho trạng thái điều khiển bởi model. Trong monitor, `on` là một đường dẫn hoặc mảng đường dẫn tương đối với `$model`; `handle` trả về boolean mới; `default` cung cấp giá trị ban đầu mà không gọi `handle`. Giá trị trả về `undefined` được xử lý như `true` cho `$visible` và `false` cho `$disabled`/`$readonly`.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` chấp nhận một quy tắc hoặc một mảng quy tắc. Nó yêu cầu `$model` để phân giải và đăng ký theo dõi các đường dẫn. Trả về `null`, `undefined`, không trả gì hoặc bất kỳ giá trị nào khác để không vẽ lại.

## Liên kết model và kế thừa

Tạo một model với `ERO.reactive` từ [`@hxbl/data`](/data/overview), liên kết container gốc với `$model`, và để các hậu duệ dùng `$field`:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

Một container có `$field` phân giải đường dẫn đó thành một sub-model trước khi truyền cho các con; các container lồng nhau tiếp tục cơ chế truyền. Do đó các node hậu duệ có thể bỏ `$model` và dùng `$field` tương đối với model được kế thừa. Cú pháp đường dẫn hỗ trợ đường dẫn chấm, chỉ số mảng (`items.[0].name`), tương đối chấm (`./name`), tương đối parent (`../name`) và tuyệt đối (`/customer.name`).

Khi một model được liên kết, phần tử được render nhận `data-hx-model-path` với đường dẫn đã phân giải, ví dụ `data-hx-model-path="customer.name"`. Nó bị bỏ khi không có model reactive nào được liên kết.

## Wrapper With-Label và With-Check

Các node biểu mẫu hỗ trợ gắn nhãn và kiểm tra hợp lệ chấp nhận trực tiếp các trường wrapper thay vì yêu cầu thêm node bố cục.

### Trường with-label

`$label`, `$labelTooltip` và `$labelBox` tồn tại trên label và badge và trên các trường biểu mẫu được hỗ trợ. Với `$label` hoặc `$labelTooltip`, node render qua `HxWithLabel`, thêm một hàng nhãn phía trên thành phần. Không có cả hai thì thành phần thuần render và `$labelBox` bị bỏ qua.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` là nội dung trang. `icon` chọn `'required'` (mặc định), `'info'`, `'question'`, hoặc bất kỳ nội dung trang/node React tùy chỉnh nào.

### Trường with-check

`$check`, `alwaysKeepMessageDOM`, `$checkBox` và `$checkMsg` tồn tại trên các node biểu mẫu có wrapper with-check; upload hỗ trợ `$check` và `$checkMsg` nhưng không hỗ trợ `$checkBox`.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` là một quy tắc duy nhất:

- `on` — (các) đường dẫn cần theo dõi; mặc định là `$field` của node. Liệt kê mọi trường mà `handle` đọc.
- `handle(event, model, context)` — trả về `undefined` để đạt, một chuỗi cho thông điệp lỗi, hoặc `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — giới hạn những lần phân phát `context.checks.check(...)` thủ công nào chạy quy tắc; thay đổi giá trị bỏ qua nó.
- `alwaysKeepMessageDOM` — luôn render phần tử thông điệp để tránh dịch chuyển bố cục.

Chạy nhiều kiểm tra của một trường bên trong một `handle` và trả về lỗi đầu tiên.

## Quốc tế hóa

Các chuỗi truyền cho thành phần là khóa i18n khi có tiền tố `~`, ví dụ `label('~Common.Save')`. Tiền tố `~` được phân giải qua gói ngôn ngữ HX đã cài; thoát dấu ngã nguyên văn bằng `\~`. Các giá trị liên kết model có thể chọn tham gia dịch bằng `valueUseI18N` trên label, badge và button.

## Kiểm tra hợp lệ và render

`validatePage(tree)` thu thập mọi vấn đề tìm được thay vì ném lỗi. `renderRoot` và `renderPage` kiểm tra hợp lệ trước và trả về một phần tử lỗi `<pre>` liệt kê mọi vấn đề khi cây không hợp lệ. Xem [Runtime và kiểm tra hợp lệ](/page/runtime).

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
