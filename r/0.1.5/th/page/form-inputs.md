# อินพุตแบบฟอร์ม

โหนดควบคุมแบบฟอร์มผูกกับโมเดลรีแอกทีฟโดยตรง: `$field` จำเป็นและระบุพาธสำหรับอ่าน/เขียน ขณะที่ `$model` อาจละได้เมื่อสืบทอดจากคอนเทนเนอร์บรรพบุรุษ (`flex`, `grid`, `box`, `panel`, `tabs` หรือ `basic`) ทั้งหมดรองรับ `$visible`, `$disabled`, `$change`, ฟิลด์ with-label และฟิลด์ with-check ที่อธิบายใน [แนวคิด](/page/concepts) เว้นแต่ระบุไว้เป็นอย่างอื่น

## `input`

ตัวสร้าง: `input(options)`, `input.text(options)`, `input.pwd(options)`

- `input` ปล่อย `type` ให้ `HxInput`; `input.text` เขียน `text`; `input.pwd` เขียน `password`
- `input.number(pattern, options)`, `input.integer(pattern, options)` และ `input.datetime(pattern, options)` เป็นตัวสร้าง format-input ที่อธิบายด้านล่าง; พวกมันยังใช้ได้บนอ็อบเจกต์เนมสเปซ `input` เดียวกัน

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | โมเดลรีแอกทีฟ; อาจสืบทอดได้ |
| `$field` | string | จำเป็น | พาธฟิลด์ที่จะผูก |
| `placeholder` | เนื้อหาหน้า | — | ข้อความตัวแทนที่แสดงขณะว่าง; สตริงยังคงความหมาย i18n แบบ `~key` |
| `prefix`, `suffix` | อาร์เรย์เนื้อหาหน้า | — | เนื้อหาที่แสดงก่อน/หลังอินพุตภายใน wrapper ของ HxInputBox |
| `selectAll` | `boolean` | `true` | เลือกข้อความทั้งหมดเมื่อโฟกัส |
| `emitChangeOnBlur` | `boolean` | `false` | อัปเดตโมเดลเฉพาะเมื่อ blur หรือ Enter; มิฉะนั้นใช้ `emitChangeDelay` |
| `emitChangeDelay` | `number` | `150` | ความหน่วง debounce เป็นมิลลิวินาทีก่อนยืนยัน; ค่าลบถูกจำกัดเป็น `0` |
| `toModel` | `(value, context) => any` | — | แปลงค่าที่แสดงเป็นค่าโมเดลที่เก็บ |
| `fromModel` | `(value, context) => string` | — | แปลงค่าโมเดลเป็นค่าที่แสดง |
| `$box` | อ็อบเจกต์กลุ่ม DOM | — | `$attrs` / `$style` / `$events` ของ div wrapper ของ HxInputBox |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | ฟิลด์ with-check | — | wrapper with-check และข้อความตรวจสอบความถูกต้อง |
| `$label`, `$labelTooltip`, `$labelBox` | ฟิลด์ with-label | — | แถวเลเบิลเหนืออินพุต |

การเรนเดอร์เลือกคอมโพเนนต์ HX ที่ถูกต้องโดยอัตโนมัติ: `HxInput` ธรรมดา, `HxWithCheckInput` หรือคอมโพสิชัน `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` ที่ตรงกัน

### เลเบิล prefix และ suffix ที่ฝัง

สำหรับเครื่องประดับที่ฝัง ให้ห่อเนื้อหาใน `label(...)` และส่ง hook สไตล์แบบเลือกใช้ผ่าน `$attrs`:

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — `HxLabel` ที่ฝังทุกตัวภายใน prefix/suffix
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — เฉพาะเลเบิลข้อความของด้านนั้น (ไม่ใช่เลเบิลไอคอน) เลเบิลข้อความที่อยู่ติดกันในด้านเดียวกันจะลบ padding ที่ซ้ำกันโดยอัตโนมัติ
- `data-hx-label-svg-icon` — เลเบิลที่ฝังแบบไอคอนอย่างเดียว; ใช้ร่วมกับ `data-hx-label-input-embed` เท่านั้น
- หากแอตทริบิวต์ใดต้องการค่า ให้ใช้รูปแบบอ็อบเจกต์พร้อม `emptyValued` สำหรับแฟล็ก

แอตทริบิวต์เดียวกันใช้ได้กับโหนด `input` และ format-input เพราะทั้งหมดเรนเดอร์ผ่าน `HxInputBox` ดู [คอมโพเนนต์ Input](/components/input) และ [Format Input](/components/format-input)

## อินพุตแบบมีรูปแบบ

ตัวสร้าง:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

แพตเทิร์นเป็นอาร์กิวเมนต์แรก; `$field` จำเป็นใน `options` พวกมันรับตัวเลือกอินพุตทั่วไปชุดเดียวกับ `input` (`placeholder`, `prefix`, `suffix`, `selectAll`, `emitChangeOnBlur`, `emitChangeDelay`, `toModel`, `fromModel`, `$box`, ฟิลด์ `$check`, ฟิลด์ `$label`) และเพิ่ม:

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `pattern` | สตริงแพตเทิร์นหรือแพตเทิร์นที่แยกวิเคราะห์แล้ว | จำเป็น | แพตเทิร์น `@n...`, `@i...` หรือ `@d...` |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | รูปแบบค่าโมเดลของแพตเทิร์นวันที่เวลา; ใช้ได้เฉพาะแพตเทิร์นวันที่เวลา |
| `defaultValue` | ค่าเริ่มต้นเชิงเวลา | — | ส่วนค่าเริ่มต้นของแพตเทิร์นวันที่เวลา; ใช้ได้เฉพาะแพตเทิร์นวันที่เวลา |
| `charPlaceholderOnEmpty` | `boolean` | — | แสดงขีดล่างเป็นตัวแทนขณะอินพุตแพตเทิร์นวันที่เวลาว่าง; ใช้ได้เฉพาะแพตเทิร์นวันที่เวลา |

การตรวจสอบความถูกต้องยังตรวจตัวเลือกเฉพาะแพตเทิร์นด้วย: `valueFormat`, `defaultValue` และ `charPlaceholderOnEmpty` ถูกปฏิเสธบนแพตเทิร์นตัวเลขและจำนวนเต็ม โหนดเรนเดอร์ `HxFormatInput` หรือคอมโพสิชัน with-check / with-label ตามต้องการ

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

สำหรับไวยากรณ์แพตเทิร์น ดูเอกสาร [Format Input](/components/format-input)

## `textarea`

ตัวสร้าง: `textarea(options)` `$field` จำเป็น; `$model` อาจสืบทอดได้

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | จำนวนแถวที่มองเห็นเริ่มต้น |
| `autoRows` | `boolean \| number` | — | พฤติกรรมขยายอัตโนมัติ; ตัวเลขกำหนดขีดจำกัดแถว |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | พฤติกรรมการปรับขนาด CSS |
| `charLimit` | `number` | — | จำนวนอักขระสูงสุด |
| `placeholder` | เนื้อหาหน้า | — | ข้อความตัวแทน |
| `selectAll` | `boolean` | `true` | เลือกข้อความทั้งหมดเมื่อโฟกัส |
| `emitChangeOnBlur` | `boolean` | `false` | ยืนยันเฉพาะเมื่อ blur/Enter |
| `emitChangeDelay` | `number` | `150` | ความหน่วง debounce เป็นมิลลิวินาที |
| `$box` | อ็อบเจกต์กลุ่ม DOM | — | กลุ่ม DOM ของ div wrapper; เมื่อมีการตรวจสอบ `$checkBox` จะถูกรวมเข้าไป |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | ฟิลด์ with-check | — | wrapper การตรวจสอบและข้อความ |
| `$label`, `$labelTooltip`, `$labelBox` | ฟิลด์ with-label | — | แถวเลเบิล |

เรนเดอร์ `HxTextarea`, `HxWithCheckTextarea` หรือคอมโพสิชัน with-label ดู [Textarea](/components/textarea)

## `checkbox`

ตัวสร้าง: `checkbox(text?, options?)` หรือ `checkbox(options)` `$field` จำเป็น; `$model` อาจสืบทอดได้

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `text` | เนื้อหาหน้า | — | ข้อความเลเบิล โหนดหน้า หรือ React node; อาร์กิวเมนต์แรกของตัวสร้างแบบเลือกได้ |
| `values` | `HxCheckboxValuePair` | `[true, false]` | คู่ค่าถูกเลือก/ไม่ถูกเลือก อิลิเมนต์ที่สามเป็นเพรดิเคตที่ตัดสินว่าค่าโมเดลถูกเลือกหรือไม่ |
| `enterToSwitchValue` | `boolean` | `false` | Enter สลับค่าหรือไม่ |
| `spaceToSwitchValue` | `boolean` | `true` | Space สลับค่าหรือไม่ |
| ฟิลด์ `$check` | ฟิลด์ with-check | — | wrapper การตรวจสอบและข้อความ |
| ฟิลด์ `$label` | ฟิลด์ with-label | — | แถวเลเบิล |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

เรนเดอร์ `HxCheckbox` หรือ `HxWithCheckCheckbox` พร้อมการห่อ with-label แบบเลือกได้ ดู [Checkbox](/components/checkbox)

## `radio`

ตัวสร้าง: `radio(text?, options?)` หรือ `radio(options)` `$field` จำเป็น; `$model` อาจสืบทอดได้

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `text` | เนื้อหาหน้า | — | ข้อความเลเบิล โหนดหน้า หรือ React node; อาร์กิวเมนต์แรกของตัวสร้างแบบเลือกได้ |
| `values` | `HxRadioValuePair` | `[true, false]` | คู่ค่าถูกเลือก/ไม่ถูกเลือก พร้อมเพรดิเคตแบบเลือกได้ |
| `allowUnchecked` | `boolean` | `false` | อนุญาตให้ล้างปุ่มตัวเลือกที่เลือกอยู่แล้ว |
| `enterToSwitchValue` | `boolean` | `false` | Enter เลือกปุ่มตัวเลือกหรือไม่ |
| `spaceToSwitchValue` | `boolean` | `true` | Space เลือกปุ่มตัวเลือกหรือไม่ |
| ฟิลด์ `$check` | ฟิลด์ with-check | — | wrapper การตรวจสอบและข้อความ |
| ฟิลด์ `$label` | ฟิลด์ with-label | — | แถวเลเบิล |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

เรนเดอร์ `HxRadio` หรือ `HxWithCheckRadio` พร้อมการห่อ with-label แบบเลือกได้ ดู [Radio](/components/radio)

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```
