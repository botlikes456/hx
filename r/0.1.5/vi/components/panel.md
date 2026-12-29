# Panel

## Cách dùng cơ bản

Panel có thể thu gọn với tiêu đề đầu trang và vùng nội dung thân.

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |
| `title` | `ReactNode` | — | Nội dung tiêu đề đầu trang |
| `border` | `boolean` | `true` | Hiển thị border của panel |
| `borderRadius` | `HxBorderRadius` | `'md'` | Bo góc |
| `collapsible` | `boolean` | `false` | Bật nút bật/tắt thu gọn/mở rộng |
| `defaultCollapsed` | `boolean` | `false` | Bắt đầu ở trạng thái thu gọn |
| `restoreScroll` | `boolean` | `true` | Đặt lại cuộn thân về đầu khi panel bị thu gọn, để khi mở rộng lại bắt đầu từ vị trí cuộn ban đầu |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Số cột CSS grid cho nội dung thân |
| `$domHeader` | HTML attributes | — | Thuộc tính bổ sung trên phần tử header |
| `$domBody` | HTML attributes | — | Thuộc tính bổ sung trên phần tử body |

Props bố cục header: `headerJustifyContent` (mặc định `'space-between'`), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. Props bố cục thân: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (tất cả `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. Toàn bộ nội dung thân được đặt trong CSS grid với `bodyColumns` cột.

`$visible` và `$change` được kế thừa từ `HxStdProps`.

## Thành phần con

Các thành phần nội bộ này **không** được xuất khẩu từ barrel của gói.

- **`HxPanelHeader`** — Hàng tiêu đề: tiêu đề cộng với nút thu gọn ghost chuyên dụng (`data-hx-panel-collapse-button`). Bản thân header/tiêu đề không thể nhấn, và không có `aria-expanded` nào được ghi.
- **`HxPanelBody`** — Vùng nội dung thân. Nó vẫn mount khi thu gọn; CSS `data-hx-panel-collapsed` của phần tử gốc sẽ ẩn nó.
- **`HxPanelProvider`** — Ngữ cảnh hướng sự kiện: `checkCollapsed`, `collapse`, `expand`, mỗi cái có trình lắng nghe `on…` / `off…`.

## Bàn phím (chế độ thu gọn)

- **Enter / Space** trên **nút** thu gọn — Bật/tắt thu gọn/mở rộng. Tiêu đề không phải nút và không phản hồi phím.

## Sự kiện DOM gốc

Nút thu gọn chuyển tiếp sự kiện của button; thân chuyển tiếp sự kiện `<div>`. Ngoài ra thu gọn/mở rộng được kích hoạt bởi nút chuyên dụng.

## Cấu hình toàn cục

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## Panel có thể thu gọn

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
