# Biểu tượng

62 thành phần SVG biểu tượng. Tất cả render ở kích thước `15×15` với `viewBox="0 0 15 15"`, `fill="none"` và `fill="currentColor"` trên các path — kế thừa màu chữ từ phần tử cha. Ngoại lệ là `SortAsc`, `SortDesc` và `Asterisk`, vẽ trên `viewBox="0 0 24 24"` trong khi vẫn giữ hộp phần tử `15×15`.

## Import

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `marginT` | `number` | — | Lề trên tính bằng pixel |
| `marginR` | `number` | — | Lề phải tính bằng pixel |
| `marginB` | `number` | — | Lề dưới tính bằng pixel |
| `marginL` | `number` | — | Lề trái tính bằng pixel |
| `style` | `CSSProperties` | — | Style nội tuyến áp dụng cho phần tử SVG |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | Thuộc tính data tùy chỉnh cho styling bằng design token |

## Cách dùng

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## Danh mục biểu tượng

| Name | Category | Name | Category |
|------|----------|------|----------|
| `Archive` | action | `Calendar` | data |
| `Asterisk` | status | | |
| `ArrowBottomLeft` | nav | `ArrowBottomRight` | nav |
| `ArrowDown` | nav | `ArrowLeft` | nav |
| `ArrowRight` | nav | `ArrowTopLeft` | nav |
| `ArrowTopRight` | nav | `ArrowUp` | nav |
| `CaretDown` | nav | `CaretLeft` | nav |
| `CaretRight` | nav | `CaretUp` | nav |
| `Check` | status | `ChevronDown` | nav |
| `ChevronLeft` | nav | `ChevronRight` | nav |
| `ChevronUp` | nav | `Clear` | action |
| `Clock` | data | `Close` | action |
| `DoubleArrowDown` | nav | `DoubleArrowLeft` | nav |
| `DoubleArrowRight` | nav | `DoubleArrowUp` | nav |
| `Collapse` | action | `Cross1` | action |
| `DotsX` | action (horizontal) | `DotsY` | action (vertical) |
| `Download` | action | `Error` | status |
| `Exclamation` | status | `Expand` | action |
| `EyeClosed` | toggle | `EyeNone` | toggle |
| `EyeOpen` | toggle | `FileText` | file |
| `Filter` | action | `Sort` | action |
| `SortAsc` | action | `SortDesc` | action |
| `House` | nav | `Info` | status |
| `LinkBreak` | action | `Link2` | action |
| `MagnifyingGlass` | action | `Margin` | layout |
| `Minus` | math | `Plus` | math |
| `Question` | status | `Success` | status |
| `Trash` | action | `TriangleDown` | nav |
| `TriangleLeft` | nav | `TriangleRight` | nav |
| `TriangleUp` | nav | `Update` | action |
| `Upload` | action | `ZoomIn` | action |
| `ZoomOut` | action | | |

## Sự kiện DOM gốc

Mọi sự kiện `<svg>` chuẩn đều được chuyển tiếp. Biểu tượng thường chỉ để hiển thị; sự kiện hữu ích nhất là `onClick` khi dùng làm phần tử tương tác.
