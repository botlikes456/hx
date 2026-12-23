# Box

## Cách dùng cơ bản

Container bố cục đơn giản nhất — một `<div>` với border, padding và bo góc có thể cấu hình.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive (tự động truyền xuống các con) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |
| `border` | `boolean` | `false` | Hiển thị border |
| `borderRadius` | `HxBorderRadius` | — | Token kích thước bo góc |
| `paddingX` | `HxPadding` | — | Padding ngang |
| `paddingY` | `HxPadding` | — | Padding dọc |
| `paddingT` | `HxPadding` | — | Padding trên |
| `paddingB` | `HxPadding` | — | Padding dưới |

Box khai báo mặc định padding trên/dưới riêng, nên `paddingY` bị chúng che khuất — hãy dùng `paddingT` và `paddingB` cùng nhau thay thế.

Mọi `HxCommonProps` cũng được chấp nhận: ràng buộc width/height, margin, prop ô flex/grid, `color` và chuyển tiếp `data-hx-*`.

## Sự kiện DOM gốc

Mọi sự kiện `<div>` chuẩn đều được chuyển tiếp: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

Trong thực tế, container bố cục hiếm khi cần trình lắng nghe sự kiện DOM.

## Cấu hình toàn cục

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## Bố cục dạng thẻ

#### Demo: advanced

```tsx
import {HxBox, HxButton, HxFlex, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 260}}>
		<HxFlex direction="dir-y" gapY="sm" alignItems="start">
			<HxLabel text="Project settings"/>
			<HxLabel text="Manage members and permissions."/>
			<HxButton text="Open"/>
		</HxFlex>
	</HxBox>
);
```


#### Demo: basic

```tsx
import {HxBox, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 240}}>
		<HxLabel text="Boxed content"/>
	</HxBox>
);
```
