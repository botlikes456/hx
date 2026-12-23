# Tabs

## Cách dùng cơ bản

Nội dung dạng tab với điều hướng đầu trang và chuyển thân. Mỗi tab được định nghĩa là một đối tượng trong mảng `content`.

Chỉ báo tab đang hoạt động và cuộn đầu trang dùng offset logic. Ở hướng RTL, các tab được bố trí từ phải sang trái, chỉ báo định vị từ mép đầu nội tuyến (phải), và menu thả xuống "xem thêm" tràn sẽ dính vào mép cuối nội tuyến (trái).

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive, được truyền tới mọi thân tab |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model lồng nhau |
| `content` | `HxTab[]` | **bắt buộc** | Mảng định nghĩa tab |
| `border` | `boolean` | `false` | Hiển thị border quanh dải đầu trang và vùng nội dung; khi bật, chỉ báo trượt đang hoạt động bị ẩn |
| `borderRadius` | `HxTabsBorderRadius` | — | Bo góc |
| `contentPaddingX` | `HxTabsPaddingX` | — | Padding ngang của thân. Giá trị dự phòng 12px chỉ áp dụng khi cả `padding-x` lẫn `padding-y` đều không được đặt |
| `contentPaddingT` | `HxTabsPaddingT` | — | Padding trên của thân |
| `contentPaddingB` | `HxTabsPaddingB` | — | Padding dưới của thân |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | Kiểu hiển thị CSS cho nội dung thân tab |
| `restoreScroll` | `boolean` | `true` | Khôi phục vị trí cuộn khi quay lại tab đã xem trước đó |

## Định nghĩa HxTab

Mỗi phần tử trong `content`:

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `mark` | `string` | không | Định danh duy nhất dùng cho điều hướng lập trình và làm giá trị `data-hx-tab-mark` |
| `header` | `ReactNode` | không | Nội dung render trong đầu trang tab |
| `body` | `ReactNode` | không | Nội dung render khi tab này đang hoạt động |
| `defaultActive` | `boolean` | không | Tab hoạt động ban đầu; nếu không, tab đầu tiên hoạt động |
| `$visible` | `VisiblePropValue<T>` | không | Boolean, hàm được đánh giá khi mount / cha render lại, hoặc monitor `{on, handle}`. Tab ẩn vẫn render với `data-hx-visible="no"`; thân của chúng vẫn mount (thân không hoạt động có `display: none`), nên trạng thái tab được giữ lại. Tab ẩn không bao giờ vào menu thả xuống xem thêm tràn và không thể kích hoạt, kể cả qua `active()`. Khi tab đang hoạt động trở nên ẩn, kích hoạt tự động chuyển tới tab khả dụng gần nhất |
| `$disabled` | `DisabledPropValue<T>` | không | Boolean, hàm được đánh giá khi mount / cha render lại, hoặc monitor `{on, handle}` — không thể chọn; tab đang hoạt động trở nên bị vô hiệu hóa sẽ tự động chuyển theo cùng cách |

## Thành phần con

Các thành phần nội bộ `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` **không** được xuất khẩu từ barrel của gói.

- **`HxTabsHeader`** — Hàng đầu trang tab, bao gồm chỉ báo trượt đang hoạt động và bộ chọn "xem thêm" khi tràn
- **`HxTabsBody`** — Container cho mọi thân tab
- **`HxTabHeader`** — Đầu trang tab riêng lẻ (nhấn hoặc bàn phím để chuyển)
- **`HxTabBody`** — Thân tab riêng lẻ; thân không hoạt động vẫn mount và bị ẩn bằng `display: none`

## Điều hướng bàn phím

- **Enter / Space** — Kích hoạt đầu trang tab đang focus
- **Tab** — Di chuyển focus vào hàng đầu trang / nội dung tab đang hoạt động theo thứ tự bình thường của trình duyệt

Không có điều hướng Arrow Left / Right ở cấp nhóm. Mỗi đầu trang là một điểm dừng tab riêng.

## Hooks

- `useHxTabs()` — ngữ cảnh container hướng sự kiện: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, mỗi cái có trình lắng nghe `on…` / `off…`
- `useHxTabHeader()` — ngữ cảnh đầu trang tab hướng sự kiện: `checkActive`, `active`, chỉ đăng ký trình lắng nghe
- `useHxTabBody()` — ngữ cảnh thân tab hướng sự kiện: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — cho phép thành phần bên trong tab tự kích hoạt một tab

Các hook này được xuất khẩu từ barrel của gói. Từ bên ngoài cây con tabs, truy cập chúng qua hierarchy: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (xem [Hooks](/components/hooks#usehxhierarchy)).

## Sự kiện DOM gốc

Mọi sự kiện đều được chuyển tiếp. Trong thực tế, việc chuyển tab được xử lý nội bộ qua nhấn đầu trang và điều hướng bàn phím. `onClick` trên đầu trang tab có sẵn nhưng thường không cần thiết — hãy phản ứng qua liên kết `$model` hoặc ngữ cảnh dùng chung thay thế.

## Cấu hình toàn cục

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## Tab bị vô hiệu hóa

## Không viền

`border` tắt theo mặc định: chỉ báo trượt đang hoạt động hiện ra, và không có khung nào được vẽ quanh đầu trang hay thân.

## Tab tràn dạng "xem thêm"

Khi hàng đầu trang hết chỗ, các tab còn lại thu gọn vào menu thả xuống "xem thêm" được ghim ở mép cuối nội tuyến (mép trái trong RTL).

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```
