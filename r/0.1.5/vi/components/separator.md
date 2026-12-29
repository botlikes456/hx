# Separator

## Cách dùng cơ bản

Đường phân cách trực quan. Render `<div>`.

```tsx
// Horizontal divider with vertical margin
<HxSeparator direction="dir-x" color="waive" marginY="md" />

// Vertical divider between inline elements
<HxFlex direction="dir-x" alignItems="center">
  <span>Left</span>
  <HxSeparator direction="dir-y" marginX="sm" />
  <span>Right</span>
</HxFlex>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Hướng. `'dir-x'` = ngang, `'dir-y'` = dọc |
| `color` | `HxColor` | — | Màu đường |
| `size` | size token | — | Độ dài đường (ngang) hoặc chiều cao (dọc). Độ dày cố định 1px |
| `marginX` | size token | `none` | Lề ngang |
| `marginY` | size token | `none` | Lề dọc |
| `$model` | `HxObject<T>` | — | Model reactive |

## Sự kiện DOM gốc

Mọi sự kiện `<div>` chuẩn đều được chuyển tiếp. Vì là đường phân cách trực quan, trình lắng nghe sự kiện DOM hiếm khi cần trong thực tế.

## Cấu hình toàn cục

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## Đường phân cách dọc

#### Demo: advanced

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" alignItems="center" gapX="sm" style={{width: 240}}>
		<span>Left</span>
		<HxSeparator direction="dir-y"/>
		<span>Middle</span>
		<HxSeparator direction="dir-y"/>
		<span>Right</span>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 240}}>
		<span>Above</span>
		<HxSeparator direction="dir-x" color="waive"/>
		<HxFlex direction="dir-x" alignItems="center" gapX="sm">
			<span>Left</span>
			<HxSeparator direction="dir-y"/>
			<span>Right</span>
		</HxFlex>
	</div>
);
```
