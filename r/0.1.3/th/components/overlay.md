# Overlay

## การใช้งานพื้นฐาน

คอมโพเนนต์ overlay ฐาน — ระบบ modal/drawer/toast ที่ใช้พอร์ทัล เนื้อหาจะเรนเดอร์ลงใน `document.body` ผ่านพอร์ทัลราก มักใช้งานผ่านคอมโพเนนต์ระดับสูงกว่า (`HxAlert`, `HxToast`, `HxDialog`, `HxDrawer`)

Overlay ต้องมี `HxOverlayProvider` ใน tree; `HxRoot` รวมไว้ให้แล้ว ทุก overlay เป็น **เทมเพลต**: `id` จำเป็น คอมโพเนนต์จะไม่เรนเดอร์อะไรจนกว่าจะเรียก `useHxOverlay().show(id, $model)` และ id เดียวกันสามารถแสดงซ้ำหลายครั้งเพื่อสร้างอินสแตนซ์พร้อมกันได้ การจัดตำแหน่งและการเคลื่อนไหวเลื่อนเข้าใช้คุณสมบัติเชิงตรรกะ ดังนั้นในทิศทาง RTL drawer และ toast จะกลับไปอีกด้านหนึ่ง

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## พร็อพ

| พร็อพ | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `id` | `string` | — | **จำเป็น** id ของเทมเพลตที่ใช้โดย `show()` |
| `role` | `HxOverlayRole` | — | ประเภท overlay (ดูด้านล่าง) |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | ความกว้างเนื้อหา |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | ความสูงเนื้อหาสูงสุด |
| `zIndex` | `number` | `1000` | CSS z-index ค่าเริ่มต้น (และค่าที่ตั้งผ่าน `configHxOverlay`) ถูกจำกัดให้อย่างน้อย `10`; พร็อพ `zIndex` ต่ออินสแตนซ์จะใช้ตามที่ระบุ |
| `hideOnClickBackdrop` | `boolean` | config (`false`) | ปิด overlay เมื่อคลิกฉากหลัง |
| `hideOnEscape` | `boolean` | config (`false`) | ปิด overlay เมื่อกด Escape |
| `autoGrabFocus` | `boolean` | `true` | เมื่อเปิด ให้โฟกัส `[data-hx-first-element]` (หรือองค์ประกอบที่โฟกัสได้ตัวแรก) ถ้าไม่มีอะไรโฟกัสได้ให้ถอยไปที่คอนเทนเนอร์เนื้อหา |
| `tabTrap` | `boolean` | `true` | คงการวน `Tab` / `Shift+Tab` ภายใน overlay |

## การแสดงและซ่อนผ่านโค้ด

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- callback ของ show จะทำงาน **ครั้งเดียว** หลังอินสแตนซ์ถูก mount และพอร์ทัลของมันมีอยู่ใน DOM แล้ว แต่ก่อนการเคลื่อนไหวเปิดจะเสร็จสมบูรณ์
- `hide(handle, callback)` ถูกยอมรับเมื่อ overlay ปรากฏบนหน้าจอแล้ว callback จะได้รับ `accepted: boolean` — `true` เฉพาะการซ่อนที่เริ่มการออกจริง ๆ; การซ่อนที่ออกในเฟรมการ mount (เช่น จากภายใน callback ของ show) จะถูกปฏิเสธพร้อมคำเตือนในคอนโซลและ `accepted` เป็น `false` ให้ตรวจสอบข้อมูล **ก่อน** เรียก `show()` แทนการเปิดแล้วปิดทันที
- ภายในเนื้อหา overlay `useHxOverlayInstance().hide(callback)` เป็นไปตามกฎเดียวกัน; จากบริบท hx ใดก็เข้าถึงได้เป็น `findClosestHxOverlayInstance(useHxContext())?.hide(callback)` ส่ง `AnyUtils.noop` (ส่งออกจากแพ็กเกจ) เมื่อไม่ต้องการผลลัพธ์

## โฟกัสและคีย์บอร์ด

overlay ที่เปิดอยู่เป็นเจ้าของคีย์บอร์ด:

- คอนเทนเนอร์เนื้อหาและฉากหลังสามารถโฟกัสได้ผ่านโค้ด (`tabindex="-1"`) ดังนั้นการคลิกพื้นที่ว่างจะคงโฟกัสไว้ภายใน overlay
- `Escape` ปิด overlay (เมื่อเปิด `hideOnEscape`) ไม่ว่าโฟกัสจะอยู่ที่เนื้อหา ฉากหลัง หรือตัวควบคุมใด ๆ ภายใน
- **พอร์ทัลราก** ใช้การกัก `Tab` / `Shift+Tab` (ไม่ใช่คอนเทนเนอร์เนื้อหา) จากฉากหลังจะเข้าที่ `[data-hx-first-element]` (หรือองค์ประกอบที่โฟกัสได้ตัวแรก) เมื่อเดินหน้า และที่องค์ประกอบที่โฟกัสได้ตัวสุดท้ายเมื่อเดินถอยหลัง
- เมื่อปิด โฟกัสจะกลับไปยังองค์ประกอบที่โฟกัสอยู่ตอน overlay เปิด หากยังอยู่ในเอกสาร `HxToast` ไม่ทำการคืนโฟกัสเช่นนั้น
- `HxToast` ปิดทั้งสองอย่าง (`autoGrabFocus={false} tabTrap={false}`)

## ค่าของ Role

| Role | พฤติกรรม |
|------|----------|
| `'alert'` | modal อยู่กึ่งกลางพร้อมฉากหลัง |
| `'dialog'` | modal อยู่กึ่งกลางพร้อมฉากหลัง |
| `'drawer-left'` | เลื่อนเข้าจากด้านซ้าย |
| `'drawer-right'` | เลื่อนเข้าจากด้านขวา |
| `'drawer-top'` | เลื่อนเข้าจากด้านบน |
| `'drawer-bottom'` | เลื่อนเข้าจากด้านล่าง |
| `'toast-tl'` | ตรึงไว้ที่มุมซ้ายบน |
| `'toast-tr'` | ตรึงไว้ที่มุมขวาบน |
| `'toast-bl'` | ตรึงไว้ที่มุมซ้ายล่าง |
| `'toast-br'` | ตรึงไว้ที่มุมขวาล่าง |

## คอมโพเนนต์ตัวห่อ

| คอมโพเนนต์ | Role ที่ตั้ง | พร็อพเพิ่มเติม |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | แมปจาก `position` | `position: 'top' \| 'right' \| 'bottom' \| 'left'` (ค่าเริ่มต้น `'right'` หรือ `drawerPosition` จาก config) |

พร็อพของ `HxDialog` / `HxDrawer` จะละ `role`

## คอมโพเนนต์ย่อย

| คอมโพเนนต์ | Role |
|-----------|------|
| `HxOverlayBackdrop` | ฉากหลังพร้อมการเปลี่ยนผ่านแบบเคลื่อนไหว; เป็นเจ้าของการล็อกการเลื่อนของ body (ข้ามสำหรับ role ของ toast) |
| `HxOverlayContent` | คอนเทนเนอร์เนื้อหา; ทำการโฟกัสอัตโนมัติและการคืนโฟกัส |
| `HxOverlayPortal` | เรนเดอร์อินสแตนซ์ overlay หนึ่งอันลงใน `document.body` |
| `HxOverlayPortalRoot` | ปลายทางพอร์ทัลต่ออินสแตนซ์; เป็นเจ้าของการกัก Tab ด้วย |
| `HxOverlayInternalContextProvider` | บริบทระดับอินสแตนซ์: `hide`, `hideComplete`, `onHide` / `offHide` |

สถานะวงจรชีวิตที่สังเกตได้จะถูกเขียนลง `data-hx-overlay-state` บนฉากหลัง: `hidden → prepare → active → hide` ไม่มีการส่งออก `HxOverlayInternalProvider` และไม่มีสเตตแมชชีน `entering → entered → exiting → exited`

## เหตุการณ์ DOM แบบเนทีฟ

คอมโพเนนต์ฉากหลังและเนื้อหารับเฉพาะพร็อพแอตทริบิวต์ข้อมูล ไม่ใช่ตัวจัดการเหตุการณ์มาตรฐาน พฤติกรรมของ overlay ถูกควบคุมผ่านพร็อพ; `HxToast` รับ `onDismissed` เพิ่มเติม

## การกำหนดค่าส่วนกลาง

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## เนื้อหาแบบกำหนดเอง

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```
