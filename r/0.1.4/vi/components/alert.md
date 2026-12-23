# Alert

## Cách dùng cơ bản

Hộp thoại cảnh báo dạng modal với biểu tượng theo loại, thông điệp và footer. Được xây dựng trên `HxOverlay`.

Alert là một **mẫu**: đặt cho nó một `id`, render một lần, sau đó mở bằng `useHxOverlay().show(id, $model)`. Không có gì được render cho đến khi `show` được gọi.

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind` chọn biểu tượng và màu; `HxAlert` thuần sẽ render **không có nút nào** trừ khi bạn truyền `leadingFooter` / `tailingFooter`.

## Alert dạng câu hỏi

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## Biến thể dựng sẵn

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

Tất cả callback nhận `(event, $model, context)` và alert tự đóng sau khi callback chạy. `yes` là bắt buộc; `no` là tùy chọn.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | — | **Bắt buộc.** Id mẫu được dùng bởi `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | Loại alert, hoặc phần tử biểu tượng tùy chỉnh |
| `message` | `ReactNode` | — | Thông điệp nội dung alert |
| `leadingFooter` | `ReactNode` | — | Nội dung footer bên trái |
| `tailingFooter` | `ReactNode` | — | Nội dung footer bên phải |

Các biến thể dựng sẵn bổ sung:

| Variant | Prop | Type |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (bắt buộc), `no` | `(ev, $model, context) => void` |

`HxAlertProps` lược bỏ `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape` và `children` khỏi props của overlay. `width` được chấp nhận bởi kiểu nhưng luôn bị buộc thành `"sm"`. Nhấn vào backdrop và Escape không đóng alert.

## Ánh xạ kiểu

| `kind` | Icon | Colour | Buttons |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (xanh lam) | không có trên `HxAlert` thuần; OK trên `HxInfoAlert` |
| `'success'` | `Success` | `success` (xanh lục) | OK trên `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (cam) | OK trên `HxWarnAlert` |
| `'error'` | `Error` | `danger` (đỏ) | OK trên `HxErrorAlert` |
| `'question'` | `Question` | `info` (xanh lam) | Yes / No trên `HxQuestionAlert` |

## Xác nhận

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
