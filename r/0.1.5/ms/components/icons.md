# Ikon

62 komponen ikon SVG. Semuanya dipaparkan pada `15×15` dengan `viewBox="0 0 15 15"`, `fill="none"`, dan `fill="currentColor"` pada laluan — mewarisi warna teks daripada elemen induk. Pengecualian ialah `SortAsc`, `SortDesc` dan `Asterisk`, yang dilukis pada `viewBox="0 0 24 24"` sambil mengekalkan kotak elemen `15×15`.

## Import

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | Jenis | Lalai | Keterangan |
|------|------|---------|-------------|
| `marginT` | `number` | — | Margin atas dalam piksel |
| `marginR` | `number` | — | Margin kanan dalam piksel |
| `marginB` | `number` | — | Margin bawah dalam piksel |
| `marginL` | `number` | — | Margin kiri dalam piksel |
| `style` | `CSSProperties` | — | Gaya sebaris yang digunakan pada elemen SVG |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | Atribut data tersuai untuk penggayaan token reka bentuk |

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
| `Archive` | tindakan | `Calendar` | data |
| `Asterisk` | status | | |
| `ArrowBottomLeft` | navigasi | `ArrowBottomRight` | navigasi |
| `ArrowDown` | navigasi | `ArrowLeft` | navigasi |
| `ArrowRight` | navigasi | `ArrowTopLeft` | navigasi |
| `ArrowTopRight` | navigasi | `ArrowUp` | navigasi |
| `CaretDown` | navigasi | `CaretLeft` | navigasi |
| `CaretRight` | navigasi | `CaretUp` | navigasi |
| `Check` | status | `ChevronDown` | navigasi |
| `ChevronLeft` | navigasi | `ChevronRight` | navigasi |
| `ChevronUp` | navigasi | `Clear` | tindakan |
| `Clock` | data | `Close` | tindakan |
| `DoubleArrowDown` | navigasi | `DoubleArrowLeft` | navigasi |
| `DoubleArrowRight` | navigasi | `DoubleArrowUp` | navigasi |
| `Collapse` | tindakan | `Cross1` | tindakan |
| `DotsX` | tindakan (mendatar) | `DotsY` | tindakan (menegak) |
| `Download` | tindakan | `Error` | status |
| `Exclamation` | status | `Expand` | tindakan |
| `EyeClosed` | togol | `EyeNone` | togol |
| `EyeOpen` | togol | `FileText` | fail |
| `Filter` | tindakan | `Sort` | tindakan |
| `SortAsc` | tindakan | `SortDesc` | tindakan |
| `House` | navigasi | `Info` | status |
| `LinkBreak` | tindakan | `Link2` | tindakan |
| `MagnifyingGlass` | tindakan | `Margin` | susun atur |
| `Minus` | matematik | `Plus` | matematik |
| `Question` | status | `Success` | status |
| `Trash` | tindakan | `TriangleDown` | navigasi |
| `TriangleLeft` | navigasi | `TriangleRight` | navigasi |
| `TriangleUp` | navigasi | `Update` | tindakan |
| `Upload` | tindakan | `ZoomIn` | tindakan |
| `ZoomOut` | tindakan | | |

## Peristiwa DOM Asli

Semua peristiwa `<svg>` standard diteruskan. Ikon biasanya untuk paparan sahaja; peristiwa paling berguna ialah `onClick` apabila digunakan sebagai elemen interaktif.
