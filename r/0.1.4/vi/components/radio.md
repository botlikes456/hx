# Radio

## Cách dùng cơ bản

Nút radio đơn lẻ liên kết với một trường model.

`HxWithCheckRadio` bổ sung kiểm tra hợp lệ (xem [WithCheck](/components/with-check)).

```tsx
<HxRadio $model={form} $field="gender" values={['male', 'female']} text="Male" />

// Allow deselect by clicking the already-checked radio
<HxRadio
  $model={form} $field="option"
  values={['A', undefined]}
  allowUnchecked
  text="Option A"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | Giá trị thứ 1 = đã chọn, thứ 2 = chưa chọn. Phần tử thứ 3 tùy chọn `(modelValue) => boolean` chỉ được gọi khi giá trị model không bằng cả hai giá trị đầu |
| `allowUnchecked` | `boolean` | `false` | Cho phép bỏ chọn radio đã chọn; áp dụng cho click và bàn phím |
| `text` | `ReactNode` | — | Văn bản nhãn cạnh nút radio |
| `enterToSwitchValue` | `boolean` | `false` | Phím Enter bật/tắt |
| `spaceToSwitchValue` | `boolean` | `true` | Phím Space bật/tắt |
| `$visible` | `VisiblePropValue<T>` | `true` | Cùng ba dạng như `$disabled`, qua `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | Chặn click và bàn phím, đồng thời loại điều khiển khỏi thứ tự tab |
| `$change` | `ChangePropValue<T>` | — | Trình lắng nghe được gọi với `(event, model, context)` khi đường dẫn được theo dõi thay đổi |

## Render và sự kiện

Điều khiển render `<span role="radio">` ARIA, không phải `<input>` native. Việc bật/tắt chỉ gọi `ERO.setValue` và render lại, nên không phát sự kiện `change` native — hãy phản ứng qua `$model` / `$field` hoặc `onClick` trên phần tử gốc.

## Cấu hình toàn cục

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## Cho phép bỏ chọn

## Có kiểm tra hợp lệ

Kiểm tra hợp lệ chạy khi thay đổi. Nhấn lại radio đã chọn để bỏ chọn nó.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="option" values={['A', void 0]} allowUnchecked text="Option A"/>
		<HxRadio $model={model} $field="option" values={['B', void 0]} allowUnchecked text="Option B"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({gender: 'male'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="gender" values={['male', void 0]} text="Male"/>
		<HxRadio $model={model} $field="gender" values={['female', void 0]} text="Female"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckRadio
			$model={model}
			$field="option"
			values={['A', void 0]} allowUnchecked text="Choose A"
			$check={{handle: (_event, m) => (m as {option?: string}).option ? void 0 : 'An option is required'}}
		/>
	</div>
);
```
