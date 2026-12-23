# Box

## การใช้งานพื้นฐาน

คอนเทนเนอร์เลย์เอาต์ที่เรียบง่ายที่สุด — `<div>` ที่กำหนดเส้นขอบ padding และรัศมีมุมได้

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ (ส่งต่อไปยังลูกโดยอัตโนมัติ) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์ของโมเดล |
| `border` | `boolean` | `false` | แสดงเส้นขอบ |
| `borderRadius` | `HxBorderRadius` | — | โทเคนขนาดรัศมีมุม |
| `paddingX` | `HxPadding` | — | padding แนวนอน |
| `paddingY` | `HxPadding` | — | padding แนวตั้ง |
| `paddingT` | `HxPadding` | — | padding ด้านบน |
| `paddingB` | `HxPadding` | — | padding ด้านล่าง |

Box ประกาศค่าเริ่มต้น padding ด้านบน/ล่างของตัวเอง ดังนั้น `paddingY` จะถูกบังคับด้วยค่านั้น — ให้ใช้ `paddingT` และ `paddingB` ร่วมกันแทน

พร็อพ `HxCommonProps` ทั้งหมดก็รองรับเช่นกัน: ข้อจำกัดความกว้าง/ความสูง, margin, พร็อพเซลล์ flex/grid, `color` และการส่งต่อ `data-hx-*`

## เหตุการณ์ DOM แบบเนทีฟ

เหตุการณ์ `<div>` มาตรฐานทั้งหมดถูกส่งต่อ: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`

ในทางปฏิบัติ คอนเทนเนอร์เลย์เอาต์ไม่ค่อยจำเป็นต้องใช้ตัวรับฟังเหตุการณ์ DOM

## การกำหนดค่าส่วนกลาง

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## เลย์เอาต์การ์ด

#### Demo: advanced

```tsx
import {HxBox, HxButton, HxFlex, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 260}}>
		<HxFlex direction="dir-y" gapY="sm" alignItems="start">
			<HxLabel text="Project settings"/>
			<HxLabel text="Manage members and permissions."/>
			<HxButton text="Open"/>
		</HxFlex>
	</HxBox>
);
```


#### Demo: basic

```tsx
import {HxBox, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 240}}>
		<HxLabel text="Boxed content"/>
	</HxBox>
);
```
