# Badge

## การใช้งานพื้นฐาน

แท็ก/เม็ดเล็กสำหรับแสดงสถานะ เรนเดอร์ `<span>`

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | เนื้อหาของแบดจ์ |
| `color` | `HxColor` | `'primary'` | สีข้อความและพื้นหลัง |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | รูปแบบการแสดงผล |
| `size` | `'sm' \| 'std'` | `'sm'` | ขนาด |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | รัศมีมุม `'round'` = เม็ดโค้งมนเต็มที่ |
| `paddingX` | `HxLabelPaddingX` | `'md'` | padding แนวนอน |
| `valueUseI18N` | `boolean` | `false` | ใช้ i18n กับค่าที่อ่านจาก `$model` / `$field` |
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์ของโมเดลสำหรับข้อความรีแอกทีฟ |

บวกกับพร็อพ `HxLabel` ทั้งหมดยกเว้น `opaque`, `borderRadius` `variant="solid"` (ค่าเริ่มต้น) จะเรนเดอร์เลเบิลพื้นฐานแบบทึบ ดังนั้นสีจะเติมเต็มแบดจ์ ส่วน `outline` และ `dashed` จะไม่ทำเช่นนั้น

## เหตุการณ์ DOM แบบเนทีฟ

เหตุการณ์ `<span>` มาตรฐานทั้งหมดถูกส่งต่อ: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur` ในทางปฏิบัติ แบดจ์มักเป็นอิลิเมนต์สำหรับแสดงผลเท่านั้น

## การกำหนดค่าส่วนกลาง

กำหนดค่าเริ่มต้นสำหรับ `HxBadge` ทุกตัว ค่าเริ่มต้นจะถูกอ่านตอนเรนเดอร์ ดังนั้นการกำหนดค่าจึงมีผลทั่วทั้งแอปทันที; พร็อพที่ส่งให้แบดจ์แต่ละตัวจะมีลำดับความสำคัญสูงกว่าเสมอ

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## รูปแบบสถานะ

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
