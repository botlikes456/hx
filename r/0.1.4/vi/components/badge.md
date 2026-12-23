# Badge

## Cách dùng cơ bản

Thẻ/nhãn nhỏ để chỉ báo trạng thái. Render `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Nội dung badge |
| `color` | `HxColor` | `'primary'` | Màu chữ và nền |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Kiểu hiển thị |
| `size` | `'sm' \| 'std'` | `'sm'` | Biến thể kích thước |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | Bo góc. `'round'` = nhãn bo tròn hoàn toàn |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Padding ngang |
| `valueUseI18N` | `boolean` | `false` | Áp dụng i18n cho giá trị đọc từ `$model` / `$field` |
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model cho văn bản reactive |

Ngoài ra còn chấp nhận mọi prop của `HxLabel` trừ `opaque`, `borderRadius`. `variant="solid"` (mặc định) render label bên dưới ở dạng không trong suốt, nên màu lấp đầy badge; `outline` và `dashed` thì không.

## Sự kiện DOM gốc

Mọi sự kiện `<span>` chuẩn đều được chuyển tiếp: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. Trong thực tế, Badge thường là phần tử chỉ để hiển thị.

## Cấu hình toàn cục

Đặt mặc định cho mọi `HxBadge`. Mặc định được đọc lúc render, nên cấu hình có hiệu lực toàn cục và ngay lập tức; prop truyền cho badge luôn được ưu tiên.

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## Biến thể trạng thái

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
