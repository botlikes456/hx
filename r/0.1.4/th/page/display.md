# การแสดงผล

โหนดแสดงผลเรนเดอร์เนื้อหาแบบอ่านอย่างเดียว: ข้อความ แท็กสถานะ แบนเนอร์คอลเอาต์ และข้อความแสดงตัวเลือก รองรับการผูก `$model`/`$field` ร่วม สถานะรีแอกทีฟ และ DOM groups ในที่ที่คอมโพเนนต์พื้นฐานอนุญาต

## `label`

Constructor: `label(text?, options?)` หรือ `label(options)` ข้อความอาจละไว้เมื่อเลเบิลผูกกับโมเดลผ่าน `$model`/`$field`

`label` เรนเดอร์ `HxLabel`: ข้อความคงที่ ค่าโมเดล หรือโหนดหน้า/โหนด React แบบซ้อน

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `text` | เนื้อหาหน้า | — | ข้อความ โหนดหน้า หรือโหนด React; สตริงที่ขึ้นต้นด้วย `~` เป็นคีย์ i18n |
| `color` | `HxColor` | — | โทเคนสีข้อความ (`primary`, `success`, `warn`, `danger`, `info`, `waive`) |
| `opaque` | `boolean` | — | เรนเดอร์พื้นหลังทึบโดยใช้ `color` |
| `clickable` | `boolean` | — | เปิดใช้สไตล์คลิกได้ |
| `hoverable` | `boolean` | — | เปิดใช้สไตล์ hover |
| `hovered` | `boolean` | — | บังคับสถานะ hover โดยไม่ขึ้นกับตัวชี้ |
| `active` | `boolean` | — | ทำเครื่องหมายเลเบิลว่าทำงานอยู่ |
| `indent` | `boolean` | — | เยื้องเนื้อหาในบรรทัดทั้งสองด้าน |
| `valueUseI18N` | `boolean` | `false` | ใช้การแปล i18n กับค่าที่ผูกผ่าน `$model`/`$field` |
| `format` | `HxFormats` | — | จัดรูปแบบค่าที่ผูก (`df`, `nf0`, `nf2`, ...); แทนที่การแปล i18n |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | เรนเดอร์เลเบิลผ่าน `HxWithLabel` เมื่อตั้ง `$label` หรือ `$labelTooltip` |

เลเบิลที่ผูกกับโมเดลรับ `$model`/`$field`; รองรับ `$disabled`, `$visible` และ `$change` ฮุกสไตล์ตามสถานการณ์ เช่น `data-hx-label-single-line-ellipsis` เป็นแอตทริบิวต์ `data-hx-*` แบบเลือกใช้ที่ส่งผ่าน `$attrs` ดู [Label component](/components/label) สำหรับรายละเอียดคอมโพเนนต์พื้นฐาน

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

Constructor: `badge(text?, options?)` หรือ `badge(options)` ข้อความอาจละไว้เมื่อผูกผ่าน `$model`/`$field`

แบดจ์ที่สร้างบน `HxLabel` สำหรับแท็กสถานะ จำนวน และหมายเหตุ

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `text` | เนื้อหาหน้า | — | ข้อความแบดจ์ โหนดหน้า หรือโหนด React เมื่อตั้ง `$model` และ `$field` ข้อความแบดจ์จะมาจากค่าโมเดลแทน |
| `color` | `HxColor` | `'primary'` | ธีมสีแบดจ์ |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | รูปแบบการแสดงผล |
| `size` | `'sm' \| 'std'` | `'sm'` | ขนาดแบดจ์ |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | รัศมีมุม รวมถึงรัศมีเม็ด |
| `paddingX` | `HxLabelPaddingX` | `'md'` | padding แนวนอน รวมถึง `text-indent` สำหรับจัดแนวกับเลเบิลที่เยื้อง |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | แฟล็กสไตล์การโต้ตอบ |
| `indent` | `boolean` | — | เยื้องเนื้อหาในบรรทัดทั้งสองด้าน |
| `valueUseI18N` | `boolean` | `false` | แปลค่าโมเดลที่ผูกผ่าน `$model`/`$field` |
| `format` | `HxFormats` | — | จัดรูปแบบค่าที่ผูก; แทนที่การแปล i18n |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | ห่อผ่าน `HxWithLabel` |

แบดจ์รองรับ `$disabled`, `$visible` และ `$change` ดู [Badge component](/components/badge)

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

Constructors: `callout({kind, message, ...options})` และแฟกทอรีสำเร็จรูป `callout.info`, `callout.success`, `callout.question`, `callout.warn`, `callout.error`

แบนเนอร์พร้อมไอคอนและข้อความ รูปแบบพื้นฐานต้องมี `kind` ซึ่งอาจเป็นค่าสำเร็จรูป `HxCalloutKind` (`info`, `success`, `question`, `warn`, `error`) หรือโหนดหน้า/โหนด React ของไอคอนที่กำหนดเอง แฟกทอรีสำเร็จรูปจะเติม kind และต้องการเพียง `message`

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| เนื้อหาหน้า | — | จำเป็นบนแฟกทอรีพื้นฐาน ชนิดสำเร็จรูปหรือโหนดไอคอนที่กำหนดเอง |
| `message` | เนื้อหาหน้า | — | จำเป็น เนื้อหาที่แสดงข้างไอคอน |
| `justifyContent`, `alignItems`, `alignContent` | ค่าการจัดแนว flex | — | การจัดแนว flex ของคอนเทนเนอร์คอลเอาต์ |
| `gapX`, `gapY` | `HxGap` | — | ช่องว่างภายในคอลเอาต์ |

ยังรับพร็อพร่วมมาตรฐานของ `HxFlex` (ขนาด padding margin border การวางเซลล์), `$model`, DOM groups และ `$tooltip`

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

ดู [Callout component](/components/callout)

## `optionsLabel`

Constructor: `optionsLabel({options, $field, ...options})` `options` และ `$field` จำเป็น; `$model` อาจสืบทอดได้

เรนเดอร์ข้อความแสดงผลของตัวเลือกที่เลือกในโมเดล (หรือรายการตัวเลือกที่เลือก) รองรับแหล่งตัวเลือกที่ใช้ร่วมกันซึ่งอธิบายใน [Form Options and Pickers](/page/form-options):

- `options` — อาร์เรย์คงที่ของ `{value, label, selectedLabel?, $visible?, $disabled?}` หรือฟังก์ชันซิงก์/อะซิงก์ `(model, context) => options`
- `optionsDependsOn` — พาธที่เมื่อเปลี่ยนจะโหลดตัวเลือกแบบไดนามิกใหม่
- `onOptionsChange` — `'none'` หรือ `'clear'` หรือฟังก์ชันแมป
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — เนื้อหาหน้าสำหรับสถานะกำลังโหลด ว่าง และไม่พบ (ค่าเริ่มต้นเป็นคีย์ i18n `~HxCommon.SelectOptionsOnLoad`, `~HxCommon.SelectNoOptions` และ `~HxCommon.SelectOptionNotFound`)
- `$label`, `$labelTooltip`, `$labelBox` — wrapper แบบ with-label

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

ดู [Options Label component](/components/options-label)

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
