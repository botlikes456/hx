# Grid

## การใช้งานพื้นฐาน

คอนเทนเนอร์ CSS Grid เรนเดอร์ `<div>` ลูกกำหนดตำแหน่งเซลล์ด้วย `gCols` (span), `gCol` (start), `gRow`, `gRows`, `gJustifySelf`, `gAlignSelf`; แอตทริบิวต์ `data-hx-grid-cell-*` ที่เทียบเท่าก็ใช้ได้เช่นกัน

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

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | จำนวนคอลัมน์ของกริด |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | การจัดแนวไอเทมในเซลล์ของตัวเองตามแกน inline |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | การกระจายแทร็กของกริดตามแกน inline |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | การจัดแนวไอเทมภายในแถวตามแกน block |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | การกระจายแถวตามแกน block |
| `border` | `boolean` | `false` | แสดงเส้นขอบ |
| `borderRadius` | `HxBorderRadius` | — | รัศมีมุม |
| `gapX` | `HxGap` | `'md'` | ระยะห่างแนวนอน |
| `gapY` | `HxGap` | — | ระยะห่างแนวตั้ง |
| `paddingX` / `paddingY` | `HxPadding` | — | padding แนวนอน / แนวตั้ง |
| `paddingT` | `HxPadding` | — | padding ด้านบน |
| `paddingB` | `HxPadding` | — | padding ด้านล่าง |
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ (ส่งต่อไปยังลูกโดยอัตโนมัติ) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์ของโมเดล |

## เหตุการณ์ DOM แบบเนทีฟ

เหตุการณ์ `<div>` มาตรฐานทั้งหมดถูกส่งต่อ ในฐานะคอนเทนเนอร์เลย์เอาต์ ตัวรับฟังเหตุการณ์ DOM มักไม่ค่อยจำเป็นในทางปฏิบัติ

## การกำหนดค่าส่วนกลาง

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## คอลัมน์กึ่งกลาง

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
