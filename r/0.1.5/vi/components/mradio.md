# MRadio

## Cách dùng cơ bản

Nhóm nút radio chọn một. Render danh sách nút radio từ một nguồn tùy chọn.

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |
| `options` | `HxSelectOptions<T>` | — | Nguồn tùy chọn ([xem Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | Tải lại tùy chọn khi đường dẫn được chỉ định thay đổi |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | Cách xử lý giá trị hiện tại khi tùy chọn thay đổi |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | Hướng bố cục |
| `lanes` | `number` | — | Số cột grid, 1–10 (cho bố cục `dir-x`, bị bỏ qua khi hướng là dọc) |
| `gapX` | size token | — | Khoảng cách ngang giữa các tùy chọn |
| `gapY` | size token | — | Khoảng cách dọc giữa các tùy chọn |
| `enterToSwitchValue` | `boolean` | `false` | Phím Enter bật/tắt |
| `spaceToSwitchValue` | `boolean` | `true` | Phím Space bật/tắt |
| `$disabled` | `DisabledPropValue<T>` | — | Vô hiệu hóa toàn bộ nhóm |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | Văn bản trạng thái đang tải |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | Văn bản không có tùy chọn |

`option.$disabled` vô hiệu hóa một tùy chọn riêng lẻ. So sánh lựa chọn dùng `===` nghiêm ngặt. Không có `toModel` / `fromModel`, và không có `allowUnchecked` ở cấp nhóm — nhấn vào tùy chọn đã chọn không bao giờ bỏ chọn nó.

## Điều hướng bàn phím

Không có điều hướng mũi tên ở cấp nhóm. Mỗi tùy chọn là một điểm dừng tab riêng; Enter/Space chọn tùy chọn đang focus.

## Render

Mỗi tùy chọn render `<span role="radio">` ARIA, không phải input native. Trình lắng nghe sự kiện riêng lẻ hiếm khi cần — lựa chọn được xử lý bởi liên kết `$model`/`$field`.

## Cấu hình toàn cục

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` được phân giải theo từng tùy chọn từ mặc định của radio — hãy cấu hình chúng qua `configHxRadio`, không qua `configHxMRadio`. Tồn tại biến thể `HxWithCheckMRadio` được bọc sẵn (xem [WithCheck](/components/with-check)).

## Xem thêm

- [HxMCheckbox](/components/mcheckbox) — biến thể chọn nhiều
- [HxRadio](/components/radio) — nút radio đơn lẻ

## Bố cục dọc

## Có kiểm tra hợp lệ

Kiểm tra hợp lệ chạy khi thay đổi. Chọn Large.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
