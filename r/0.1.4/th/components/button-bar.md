# ButtonBar

## การใช้งานพื้นฐาน

แถบแนวนอนที่จัดกลุ่มปุ่มเป็นส่วน leading (ซ้าย) และ tailing (ขวา) ขยายจาก `HxFlex`

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | ปุ่มด้านซ้าย |
| `tailing` | `ReactNode` | — | ปุ่มด้านขวา |
| `gapX` | size token | `'xs'` | ระยะห่างแนวนอนระหว่างปุ่ม |
| `gapY` | size token | `'xs'` | ระยะห่างแนวตั้งระหว่างปุ่ม |
| `paddingX` | size token | `'lg'` | padding แนวนอน |
| `paddingT` | size token | `'md'` | padding ด้านบน |
| `paddingB` | size token | `'md'` | padding ด้านล่าง |

สืบทอดพร็อพ `HxFlex` ทั้งหมดยกเว้น `justifyContent` และ `children`

## ตรรกะการจัดแนว

| สถานะ | `justify-content` |
|-------|-------------------|
| มีทั้ง `leading` และ `tailing` | `space-between` |
| มีเฉพาะ `leading` | `start` |
| มีเฉพาะ `tailing` | `end` |

ค่าจะถูกเขียนเป็น `data-hx-justify-content` (`start` / `end` ไม่ใช่ `flex-start` / `flex-end`)

## HxCompactButtonBar

เหมือน `HxButtonBar` แต่ `paddingX`, `paddingT` และ `paddingB` ตั้งเป็น `'none'` ทั้งหมด; `gapX` / `gapY` ยังคง `'xs'`

## เหตุการณ์ DOM แบบเนทีฟ

เหมือน `HxFlex`: เหตุการณ์ `<div>` ทั้งหมดถูกส่งต่อ และไม่ค่อยจำเป็นสำหรับคอนเทนเนอร์เลย์เอาต์

## การกำหนดค่าส่วนกลาง

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## ปุ่มแบบจัดกลุ่ม

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```
