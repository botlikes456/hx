# WithLabel

## Cách dùng cơ bản

HOC nhãn đặt một hàng nhãn phía trên bất kỳ thành phần reactive nào. Nhãn được render qua `HxLabel`, nên các chuỗi bắt đầu bằng `~` được dịch thành khóa i18n. Một tooltip tùy chọn gắn với biểu tượng cạnh nhãn.

---

## HxWithLabel (HOC)

Bọc bất kỳ thành phần reactive nào với một hàng nhãn: hàng đầu chứa `$label` và biểu tượng tooltip, hàng thứ hai chứa thành phần được bọc. Wrapper là container flex dọc; thành phần được bọc chiếm toàn bộ chiều rộng. HOC phân giải `$visible`, `$disabled` và `$readonly` và truyền các boolean đã phân giải tới thành phần được bọc, đồng thời tự tiêu thụ các prop bố cục (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), ghi chúng lên `<div data-hx-with-label-box="">` của wrapper.

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | Nội dung nhãn được render qua `HxLabel`. Thêm tiền tố `~` cho khóa i18n |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | Tooltip hiển thị trên biểu tượng nhãn; bỏ trống để ẩn biểu tượng |
| `$domLabelBox` | HTML attributes | — | Thuộc tính bổ sung trên `<div>` của wrapper |

### `$labelTooltip`

Mở rộng các tùy chọn tooltip dùng chung (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) với một trường `icon`. Tooltip chỉ gắn với biểu tượng.

| `icon` | Rendered icon | Color |
|--------|---------------|-------|
| `'required'` (mặc định) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| bất kỳ `ReactNode` | render nguyên văn | — |

`info` và `question` nhận thêm margin đầu nội tuyến để đường bao tròn của chúng không nằm quá sát văn bản nhãn.

### Thuộc tính data

| Attribute | Usage |
|-----------|-------|
| `data-hx-with-label-box` | `<div>` wrapper; nhận props bố cục và props HTML của wrapper |
| `data-hx-with-label-row` | `<div>` hàng đầu chứa nhãn và biểu tượng |
| `data-hx-with-label-text` | span `HxLabel` của nhãn |
| `data-hx-with-label-icon` | span `HxLabel` của biểu tượng |
| `data-hx-with-label-icon-kind` | Loại biểu tượng dựng sẵn: `required` / `info` / `question`; vắng mặt với biểu tượng tùy chỉnh |

---

## Tạo thành phần có nhãn

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

Giữ một thành phần được bọc cho mỗi module (hoặc mỗi `const`) thay vì gọi `HxWithLabel` bên trong hàm render, để React giữ danh tính thành phần ổn định.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
