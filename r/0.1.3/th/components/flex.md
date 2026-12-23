# Flex

## การใช้งานพื้นฐาน

คอนเทนเนอร์ Flexbox ที่ควบคุมทิศทาง การจัดแนว ช่องว่าง และ padding เรนเดอร์ `<div>`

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

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | ทิศทาง flex (แถว / คอลัมน์) |
| `wrap` | `boolean` | `true` | เปิดใช้ `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | การจัดแนวแกนหลัก |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | การจัดแนวแกนขวาง |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | การจัดแนวแกนขวางแบบหลายบรรทัด |
| `border` | `boolean` | `false` | แสดงเส้นขอบ |
| `borderRadius` | `HxBorderRadius` | — | รัศมีมุม |
| `gapX` | `HxGap` | — | ระยะห่างแนวนอน (`column-gap`) |
| `gapY` | `HxGap` | — | ระยะห่างแนวตั้ง (`row-gap`) |
| `paddingX` | `HxPadding` | — | padding แนวนอน |
| `paddingY` | `HxPadding` | — | padding แนวตั้ง |
| `paddingT` | `HxPadding` | — | padding ด้านบน |
| `paddingB` | `HxPadding` | — | padding ด้านล่าง |

| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ (ส่งต่อไปยังลูกโดยอัตโนมัติ) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์ของโมเดล |

พร็อพ `HxCommonProps` ทั้งหมดก็รองรับเช่นกัน: ข้อจำกัดความกว้าง/ความสูง, margin, เส้นขอบ, พร็อพเซลล์ flex/grid (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color` และการส่งต่อ `data-hx-*`

## เหตุการณ์ DOM แบบเนทีฟ

เหตุการณ์ `<div>` มาตรฐานทั้งหมดถูกส่งต่อ ในฐานะคอนเทนเนอร์เลย์เอาต์ ตัวรับฟังเหตุการณ์ DOM มักไม่ค่อยจำเป็นในทางปฏิบัติ

## การกำหนดค่าส่วนกลาง

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## การจัดเรียงแนวตั้ง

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
