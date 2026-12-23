# โอเวอร์เลย์

โหนดโอเวอร์เลย์อธิบายเทมเพลต `HxOverlay`, `HxDialog`, `HxDrawer`, `HxAlert` และ `HxToast` พวกมันไม่ปรากฏจนกว่าจะถูกแสดง เทมเพลตทุกตัวลงทะเบียนด้วยไอดีสตริงที่ไม่ซ้ำ; `validatePage` รายงานไอดีที่ซ้ำกัน

## เทมเพลตและแฮนเดิลที่ตั้งชื่อ

- ตัวสร้างโดยตรงรับ `id` อย่างชัดเจน: `dialog({id: 'edit', ...}, children)`
- ตัวย่อ named handle ตรึงไอดีเป็นชื่อเมธอด: `dialog.edit(options, children?)` ลงทะเบียนไอดี `'edit'`, `drawer.filters(...)` ลงทะเบียน `'filters'` และ `overlay.detail(...)` ลงทะเบียน `'detail'`
- handle พื้นฐานของ alert และ toast ทำงานแบบเดียวกัน: `alert.confirm(...)` และ `toast.notice(...)` ลงทะเบียนชื่อเมธอดเหล่านั้น
- handle พรีเซ็ตของ alert และ toast ใช้เมธอดซ้อน: `alert.question.deleteConfirm(...)` ลงทะเบียนไอดี `'deleteConfirm'`, `toast.info.infoToast(...)` ลงทะเบียนไอดี `'infoToast'` การสร้างนามแฝงของพรีเซ็ตยังคงพฤติกรรมไว้: `const infoToast = toast.info; infoToast.customHandle(...)`
- การเรียกพรีเซ็ตโดยตรง (เช่น `alert.question({...})` หรือ `toast.success({...})`) ยังต้องระบุ `id` ที่ไม่ซ้ำอย่างชัดเจนเพื่อไม่ให้หลายอินสแตนซ์ชนกัน

เรียกใช้เทมเพลตจากตัวจัดการเหตุการณ์ ซึ่งอาร์กิวเมนต์ที่สามคือ `HxContext`:

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- `context.overlay.show(id, model)` เรนเดอร์เทมเพลตและส่ง `model` ไปยังเนื้อหาของมัน โมเดลถูกแทรกลงในเนื้อหา ดังนั้นโหนดหน้าภายในโอเวอร์เลย์จึงละ `$model` ได้และผูก `$field` เทียบกับโมเดลที่แสดง
- ซ่อนจากภายนอกด้วย `context.overlay.hide(instanceHandle, callback?)` โดยใช้ handle อินสแตนซ์เนทีฟที่ส่งไปยัง callback ของ show
- สำหรับการทำงานปิดที่เรนเดอร์ภายในเนื้อหาโอเวอร์เลย์ ให้นำเข้า `findClosestHxOverlayInstance` จาก `@hxbl/components` แล้วเรียก `findClosestHxOverlayInstance(context)?.hide(...)` มันเดินตามลำดับชั้นของคอนเท็กซ์ไปยังอินสแตนซ์โอเวอร์เลย์ที่ใกล้ที่สุด จึงทำงานเฉพาะภายในเนื้อหาโอเวอร์เลย์และคืน `undefined` ภายนอกโอเวอร์เลย์; อย่าใช้เป็นตัวแทนทั่วไปของ handle อินสแตนซ์เนทีฟ

โหนดโอเวอร์เลย์รับกลุ่ม DOM และ `$tooltip` ในที่ที่เนื้อหาที่เรนเดอร์รองรับ และ `$model` ใช้ได้บนโหนดเทมเพลต พวกมันไม่สืบทอดโทเคนขนาด/ระยะห่างของ `HxCommonProps`

## `overlay`

ตัวสร้าง: `overlay({id, role, ...options}, children?)` หรือ `overlay.<handle>({role, ...options}, children?)` `id` และ `role` จำเป็นบนตัวสร้างพื้นฐาน; ตัวย่อ handle จัดหา `id`

เทมเพลตโอเวอร์เลย์พื้นฐานที่มีบทบาทชัดเจน ฟิลด์:

| ตัวเลือก | ชนิด | คำอธิบาย |
| --- | --- | --- |
| `id` | `string` | ไอดีเทมเพลตที่ไม่ซ้ำซึ่งจำเป็นบนการเรียกโดยตรง |
| `role` | `HxOverlayRole` | บทบาทที่จำเป็น: `alert`, `dialog`, `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`, `toast-tl`/`toast-tr`/`toast-br`/`toast-bl` |
| `width` | `HxSize` | โทเคนความกว้างโอเวอร์เลย์ |
| `maxHeight` | `HxSize` | โทเคนความสูงสูงสุดของโอเวอร์เลย์ |
| `autoGrabFocus` | `boolean` | จับโฟกัสเมื่อเปิด |
| `zIndex` | `number` | ลำดับการซ้อนในพอร์ทัล |
| `hideOnClickBackdrop` | `boolean` | ปิดเมื่อคลิกแบ็กดร็อป |
| `hideOnEscape` | `boolean` | ปิดเมื่อ Escape |
| `tabTrap` | `boolean` | กักโฟกัสแป้นพิมพ์ไว้ภายในโอเวอร์เลย์ |

ลูกยอมรับเนื้อหาหน้าและได้รับโมเดลที่แสดง กลุ่ม DOM และ `$tooltip` ใช้กับคอนเทนเนอร์เนื้อหาโอเวอร์เลย์

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

ตัวสร้าง: `dialog({id, ...options}, children?)` หรือ `dialog.<handle>({...options}, children?)` `id` จำเป็นบนการเรียกโดยตรง

เทมเพลตไดอะล็อกแบบโมดัลที่มีบทบาท `"dialog"` มันเรนเดอร์ `HxDialog` และรับ `width`, `maxHeight`, `autoGrabFocus`, `zIndex`, `hideOnClickBackdrop`, `hideOnEscape` และ `tabTrap` ลูกได้รับโมเดลที่แสดง; กลุ่ม DOM และ `$tooltip` ใช้กับคอนเทนเนอร์เนื้อหาไดอะล็อก

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

ตัวสร้าง: `drawer({id, position?, ...options}, children?)` หรือ `drawer.<handle>({position?, ...options}, children?)` `id` จำเป็นบนการเรียกโดยตรง

เทมเพลตดรอว์เวอร์ขอบที่เรนเดอร์ด้วย `HxDrawer` มันรับฟิลด์การแสดงผลชุดเดียวกับ `dialog` บวกกับ `position`:

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | ขอบของดรอว์เวอร์ |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

ตัวสร้าง: `alert({id, kind, message, ...options})`, `alert.<handle>({kind, message, ...options})`, พรีเซ็ต `alert.<preset>({id, message, ...options})` และ handle พรีเซ็ต `alert.<preset>.<handle>({message, ...options})`

เทมเพลตโอเวอร์เลย์แจ้งเตือน: `HxAlert` พื้นฐานหรือตัวแปร `HxInfoAlert`, `HxSuccessAlert`, `HxWarnAlert`, `HxErrorAlert` และ `HxQuestionAlert` ที่สร้างไว้ล่วงหน้า พรีเซ็ตคือ `info`, `success`, `warn`, `error` และ `question` การเรียกโดยตรงต้องมี `id`; เมธอด handle พื้นฐานและพรีเซ็ตที่ตั้งชื่อใช้ชื่อเมธอดเป็นไอดี

| ตัวเลือก | ชนิด | คำอธิบาย |
| --- | --- | --- |
| `id` | `string` | ไอดีไม่ซ้ำที่จำเป็นบนการเรียกโดยตรง |
| `kind` | `HxCalloutKind \| page content` | ชนิดพรีเซ็ตหรือไอคอนที่กำหนดเอง; จำเป็นบนตัวสร้างพื้นฐาน |
| `message` | เนื้อหาหน้า | ข้อความหลักที่จำเป็น |
| `leadingFooter`, `tailingFooter` | เนื้อหาหน้า | ปุ่มส่วนท้ายที่กำหนดเอง; ตัวสร้างพื้นฐานเท่านั้น |
| `confirm` | ฟังก์ชัน | callback OK บนพรีเซ็ต `info`, `success`, `warn` และ `error` |
| `yes` | ฟังก์ชัน | callback ยืนยันที่จำเป็นบน `alert.question` |
| `no` | ฟังก์ชัน | callback ยกเลิกแบบเลือกได้บน `alert.question` |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | ฟิลด์การแสดงผลโอเวอร์เลย์ | ตัวเลือกขนาด โฟกัส และการซ้อน |

การปิดการแจ้งเตือนใช้ความหมายของคอมโพเนนต์: alert ไม่ปิดเมื่อคลิกแบ็กดรอปหรือ Escape ตัวแปรพรีเซ็ตแทนที่ส่วนท้ายที่สร้างด้วยมือ ใช้ `alert.question` สำหรับการยืนยัน

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

ตัวสร้าง: `toast({id, type, message, ...options})`, `toast.<handle>({type, message, ...options})`, พรีเซ็ต `toast.<preset>({id, message, ...options})` และ handle พรีเซ็ต `toast.<preset>.<handle>({message, ...options})`

เทมเพลตการแจ้งเตือน toast: `HxToast` พื้นฐานหรือตัวแปร `HxInfoToast`, `HxSuccessToast`, `HxQuestionToast`, `HxWarnToast` และ `HxErrorToast` ที่สร้างไว้ล่วงหน้า พรีเซ็ตคือ `info`, `success`, `question`, `warn` และ `error` การเรียกโดยตรงต้องมี `id`; เมธอด handle ใช้ชื่อเมธอดเป็นไอดี

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `id` | `string` | จำเป็นบนการเรียกโดยตรง | ไอดีไม่ซ้ำ |
| `type` | `HxCalloutKind \| page content` | — | ชนิดพรีเซ็ตหรือไอคอนที่กำหนดเองบนตัวสร้างพื้นฐาน |
| `message` | เนื้อหาหน้า | — | ข้อความที่จำเป็น |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | มุมของ toast |
| `dismissDelay` | `boolean \| number` | — | การสลับปิดอัตโนมัติหรือความหน่วง |
| `onDismissed` | ฟังก์ชัน | — | callback การปิด |
| `leadingFooter`, `tailingFooter` | เนื้อหาหน้า | — | ส่วนท้ายที่กำหนดเอง; ตัวสร้างพื้นฐานเท่านั้น |
| `zIndex` | `number` | — | ลำดับการซ้อนในพอร์ทัล |

toast พรีเซ็ตเรนเดอร์ปุ่ม Dismiss `info`, `success`, `question` และ `warn` ปิดอัตโนมัติโดยค่าเริ่มต้น; `error` ยังเปิดอยู่ toast ไม่รองรับพร็อพเลย์เอาต์ทั่วไป

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

toast ไม่มีฟิลด์ `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus` ดู [Overlay](/components/overlay), [Alert](/components/alert) และ [Toast](/components/toast)

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```
