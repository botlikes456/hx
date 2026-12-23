# Popup

## การใช้งานพื้นฐาน

overlay ป๊อปอัปแบบยึดติดซึ่งจัดตำแหน่งสัมพันธ์กับองค์ประกอบทริกเกอร์ จุดเริ่มต้นสาธารณะคือ `HxPopupProvider`: รับทริกเกอร์ผ่านพร็อพ `trigger` และเนื้อหาป๊อปอัปเป็น `children` ตัว `HxPopup` เองไม่ได้ส่งออกจาก barrel ของแพ็กเกจ ดังนั้นอย่าเรนเดอร์โดยตรง

ตรวจหาขอบวิวพอร์ตอัตโนมัติ — ชอบด้านล่าง ถ้าไม่พอจะถอยไปด้านบน ส่ง `position` / `alignTo` เพื่อบังคับตำแหน่ง ใน RTL การจัดแนวแบบอินไลน์จะกลับด้าน

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## พร็อพ (HxPopupProvider)

| พร็อพ | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **จำเป็น** องค์ประกอบทริกเกอร์ |
| `children` | `ReactNode` | — | **จำเป็น** เนื้อหาป๊อปอัป |
| `sameWidthAtMinimum` | `boolean` | — | **จำเป็น** ความกว้างต่ำสุดของป๊อปอัปตามความกว้างทริกเกอร์; เมื่อเป็น `false` ตัวเลือก `minWidth` ในการเรนเดอร์จะถูกเพิกเฉย |
| `zIndex` | `number` | `2000` | CSS z-index ถูกจำกัดให้อย่างน้อย `20` |
| `gapToEdge` | `number` | `5` | ระยะห่างต่ำสุดระหว่างป๊อปอัปกับขอบ **วิวพอร์ต** (px) ถูกจำกัดให้อย่างน้อย `2` |
| `steady` | `ReactNode` | — | ลูกในสภาวะคงที่ที่คงอยู่แม้ป๊อปอัปปิด (เช่น ตัวโหลดข้อมูล) |

แอตทริบิวต์ข้อมูล (นอกเหนือจาก `data-hx-popup` / `data-hx-popup-state`) จะถูกส่งผ่านไปยังรากป๊อปอัป

## ตัวเลือกการเรนเดอร์ (HxPopupRenderOptions)

ส่งให้ `show()` / `relayout()` ขยาย `HxRectRange`

| ตัวเลือก | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | อัตโนมัติ | บังคับป๊อปอัปให้อยู่เหนือ / ใต้ทริกเกอร์ |
| `alignTo` | `'left' \| 'right'` | อัตโนมัติ | บังคับการจัดแนวนอนเทียบกับทริกเกอร์ แบบตรรกะ: `left` หมายถึงต้นบรรทัด ดังนั้นจะกลับด้านใน RTL |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | ข้อจำกัดขนาด `minWidth` ใช้เฉพาะเมื่อ `sameWidthAtMinimum` ของ provider เป็น `true` |

## การเรนเดอร์พอร์ทัลแบบเลื่อนออกไป

พอร์ทัลป๊อปอัปจะถูกเรนเดอร์ลง DOM เฉพาะเมื่อป๊อปอัปแสดงอยู่ เมื่อซ่อนอยู่จะไม่มีโหนด DOM ของพอร์ทัล ใช้ `steady` สำหรับคอมโพเนนต์ที่ต้องคง mount ไว้โดยไม่ขึ้นกับการมองเห็น (เช่น `HxSelectOptionsHolder`)

## สเตตแมชชีนวงจรชีวิต

```
hidden → prepare → prepared → active → hide → hidden
```

ขั้น `hide → hidden` ขับเคลื่อนด้วยการเปลี่ยนผ่านการปิด การถอยกลับตามเวลาจะทำให้ขั้นนี้เสร็จสมบูรณ์เสมอ ดังนั้นป๊อปอัปที่การเปลี่ยนผ่านไม่เคยทำงานจะไม่ค้างอยู่ใน `hide`

## ฮุก

`useHxPopup()` — เข้าถึงได้ภายในเนื้อหาป๊อปอัป:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` ปิดป๊อปอัป; `relayout(triggerEl, options)` คำนวณตำแหน่งใหม่; `show(triggerEl, options)` ต้องใช้องค์ประกอบทริกเกอร์ `isVisible(callback)` ตอบแบบซิงโครนัสจากสถานะวงจรชีวิตของพอร์ทัล

## พฤติกรรมทริกเกอร์อยู่ใน `usePopupVisibleRef`

ป๊อปอัป **ไม่** ติดตั้งการตรวจจับคลิก/โฟกัสภายนอกหรือการจัดวางใหม่เมื่อบรรพบุรุษเลื่อน/ปรับขนาดด้วยตัวเอง ทริกเกอร์แบบกำหนดเองต้องใช้ `usePopupVisibleRef` สำหรับสิ่งเหล่านั้น; ไม่อย่างนั้นป๊อปอัปจะคงเปิดอยู่

ป๊อปอัปซ้อนกันนับเป็นภายใน: `HxPopupProvider` ที่เรนเดอร์ในเนื้อหาของป๊อปอัปนี้จะลงทะเบียนองค์ประกอบป๊อปอัปกับบรรพบุรุษที่ใกล้ที่สุด ดังนั้นการคลิกตัวเลือกของ `HxSelect` (หรือตัวควบคุมอื่นที่มีป๊อปอัป) ภายในเนื้อหาจะไม่ปิดป๊อปอัปด้านนอก ป๊อปอัปพี่น้องยังคงเป็นอิสระและยังปิดกันเอง

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

ดู [Hooks](/components/hooks#usepopupvisibleref)

## เหตุการณ์ DOM แบบเนทีฟ

`HxPopup` รับเฉพาะพร็อพแอตทริบิวต์ข้อมูล (รวมถึงพร็อพขนาดที่ระบุด้านบน) ไม่ใช่ตัวจัดการเหตุการณ์ DOM มาตรฐาน ให้แนบตัวจัดการกับทริกเกอร์หรือองค์ประกอบภายในเนื้อหาป๊อปอัป

## การกำหนดค่าส่วนกลาง

| การตั้งค่า | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | z-index ฐานของเลเยอร์ป๊อปอัป ขั้นต่ำ `20` |
| `gapToEdge` | `number` | `5` | ระยะห่างต่ำสุดระหว่างป๊อปอัปและขอบวิวพอร์ต (px) ขั้นต่ำ `2` |
| `showAnimationTime` | `number` | `200` | เวลารอถอยกลับเป็น ms เมื่อแสดง ใช้เฉพาะเมื่อไม่มีการประกาศ transition หรือ animation |
| `closeAnimationTime` | `number` | `50` | เวลารอถอยกลับเป็น ms เมื่อปิด |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## ทริกเกอร์แบบกำหนดเอง

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```
