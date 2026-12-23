# Callout

## การใช้งานพื้นฐาน

ข้อความแจ้งเตือนในบรรทัดพร้อมไอคอนและข้อความ

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'` หรืออิลิเมนต์ไอคอนที่กำหนดเอง |
| `message` | `ReactNode` | — | เนื้อหาข้อความ |

`HxCalloutProps` ขยายจาก `HxFlexProps` (ยกเว้น `direction`, `wrap` และ `children`) ดังนั้น `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, พร็อพเซลล์ flex/grid และการส่งต่อ data-attribute จึงรองรับทั้งหมด `configHxCallout` กำหนดค่าเริ่มต้นสำหรับ `border`, `borderRadius` และ padding

## การแมป kind

| `kind` | ไอคอน | สี |
|--------|------|-------|
| `'info'` | `Info` | น้ำเงิน |
| `'success'` | `Success` | เขียว |
| `'question'` | `Question` | primary (น้ำเงิน) |
| `'warn'` | `Exclamation` | เหลือง |
| `'error'` | `Error` | แดง |

## เหตุการณ์ DOM แบบเนทีฟ

เหตุการณ์ `<div>` มาตรฐานทั้งหมดถูกส่งต่อ Callout เป็นอิลิเมนต์สำหรับแสดงผลเท่านั้น — ไม่ค่อยต้องใช้ตัวรับฟังเหตุการณ์ในทางปฏิบัติ

## การกำหนดค่าส่วนกลาง

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## ประเภทคำถาม

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```
