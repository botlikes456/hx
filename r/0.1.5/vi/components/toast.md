# Toast

## Cách dùng cơ bản

Thông báo không chặn với tùy chọn tự động ẩn. Được xây dựng trên `HxOverlay` với định vị theo vai trò toast.

Toast là một **mẫu**: đặt cho nó một `id`, render một lần, sau đó mở bằng `useHxOverlay().show(id, $model)`.

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## Biến thể dựng sẵn

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | — | **Bắt buộc.** Id mẫu được dùng bởi `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Loại toast hoặc biểu tượng tùy chỉnh |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Góc màn hình nơi toast xuất hiện |
| `message` | `ReactNode` | — | Nội dung thông điệp toast |
| `dismissDelay` | `boolean \| number` | — | `true` = mặc định toàn cục (5000 ms); `number` = độ trễ đó, làm tròn xuống tối thiểu 2000 ms; `false` hoặc bỏ trống = không tự động ẩn |
| `leadingFooter` | `ReactNode` | — | Nội dung footer bên trái |
| `tailingFooter` | `ReactNode` | — | Nội dung footer bên phải |
| `onDismissed` | `($model, context) => void` | — | Được gọi khi toast bị ẩn — bởi nút Dismiss hoặc bởi độ trễ ẩn (không có đối tượng sự kiện, do đó không có tham số `ev`). Được nối qua kiểm tra chấp nhận ẩn, nên nó được gọi tối đa một lần cho mỗi instance toast |

`HxToastProps` lược bỏ `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus` và `children`. Chiều rộng cố định là `"md"`, và nhấn backdrop / Escape không bao giờ đóng toast.

## Hành vi dựng sẵn

| Component | Auto-dismiss | Default Button |
|-----------|-------------|----------------|
| `HxInfoToast` | Có (5000 ms) | Dismiss |
| `HxSuccessToast` | Có (5000 ms) | Dismiss |
| `HxWarnToast` | Có (5000 ms) | Dismiss |
| `HxErrorToast` | Không | Dismiss |

Các biến thể dựng sẵn lược bỏ `type`, `leadingFooter` và `tailingFooter`: nút Dismiss của chúng không thể ghi đè.

## Độ trễ ẩn

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
