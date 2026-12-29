# Lớp phủ

Các node overlay mô tả mẫu `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert` và `HxToast`. Chúng không hiển thị cho tới khi được hiện. Mọi mẫu được đăng ký bằng một id chuỗi duy nhất; `validatePage` báo cáo id trùng lặp.

## Mẫu và handle đặt tên

- Các constructor trực tiếp nhận một `id` rõ ràng: `dialog({id: 'edit', ...}, children)`.
- Các viết tắt handle đặt tên cố định id theo tên phương thức: `dialog.edit(options, children?)` đăng ký id `'edit'`, `drawer.filters(...)` đăng ký `'filters'` và `overlay.detail(...)` đăng ký `'detail'`.
- Các handle alert và toast cơ sở hoạt động theo cùng cách: `alert.confirm(...)` và `toast.notice(...)` đăng ký các tên phương thức đó.
- Các handle alert và toast dựng sẵn dùng phương thức lồng nhau: `alert.question.deleteConfirm(...)` đăng ký id `'deleteConfirm'`, `toast.info.infoToast(...)` đăng ký id `'infoToast'`. Đặt bí danh cho preset vẫn giữ hành vi: `const infoToast = toast.info; infoToast.customHandle(...)`.
- Các lời gọi preset trực tiếp (ví dụ `alert.question({...})` hoặc `toast.success({...})`) vẫn yêu cầu một `id` duy nhất rõ ràng để nhiều instance không bao giờ xung đột.

Kích hoạt mẫu từ trình xử lý sự kiện, có đối số thứ ba là `HxContext`:

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- `context.overlay.show(id, model)` render mẫu và truyền `model` cho nội dung của nó. Model được chèn vào nội dung, nên các node trang bên trong overlay có thể bỏ `$model` và liên kết `$field` tương đối với model được hiển thị.
- Ẩn từ bên ngoài bằng `context.overlay.hide(instanceHandle, callback?)` dùng handle instance native được truyền cho callback show.
- Với các hành động đóng được render bên trong nội dung overlay, import `findClosestHxOverlayInstance` từ `@hxbl/components` và gọi `findClosestHxOverlayInstance(context)?.hide(...)`. Nó đi bộ hierarchy ngữ cảnh tới instance overlay gần nhất, nên nó chỉ hoạt động bên trong nội dung overlay và trả về `undefined` bên ngoài overlay; đừng dùng nó làm bản thay thế chung cho handle instance native.

Các node overlay chấp nhận các nhóm DOM và `$tooltip` ở nơi nội dung được render của chúng hỗ trợ, và `$model` có sẵn trên node mẫu. Chúng không kế thừa các token kích thước/khoảng cách của `HxCommonProps`.

## `overlay`

Constructor: `overlay({id, role, ...options}, children?)` hoặc `overlay.<handle>({role, ...options}, children?)`. `id` và `role` là bắt buộc trên factory cơ sở; viết tắt handle cung cấp `id`.

Mẫu overlay cơ sở với một role rõ ràng. Các trường:

| Option | Type | Description |
| --- | --- | --- |
| `id` | `string` | Id mẫu duy nhất bắt buộc trên các lời gọi trực tiếp. |
| `role` | `HxOverlayRole` | Role bắt buộc: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | Token chiều rộng overlay. |
| `maxHeight` | `HxSize` | Token chiều cao tối đa overlay. |
| `autoGrabFocus` | `boolean` | Giành focus khi mở. |
| `zIndex` | `number` | Thứ tự xếp chồng portal. |
| `hideOnClickBackdrop` | `boolean` | Đóng khi nhấn backdrop. |
| `hideOnEscape` | `boolean` | Đóng khi nhấn Escape. |
| `tabTrap` | `boolean` | Giữ bẫy focus bàn phím bên trong overlay. |

Các con chấp nhận nội dung trang và nhận model được hiển thị. Các nhóm DOM và `$tooltip` áp dụng cho container nội dung overlay.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

Constructor: `dialog({id, ...options}, children?)` hoặc `dialog.<handle>({...options}, children?)`. `id` là bắt buộc trên các lời gọi trực tiếp.

Mẫu hộp thoại modal với role `"dialog"`. Nó render `HxDialog` và chấp nhận `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` và `tabTrap`. Các con nhận model được hiển thị; các nhóm DOM và `$tooltip` áp dụng cho container nội dung hộp thoại.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

Constructor: `drawer({id, position?, ...options}, children?)` hoặc `drawer.<handle>({position?, ...options}, children?)`. `id` là bắt buộc trên các lời gọi trực tiếp.

Mẫu ngăn kéo cạnh được render với `HxDrawer`. Nó chấp nhận cùng các trường hiển thị như `dialog` cộng `position`:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | Cạnh ngăn kéo. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

Constructor: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, preset `alert.<preset>({id, message, ...options})` và handle preset `alert.<preset>.<handle>({message, ...options})`.

Mẫu overlay alert: `HxAlert` cơ sở hoặc các biến thể dựng sẵn `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` và `HxQuestionAlert`. Các preset là `info`, `success`, `warn`, `error` và `question`. Các lời gọi trực tiếp yêu cầu `id`; các phương thức handle cơ sở và preset đặt tên dùng tên phương thức làm id.

| Option | Type | Description |
| --- | --- | --- |
| `id` | `string` | Id duy nhất bắt buộc trên các lời gọi trực tiếp. |
| `kind` | `HxCalloutKind \| page content` | Kind dựng sẵn hoặc biểu tượng tùy chỉnh; bắt buộc trên factory cơ sở. |
| `message` | page content | Thông điệp chính bắt buộc. |
| `leadingFooter`, `tailingFooter` | page content | Nút footer tùy chỉnh; chỉ factory cơ sở. |
| `confirm` | function | Callback OK trên các preset `info`, `success`, `warn` và `error`. |
| `yes` | function | Callback xác nhận bắt buộc trên `alert.question`. |
| `no` | function | Callback hủy tùy chọn trên `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | overlay display fields | Tùy chọn kích thước, focus và xếp chồng. |

Việc ẩn alert dùng ngữ nghĩa của thành phần: alert không đóng khi nhấn backdrop hoặc Escape. Các biến thể preset thay thế footer dựng tay. Dùng `alert.question` cho các xác nhận.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

Constructor: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, preset `toast.<preset>({id, message, ...options})` và handle preset `toast.<preset>.<handle>({message, ...options})`.

Mẫu thông báo toast: `HxToast` cơ sở hoặc các biến thể dựng sẵn `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` và `HxErrorToast`. Các preset là `info`, `success`, `question`, `warn` và `error`. Các lời gọi trực tiếp yêu cầu `id`; các phương thức handle dùng tên phương thức làm id.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | bắt buộc trên các lời gọi trực tiếp | Id duy nhất. |
| `type` | `HxCalloutKind \| page content` | — | Loại dựng sẵn hoặc biểu tượng tùy chỉnh trên factory cơ sở. |
| `message` | page content | — | Thông điệp bắt buộc. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | Góc toast. |
| `dismissDelay` | `boolean \| number` | — | Bật/tắt hoặc độ trễ tự động ẩn. |
| `onDismissed` | function | — | Callback khi ẩn. |
| `leadingFooter`, `tailingFooter` | page content | — | Footer tùy chỉnh; chỉ factory cơ sở. |
| `zIndex` | `number` | — | Thứ tự xếp chồng portal. |

Toast dựng sẵn render một nút Dismiss. `info`, `success`, `question` và `warn` tự động ẩn theo mặc định; `error` vẫn mở. Toast không hỗ trợ các prop bố cục chung.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

Toast không có các trường `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. Xem [Overlay](/components/overlay), [Alert](/components/alert) và [Toast](/components/toast).

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```
