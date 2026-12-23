# Toast

## การใช้งานพื้นฐาน

การแจ้งเตือนแบบไม่บล็อกพร้อมการปิดอัตโนมัติแบบเลือกได้ สร้างบน `HxOverlay` ด้วยตำแหน่งบทบาท toast

toast เป็น **เทมเพลต**: กำหนด `id` ให้ เรนเดอร์เพียงครั้งเดียว แล้วเปิดด้วย `useHxOverlay().show(id, $model)`

```tsx
const overlay = useHxOverlay();

// Plain toast: no auto-dismiss by default (dismissDelay is undefined → -1)
<HxToast id="processing-toast" type="info" message="Processing..." />

// Auto-dismiss after the global default (5000 ms)
<HxToast id="saved-toast" type="success" message="Saved!" dismissDelay />

// Custom dismiss delay (ms, minimum 2000)
<HxToast id="expiry-toast" type="warn" message="Session expires soon" dismissDelay={10000} />

// Screen position (default 'top-right', or toastPosition from config)
<HxToast id="low-disk" type="warn" message="Low disk space" position="bottom-right" />

// Dismiss callback
<HxToast id="refresh-toast" type="success" message="Saved!" onDismissed={refresh} />

overlay.show('saved-toast', form);
```

## ตัวแปรสำเร็จรูป

```tsx
<HxInfoToast id="info" message="Changes auto-saved" />
<HxSuccessToast id="success" message="Done!" />
<HxWarnToast id="warn" message="Low disk space" />
<HxErrorToast id="error" message="Upload failed" />
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `id` | `string` | — | **จำเป็น** ไอดีเทมเพลตที่ใช้โดย `show()` |
| `type` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | ประเภท toast หรือไอคอนที่กำหนดเอง |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | มุมหน้าจอที่ toast ปรากฏ |
| `message` | `ReactNode` | — | เนื้อหาข้อความ toast |
| `dismissDelay` | `boolean \| number` | — | `true` = ค่าเริ่มต้นส่วนกลาง (5000 ms); `number` = ความหน่วงนั้น ปัดขั้นต่ำ 2000 ms; `false` หรือไม่ระบุ = ไม่ปิดอัตโนมัติ |
| `leadingFooter` | `ReactNode` | — | เนื้อหาส่วนท้ายด้านซ้าย |
| `tailingFooter` | `ReactNode` | — | เนื้อหาส่วนท้ายด้านขวา |
| `onDismissed` | `($model, context) => void` | — | เรียกเมื่อ toast ถูกปิด — โดยปุ่ม Dismiss หรือความหน่วงปิด (ไม่มีอ็อบเจกต์เหตุการณ์ จึงไม่มีพารามิเตอร์ `ev`) เชื่อมผ่านการตรวจรับการซ่อน จึงเรียกอย่างมากหนึ่งครั้งต่ออินสแตนซ์ toast |

`HxToastProps` ตัด `role`, `width`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape`, `tabTrap`, `autoGrabFocus` และ `children` ความกว้างตรึงเป็น `"md"` และการคลิกแบ็กดร็อป / Escape ไม่ปิด toast

## พฤติกรรมสำเร็จรูป

| คอมโพเนนต์ | ปิดอัตโนมัติ | ปุ่มเริ่มต้น |
|-----------|-------------|----------------|
| `HxInfoToast` | ใช่ (5000 ms) | Dismiss |
| `HxSuccessToast` | ใช่ (5000 ms) | Dismiss |
| `HxWarnToast` | ใช่ (5000 ms) | Dismiss |
| `HxErrorToast` | ไม่ | Dismiss |

ตัวแปรสำเร็จรูปตัด `type`, `leadingFooter` และ `tailingFooter`: ปุ่ม Dismiss ของมันไม่สามารถแทนที่ได้

## ความหน่วงการปิด

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxButton text="Show 10s warning" color="warn" onClick={() => overlay.show('demo-toast-warn', model)}/>
		<HxToast id="demo-toast-warn" type="warn" message="Session expires soon" dismissDelay={10000}/>
	</>;
};
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex, HxToast, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	return <>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Info toast" onClick={() => overlay.show('demo-toast-info', model)}/>
			<HxButton text="Success toast" color="success" onClick={() => overlay.show('demo-toast-success', model)}/>
		</HxFlex>
		<HxToast id="demo-toast-info" type="info" message="Processing..." dismissDelay/>
		<HxToast id="demo-toast-success" type="success" message="Saved!" dismissDelay/>
	</>;
};
```
