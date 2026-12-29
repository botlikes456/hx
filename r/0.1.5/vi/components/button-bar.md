# ButtonBar

## Cách dùng cơ bản

Thanh ngang nhóm các nút thành phần leading (trái) và tailing (phải). Kế thừa `HxFlex`.

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | Các nút ở bên trái |
| `tailing` | `ReactNode` | — | Các nút ở bên phải |
| `gapX` | size token | `'xs'` | Khoảng cách ngang giữa các nút |
| `gapY` | size token | `'xs'` | Khoảng cách dọc giữa các nút |
| `paddingX` | size token | `'lg'` | Padding ngang |
| `paddingT` | size token | `'md'` | Padding trên |
| `paddingB` | size token | `'md'` | Padding dưới |

Kế thừa tất cả props của `HxFlex` trừ `justifyContent` và `children`.

## Logic căn chỉnh

| State | `justify-content` |
|-------|-------------------|
| Có cả `leading` và `tailing` | `space-between` |
| Chỉ có `leading` | `start` |
| Chỉ có `tailing` | `end` |

Giá trị được ghi thành `data-hx-justify-content` (`start` / `end`, không phải `flex-start` / `flex-end`).

## HxCompactButtonBar

Giống `HxButtonBar` nhưng `paddingX`, `paddingT` và `paddingB` đều được đặt thành `'none'`; `gapX` / `gapY` vẫn là `'xs'`.

## Sự kiện DOM gốc

Giống `HxFlex`: mọi sự kiện `<div>` đều được chuyển tiếp, hiếm khi cần cho một container bố cục.

## Cấu hình toàn cục

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## Nhóm nút

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```
