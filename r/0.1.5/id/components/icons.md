# Ikon

62 komponen ikon SVG. Semuanya dirender pada `15×15` dengan `viewBox="0 0 15 15"`, `fill="none"`, dan `fill="currentColor"` pada path — mewarisi warna teks dari elemen induk. Pengecualiannya adalah `SortAsc`, `SortDesc`, dan `Asterisk`, yang digambar pada `viewBox="0 0 24 24"` sambil mempertahankan kotak elemen `15×15`.

## Impor

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `marginT` | `number` | — | Margin atas dalam piksel |
| `marginR` | `number` | — | Margin kanan dalam piksel |
| `marginB` | `number` | — | Margin bawah dalam piksel |
| `marginL` | `number` | — | Margin kiri dalam piksel |
| `style` | `CSSProperties` | — | Gaya inline yang diterapkan ke elemen SVG |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | Data attribute kustom untuk styling token desain |

## Penggunaan

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## Katalog Ikon

| Nama | Kategori | Nama | Kategori |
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

## Event DOM Native

Semua event `<svg>` standar diteruskan. Ikon biasanya khusus tampilan; event paling berguna adalah `onClick` saat digunakan sebagai elemen interaktif.
