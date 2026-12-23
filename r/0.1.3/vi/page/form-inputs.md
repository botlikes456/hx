# Đầu vào biểu mẫu

Các node điều khiển biểu mẫu liên kết trực tiếp với một model reactive: `$field` là bắt buộc và đặt tên đường dẫn cần đọc/ghi, trong khi `$model` có thể bị bỏ khi được kế thừa từ một container tổ tiên (`flex`, `grid`, `box`, `panel`, `tabs` hoặc `basic`). Tất cả chúng đều hỗ trợ `$visible`, `$disabled`, `$change`, các trường with-label và các trường with-check được mô tả trong [Khái niệm](/page/concepts), trừ khi có ghi chú khác.

## `input`

Constructor: `input(options)`, `input.text(options)`, `input.pwd(options)`.

- `input` để `type` cho `HxInput`; `input.text` ghi `text`; `input.pwd` ghi `password`.
- `input.number(pattern, options)`, `input.integer(pattern, options)` và `input.datetime(pattern, options)` là các factory format-input được mô tả bên dưới; chúng cũng có sẵn trên cùng đối tượng namespace `input`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | Model reactive; có thể được kế thừa. |
| `$field` | string | bắt buộc | Đường dẫn trường cần liên kết. |
| `placeholder` | page content | — | Placeholder hiển thị khi rỗng; chuỗi giữ ngữ nghĩa i18n `~key`. |
| `prefix`, `suffix` | page content arrays | — | Nội dung hiển thị trước/sau input bên trong wrapper HxInputBox. |
| `selectAll` | `boolean` | `true` | Chọn toàn bộ văn bản khi focus. |
| `emitChangeOnBlur` | `boolean` | `false` | Chỉ cập nhật model khi blur hoặc Enter; nếu không áp dụng `emitChangeDelay`. |
| `emitChangeDelay` | `number` | `150` | Độ trễ hoãn tính bằng mili giây trước khi chốt; giá trị âm bị giới hạn về `0`. |
| `toModel` | `(value, context) => any` | — | Chuyển giá trị hiển thị thành giá trị model được lưu. |
| `fromModel` | `(value, context) => string` | — | Chuyển giá trị model thành giá trị hiển thị. |
| `$box` | DOM groups object | — | `$attrs` / `$style` / `$events` của div wrapper HxInputBox. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check fields | — | Wrapper with-check và thông điệp kiểm tra hợp lệ. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | Hàng nhãn phía trên input. |

Việc render tự động chọn đúng thành phần HX: `HxInput` thuần, `HxWithCheckInput`, hoặc tổ hợp `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` tương ứng.

### Nhãn tiền tố và hậu tố nhúng

Với trang trí nhúng, bọc nội dung trong `label(...)` và truyền các hook style chọn tham gia qua `$attrs`:

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — mọi `HxLabel` nhúng bên trong prefix/suffix.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — chỉ nhãn văn bản của phía đó (không bao giờ nhãn biểu tượng). Các nhãn văn bản liền kề cùng phía tự động bỏ padding bị trùng lặp.
- `data-hx-label-svg-icon` — nhãn nhúng chỉ có biểu tượng; chỉ kết hợp với `data-hx-label-input-embed`.
- Nếu bất kỳ thuộc tính nào cần giá trị, dùng dạng đối tượng với `emptyValued` cho các cờ.

Các thuộc tính tương tự hoạt động trên node `input` và format-input vì tất cả đều render qua `HxInputBox`. Xem [Thành phần Input](/components/input) và [Format Input](/components/format-input).

## Format Input

Constructor:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

Mẫu là đối số đầu tiên; `$field` là bắt buộc trong `options`. Chúng chấp nhận cùng các tùy chọn input chung như `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, các trường `$check`, các trường `$label`) và thêm:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `pattern` | chuỗi mẫu hoặc mẫu đã phân tích | bắt buộc | Mẫu `@n...`, `@i...` hoặc `@d...`. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | Định dạng giá trị model cho mẫu ngày giờ; chỉ hợp lệ cho mẫu ngày giờ. |
| `defaultValue` | temporal default | — | Các phần mặc định cho mẫu ngày giờ; chỉ hợp lệ cho mẫu ngày giờ. |
| `charPlaceholderOnEmpty` | `boolean` | — | Hiển thị placeholder dấu gạch dưới khi input mẫu ngày giờ rỗng; chỉ hợp lệ cho mẫu ngày giờ. |

Kiểm tra hợp lệ cũng kiểm tra các tùy chọn đặc thù mẫu: `valueFormat`, `defaultValue` và `charPlaceholderOnEmpty` bị từ chối trên mẫu số và số nguyên. Node render `HxFormatInput`, hoặc các tổ hợp with-check / with-label khi cần.

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

Về cú pháp mẫu, xem tài liệu [Format Input](/components/format-input).

## `textarea`

Constructor: `textarea(options)`. `$field` là bắt buộc; `$model` có thể được kế thừa.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | Số hàng hiển thị ban đầu. |
| `autoRows` | `boolean \| number` | — | Hành vi tự giãn; một số đặt giới hạn số hàng. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | Hành vi thay đổi kích thước CSS. |
| `charLimit` | `number` | — | Số ký tự tối đa. |
| `placeholder` | page content | — | Văn bản placeholder. |
| `selectAll` | `boolean` | `true` | Chọn toàn bộ văn bản khi focus. |
| `emitChangeOnBlur` | `boolean` | `false` | Chỉ chốt khi blur/Enter. |
| `emitChangeDelay` | `number` | `150` | Độ trễ hoãn tính bằng mili giây. |
| `$box` | DOM groups object | — | Các nhóm DOM của div wrapper; khi có kiểm tra hợp lệ, `$checkBox` được gộp vào nó. |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check fields | — | Wrapper kiểm tra hợp lệ và thông điệp. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | Hàng nhãn. |

Render `HxTextarea`, `HxWithCheckTextarea`, hoặc tổ hợp with-label. Xem [Textarea](/components/textarea).

## `checkbox`

Constructor: `checkbox(text?, options?)` hoặc `checkbox(options)`. `$field` là bắt buộc; `$model` có thể được kế thừa.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | page content | — | Văn bản nhãn, node trang hoặc node React; đối số constructor đầu tiên tùy chọn. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | Cặp giá trị đã chọn/chưa chọn. Phần tử thứ ba là vị từ quyết định một giá trị model có được coi là đã chọn hay không. |
| `enterToSwitchValue` | `boolean` | `false` | Enter có bật/tắt giá trị hay không. |
| `spaceToSwitchValue` | `boolean` | `true` | Space có bật/tắt giá trị hay không. |
| `$check` fields | with-check fields | — | Wrapper kiểm tra hợp lệ và thông điệp. |
| `$label` fields | with-label fields | — | Hàng nhãn. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

Render `HxCheckbox` hoặc `HxWithCheckCheckbox` với bọc with-label tùy chọn. Xem [Checkbox](/components/checkbox).

## `radio`

Constructor: `radio(text?, options?)` hoặc `radio(options)`. `$field` là bắt buộc; `$model` có thể được kế thừa.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | page content | — | Văn bản nhãn, node trang hoặc node React; đối số constructor đầu tiên tùy chọn. |
| `values` | `HxRadioValuePair` | `[true, false]` | Cặp giá trị đã chọn/chưa chọn, tùy chọn với một vị từ. |
| `allowUnchecked` | `boolean` | `false` | Cho phép xóa radio đã chọn. |
| `enterToSwitchValue` | `boolean` | `false` | Enter có chọn radio hay không. |
| `spaceToSwitchValue` | `boolean` | `true` | Space có chọn radio hay không. |
| `$check` fields | with-check fields | — | Wrapper kiểm tra hợp lệ và thông điệp. |
| `$label` fields | with-label fields | — | Hàng nhãn. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

Render `HxRadio` hoặc `HxWithCheckRadio` với bọc with-label tùy chọn. Xem [Radio](/components/radio).

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```
