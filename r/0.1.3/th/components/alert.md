# Alert

## การใช้งานพื้นฐาน

ไดอะล็อกแจ้งเตือนแบบโมดัลที่มีไอคอนเฉพาะประเภท ข้อความ และส่วนท้าย สร้างบน `HxOverlay`

แจ้งเตือนเป็น **เทมเพลต**: กำหนด `id` ให้ เรนเดอร์เพียงครั้งเดียว แล้วเปิดด้วย `useHxOverlay().show(id, $model)` จะไม่มีอะไรถูกเรนเดอร์จนกว่าจะเรียก `show`

```tsx
const overlay = useHxOverlay();

// Template (render anywhere once)
<HxAlert
  id="save-alert"
  kind="info"
  message="Record saved successfully."
  tailingFooter={<HxButton text="OK" onClick={close} />}
/>

// Open it
overlay.show('save-alert', form);
```

`kind` เลือกไอคอนและสี; `HxAlert` ธรรมดาจะเรนเดอร์ **ไม่มีปุ่ม** เว้นแต่คุณจะส่ง `leadingFooter` / `tailingFooter`

## Alert แบบคำถาม

```tsx
<HxAlert
  id="delete-alert"
  kind="question"
  message="Delete this item?"
  leadingFooter={<HxButton text="No" variant="outline" onClick={close} />}
  tailingFooter={<HxButton text="Yes" color="danger" onClick={handleDelete} />}
/>
```

## ตัวแปรสำเร็จรูป

```tsx
// Single OK button
<HxInfoAlert id="info" message="Information message" confirm={close} />
<HxSuccessAlert id="success" message="Done!" confirm={close} />
<HxWarnAlert id="warn" message="Warning!" confirm={close} />
<HxErrorAlert id="error" message="Failed!" confirm={close} />

// Yes / No buttons
<HxQuestionAlert id="question" message="Are you sure?" yes={handleYes} no={handleNo} />
```

ทุก callback จะได้รับ `(event, $model, context)` และแจ้งเตือนจะปิดตัวเองหลัง callback ทำงาน `yes` จำเป็นต้องมี ส่วน `no` เป็นตัวเลือก

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `id` | `string` | — | **จำเป็น** ไอดีเทมเพลตที่ใช้โดย `show()` |
| `kind` | `'info' \| 'success' \| 'question' \| 'warn' \| 'error' \| ReactNode` | — | ประเภทการแจ้งเตือน หรืออิลิเมนต์ไอคอนที่กำหนดเอง |
| `message` | `ReactNode` | — | ข้อความเนื้อหาการแจ้งเตือน |
| `leadingFooter` | `ReactNode` | — | เนื้อหาส่วนท้ายด้านซ้าย |
| `tailingFooter` | `ReactNode` | — | เนื้อหาส่วนท้ายด้านขวา |

ตัวแปรสำเร็จรูปเพิ่ม:

| ตัวแปร | พร็อพ | ชนิด |
|---------|------|------|
| `HxInfoAlert` / `HxSuccessAlert` / `HxWarnAlert` / `HxErrorAlert` | `confirm` | `(ev, $model, context) => void` |
| `HxQuestionAlert` | `yes` (จำเป็น), `no` | `(ev, $model, context) => void` |

`HxAlertProps` ตัด `role`, `maxHeight`, `hideOnClickBackdrop`, `hideOnEscape` และ `children` ออกจากพร็อพของ overlay ชนิดยอมรับ `width` แต่ถูกบังคับเป็น `"sm"` เสมอ การคลิกแบ็กดร็อปและ Escape จะไม่ปิดการแจ้งเตือน

## การแมปชนิด

| `kind` | ไอคอน | สี | ปุ่ม |
|--------|------|--------|---------|
| `'info'` | `Info` | `info` (น้ำเงิน) | ไม่มีบน `HxAlert` ธรรมดา; OK บน `HxInfoAlert` |
| `'success'` | `Success` | `success` (เขียว) | OK บน `HxSuccessAlert` |
| `'warn'` | `Exclamation` | `warn` (ส้ม) | OK บน `HxWarnAlert` |
| `'error'` | `Error` | `danger` (แดง) | OK บน `HxErrorAlert` |
| `'question'` | `Question` | `info` (น้ำเงิน) | Yes / No บน `HxQuestionAlert` |

## การยืนยัน

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Delete record" color="danger" onClick={() => {
			overlay.show('demo-alert-confirm', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert id="demo-alert-confirm" kind="question" message="Delete this record? This cannot be undone."
			tailingFooter={<>
				<HxButton text="Cancel" variant="outline" onClick={close}/>
				<HxButton text="Delete" color="danger" onClick={close}/>
			</>}/>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxAlert, HxButton, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Show alert" onClick={() => {
			overlay.show('demo-alert', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxAlert
			id="demo-alert"
			kind="info"
			message="Record saved successfully."
			tailingFooter={<HxButton text="OK" onClick={() => {
				handle.current && overlay.hide(handle.current, () => void 0);
			}}/>}
		/>
	</>;
};
```
