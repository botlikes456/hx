# Callout

## Cách dùng cơ bản

Thông điệp cảnh báo nội tuyến với biểu tượng và văn bản.

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'`, hoặc phần tử biểu tượng tùy chỉnh |
| `message` | `ReactNode` | — | Nội dung thông điệp |

`HxCalloutProps` kế thừa `HxFlexProps` (trừ `direction`, `wrap` và `children`), nên `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, các prop ô flex/grid và chuyển tiếp thuộc tính data đều được chấp nhận. `configHxCallout` cung cấp mặc định cho `border`, `borderRadius` và padding.

## Ánh xạ kind

| `kind` | Icon | Color |
|--------|------|-------|
| `'info'` | `Info` | xanh lam |
| `'success'` | `Success` | xanh lục |
| `'question'` | `Question` | primary (xanh lam) |
| `'warn'` | `Exclamation` | vàng |
| `'error'` | `Error` | đỏ |

## Sự kiện DOM gốc

Mọi sự kiện `<div>` chuẩn đều được chuyển tiếp. Callout là phần tử chỉ để hiển thị — hiếm khi cần trình lắng nghe sự kiện trong thực tế.

## Cấu hình toàn cục

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## Kind câu hỏi

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
