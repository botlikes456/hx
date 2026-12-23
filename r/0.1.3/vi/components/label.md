# Label

## Cách dùng cơ bản

Nhãn văn bản có tạo kiểu với trạng thái hover/active và liên kết model tùy chọn. Render `<span>`.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Nội dung nhãn. Thêm tiền tố `~` cho khóa i18n; viết `\~` để hiển thị ký tự `~` đầu chuỗi nguyên văn. Bị bỏ qua khi chỉ định cả `$model` và `$field` |
| `color` | `HxColor` | — | Màu chữ |
| `opaque` | `boolean` | — | Hiển thị nền không trong suốt phía sau văn bản |
| `clickable` | `boolean` | — | Kiểu `cursor: pointer` |
| `hoverable` | `boolean` | — | Bật hiệu ứng hover |
| `hovered` | `boolean` | — | Buộc trạng thái hover (có điều khiển) |
| `active` | `boolean` | — | Buộc trạng thái active/đã nhấn (có điều khiển) |
| `borderRadius` | `HxBorderRadius` | — | Bo góc |
| `valueUseI18N` | `boolean` | `false` | Áp dụng i18n cho giá trị đọc từ `$model` / `$field`. `text` tĩnh được phân giải theo tiền tố `~` của nó thay thế |
| `format` | `HxFormats` | — | Bộ chuyển đổi định dạng áp dụng cho mọi văn bản nhãn, bao gồm `text` tĩnh. Một mã dựng sẵn (`ng` / `nf0`-`nf6` (nhóm tiếng Anh), `df` / `tf` / `dtf`) hoặc hàm `(value) => ReactNode`; mọi mã khác, kể cả các biến thể bản địa hóa của các mã dựng sẵn, phải được đăng ký trước qua `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | Padding ngang (`HxPadding` hoặc `'text-indent'`) |
| `paddingY` | `HxPadding` | — | Padding dọc |
| `indent` | `boolean` | — | Giữ nội dung thụt vào nội tuyến ở cả hai bên, giống `paddingX="text-indent"` |
| `singleLineEllipsis` *(data attr)* | — | — | Không phải prop; input đặt `data-hx-label-single-line-ellipsis` trên các nhãn chỉ có văn bản để chúng render một dòng kèm dấu ba chấm khi tràn (con là phần tử giữ bố cục flex mặc định) |
| `data-hx-label-input-embed` *(data attr)* | — | — | Dấu đánh dấu do người dùng đặt cho nhãn nhúng trong prefix/suffix của ô input; liên kết chiều cao, padding và màu trạng thái với ô input xung quanh (các thành phần cũng tự đặt nó cho nhãn nhúng nội bộ của chúng) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(data attr)* | — | — | Dấu đánh dấu do người dùng đặt cho nhãn văn bản nhúng ở phía đầu/cuối của input; yêu cầu `data-hx-label-input-embed`, thêm padding ngang chuẩn (thu hẹp còn 4px ở phía giáp biểu tượng khi cạnh nhãn biểu tượng) và loại bỏ padding trái bị trùng lặp giữa các nhãn văn bản liên tiếp cùng phía. Không dùng cho nhãn biểu tượng |
| `data-hx-label-svg-icon` *(data attr)* | — | — | Dấu đánh dấu do người dùng đặt cho nhãn nhúng chỉ có biểu tượng; đặt kích thước nhãn thành hình vuông và căn giữa biểu tượng. Yêu cầu `data-hx-label-input-embed` và không được kết hợp với các dấu prefix/suffix |
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Khi được liên kết, hiển thị giá trị trường model thay vì `text` |

## Sự kiện DOM gốc

Mọi sự kiện `<span>` đều được chuyển tiếp. Hữu ích khi bật `clickable` hoặc `hoverable`: `onClick`, `onMouseEnter`, `onMouseLeave`. Nếu không, Label thường chỉ để hiển thị và không cần trình lắng nghe sự kiện.

## Cấu hình toàn cục

Đặt mặc định cho mọi `HxLabel`. Mặc định được đọc lúc render, nên cấu hình có hiệu lực toàn cục và ngay lập tức; prop truyền cho nhãn luôn được ưu tiên.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## Trạng thái tương tác

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
