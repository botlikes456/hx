# ตัวเลือกแบบฟอร์มและตัวเลือกวันที่

หน้านี้ครอบคลุมคอนโทรลที่ใช้ตัวเลือก ตัวเลือกวันที่/เวลา และการอัปโหลด เช่นเดียวกับอินพุตแบบฟอร์ม พวกมันผูกกับโมเดลรีแอกทีฟผ่าน `$field` (โดย `$model` สืบทอดได้) รองรับฟิลด์ with-check และ with-label ที่ระบุด้านล่าง และรับกลุ่ม DOM และ `$tooltip` ในที่ที่คอมโพเนนต์อนุญาต

## แหล่งตัวเลือกที่ใช้ร่วมกัน

`mCheckbox`, `mRadio`, `select`, `mSelect` และ `optionsLabel` ใช้โมเดลตัวเลือกเดียวกัน

ตัวเลือกหนึ่งรายการคือ `{value, label, selectedLabel?, $visible?, $disabled?}` `label` และ `selectedLabel` รับเนื้อหาหน้า (สตริง โหนดหน้า React node)

`options` จำเป็นและรับ:

- อาร์เรย์ตัวเลือกแบบคงที่; หรือ
- ฟังก์ชันผู้ให้บริการแบบซิงก์/อะซิงก์ `(model, context) => options | Promise<options>`

ผู้ให้บริการได้รับโมเดลและ HX context จึงสามารถอ่านโมเดลที่ผูกได้ ใช้ `optionsDependsOn` (พาธหรืออาร์เรย์ของพาธ) เพื่อโหลดตัวเลือกแบบไดนามิกใหม่เมื่อพาธของโมเดลเปลี่ยน `onOptionsChange` ควบคุมสิ่งที่เกิดขึ้นเมื่อตัวเลือกเปลี่ยน: `'none'`, `'clear'` (ค่าเริ่มต้น) หรือฟังก์ชันแมป `(options) => option | undefined`

ฟิลด์ข้อความระหว่างโหลด/ว่างรับเนื้อหาหน้าและมีค่าเริ่มต้นเป็นคีย์ i18n ของ HX: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) และ `noOptionsKey` (`~HxCommon.SelectNoOptions`)

## `mCheckbox`

ตัวสร้าง: `mCheckbox(options)` `options` และ `$field` จำเป็น

กลุ่มช่องทำเครื่องหมายหลายตัวเลือก ค่าโมเดลที่ผูกเป็นอาร์เรย์ของค่าที่ถูกเลือก

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `options` | แหล่งตัวเลือก | จำเป็น | อาร์เรย์คงที่หรือฟังก์ชันผู้ให้บริการ |
| `$field` | string | จำเป็น | พาธโมเดลที่ผูกกับอาร์เรย์ที่เลือก |
| `optionsDependsOn` | string \| string[] | — | พาธที่โหลดตัวเลือกแบบไดนามิกใหม่ |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | พฤติกรรมเมื่อตัวเลือกเปลี่ยน |
| `toModel` / `fromModel` | ฟังก์ชัน | — | แปลงระหว่างอาร์เรย์ค่าของคอนโทรลกับค่าโมเดลที่เก็บ |
| `maxChecked` | `number` | — | จำนวนตัวเลือกสูงสุดที่เลือกได้ |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | ทิศทางเลย์เอาต์ของกลุ่ม |
| `lanes` | `number` | — | จำนวนเลนในเลย์เอาต์ |
| `gapX`, `gapY` | `HxGap` | — | ช่องว่างระหว่างตัวเลือก |
| `enterToSwitchValue` | `boolean` | — | Enter สลับตัวเลือกหรือไม่ |
| `spaceToSwitchValue` | `boolean` | — | Space สลับตัวเลือกหรือไม่ |
| `optionsOnLoadKey`, `noOptionsKey` | เนื้อหาหน้า | ค่าเริ่มต้น i18n | ข้อความระหว่างโหลด/ว่าง |
| ฟิลด์ `$check` | ฟิลด์ with-check | — | wrapper การตรวจสอบและข้อความ |
| ฟิลด์ `$label` | ฟิลด์ with-label | — | แถวเลเบิล |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

ดู [MCheckbox](/components/mcheckbox)

## `mRadio`

ตัวสร้าง: `mRadio(options)` `options` และ `$field` จำเป็น

กลุ่มปุ่มตัวเลือกหลายตัวเลือก ค่าโมเดลที่ผูกคือค่าของตัวเลือกที่เลือก

มันรับฟิลด์แหล่งตัวเลือกชุดเดียวกับ `mCheckbox` (`options`, `optionsDependsOn`, `onOptionsChange`, `direction` ค่าเริ่มต้น `'dir-y'`, `lanes`, `gapX`, `gapY`, `enterToSwitchValue`, `spaceToSwitchValue`, `optionsOnLoadKey`, `noOptionsKey`, ฟิลด์ `$check` และฟิลด์ `$label`) `mRadio` ไม่รับ `toModel`/`fromModel` หรือ `maxChecked`

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

ดู [MRadio](/components/mradio)

## `select`

ตัวสร้าง: `select(options)` `options` และ `$field` จำเป็น

ดร็อปดาวน์เลือกเดี่ยวที่มีตัวเลือกแบบคงที่ ซิงก์ หรืออะซิงก์ การกรอง การเรียง การวางตำแหน่งป็อปอัป การรองรับแป้นพิมพ์ และ wrapper การตรวจสอบ/เลเบิลแบบเลือกได้

ตัวเลือกทั่วไป: `options`, `optionsDependsOn`, `onOptionsChange` (ค่าเริ่มต้น `'clear'`), `clearable`, `filter`, `sort`, `selectedLabel`, `downIcon`, `placeholder` (ค่าเริ่มต้น `true`), `placeholderKey` (`~HxCommon.SelectPlaceholder`), `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`), `optionsOnLoadKey`, `noOptionsKey`, `showSelectedOnPopupOpen` (ค่าเริ่มต้น `true`), `filterWhenOptionExceed` (ค่าเริ่มต้น `8`), `minPopupWidth`, `maxPopupHeight` (ค่าเริ่มต้น `258`), `zIndex`, `gapToEdge`, `sameWidthAtMinimum` (ค่าเริ่มต้น `true`), `enterToOpenPopup` (ค่าเริ่มต้น `false`), `spaceToOpenPopup` (ค่าเริ่มต้น `true`), `popupPosition` (`top`/`bottom`), `popupAlignTo` (`left`/`right`), ฟิลด์ `$check` และฟิลด์ `$label`

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

ดู [Select](/components/select)

## `mSelect`

ตัวสร้าง: `mSelect(options)` `options` และ `$field` จำเป็น

ดร็อปดาวน์เลือกหลายรายการ ค่าโมเดลเป็นอาร์เรย์ (หรือแปลงด้วย `toModel`/`fromModel`) มันใช้ตัวเลือกชุดเดียวกับ `select` และเพิ่ม:

- `compact` — การแสดงค่าที่เลือกแบบกะทัดรัด
- `toModel` / `fromModel` — แปลงระหว่างอาร์เรย์ค่ากับค่าโมเดลที่เก็บ
- `selectedLabel` — ตัวเรนเดอร์เลเบิลที่เลือกที่กำหนดเอง
- `clearable` มีค่าเริ่มต้นเป็น `true` (ขณะที่ `select` มีค่าเริ่มต้นเป็น `false`)

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

ดู [MSelect](/components/mselect)

## ตัวเลือกวันที่และเวลา

ตัวสร้าง: `datetime(options)`, `date(options)`, `time(options)` `$field` จำเป็น; `$model` อาจสืบทอดได้

ทั้งสามเรนเดอร์ `HxDateTimePicker` (หรือคอมโพสิชัน with-check / with-label) ด้วยอินพุตแบบมีรูปแบบและป็อปอัปปฏิทิน/เวลา รูปแบบการแสดงผลมีค่าเริ่มต้นตามชนิด:

| โหนด | `displayFormat` ค่าเริ่มต้น |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

หาก `displayFormat`/`availableParts` ไม่ครอบคลุมวันที่ครบถ้วนหรือลำดับเวลาที่ถูกต้อง ตัวเลือกจะลดระดับเป็น `HxFormatInput` รูปแบบค่าโมเดลเป็นไปตามค่าเริ่มต้นของรูท datetime/date/time ที่กำหนดไว้ เว้นแต่จะตั้ง `valueFormat`

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `displayFormat` | สตริงรูปแบบหรือฟังก์ชัน | ค่าเริ่มต้นตามชนิด | แพตเทิร์นการแสดงผล Hx (`@d...`), สตริงรูปแบบ dayjs หรือฟังก์ชันที่คืน ReactNode |
| `availableParts` | `HxDateTimeRelatedFormat` | — | ส่วนวันที่/เวลาที่มีให้ใช้เมื่อ `displayFormat` เป็นสตริงรูปแบบหรือฟังก์ชัน |
| `defaultValue` | ส่วนค่าเริ่มต้น | — | ใช้เมื่อค่าโมเดลหายไปและเพื่อเติมค่าบางส่วน |
| `valueFormat` | `HxDateTimeRelatedFormat` | ค่าเริ่มต้นที่กำหนดไว้ | รูปแบบค่าโมเดล |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | วันแรกของสัปดาห์ |
| `weekendDays` | รายการวันหยุดสุดสัปดาห์ | `'default'` | วันที่ไฮไลต์เป็นวันหยุดสุดสัปดาห์ |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | locale ปฏิทิน; `'gregory'` บังคับปฏิทินเกรกอเรียน |
| `enterToOpenPopup` | `boolean` | `false` | Enter เปิดป็อปอัปหรือไม่ |
| `spaceToOpenPopup` | `boolean` | `true` | Space เปิดป็อปอัปหรือไม่ |
| `popupPosition` | `'top' \| 'bottom'` | — | ตำแหน่งป็อปอัป |
| `popupAlignTo` | `'left' \| 'right'` | — | การจัดแนวป็อปอัป |
| `clearable` | `boolean` | `false` | ล้างค่าได้หรือไม่ |
| `placeholder` | `boolean` | `true` | แสดงข้อความตัวแทนเมื่อว่าง |
| `placeholderKey` | เนื้อหาหน้า | `~HxCommon.DtpPlaceholder` | เนื้อหาข้อความตัวแทน |
| `calendarIcon` | เนื้อหาหน้า | — | ไอคอนปฏิทินที่กำหนดเอง |
| `zIndex`, `gapToEdge` | `number` | — | การซ้อนชั้นป็อปอัปและช่องว่างถึงขอบ |
| `startOfDayKey`, `noonOfDayKey`, `endOfDayKey`, `todayKey`, `clearKey`, `confirmKey` | เนื้อหาหน้า | ค่าเริ่มต้น i18n | เนื้อหาปุ่มการทำงานของป็อปอัป |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | การเปลี่ยนแปลงค่าซิงก์ไปยังโมเดลทันทีหรือเมื่อยืนยัน |
| ฟิลด์ `$check` | ฟิลด์ with-check | — | wrapper การตรวจสอบและข้อความ |
| ฟิลด์ `$label` | ฟิลด์ with-label | — | แถวเลเบิล |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

ดู [DateTimePicker](/components/date-time-picker)

## `upload`

ตัวสร้าง: `upload(options)` `upload`, `download` และ `$field` จำเป็น

โมเดลเก็บอาร์เรย์ของค่า `HxUploadFile` `read`/`write` แปลงการเก็บในโมเดล; `upload`/`download`/`preview`/`thumbnail` ทำงาน IO

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `upload` | ฟังก์ชัน | จำเป็น | อัปโหลดไฟล์และคืนรายการ upload-file |
| `download` | ฟังก์ชัน | จำเป็น | ดาวน์โหลดไฟล์ที่เก็บ |
| `$field` | string | จำเป็น | พาธโมเดลที่ผูกกับอาร์เรย์ไฟล์ |
| `color` | `HxUploadColor` | `'primary'` | โทนสี |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | การนำเสนอแบบปุ่ม ลากและวาง หรือแกลเลอรี |
| `maxFileCount` | `number` | — | จำนวนไฟล์สูงสุด |
| `maxFileSize` | `number` | — | ขนาดไฟล์สูงสุด |
| `accept` | `string \| string[]` | — | ชนิด MIME/นามสกุลที่ยอมรับ |
| `capture` | `boolean \| 'environment' \| 'user'` | — | คำใบ้การจับภาพเนทีฟ |
| `read` / `write` | ฟังก์ชัน | — | แปลงการเก็บในโมเดล |
| `preview` / `thumbnail` | ฟังก์ชัน | — | ผู้ให้บริการดูตัวอย่าง / ภาพย่อของไฟล์ |
| `buttonUploadKey`, `galleryUploadKey`, `dndUploadKey`, `dndDescKey` | เนื้อหาหน้า | ค่าเริ่มต้น i18n | ข้อความปุ่ม/พื้นที่อัปโหลด |
| `$check`, `alwaysKeepMessageDOM`, `$checkMsg` | ฟิลด์ with-check | — | การตรวจสอบความถูกต้อง; upload รองรับ `$check` และ `$checkMsg` แต่ **ไม่** รองรับ `$checkBox` |
| `$label`, `$labelTooltip`, `$labelBox` | ฟิลด์ with-label | — | แถวเลเบิล |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

ดู [Upload](/components/upload)

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```
