# Actions

## Cách dùng cơ bản

Menu hành động dạng thả xuống — kết hợp nút trigger với popup chứa các mục hành động.

`tailing` chỉ chấp nhận các phần tử `HxButton`, phẳng hoặc lồng trong mảng. Mảng phẳng là một nhóm; mảng lồng là các nhóm ngăn cách bởi đường phân cách. Mọi phần tử khác bị ghi log và loại bỏ. `leading` ngoài ra còn chấp nhận một `HxLabel` (render làm nhãn trigger) hoặc một nhóm nút (mảng `HxButton`, không phải fragment), khi đó một nút biểu tượng "More" (dấu ba chấm) được nối thêm để mở popup.

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

Các nút trong popup bị buộc `variant="ghost"`; `color` chỉ được chèn khi mục không tự đặt màu. Nhấn vào một mục sẽ tự động đóng popup.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive tùy chọn |
| `$visible` | `VisiblePropValue<T>` | `true` | Cùng ba dạng như `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Vô hiệu hóa trigger và loại nó khỏi thứ tự tab |
| `$change` | `ChangePropValue<T>` | — | Trình lắng nghe được gọi với `(event, model, context)` khi đường dẫn được theo dõi thay đổi |
| `color` | `HxColor` | `'primary'` | Màu nút trigger |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | Biến thể nút trigger |
| `leading` | `HxActionsLeading` | — | Nội dung trigger (nhấn để bật/tắt popup); mặc định là nút "More" (dấu ba chấm) khi bỏ trống |
| `tailing` | `HxActionsTailing` | **bắt buộc** | Nội dung menu thả xuống của popup |
| `zIndex` | `number` | `2000` | z-index của popup; `configHxActions({zIndex})` ghi đè mặc định popup dùng chung |
| `gapToEdge` | `number` | `5` | Khoảng cách tối thiểu giữa popup và mép viewport (px), không phải trigger; dùng chung mặc định popup, `configHxActions({gapToEdge})` ghi đè |
| `popupPosition` | `'top' \| 'bottom'` | — | Buộc popup ở dưới / trên trigger thay vì tự động phát hiện |
| `popupAlignTo` | `'left' \| 'right'` | — | Buộc căn chỉnh ngang với trigger; theo logic, nên được lật trong RTL |

Cộng thêm các prop container `HxFlex` (padding / margin / border, `alignItems`, `alignContent`, `justifyContent`, `gapY` và các prop ô flex / grid; `direction` và `wrap` được cố định là `dir-x` / no-wrap trên trigger).

## Thành phần con

Các thành phần nội bộ `HxActionsLeadingContent` / `HxActionsTailingContent` **không** được xuất khẩu từ barrel của gói. Nhiệm vụ của chúng: leading xử lý show/hide, phát hiện nhấn ra ngoài và sự kiện bàn phím; tailing render popup và quản lý hover qua `data-hx-hover`.

Điều hướng bàn phím quay vòng và bỏ qua các mục bị vô hiệu hóa. Popup rộng ít nhất bằng trigger (`sameWidthAtMinimum`).

## Điều hướng bàn phím

- **Escape** — Đóng popup
- **Enter / Space** — Khi popup đang mở, chọn mục đang được di chuột lên
- **Arrow Up / Down** — Khi popup đóng, mở nó; khi đang mở, di chuyển hover tới mục trước / kế tiếp

## Sự kiện DOM gốc

Mọi sự kiện trên nút trigger và nội dung popup đều được chuyển tiếp. Trong thực tế, tương tác diễn ra qua sự kiện riêng của nội dung `leading`/`tailing` (`onClick` trên các mục menu), với điều hướng bàn phím được xử lý nội bộ.

## Cấu hình toàn cục

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## Hành động nhóm

`leading` chấp nhận một nhóm nút; một trigger More (dấu ba chấm) được nối thêm để mở popup.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```
