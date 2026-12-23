# الأيقونات

62 مكوّن أيقونة SVG. تعرض جميعها بمقاس `15×15` مع `viewBox="0 0 15 15"` و`fill="none"` و`fill="currentColor"` على المسارات — فترث لون النص من العنصر الأب. الاستثناءات هي `SortAsc` و`SortDesc` و`Asterisk`، التي ترسم على `viewBox="0 0 24 24"` مع الحفاظ على صندوق العنصر `15×15`.

## الاستيراد

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `marginT` | `number` | — | الهامش العلوي بالبكسل |
| `marginR` | `number` | — | الهامش الأيمن بالبكسل |
| `marginB` | `number` | — | الهامش السفلي بالبكسل |
| `marginL` | `number` | — | الهامش الأيسر بالبكسل |
| `style` | `CSSProperties` | — | أنماط سطرية تُطبَّق على عنصر SVG |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | سمات بيانات مخصصة لتنسيق رموز التصميم |

## الاستخدام

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## فهرس الأيقونات

| الاسم | الفئة | الاسم | الفئة |
|------|----------|------|----------|
| `Archive` | إجراء | `Calendar` | بيانات |
| `Asterisk` | حالة | | |
| `ArrowBottomLeft` | تنقل | `ArrowBottomRight` | تنقل |
| `ArrowDown` | تنقل | `ArrowLeft` | تنقل |
| `ArrowRight` | تنقل | `ArrowTopLeft` | تنقل |
| `ArrowTopRight` | تنقل | `ArrowUp` | تنقل |
| `CaretDown` | تنقل | `CaretLeft` | تنقل |
| `CaretRight` | تنقل | `CaretUp` | تنقل |
| `Check` | حالة | `ChevronDown` | تنقل |
| `ChevronLeft` | تنقل | `ChevronRight` | تنقل |
| `ChevronUp` | تنقل | `Clear` | إجراء |
| `Clock` | بيانات | `Close` | إجراء |
| `DoubleArrowDown` | تنقل | `DoubleArrowLeft` | تنقل |
| `DoubleArrowRight` | تنقل | `DoubleArrowUp` | تنقل |
| `Collapse` | إجراء | `Cross1` | إجراء |
| `DotsX` | إجراء (أفقي) | `DotsY` | إجراء (رأسي) |
| `Download` | إجراء | `Error` | حالة |
| `Exclamation` | حالة | `Expand` | إجراء |
| `EyeClosed` | تبديل | `EyeNone` | تبديل |
| `EyeOpen` | تبديل | `FileText` | ملف |
| `Filter` | إجراء | `Sort` | إجراء |
| `SortAsc` | إجراء | `SortDesc` | إجراء |
| `House` | تنقل | `Info` | حالة |
| `LinkBreak` | إجراء | `Link2` | إجراء |
| `MagnifyingGlass` | إجراء | `Margin` | تخطيط |
| `Minus` | رياضيات | `Plus` | رياضيات |
| `Question` | حالة | `Success` | حالة |
| `Trash` | إجراء | `TriangleDown` | تنقل |
| `TriangleLeft` | تنقل | `TriangleRight` | تنقل |
| `TriangleUp` | تنقل | `Update` | إجراء |
| `Upload` | إجراء | `ZoomIn` | إجراء |
| `ZoomOut` | إجراء | | |

## أحداث DOM الأصلية

تُمرَّر جميع أحداث `<svg>` القياسية. والأيقونات عادةً للعرض فقط؛ وأكثر الأحداث فائدة هو `onClick` عند استخدامها كعنصر تفاعلي.
