# แนวคิด

page DSL เป็นรูปแบบแบบประกาศของคอมโพเนนต์ React HX: ทุกโหนดเรนเดอร์คอมโพเนนต์ HX หนึ่งตัวพอดี ดังนั้นต้นไม้หน้าจึงเหมือนกับการเขียนคอมโพเนนต์เดียวกันใน React/JSX ในเชิงตรรกะ หน้านี้อธิบายข้อตกลงที่ใช้ร่วมกันโดยทุกโหนด

## หน้าคือต้นไม้ข้อมูลธรรมดา

constructor คืนออบเจกต์ธรรมดาที่มีตัวแยก `$nodeType` ลูกของคอนเทนเนอร์อยู่ใน `$children` เสมอเป็นตัวสุดท้าย ไม่มี constructor ใดเรนเดอร์อะไร; การเรนเดอร์เกิดขึ้นเฉพาะใน `renderRoot` / `renderPage`

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

ตัวแยกขึ้นต้นด้วย `$` จึงไม่สามารถชนกับพร็อพของคอมโพเนนต์หรือแอตทริบิวต์ DOM ได้ พร็อพของคอมโพเนนต์เช่น `color`, `variant` และ `$disabled` อยู่ระดับบนสุดของโหนด

โหนดคอนเทนเนอร์คือ `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` และ `drawer` โหนดที่คล้ายคอนเทนเนอร์อื่น (`tabs`, เซลล์ตาราง) มีเนื้อหาหน้าแบบซ้อนในฟิลด์แทน slot เนื้อหารับสตริง ตัวเลข อิลิเมนต์ React อาร์เรย์ และโหนดหน้าแบบซ้อนได้ทุกที่ที่ชนิดฟิลด์เป็น `PageContentOrReactNode`

## ข้อตกลงการเรียก constructor

constructor ทุกตัวรับตัวเลือกของพาเรนต์ก่อนและ children ทีหลัง สิ่งใดอาจละได้เมื่อคอมโพเนนต์ยังสมเหตุสมผลโดยไม่มีมัน:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

แฟกทอรีที่มีอาร์กิวเมนต์เนื้อหาก่อนเป็นไปตามแนวคิดเดียวกันสำหรับเลเบิลหรือข้อความ:

| การเรียก | อาร์กิวเมนต์แรก | หมายเหตุ |
| --- | --- | --- |
| `button(text, options?)` | ข้อความเลเบิลหรือเนื้อหา | `text` จำเป็น |
| `label(text?, options?)` | ข้อความเลเบิลหรือเนื้อหา | ละ `text` เมื่อผูกผ่าน `$model`/`$field`; `label(options)` ใช้ได้เช่นกัน |
| `badge(text?, options?)` | ข้อความแบดจ์หรือเนื้อหา | ละ `text` เมื่อผูกผ่าน `$model`/`$field`; `badge(options)` ใช้ได้เช่นกัน |
| `checkbox(text?, options?)` / `radio(text?, options?)` | ข้อความเลเบิลคอนโทรลหรือเนื้อหา | ละข้อความเมื่อคอนโทรลไม่มีเลเบิล; `checkbox(options)` ใช้ได้เช่นกัน |
| `basic(tag, options?, children?)` | แท็กเชิงความหมาย | `tag` เป็นหนึ่งในค่า `HxBasicTag` หรือ `fragment` |
| `icon(name, options?)` | ชื่อไอคอนที่ตั้งไว้ล่วงหน้า | ใช้ชื่อไอคอนในตัว 62 ตัว |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | ตัวเลือกเท่านั้น | ตัวแปรแบบมีรูปแบบรับแพตเทิร์นก่อน: `input.number(pattern, options)` |
| `callout({kind, message, ...})` | ตัวเลือกเท่านั้น | `callout.<kind>({message, ...})` ให้ kind ที่ตั้งไว้ล่วงหน้า |
| `page.flex.*` / `page.grid.*` | ตัวเลือกและ/หรือ children | ทำเครื่องหมายโหนดที่สร้างเป็นรูทของหน้า |

## พร็อพและสี่กลุ่ม

พร็อพของคอมโพเนนต์ถูกราบที่ระดับบนสุดของโหนด สี่กลุ่มถูกแยกออกเพราะเป็นเรื่อง DOM หรือการประกอบระดับหน้าไม่ใช่พร็อพของคอมโพเนนต์:

- `$attrs` — แอตทริบิวต์ DOM ที่ส่งผ่านของอิลิเมนต์ที่เรนเดอร์
- `$style` — CSS ในบรรทัด (`CSSProperties`)
- `$events` — ตัวจัดการเหตุการณ์ DOM ที่มีลายเซ็น `(event, model, context)`
- `$tooltip` — ข้อความ เนื้อหาหน้า หรือ `{content, position, zIndex, showDelay, hideDelay}`

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` รับออบเจกต์หรืออาร์เรย์ของชื่อแอตทริบิวต์:

- รูปแบบออบเจกต์แมปแอตทริบิวต์ HTML เป็นค่าธรรมดา แอตทริบิวต์ `data-*` ยังรับฟังก์ชัน `(model, context) => value` ซึ่งคำนวณใหม่จากโมเดลทุกครั้งที่เปลี่ยน สำหรับค่า `data-*`, `true` เรนเดอร์เป็นค่าแอตทริบิวต์ว่าง, `false`/`null`/`undefined` ละแอตทริบิวต์ และค่าอื่น ๆ ถูกแปลงเป็นสตริง
- รูปแบบอาร์เรย์เป็นทางลัดเมื่อแอตทริบิวต์ทุกตัวเป็นแฟล็กค่าสตริงว่าง เช่น `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`
- ภายในรูปแบบออบเจกต์ `emptyValued` ระบุแอตทริบิวต์ที่เขียนเป็นสตริงว่าง ดังนั้นแฟล็กและแอตทริบิวต์ที่มีค่าจึงผสมในออบเจกต์เดียวได้:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

พร็อพเพอร์ตีที่ระบุชัดเจนมีลำดับความสำคัญเหนือชื่อเดียวกันใน `emptyValued` ชื่อแอตทริบิวต์ที่ใช้ได้ขึ้นอยู่กับอิลิเมนต์ที่เรนเดอร์ ส่วน `bases` ของคำศัพท์ระบุรายการเหล่านี้ต่อชนิดอิลิเมนต์

สำหรับสไตล์กำหนดเองหรือการค้นหาคอมโพเนนต์ ให้เลือกแอตทริบิวต์ `data-*` แทน `className` คอมโพเนนต์ยังเขียนแอตทริบิวต์ `data-hx-*` ของตัวเองโดยอัตโนมัติ (`data-hx-model-path`, `data-hx-visible`, `data-hx-disabled`, ตัวทำเครื่องหมาย wrapper, ตัวทำเครื่องหมายสถานะ, ...) อย่าส่งแอตทริบิวต์ที่สร้างเหล่านั้นผ่าน `$attrs`

### `$events`

ตัวจัดการเหตุการณ์ได้รับ `(event, model, context)`:

- `event` คืออีเวนต์สังเคราะห์ของ React
- `model` คือโมเดลรีแอกทีฟที่แปลงแล้ว (ชัดเจนหรือสืบทอด; `undefined` เมื่อไม่มี)
- `context` คือคอนเท็กซ์ HX (`overlay`, `checks`, tooltip, ลำดับชั้น, ธีม และภาษา)

ชื่อ `onXxx` ที่ใช้ได้ขึ้นอยู่กับอิลิเมนต์ที่เรนเดอร์ ตัวจัดการ `onClick` ของ Button และ label ถูกป้องกันด้วยกลไกเหตุการณ์ซ้ำ (AEMT) ของคอมโพเนนต์: ระหว่างที่ตัวจัดการยังทำงานอยู่ การคลิกครั้งที่สองจะถูกเพิกเฉย; ตัวจัดการที่คืน promise จะถือตัวป้องกันจนกว่าจะเสร็จสิ้น

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

รูปแบบออบเจกต์รับเฉพาะ `content`, `position`, `zIndex`, `showDelay` และ `hideDelay` `content` อาจเป็นข้อความ โหนดหน้า หรือโหนด React ไอคอนและอิลิเมนต์พื้นฐานรับเฉพาะ DOM groups ที่คอมโพเนนต์รองรับ; ดูรายละเอียดในส่วนของมัน

## พร็อพ HX ที่ใช้ร่วมกัน

แต่ละโหนดระบุเฉพาะพร็อพร่วมที่คอมโพเนนต์ของมันรองรับจริง ๆ ไม่ได้มีทุกโหนด

| พร็อพ | รูปแบบ | ความหมาย |
| --- | --- | --- |
| `$model` | `HxObject` | โมเดลรีแอกทีฟที่โหนดอ่านและเขียน คอนเทนเนอร์ส่งต่อมัน (หรือโมเดลย่อยที่แปลงจาก `$field` ของตัวเอง) ไปยังลูกโดยตรง |
| `$field` | สตริงพาธ | พาธฟิลด์เทียบกับ `$model` ของโหนด; รองรับ `a.b`, `a.b.[0]`, `./`, `../` และ `/abs` พาธที่แปลงแล้วถูกเปิดเผยเป็น `data-hx-model-path` โดยอัตโนมัติ |
| `$visible` | boolean \| `(model) => boolean` \| monitor | อิลิเมนต์แสดงผลหรือไม่ (ค่าเริ่มต้น `true`) อิลิเมนต์ที่ซ่อนจะได้ `data-hx-visible="no"` |
| `$disabled` | boolean \| `(model) => boolean` \| monitor | อิลิเมนต์ปิดใช้งานหรือไม่ (ค่าเริ่มต้น `false`) |
| `$readonly` | boolean \| `(model) => boolean` \| monitor | สถานะอ่านอย่างเดียวบน input, format-input, textarea และ datetime picker |
| `$change` | `{on, handle}` \| อาร์เรย์กฎ | ตัวรับฟังการเปลี่ยนโมเดล; คืน `'repaint'` (หรืออาร์เรย์ที่มีมัน) เพื่อขอวาดใหม่ |
| ขนาด | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | โทเคนขนาด (`xs`, `sm`, `md`, `lg`, `xl`) |
| Padding | `paddingX`, `paddingY`, `paddingT`, `paddingB` | โทเคน padding (`xs`, `sm`, `md`, `lg`, `xl`, `none`) |
| Margin | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | โทเคน margin (`xs`, `sm`, `md`, `lg`, `xl`, `none`) |
| เส้นขอบ | `border`, `borderRadius` | แฟล็กเส้นขอบและโทเคนรัศมี |
| การวางเซลล์ | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | การวางเซลล์ภายในพาเรนต์ flex หรือ grid พวกมันแมปเป็นพร็อพสไตล์ `fGrow` / `gCol` ของคอมโพเนนต์ภายใน |

หมายเหตุการใช้งาน:

- คอมโพเนนต์ `HxStdProps` เพิ่ม `$visible` + `$change`; `HxEditProps` เพิ่ม `$disabled`; ฟิลด์อ่านอย่างเดียวเพิ่ม `$readonly`; คอมโพเนนต์ฟอร์มฟิลด์เดียวเพิ่ม `$model`/`$field` โดย `$field` จำเป็น
- `HxCommonProps` เพิ่มพร็อพขนาด ระยะห่าง เส้นขอบ และการวางเซลล์; โหนดอาจรับ DOM groups และ `$tooltip` ตามที่ระบุในชุดฟิลด์
- `$disabled` ไม่มีบน `flex`, `grid`, `panel`, `tabs`, `table` และ `pagination` โหนดโอเวอร์เลย์ไม่รับโทเคนขนาด/ระยะห่าง; พวกมันเปิดเผยฟิลด์เฉพาะโอเวอร์เลย์แทน
- อิลิเมนต์ `basic` รับเฉพาะ `$model` และ DOM groups; `icon` รับเฉพาะ margin, `$style` และ `data-hx-*` `$attrs` เท่านั้น
- การส่งต่อ `$model` ผ่าน `flex`, `grid`, `box`, `panel`, `tabs` และ `basic` `$model` ของลูกราชัดเจนจะแทนที่ค่าที่สืบทอด เทมเพลตโอเวอร์เลย์ได้รับโมเดลที่ส่งไปยัง `context.overlay.show(id, model)`

### รูปแบบสถานะรีแอกทีฟ

รูปแบบบูลีน ฟังก์ชัน และ monitor ทำงานเหมือนกันสำหรับ `$visible`, `$disabled` และ `$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

รูปแบบฟังก์ชันถูกประเมินตอนเมานต์และเมื่อเอกลักษณ์ของฟังก์ชันเปลี่ยน แต่ไม่ถูกประเมินใหม่เมื่อโมเดลเปลี่ยน ใช้รูปแบบ monitor สำหรับสถานะที่ขับด้วยโมเดล ใน monitor `on` เป็นพาธหรืออาร์เรย์ของพาธเทียบกับ `$model`; `handle` คืนบูลีนใหม่; `default` ให้ค่าเริ่มต้นโดยไม่เรียก `handle` การคืน `undefined` ถือเป็น `true` สำหรับ `$visible` และ `false` สำหรับ `$disabled`/`$readonly`

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` รับกฎหรืออาร์เรย์ของกฎ มันต้องให้ `$model` แปลงและสมัครสมาชิกกับพาธ คืน `null`, `undefined`, ไม่มีอะไร หรือค่าอื่นใดเพื่อไม่วาดใหม่

## การผูกโมเดลและการสืบทอด

สร้างโมเดลด้วย `ERO.reactive` จาก [`@hxbl/data`](/data/overview) ผูกคอนเทนเนอร์รูทด้วย `$model` แล้วให้ลูกใช้ `$field`:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

คอนเทนเนอร์ที่มี `$field` จะแปลงพาธนั้นเป็นโมเดลย่อยก่อนส่งให้ลูก; คอนเทนเนอร์ที่ซ้อนกันส่งต่อไปเรื่อย ๆ โหนดสืบทอดจึงละ `$model` และใช้ `$field` เทียบกับโมเดลที่สืบทอดได้ ไวยากรณ์พาธรองรับพาธจุด ดัชนีอาร์เรย์ (`items.[0].name`) จุดสัมพัทธ์ (`./name`) สัมพัทธ์กับพาเรนต์ (`../name`) และแบบสัมบูรณ์ (`/customer.name`)

เมื่อผูกโมเดล อิลิเมนต์ที่เรนเดอร์จะได้ `data-hx-model-path` พร้อมพาธที่แปลงแล้ว เช่น `data-hx-model-path="customer.name"` จะละไว้เมื่อไม่มีการผูกโมเดลรีแอกทีฟ

## Wrapper แบบ With-Label และ With-Check

โหนดฟอร์มที่รองรับเลเบิลและการตรวจสอบความถูกต้องรับฟิลด์ wrapper โดยตรงแทนการต้องมีโหนดเลย์เอาต์เพิ่ม

### ฟิลด์ with-label

`$label`, `$labelTooltip` และ `$labelBox` มีอยู่บน label และ badge และบนฟิลด์ฟอร์มที่รองรับ เมื่อมี `$label` หรือ `$labelTooltip` โหนดจะเรนเดอร์ผ่าน `HxWithLabel` เพิ่มแถวเลเบิลเหนือคอมโพเนนต์ หากไม่มีทั้งสอง คอมโพเนนต์ธรรมดาจะเรนเดอร์และ `$labelBox` ถูกเพิกเฉย

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` เป็นเนื้อหาหน้า `icon` เลือก `'required'` (ค่าเริ่มต้น), `'info'`, `'question'` หรือเนื้อหาหน้า/โหนด React กำหนดเอง

### ฟิลด์ with-check

`$check`, `alwaysKeepMessageDOM`, `$checkBox` และ `$checkMsg` มีอยู่บนโหนดฟอร์มที่มี wrapper แบบ with-check; upload รองรับ `$check` และ `$checkMsg` แต่ไม่รองรับ `$checkBox`

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` เป็นกฎเดียว:

- `on` — พาธที่เฝ้าดู; ค่าเริ่มต้นคือ `$field` ของโหนด ระบุทุกฟิลด์ที่ `handle` อ่าน
- `handle(event, model, context)` — คืน `undefined` เพื่อผ่าน, สตริงสำหรับข้อความข้อผิดพลาด หรือ `{level: 'warn' | 'error', message: ReactNode}`
- `scopes` — จำกัดว่าการเรียก `context.checks.check(...)` แบบ manual ใดจะรันกฎ; การเปลี่ยนค่าจะเพิกเฉยต่อมัน
- `alwaysKeepMessageDOM` — เรนเดอร์อิลิเมนต์ข้อความเสมอเพื่อป้องกันการเลื่อนเลย์เอาต์

รันการตรวจหลายรายการของฟิลด์เดียวภายใน `handle` เดียวและคืนความล้มเหลวแรก

## การรองรับหลายภาษา

สตริงที่ส่งให้คอมโพเนนต์เป็นคีย์ i18n เมื่อขึ้นต้นด้วย `~` เช่น `label('~Common.Save')` คำนำหน้า `~` ถูกแก้ผ่านชุดภาษาของ HX ที่ติดตั้ง; หนีทิลด์ตามตัวด้วย `\~` ค่าที่ผูกกับโมเดลสามารถเลือกแปลได้ด้วย `valueUseI18N` บน label, badge และ button

## การตรวจสอบความถูกต้องและการเรนเดอร์

`validatePage(tree)` รวบรวมทุกปัญหาที่พบแทนการโยนข้อผิดพลาด `renderRoot` และ `renderPage` ตรวจสอบก่อนและคืนอิลิเมนต์ข้อผิดพลาด `<pre>` ที่ระบุทุกปัญหาเมื่อต้นไม้ไม่ถูกต้อง ดู [Runtime and Validation](/page/runtime)

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
