# Popup

## Cách dùng cơ bản

Lớp phủ popup neo được định vị tương đối với một phần tử trigger. Điểm vào công khai là `HxPopupProvider`: nó nhận trigger qua prop `trigger` và thân popup làm `children`. Bản thân `HxPopup` không được xuất khẩu từ barrel của gói, nên đừng render nó trực tiếp.

Tự động phát hiện ranh giới viewport — ưu tiên phía dưới, dự phòng phía trên. Truyền `position` / `alignTo` để buộc vị trí đặt. Trong RTL, căn chỉnh nội tuyến được phản chiếu.

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## Props (HxPopupProvider)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **Bắt buộc.** Phần tử trigger |
| `children` | `ReactNode` | — | **Bắt buộc.** Nội dung popup |
| `sameWidthAtMinimum` | `boolean` | — | **Bắt buộc.** Chiều rộng tối thiểu của popup theo chiều rộng trigger; khi `false`, tùy chọn render `minWidth` bị bỏ qua |
| `zIndex` | `number` | `2000` | z-index CSS, được giới hạn tối thiểu `20` |
| `gapToEdge` | `number` | `5` | Khoảng cách tối thiểu giữa popup và mép **viewport** (px), được giới hạn tối thiểu `2` |
| `steady` | `ReactNode` | — | Con ở trạng thái thường trực vẫn tồn tại ngay cả khi popup đóng (ví dụ: bộ tải dữ liệu) |

Các thuộc tính data (ngoài `data-hx-popup` / `data-hx-popup-state`) được truyền thẳng tới phần tử gốc của popup.

## Tùy chọn render (HxPopupRenderOptions)

Được truyền cho `show()` / `relayout()`. Kế thừa `HxRectRange`.

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | tự động | Buộc popup ở trên / dưới trigger |
| `alignTo` | `'left' \| 'right'` | tự động | Buộc căn chỉnh ngang so với trigger. Theo logic: `left` nghĩa là đầu nội tuyến, nên được lật trong RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | Ràng buộc kích thước. `minWidth` chỉ áp dụng khi `sameWidthAtMinimum` của provider là `true` |

## Render portal trì hoãn

Portal popup chỉ được render vào DOM khi popup đang hiện. Khi ẩn, không có nút DOM portal nào tồn tại. Dùng `steady` cho các thành phần phải vẫn mount bất kể trạng thái hiển thị (ví dụ `HxSelectOptionsHolder`).

## Máy trạng thái vòng đời

```
hidden → prepare → prepared → active → hide → hidden
```

Bước `hide → hidden` được điều khiển bởi chuyển tiếp đóng. Một dự phòng dựa trên thời gian luôn hoàn tất bước này, nên popup có chuyển tiếp không bao giờ kích hoạt sẽ không bao giờ bị kẹt ở `hide`.

## Hook

`useHxPopup()` — truy cập được trong nội dung popup:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` đóng popup; `relayout(triggerEl, options)` tính toán lại vị trí của nó; `show(triggerEl, options)` yêu cầu phần tử trigger. `isVisible(callback)` trả lời đồng bộ từ trạng thái vòng đời của portal.

## Hành vi trigger nằm trong `usePopupVisibleRef`

Popup **không** tự cài đặt phát hiện nhấn ra ngoài/focus hay bố cục lại khi tổ tiên cuộn/thay đổi kích thước. Trigger tùy chỉnh phải dùng `usePopupVisibleRef` cho những việc đó; nếu không popup sẽ ở lại mở.

Popup lồng nhau được tính là bên trong: một `HxPopupProvider` được render trong nội dung của popup này đăng ký phần tử popup của nó với tổ tiên gần nhất, nên nhấn vào một tùy chọn của `HxSelect` (hoặc bất kỳ điều khiển có popup nào khác) bên trong nội dung không đóng popup ngoài. Các popup anh em vẫn độc lập và vẫn đóng lẫn nhau.

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

Xem [Hooks](/components/hooks#usepopupvisibleref).

## Sự kiện DOM gốc

`HxPopup` chỉ chấp nhận các prop thuộc tính data (cộng các prop kích thước liệt kê ở trên), không phải trình xử lý sự kiện DOM chuẩn. Gắn trình xử lý vào trigger hoặc vào các phần tử bên trong nội dung popup.

## Cấu hình toàn cục

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | z-index cơ sở của các lớp popup, tối thiểu `20` |
| `gapToEdge` | `number` | `5` | Khoảng cách tối thiểu giữa popup và mép viewport (px), tối thiểu `2` |
| `showAnimationTime` | `number` | `200` | Thời gian chờ dự phòng tính bằng ms khi hiện. Chỉ dùng khi không khai báo transition hay animation |
| `closeAnimationTime` | `number` | `50` | Thời gian chờ dự phòng tính bằng ms khi đóng |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## Trigger tùy chỉnh

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```
