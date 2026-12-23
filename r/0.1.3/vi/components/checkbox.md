# Checkbox

## Cách dùng cơ bản

Checkbox đơn lẻ liên kết với một trường model. Giá trị được đối chiếu với một cặp giá trị có thể cấu hình.

`HxWithCheckCheckbox` bổ sung kiểm tra hợp lệ (xem [WithCheck](/components/with-check)).

```tsx
// Boolean toggle (checked=true, unchecked=false)
<HxCheckbox $model={form} $field="agreed" text="I agree to the terms" />

// Custom value pair
<HxCheckbox $model={form} $field="status" values={['active', 'inactive']} text="Active" />

// Custom checked test as the 3rd element
<HxCheckbox
  $model={form}
  $field="selectAll"
  values={[true, false, (modelValue) => isPartialSelection(modelValue)]}
  text="Select All"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | Giá trị thứ 1 = đã chọn, thứ 2 = chưa chọn. Phần tử thứ 3 tùy chọn `(modelValue) => boolean` chỉ được gọi khi giá trị model không bằng cả hai giá trị đầu |
| `text` | `ReactNode` | — | Văn bản nhãn hiển thị cạnh checkbox |
| `enterToSwitchValue` | `boolean` | `false` | Phím Enter bật/tắt giá trị |
| `spaceToSwitchValue` | `boolean` | `true` | Phím Space bật/tắt giá trị |

## Render và sự kiện

Điều khiển render `<span role="checkbox">` ARIA, không phải `<input>` native; việc bật/tắt gọi `ERO.setValue` và render lại. Do đó không phát sự kiện `change` native — hãy phản ứng qua `$model` / `$field` hoặc `onClick` trên phần tử gốc.

`$disabled` chặn click và bàn phím, đồng thời loại điều khiển khỏi thứ tự tab. `$visible` có sẵn qua `HxEditSingleFieldProps`.

Mọi sự kiện `<div>` chuẩn đều được chuyển tiếp — thường dùng: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## Cấu hình toàn cục

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## Cặp giá trị tùy chỉnh

## Có kiểm tra hợp lệ

Kiểm tra hợp lệ chạy khi thay đổi. Bỏ chọn hộp kiểm.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({status: 'active'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="status" values={['active', 'inactive']} text="Active"/>
		<HxCheckbox $model={model} $field="status" values={['inactive', 'active']} text="Inactive"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true, subscribed: false});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="agreed" text="I agree to the terms"/>
		<HxCheckbox $model={model} $field="subscribed" text="Subscribe to updates"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckCheckbox
			$model={model}
			$field="agreed"
			text="I agree to the terms"
			$check={{handle: (_event, m) => (m as {agreed?: boolean}).agreed ? void 0 : 'Please accept the terms'}}
		/>
	</div>
);
```
