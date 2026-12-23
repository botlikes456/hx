# Separator

## การใช้งานพื้นฐาน

เส้นแบ่งทางภาพ เรนเดอร์ `<div>`

```tsx
// Horizontal divider with vertical margin
<HxSeparator direction="dir-x" color="waive" marginY="md" />

// Vertical divider between inline elements
<HxFlex direction="dir-x" alignItems="center">
  <span>Left</span>
  <HxSeparator direction="dir-y" marginX="sm" />
  <span>Right</span>
</HxFlex>
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | แนวทิศทาง `'dir-x'` = แนวนอน, `'dir-y'` = แนวตั้ง |
| `color` | `HxColor` | — | สีเส้น |
| `size` | size token | — | ความยาวเส้น (แนวนอน) หรือความสูง (แนวตั้ง) ความหนาตรึงเป็น 1px |
| `marginX` | size token | `none` | ระยะขอบแนวนอน |
| `marginY` | size token | `none` | ระยะขอบแนวตั้ง |
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ |

## เหตุการณ์ DOM แบบเนทีฟ

เหตุการณ์ `<div>` มาตรฐานทั้งหมดถูกส่งต่อ ในฐานะเส้นแบ่งทางภาพ ตัวรับฟังเหตุการณ์ DOM มักไม่ค่อยจำเป็นในทางปฏิบัติ

## การกำหนดค่าส่วนกลาง

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## เส้นแบ่งแนวตั้ง

#### Demo: advanced

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" alignItems="center" gapX="sm" style={{width: 240}}>
		<span>Left</span>
		<HxSeparator direction="dir-y"/>
		<span>Middle</span>
		<HxSeparator direction="dir-y"/>
		<span>Right</span>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 240}}>
		<span>Above</span>
		<HxSeparator direction="dir-x" color="waive"/>
		<HxFlex direction="dir-x" alignItems="center" gapX="sm">
			<span>Left</span>
			<HxSeparator direction="dir-y"/>
			<span>Right</span>
		</HxFlex>
	</div>
);
```
