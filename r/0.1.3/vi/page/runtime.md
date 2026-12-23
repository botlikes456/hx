# Runtime và kiểm tra hợp lệ

Các constructor chỉ dựng dữ liệu thuần. Runtime kiểm tra cây và render nó thành các phần tử React HX. Các điểm vào công khai được xuất khẩu từ gốc gói cùng với các kiểu node và lớp `HxPageRuntime`.

## Render

### `renderRoot(node, initializer?)`

Kiểm tra cây, render nó, và bọc kết quả trong `HxRoot`, nên phần tử trả về có thể được mount trực tiếp mà không cần thiết lập provider bổ sung. Node gốc phải là node `$hx-flex` hoặc `$hx-grid` (dùng `page.flex` hoặc `page.grid` để đánh dấu nó là gốc trang).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

Kiểm tra cây và render nó mà không bọc trong `HxRoot`. Dùng nó khi ứng dụng đã cung cấp một `HxRoot` (ví dụ bên trong app shell hoặc các demo tài liệu). Cả `renderRoot` lẫn `renderPage` đều chấp nhận [`PageInitOptions`](#page-initialization) tùy chọn. Khi cây không hợp lệ, chúng trả về một phần tử `<pre>` thay vì ném lỗi; văn bản của phần tử liệt kê mọi vấn đề kiểm tra hợp lệ thành các dòng `Path=..., Message=...` được đánh số:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

Việc render đi bộ cây đệ quy: các node trang phân phát tới renderer đã đăng ký cho `$nodeType` của chúng, mảng và slot nội dung được render đệ quy, và các node React được truyền qua nguyên vẹn.

### Khởi tạo trang

`renderRoot(node, initializer?)` và `renderPage(node, initializer?)` chấp nhận một đối tượng `PageInitOptions` cho thiết lập bất đồng bộ cấp trang:

| Option | Type | Behavior |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | Tùy chọn. Phân giải quyền hiện tại, được truyền cho việc tải model. |
| `params` | `() => PageParameters` | Tùy chọn. Đọc đồng bộ tham số trang, được truyền cho việc tải model. |
| `model` | `(params?, auth?) => Promise<M extends object>` | Tùy chọn. Tải model trang; kết quả được gắn làm `$model` gốc trước khi render. |
| `ReadyPage` | `FC<ReadyPageProps>` | Tùy chọn. Render `{page}` trong khi khởi tạo đang chờ. |
| `ErrorPage` | `FC<ErrorPageProps>` | Tùy chọn. Render `{page, error, reload}` khi `authorize`, `params` hoặc `model` ném lỗi; gọi `reload()` đặt lại và thử lại khởi tạo. |
| `Page` | `FC<PageProps>` | Wrapper nâng cao tùy chọn thay thế `PageWithHxRoot` mặc định (cho `renderRoot`) hoặc `PageWithoutHxRoot` (cho `renderPage`); nhận `{page, options}`. |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

Khởi tạo chạy khi trang mount và đặt lại/chạy lại mỗi khi prop `page` thay đổi. `authorize`, `params` và `model` chạy theo thứ tự đó; thất bại đặt trạng thái lỗi và render `ErrorPage` thay vì trang. Kiểm tra hợp lệ chạy trước khi khởi tạo, nên một trang có các hậu duệ liên kết `$field` nên mang một `$model` gốc giữ chỗ (như trên) hoặc vô hiệu hóa kiểm tra hợp lệ.

## Kiểm tra hợp lệ

### `validatePage(tree)`

Kiểm tra bất kỳ cây nào được tạo bởi constructor hoặc viết dưới dạng dữ liệu thuần và thu thập mọi vấn đề thay vì ném lỗi. Bộ thu thập trả về có `result()`:

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

Một node không có `$nodeType` báo cáo chính đường dẫn node:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

Hình dạng kết quả là:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

Đường dẫn xác định node và trường thất bại: đường dẫn gốc là `$nodeType` gốc; các con được địa chỉ hóa như `parent[index] > $hx-child`; các trường lồng nhau dùng `parent.field` hoặc `parent > $tooltip > $hx-child`.

Các kiểm tra của validatePage:

- Hình dạng node và sự hiện diện cùng đăng ký của `$nodeType`; các kiểu node lạ báo cáo `Unknown node type "..."`.
- Các trường bắt buộc, kiểu trường, giá trị enum, giá trị nguyên văn và giá trị nội dung (chuỗi không rỗng, node trang, node React, mảng).
- Trạng thái reactive, quy tắc thay đổi, quy tắc kiểm tra hợp lệ, khóa/vị trí/độ trễ tooltip, các nhóm DOM (`$attrs`/`$style`/`$events`) và các trường with-label/with-check.
- Liên kết model: `$model` là bắt buộc trừ khi một container tổ tiên cung cấp nó qua cơ chế truyền model; `$field` là bắt buộc trên các node biểu mẫu một trường.
- Id mẫu overlay: id phải duy nhất trên toàn bộ cây trang (trừ khi cùng một đối tượng node được tham chiếu hai lần, vốn vẫn bị từ chối như trùng lặp), bỏ qua dữ liệu model và phần tử React trong lúc đi bộ.

### Công tắc cấu hình

Kiểm tra hợp lệ và thông điệp hướng dẫn AI trên console `[hx-page]` được bật theo mặc định ngoài production và bị tắt trong production (`NODE_ENV=production` hoặc `import.meta.env.PROD` / `MODE=production`). Trong production, `validatePage(tree).result()` trả về `{valid: true, errors: []}` mà không đi bộ cây, và `renderPage` / `renderRoot` render trực tiếp.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

Thông điệp hướng dẫn được ghi log ở mỗi lần kiểm tra hợp lệ hoặc render bất kể kiểm tra hợp lệ thành công hay thất bại, độc lập với công tắc kiểm tra hợp lệ.

## Xuất khẩu và kiểu

Gốc gói (`@hxbl/page`) xuất khẩu:

- Constructor: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- Hằng số: `ICON_NAMES`.
- Runtime: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- Kiểu: các kiểu node và tùy chọn như `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode`, và các kiểu node/tùy chọn đặc thù thành phần.

`HxPageRuntime` là lớp đứng sau các helper runtime được xuất khẩu. Nó giữ registry node (`register(type, render, validate)`), các phương thức `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, các helper factory node (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) và các helper dùng chung (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...). Các trang chuẩn không cần gọi nó trực tiếp; nó công khai cho các tích hợp nâng cao và công việc node tùy chỉnh.

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
