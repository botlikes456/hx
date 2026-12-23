# Overlay

## Cách dùng cơ bản

Thành phần overlay cơ sở — hệ thống modal/drawer/toast dựa trên portal. Nội dung được render vào `document.body` qua gốc portal. Thường được tiêu thụ qua các thành phần cấp cao hơn (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`).

Overlay yêu cầu `HxOverlayProvider` trong cây; `HxRoot` đã bao gồm nó. Mọi overlay là một **mẫu**: `id` là bắt buộc, thành phần không render gì cho đến khi `useHxOverlay().show(id, $model)` được gọi, và cùng một id có thể được hiển thị nhiều lần để tạo các instance đồng thời. Định vị và hoạt ảnh trượt vào dùng thuộc tính logic, nên ở hướng RTL drawer và toast được phản chiếu sang mép đối diện.

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | — | **Bắt buộc.** Id mẫu được dùng bởi `show()` |
| `role` | `HxOverlayRole` | — | Loại overlay (xem bên dưới) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Chiều rộng nội dung |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | Chiều cao nội dung tối đa |
| `zIndex` | `number` | `1000` | z-index CSS. Giá trị mặc định (và giá trị đặt qua `configHxOverlay`) được giới hạn tối thiểu `10`; prop `zIndex` theo từng instance được dùng nguyên văn |
| `hideOnClickBackdrop` | `boolean` | cấu hình (`false`) | Đóng overlay khi nhấn backdrop |
| `hideOnEscape` | `boolean` | cấu hình (`false`) | Đóng overlay khi nhấn phím Escape |
| `autoGrabFocus` | `boolean` | `true` | Khi mở, focus `[data-hx-first-element]` (hoặc phần tử có thể focus đầu tiên); dự phòng về container nội dung khi không có gì có thể focus |
| `tabTrap` | `boolean` | `true` | Giữ `Tab` / `Shift+Tab` xoay vòng bên trong overlay |

## Hiện và ẩn bằng lập trình

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- Callback show chạy **một lần**, sau khi instance được mount và portal của nó tồn tại trong DOM, nhưng trước khi hoạt ảnh mở hoàn tất.
- `hide(handle, callback)` được chấp nhận khi overlay đã trên màn hình. Callback nhận `accepted: boolean` — `true` chỉ với lần ẩn thực sự bắt đầu thoát; lần ẩn phát ra trong khung mounting (ví dụ từ bên trong callback show) bị từ chối kèm cảnh báo console và `accepted` là `false`. Hãy kiểm tra dữ liệu **trước** khi gọi `show()` thay vì mở rồi đóng ngay.
- Bên trong nội dung overlay, `useHxOverlayInstance().hide(callback)` theo cùng quy tắc; từ bất kỳ ngữ cảnh hx nào cũng có thể truy cập qua `findClosestHxOverlayInstance(useHxContext())?.hide(callback)`. Truyền `AnyUtils.noop` (được xuất khẩu từ gói) khi không cần kết quả.

## Focus và bàn phím

Overlay đang mở sở hữu bàn phím:

- Container nội dung và backdrop có thể focus bằng lập trình (`tabindex="-1"`), nên nhấn vào vùng trống giữ focus bên trong overlay.
- `Escape` đóng overlay (khi `hideOnEscape` bật) bất kể focus đang ở nội dung, backdrop hay bất kỳ điều khiển nào bên trong.
- **Gốc portal** thực hiện bẫy `Tab` / `Shift+Tab` (không phải container nội dung). Từ backdrop, tiến tới thì vào `[data-hx-first-element]` (hoặc phần tử có thể focus đầu tiên), còn lùi thì vào phần tử có thể focus cuối cùng.
- Khi đóng, focus quay trở lại phần tử đang được focus khi overlay mở, miễn là nó còn trong tài liệu. `HxToast` không thực hiện khôi phục như vậy.
- `HxToast` tắt cả hai (`autoGrabFocus={false} tabTrap={false}`).

## Giá trị role

| Role | Behavior |
|------|----------|
| `'alert'` | Modal căn giữa với backdrop |
| `'dialog'` | Modal căn giữa với backdrop |
| `'drawer-left'` | Trượt vào từ trái |
| `'drawer-right'` | Trượt vào từ phải |
| `'drawer-top'` | Trượt vào từ trên |
| `'drawer-bottom'` | Trượt vào từ dưới |
| `'toast-tl'` | Cố định, góc trên bên trái |
| `'toast-tr'` | Cố định, góc trên bên phải |
| `'toast-bl'` | Cố định, góc dưới bên trái |
| `'toast-br'` | Cố định, góc dưới bên phải |

## Thành phần bọc

| Component | Role written | Extra prop |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | ánh xạ từ `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (mặc định `'right'`, hoặc `drawerPosition` từ cấu hình) |

Props của `HxDialog` / `HxDrawer` lược bỏ `role`.

## Thành phần con

| Component | Role |
|-----------|------|
| `HxOverlayBackdrop` | Backdrop với chuyển tiếp hoạt ảnh; sở hữu khóa cuộn body (bỏ qua cho vai trò toast) |
| `HxOverlayContent` | Container nội dung; thực hiện tự động focus và khôi phục focus |
| `HxOverlayPortal` | Render một instance overlay vào `document.body` |
| `HxOverlayPortalRoot` | Đích portal theo từng instance; cũng sở hữu bẫy tab |
| `HxOverlayInternalContextProvider` | Ngữ cảnh cấp instance: `hide`, `hideComplete`, `onHide` / `offHide` |

Trạng thái vòng đời quan sát được được ghi vào `data-hx-overlay-state` trên backdrop: `hidden → prepare → active → hide`. Không có xuất khẩu `HxOverlayInternalProvider` và không có máy trạng thái `entering → entered → exiting → exited`.

## Sự kiện DOM gốc

Các thành phần backdrop và nội dung chỉ chấp nhận prop thuộc tính data, không phải trình xử lý sự kiện chuẩn. Hành vi overlay được điều khiển qua props; `HxToast` còn nhận `onDismissed`.

## Cấu hình toàn cục

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## Nội dung tùy chỉnh

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```
