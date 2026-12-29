# @hxbl/page

`@hxbl/page` là một DSL trang nhỏ, dễ đọc cho hệ thống thiết kế HX. Một trang được viết dưới dạng một cây thuần, nên mã trên màn hình có cùng hình dạng với trang trên màn hình. Các constructor trả về đối tượng thuần và không bao giờ tự render bất cứ thứ gì; `renderRoot` kiểm tra cây và render nó qua chính các thành phần React HX được tài liệu hóa dưới [`@hxbl/components`](/components/overview).

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## Cài đặt

```bash
pnpm add @hxbl/page
```

`@hxbl/components` và `@hxbl/data` được kéo vào tự động như phụ thuộc runtime. Import stylesheet thành phần một lần trong điểm vào ứng dụng của bạn, ví dụ `import '@hxbl/components/hx-components.css';`. DSL trang render các thành phần HX nhưng không đóng gói CSS của chúng.

## Bắt đầu nhanh

Ví dụ dựng một gốc flex cột với hàng hành động và render nó bằng `renderRoot`. `renderRoot` kiểm tra cây, render nó, và bọc kết quả trong `HxRoot`, nên phần tử trả về có thể được mount trực tiếp. Dùng `renderPage` khi ứng dụng đã cung cấp `HxRoot`.

## Chọn bố cục trang

Gốc trang phải chọn chế độ bố cục của nó trước:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

Mọi constructor nhận tùy chọn cha trước và con sau. Một trong hai phần có thể bị bỏ trống, nên `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` và `page.flex.vertical({gapY: 'md'}, [...])` đều hợp lệ.

`page.flex` và `page.grid` dựng cùng các node `$hx-flex` và `$hx-grid` như các constructor lồng `flex` và `grid`; chỉ khác ở dấu hiệu `data-hx-page` mà chúng thêm vào node gốc. Gốc trang chỉ đơn giản là node flex hoặc grid ngoài cùng — không có kiểu node trang riêng.

## Tùy chọn, props và nhóm

Đối tượng tùy chọn làm phẳng các prop thành phần ở cấp cao nhất (`gapX`, `alignItems`, `$visible`, `$model`, ...). Thuộc tính DOM, CSS, trình xử lý sự kiện và tooltip là các nhóm riêng:

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — thuộc tính DOM truyền thẳng qua, bao gồm các giá trị `data-*` reactive.
- `$style` — CSS nội tuyến.
- `$events` — trình xử lý `onXxx` với chữ ký `(event, model, context)`.
- `$tooltip` — văn bản, một node trang, hoặc `{content, position, showDelay, hideDelay}`.

Mọi node chấp nhận các nhóm mà phần tử được render của nó hỗ trợ; xem [Khái niệm](/page/concepts) để biết quy tắc đầy đủ và các prop dùng chung có tiền tố `$`.

## Danh mục node

| Node | Meaning |
| --- | --- |
| `page.flex.vertical(children)` hoặc `(options, children)` | Trang flex bố trí từ trên xuống dưới. |
| `page.flex.horizontal(children)` hoặc `(options, children)` | Trang flex bố trí từ trái sang phải. |
| `page.grid(children)` hoặc `(options, children)` | Trang grid; `page.grid.c12/c15/c16` cố định số cột. |
| `flex` / `flex.horizontal` / `flex.vertical` | Container flex lồng nhau. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | Container grid lồng nhau. |
| `box` | Container nhóm có tạo kiểu với truyền model. |
| `panel` | Panel có thể thu gọn với đầu trang và thân grid. |
| `separator` | Đường phân cách ngang/dọc. |
| `basic(tag, options?, children?)` | Phần tử basic ngữ nghĩa (`div`, `section`, `h1`-`h6`, danh sách, ...) hoặc `fragment`. |
| `icon(name, options?)` | Preset biểu tượng SVG dựng sẵn. |
| `label(text?, options?)` / `badge(text?, options?)` | Nhãn văn bản và badge (liên kết model, hỗ trợ i18n/định dạng). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | Banner callout biểu tượng + thông điệp; `callout.info/success/question/warn/error` cung cấp kind dựng sẵn. |
| `optionsLabel({options, $field, ...})` | Văn bản hiển thị của (các) tùy chọn đã chọn. |
| `button(text, options?)` | Nút; `text` là chuỗi, React node hoặc node trang. |
| `actions({tailing, ...})` | Menu hành động thả xuống với hỗ trợ popup/bàn phím native. |
| `buttonBar` / `buttonBar.compact` | Thanh nút với các nhóm leading/tailing. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | Input văn bản/mật khẩu liên kết `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | Input định dạng số, số nguyên hoặc ngày giờ; mẫu ngày giờ sở hữu `valueFormat`, `defaultValue` và `charPlaceholderOnEmpty`. |
| `textarea(options)` | Input văn bản nhiều dòng. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | Điều khiển checkbox/radio đơn lẻ. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | Điều khiển nhiều và menu thả xuống dựa trên tùy chọn với tùy chọn tĩnh/đồng bộ/bất đồng bộ. |
| `datetime({...})` / `date({...})` / `time({...})` | Picker ngày giờ, ngày và giờ với popup lịch/thời gian; mặc định hiển thị là `@d/ymd :hns`, `@d/ymd` và `@d:hns`. |
| `upload({upload, download, ...})` | Upload dạng nút, kéo và thả hoặc gallery. |
| `tabs({content, ...})` | Tab với đầu trang/thân nội dung trang. |
| `table({headers, columns, ...})` | Bảng dữ liệu với sắp xếp, lọc, tìm kiếm mờ, phân trang và hành động footer. |
| `pagination(options)` | Điều khiển phân trang với liên kết model và callback. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | Mẫu overlay với id duy nhất; các handle đặt tên viết tắt cố định id theo tên phương thức, và preset dùng handle lồng nhau hoặc `id` rõ ràng khi gọi trực tiếp. |
| `hxc(component, options?, children?)` | Lối thoát cho thành phần React HX với các prop trang dùng chung. |
| `rc(type, props?, children?)` | Lối thoát nâng cao cho thành phần/tag React chuẩn. |

## Bản đồ tài liệu

| Area | Page | Contents |
| --- | --- | --- |
| Hướng dẫn | [Tổng quan](/page/overview) | Cài đặt, bắt đầu nhanh, gốc bố cục, danh mục node. |
| Hướng dẫn | [Khái niệm](/page/concepts) | Cây dữ liệu thuần, prop dùng chung, liên kết model, kiểm tra hợp lệ và render. |
| Bố cục | [Bố cục](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, token bố cục. |
| Hiển thị | [Hiển thị](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| Biểu mẫu | [Đầu vào biểu mẫu](/page/form-inputs) | `input`, input định dạng, `textarea`, `checkbox`, `radio`. |
| Biểu mẫu | [Tùy chọn biểu mẫu và bộ chọn](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| Cấu trúc | [Hành động và cấu trúc](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| Overlay | [Lớp phủ](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, handle đặt tên, `context.overlay`. |
| Phát triển | [Lối thoát](/page/escape-hatch) | `hxc` và `rc`. |
| Phát triển | [Runtime và kiểm tra hợp lệ](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, kết quả lỗi. |
| Phát triển | [Từ vựng AI](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, schema, hướng dẫn và mẫu. |

## Dữ liệu thuần và soạn thảo bằng AI

Vì cây là dữ liệu thuần, nó có thể được kiểm tra, test, lưu trữ và sinh bởi AI:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

Từ vựng đọc được bằng máy là một tài sản JSON tĩnh được phát hành tại `@hxbl/page/ai/vocabulary.json`; nó khả dụng mà không cần chạy thư viện và không dựa vào các xuất khẩu runtime. Xem [Từ vựng AI](/page/ai-vocabulary).

## Giấy phép

Sử dụng phi thương mại được cấp phép theo các điều khoản MIT. Sử dụng thương mại yêu cầu đăng ký và chứng nhận miễn phí. Mỗi dự án thương mại phải được đăng ký riêng. Xem [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
