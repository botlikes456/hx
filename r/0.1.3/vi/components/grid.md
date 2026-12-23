# Grid

## Cách dùng cơ bản

Container CSS Grid. Render `<div>`. Các con đặt vị trí ô bằng `gCols` (span), `gCol` (bắt đầu), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf`; các thuộc tính tương đương `data-hx-grid-cell-*` cũng hoạt động.

```tsx
// Standard 12-column layout
<HxGrid columns={12} gapX="md" gapY="md">
  <HxDiv gCols={4}>Sidebar</HxDiv>
  <HxDiv gCols={8}>Main Content</HxDiv>
</HxGrid>

// 15-column with center alignment
<HxGrid columns={15} gapX="sm" justifyContent="center">
  <HxDiv gCols={5}>Column A</HxDiv>
  <HxDiv gCols={10}>Column B</HxDiv>
</HxGrid>

// With border, centered items
<HxGrid columns={12} border borderRadius="md" gapX="md" gapY="md">
  <HxDiv gCols={6}>Left</HxDiv>
  <HxDiv gCols={6}>Right</HxDiv>
</HxGrid>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | Số cột của grid |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | Căn chỉnh một item theo trục nội tuyến trong ô của nó |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Phân bố các track của grid theo trục nội tuyến |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | Căn chỉnh một item theo trục khối trong hàng của nó |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | Phân bố các hàng theo trục khối |
| `border` | `boolean` | `false` | Hiển thị border |
| `borderRadius` | `HxBorderRadius` | — | Bo góc |
| `gapX` | `HxGap` | `'md'` | Khoảng cách ngang |
| `gapY` | `HxGap` | — | Khoảng cách dọc |
| `paddingX` / `paddingY` | `HxPadding` | — | Padding ngang / dọc |
| `paddingT` | `HxPadding` | — | Padding trên |
| `paddingB` | `HxPadding` | — | Padding dưới |
| `$model` | `HxObject<T>` | — | Model reactive (tự động truyền xuống các con) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Đường dẫn trường model |

## Sự kiện DOM gốc

Mọi sự kiện `<div>` chuẩn đều được chuyển tiếp. Vì là container bố cục, trình lắng nghe sự kiện DOM hiếm khi cần trong thực tế.

## Cấu hình toàn cục

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## Cột căn giữa

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {background: 'var(--hx-bg-color-hover)', padding: '8px 12px', borderRadius: 4};

export default () => (
	<HxGrid $model={model} columns={15} gapX="sm" justifyContent="center" style={{width: 420}}>
		<div data-hx-grid-cell-cols="5" style={cell}>5 / 15</div>
		<div data-hx-grid-cell-cols="10" style={cell}>10 / 15</div>
	</HxGrid>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {
	background: 'var(--hx-bg-color-hover)',
	padding: '8px 12px',
	borderRadius: 4
};

export default () => (
	<HxGrid $model={model} columns={12} gapX="sm" gapY="sm" style={{width: 420}}>
		<div data-hx-grid-cell-cols="4" style={cell}>4 / 12</div>
		<div data-hx-grid-cell-cols="8" style={cell}>8 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
	</HxGrid>
);
```
