# Flex

## Cách dùng cơ bản

Container Flexbox với các điều khiển hướng, căn chỉnh, khoảng cách và padding. Render `<div>`.

```tsx
// Horizontal row, centered items
<HxFlex direction="dir-x" justifyContent="center" alignItems="center" gapX="md">
  <HxButton text="Cancel" />
  <HxButton text="Save" />
</HxFlex>

// Vertical stack with gap
<HxFlex direction="dir-y" gapY="sm" paddingX="lg">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxFlex>

// No-wrap, space-between
<HxFlex wrap={false} justifyContent="space-between" paddingX="md">
  <HxLabel text="Title" />
  <HxButton text="Edit" variant="ghost" />
</HxFlex>

// Alignment examples
<HxFlex alignItems="start">Top-aligned items</HxFlex>
<HxFlex alignItems="stretch">Full-height items</HxFlex>
<HxFlex alignItems="baseline">Baseline-aligned text</HxFlex>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Hướng flex (hàng / cột) |
| `wrap` | `boolean` | `true` | Bật `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | Căn chỉnh theo trục chính |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | Căn chỉnh theo trục phụ |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | Căn chỉnh trục phụ nhiều dòng |
| `border` | `boolean` | `false` | Hiển thị border |
| `borderRadius` | `HxBorderRadius` | — | Bo góc |
| `gapX` | `HxGap` | — | Khoảng cách ngang (`column-gap`) |
| `gapY` | `HxGap` | — | Khoảng cách dọc (`row-gap`) |
| `paddingX` | `HxPadding` | — | Padding ngang |
| `paddingY` | `HxPadding` | — | Padding dọc |
| `paddingT` | `HxPadding` | — | Padding trên |
| `paddingB` | `HxPadding` | — | Padding dưới |

| `$model` | `HxObject<T>` | — | Model reactive (tự động truyền xuống các con) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |

Mọi `HxCommonProps` cũng được chấp nhận: ràng buộc width/height, margin, border, prop ô flex/grid (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color` và chuyển tiếp `data-hx-*`.

## Sự kiện DOM gốc

Mọi sự kiện `<div>` chuẩn đều được chuyển tiếp. Vì là container bố cục, trình lắng nghe sự kiện DOM hiếm khi cần trong thực tế.

## Cấu hình toàn cục

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## Xếp dọc

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxInput} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" style={{width: 240}}>
		<HxInput $model={model} $field="name" placeholder="Name"/>
		<HxInput $model={model} $field="email" placeholder="Email"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm" alignItems="center">
		<HxButton text="Cancel" variant="outline"/>
		<HxButton text="Save"/>
	</HxFlex>
);
```
