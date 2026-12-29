# @hxbl/page

`@hxbl/page` เป็น DSL หน้าแบบเล็กที่อ่านง่ายสำหรับระบบดีไซน์ HX หน้าเขียนเป็นต้นไม้ธรรมดา ดังนั้นโค้ดบนจอจึงมีรูปร่างเดียวกับหน้าบนจอ ตัวสร้างคืนอ็อบเจกต์ธรรมดาและไม่เรนเดอร์อะไรเอง; `renderRoot` ตรวจสอบต้นไม้และเรนเดอร์ผ่านคอมโพเนนต์ HX React ชุดเดียวกับที่อธิบายไว้ใต้ [`@hxbl/components`](/components/overview)

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## ติดตั้ง

```bash
pnpm add @hxbl/page
```

`@hxbl/components` และ `@hxbl/data` ถูกนำเข้าโดยอัตโนมัติเป็น dependency ตอนรันไทม์ นำเข้าสไตล์ชีตของคอมโพเนนต์ครั้งเดียวในจุดเข้าของแอป เช่น `import '@hxbl/components/hx-components.css';` DSL หน้าเรนเดอร์คอมโพเนนต์ HX แต่ไม่ได้รวม CSS ของพวกมัน

## เริ่มต้นอย่างรวดเร็ว

ตัวอย่างสร้างรูทคอลัมน์ flex พร้อมแถวการดำเนินการและเรนเดอร์ด้วย `renderRoot` `renderRoot` ตรวจสอบต้นไม้ เรนเดอร์ และห่อผลลัพธ์ใน `HxRoot` ดังนั้นอิลิเมนต์ที่คืนมาสามารถเมานต์ได้โดยตรง ใช้ `renderPage` เมื่อแอปพลิเคชันมี `HxRoot` อยู่แล้ว

## การเลือกเลย์เอาต์ของหน้า

รูทของหน้าต้องเลือกโหมดเลย์เอาต์ก่อน:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

ตัวสร้างทุกตัวรับตัวเลือกของพาเรนต์ก่อนและลูกทีหลัง ส่วนใดส่วนหนึ่งอาจละได้ ดังนั้น `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})` และ `page.flex.vertical({gapY: 'md'}, [...])` ใช้ได้ทั้งหมด

`page.flex` และ `page.grid` สร้างโหนด `$hx-flex` และ `$hx-grid` ชุดเดียวกับตัวสร้าง `flex` และ `grid` ที่ซ้อนอยู่; ความต่างเดียวคือตัวทำเครื่องหมาย `data-hx-page` ที่พวกมันเพิ่มบนโหนดรูท รูทของหน้าคือโหนด flex หรือ grid ชั้นนอกสุด — ไม่มีชนิดโหนดหน้าอื่นแยกต่างหาก

## ตัวเลือก พร็อพ และกลุ่ม

อ็อบเจกต์ตัวเลือกแบนพร็อพของคอมโพเนนต์ที่ระดับบนสุด (`gapX`, `alignItems`, `$visible`, `$model`, ...) แอตทริบิวต์ DOM, CSS, ตัวจัดการเหตุการณ์ และ tooltip เป็นกลุ่มแยก:

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — แอตทริบิวต์ DOM ที่ส่งผ่าน รวมถึงค่า `data-*` แบบรีแอกทีฟ
- `$style` — CSS ในบรรทัด
- `$events` — ตัวจัดการ `onXxx` ที่มีลายเซ็น `(event, model, context)`
- `$tooltip` — ข้อความ โหนดหน้า หรือ `{content, position, showDelay, hideDelay}`

ทุกโหนดรับกลุ่มที่อิลิเมนต์ที่เรนเดอร์รองรับ; ดู [แนวคิด](/page/concepts) สำหรับกฎทั้งหมดและพร็อพ `$` ร่วม

## แคตตาล็อกโหนด

| โหนด | ความหมาย |
| --- | --- |
| `page.flex.vertical(children)` หรือ `(options, children)` | หน้า flex ที่จัดเรียงบนลงล่าง |
| `page.flex.horizontal(children)` หรือ `(options, children)` | หน้า flex ที่จัดเรียงซ้ายไปขวา |
| `page.grid(children)` หรือ `(options, children)` | หน้าตารางกริด; `page.grid.c12/c15/c16` กำหนดจำนวนคอลัมน์ |
| `flex` / `flex.horizontal` / `flex.vertical` | คอนเทนเนอร์ flex แบบซ้อน |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | คอนเทนเนอร์ grid แบบซ้อน |
| `box` | คอนเทนเนอร์จัดกลุ่มแบบมีสไตล์พร้อมการส่งต่อโมเดล |
| `panel` | แผงที่พับได้พร้อมส่วนหัวและเนื้อหาแบบกริด |
| `separator` | เส้นแบ่งแนวนอน/แนวตั้ง |
| `basic(tag, options?, children?)` | อิลิเมนต์พื้นฐานแบบความหมาย (`div`, `section`, `h1`-`h6`, รายการ, ...) หรือ `fragment` |
| `icon(name, options?)` | พรีเซ็ตไอคอน SVG ในตัว |
| `label(text?, options?)` / `badge(text?, options?)` | เลเบิลข้อความและแบดจ์ (ผูกโมเดล รองรับ i18n/รูปแบบ) |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | แบนเนอร์ callout แบบไอคอน + ข้อความ; `callout.info/success/question/warn/error` ให้ชนิดพรีเซ็ต |
| `optionsLabel({options, $field, ...})` | ข้อความแสดงผลของตัวเลือกที่เลือก |
| `button(text, options?)` | ปุ่ม; `text` เป็นสตริง, React node หรือโหนดหน้า |
| `actions({tailing, ...})` | เมนูการดำเนินการแบบดร็อปดาวน์พร้อมการรองรับป็อปอัป/แป้นพิมพ์แบบเนทีฟ |
| `buttonBar` / `buttonBar.compact` | แถบปุ่มที่มีกลุ่ม leading/tailing |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | อินพุตข้อความ/รหัสผ่านที่ผูกกับ `$model`/`$field` |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | อินพุตแบบมีรูปแบบตัวเลข จำนวนเต็ม หรือวันที่เวลา; แพตเทิร์นวันที่เวลามี `valueFormat`, `defaultValue` และ `charPlaceholderOnEmpty` ของตัวเอง |
| `textarea(options)` | อินพุตข้อความหลายบรรทัด |
| `checkbox(text?, options?)` / `radio(text?, options?)` | คอนโทรลช่องทำเครื่องหมาย/ปุ่มตัวเลือกเดี่ยว |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | คอนโทรลหลายตัวเลือกและดร็อปดาวน์ที่มีตัวเลือกแบบคงที่/ซิงก์/อะซิงก์ |
| `datetime({...})` / `date({...})` / `time({...})` | ตัวเลือกวันที่เวลา วันที่ และเวลาพร้อมป็อปอัปปฏิทิน/เวลา; ค่าเริ่มต้นการแสดงผลคือ `@d/ymd :hns`, `@d/ymd` และ `@d:hns` |
| `upload({upload, download, ...})` | การอัปโหลดแบบปุ่ม ลากและวาง หรือแกลเลอรี |
| `tabs({content, ...})` | แท็บที่มีส่วนหัว/เนื้อหาเป็นเนื้อหาหน้า |
| `table({headers, columns, ...})` | ตารางข้อมูลพร้อมการเรียง การกรอง การค้นหา fuzzy การแบ่งหน้า และการทำงานส่วนท้าย |
| `pagination(options)` | คอนโทรลแบ่งหน้าที่ผูกโมเดลและ callback |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | เทมเพลตโอเวอร์เลย์ที่มีไอดีไม่ซ้ำ; ตัวย่อ named handle ตรึงไอดีเป็นชื่อเมธอด และพรีเซ็ตใช้ handle ซ้อนหรือ `id` ชัดเจนบนการเรียกโดยตรง |
| `hxc(component, options?, children?)` | ช่องทางหลบหนีสำหรับคอมโพเนนต์ HX React พร้อมพร็อพร่วมของหน้า |
| `rc(type, props?, children?)` | ช่องทางหลบหนีขั้นสูงสำหรับคอมโพเนนต์/แท็ก React มาตรฐาน |

## แผนที่เอกสาร

| พื้นที่ | หน้า | เนื้อหา |
| --- | --- | --- |
| คู่มือ | [ภาพรวม](/page/overview) | การติดตั้ง เริ่มต้นอย่างรวดเร็ว รูทเลย์เอาต์ แคตตาล็อกโหนด |
| คู่มือ | [แนวคิด](/page/concepts) | ต้นไม้ข้อมูลธรรมดา พร็อพร่วม การผูกโมเดล การตรวจสอบความถูกต้อง และการเรนเดอร์ |
| เลย์เอาต์ | [เลย์เอาต์](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, โทเคนเลย์เอาต์ |
| การแสดงผล | [การแสดงผล](/page/display) | `label`, `badge`, `callout`, `optionsLabel` |
| แบบฟอร์ม | [อินพุตแบบฟอร์ม](/page/form-inputs) | `input`, format inputs, `textarea`, `checkbox`, `radio` |
| แบบฟอร์ม | [ตัวเลือกแบบฟอร์มและตัวเลือกวันที่](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload` |
| โครงสร้าง | [การดำเนินการและโครงสร้าง](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination` |
| โอเวอร์เลย์ | [โอเวอร์เลย์](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, named handles, `context.overlay` |
| การพัฒนา | [ช่องทางหลบหนี](/page/escape-hatch) | `hxc` และ `rc` |
| การพัฒนา | [รันไทม์และการตรวจสอบความถูกต้อง](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, ผลลัพธ์ข้อผิดพลาด |
| การพัฒนา | [คำศัพท์สำหรับ AI](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, schema, คู่มือ และรูปแบบ |

## ข้อมูลธรรมดาและการเขียนโดย AI

เพราะต้นไม้เป็นข้อมูลธรรมดา จึงสามารถตรวจสอบ ทดสอบ จัดเก็บ และสร้างโดย AI ได้:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

คำศัพท์ที่เครื่องอ่านได้เป็นสินทรัพย์ JSON แบบคงที่ที่จัดส่งที่ `@hxbl/page/ai/vocabulary.json`; ใช้ได้โดยไม่ต้องรันไลบรารีและไม่ต้องพึ่งการส่งออกตอนรันไทม์ ดู [คำศัพท์สำหรับ AI](/page/ai-vocabulary)

## สัญญาอนุญาต

การใช้งานที่ไม่ใช่เชิงพาณิชย์ได้รับอนุญาตภายใต้เงื่อนไข MIT การใช้งานเชิงพาณิชย์ต้องลงทะเบียนและรับการรับรองฟรี แต่ละโปรเจกต์เชิงพาณิชย์ต้องลงทะเบียนแยกกัน ดู [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE)


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
