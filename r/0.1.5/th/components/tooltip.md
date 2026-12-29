# Tooltip

## การใช้งานพื้นฐาน

อุปกรณ์เสริม — ไม่ใช่คอมโพเนนต์แบบเดี่ยว — ที่คอมโพเนนต์ใดก็ตามซึ่งรับพร็อพทั่วไปสามารถแนบผ่านพร็อพ `tooltip` ร่วมได้ รองรับ 12 ตำแหน่ง การพลิกตามวิวพอร์ต และการสะท้อนใน RTL เรนเดอร์ในพอร์ทัลโดย `HxTooltipProvider` ซึ่ง `HxRoot` มีอยู่แล้ว

## การใช้งาน

คอมโพเนนต์ใดก็ตามที่รับพร็อพทั่วไปสามารถแนบพร็อพ `tooltip` ได้; `usePropsToDomExpose` เชื่อม `onMouseEnter` / `onMouseLeave` โดยอัตโนมัติ ไม่มีการเชื่อม tooltip ตามการโฟกัส

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` รับสตริง, `ReactNode` ใดก็ได้ หรืออ็อบเจกต์ตัวเลือก ฟิลด์ของอ็อบเจกต์: `content` (จำเป็น), `position`, `zIndex`, `showDelay`, `hideDelay` ความหน่วงเป็นการแทนที่ต่ออินสแตนซ์; `showDelay` ถูกจำกัดอย่างน้อย 100 ms tooltip ที่แสดงจะซ่อนตัวเองอัตโนมัติหลัง `hideDelay` (ค่าเริ่มต้น 5 s) และเมื่อบรรพบุรุษใดเลื่อนหรือปรับขนาด

## ตำแหน่ง

`HxTooltipPosition` — 12 ตำแหน่ง:

| กลุ่ม | ตำแหน่ง |
|--------|-----------|
| ด้านบน | `top` `top-left` `top-right` |
| ด้านล่าง | `bottom` `bottom-left` `bottom-right` |
| ด้านซ้าย | `left` `left-top` `left-bottom` |
| ด้านขวา | `right` `right-top` `right-bottom` |

หากตำแหน่งที่ขอไม่มีที่ว่าง tooltip จะพลิกหนึ่งครั้งไปยังด้านตรงข้าม (`top`↔`bottom`, `left`↔`right`); เมื่อทั้งสองไม่พอดีจะคงอยู่ที่ตำแหน่งที่ขอ รูปแบบบน/ล่างตรวจเฉพาะที่ว่างแนวตั้ง และรูปแบบซ้าย/ขวาตรวจเฉพาะที่ว่างแนวนอน

## API ของ Context

คอมโพเนนต์ที่ต้องการควบคุมเต็มรูปแบบใช้คอนเท็กซ์ tooltip ได้ (ให้โดย `HxTooltipProvider` หรือซ้อนอยู่ภายใน `HxRoot`)

```tsx
const TooltipDemo = () => {
	const tooltip = useHxTooltip();
	const handleRef = useRef<HxTooltipInstanceHandle | undefined>(void 0);

	const show = (ev: MouseEvent<HTMLElement>) => {
		tooltip.show(
			{targetEl: ev.currentTarget, props: {content: 'Hello', position: 'top'}},
			handle => { handleRef.current = handle; }
		);
	};
	const hide = () => {
		if (handleRef.current != null) {
			tooltip.hide(handleRef.current);
			handleRef.current = (void 0);
		}
	};

	return <div onMouseEnter={show} onMouseLeave={hide}>Hover me</div>;
};
```

คอนเท็กซ์ยังเปิดเผย `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)` แบบทั่วไป บวกกับ `onShow` / `offShow` และ `onHide` / `offHide` สำหรับสังเกตวงจรชีวิตของ tooltip

## การกำหนดค่า

`configHxTooltip` ปรับค่าเริ่มต้นส่วนกลาง:

| การตั้งค่า | ค่าเริ่มต้น | หมายเหตุ |
|---------|---------|-------|
| `zIndex` | `1500` | ต่ำสุด 15 |
| `showDelay` | `300` | ms, ต่ำสุด 100 |
| `hideDelay` | `5000` | ms, ต่ำสุด 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | โทเคน padding ของระบบดีไซน์ |
| `arrowSize` | `8` | px, ต่ำสุด 0 |
| `minTriggerSize` | `40` | px, ต่ำสุด 0; ใช้ชี้แนะลูกศรที่จัดแนวไหล่ |
| `animationGapSize` | `16` | px, ต่ำสุด 0; ช่องว่างในการเคลื่อนที่ ready/located |
| `gapToEdge` | `0` | px, ต่ำสุด 0; ระยะห่างขั้นต่ำถึงขอบวิวพอร์ต |

## ตำแหน่ง

#### Demo: advanced

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip={{content: 'Top side', position: 'top'}}/>
		<HxButton text="Right" tooltip={{content: 'Right side', position: 'right'}}/>
		<HxButton text="Bottom" tooltip={{content: 'Bottom side', position: 'bottom'}}/>
		<HxButton text="Left" tooltip={{content: 'Left side', position: 'left'}}/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip="A short hint"/>
		<HxButton text="Bottom" tooltip={{content: 'Below the button', position: 'bottom'}}/>
	</HxFlex>
);
```
