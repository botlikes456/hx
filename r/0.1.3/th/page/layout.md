# เลย์เอาต์

โหนดเลย์เอาต์สะท้อนคอมโพเนนต์เลย์เอาต์ของ HX พวกมันรับพร็อพขนาด ระยะห่าง เส้นขอบ และการวางเซลล์ที่ใช้ร่วมกันซึ่งอธิบายใน [แนวคิด](/page/concepts) บวกกับตัวเลือกเฉพาะคอนเทนเนอร์ด้านล่าง คอนเทนเนอร์ flex, grid, box, panel และ basic ส่งต่อโมเดลของตน (แปลงผ่าน `$field` ของตัวเองก่อนเมื่อตั้งไว้) ไปยังลูก

## รูทของหน้า

รูทของหน้าคือโหนด `$hx-flex` หรือ `$hx-grid` ชั้นนอกสุด สร้างด้วยเนมสเปซ `page` เพื่อให้รูทได้รับตัวทำเครื่องหมาย `data-hx-page`:

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

ตัวสร้าง: `flex`, `flex.horizontal`, `flex.vertical` เรียก `flex(options?, children?)` หรือ `flex(children)`

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | ตั้งโดย `flex.horizontal` (`dir-x`) และ `flex.vertical` (`dir-y`); อย่าเขียนค่าด้วยมือ |
| `wrap` | `boolean` | `true` | อนุญาตให้ลูกตัดขึ้นหลายบรรทัด |
| `justifyContent` | ค่า flex justify | `'normal'` | การกระจายแกนหลัก (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`) |
| `alignItems` | ค่า flex align | `'normal'` | การจัดแนวแกนขวาง (`start`, `end`, `center`, `baseline`, `stretch`, `normal`) |
| `alignContent` | ค่า flex align-content | `'normal'` | การกระจายแกนขวางของบรรทัดที่ตัด (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`) |
| `gapX`, `gapY` | `HxGap` | — | โทเคนช่องว่างแนวนอน/แนวตั้ง (`xs`, `sm`, `md`, `lg`, `xl`, `none`) |

ตัวสร้าง `flex` เปล่าปล่อย `direction` ให้ `HxFlex` ตัวเลือกเลย์เอาต์ยังปรากฏเป็นแอตทริบิวต์ `data-hx-*` บนอิลิเมนต์ที่เรนเดอร์ ลูกสามารถใช้ `flexGrow` และ `flexAlignSelf` สำหรับการวางต่อเซลล์

## `grid`

ตัวสร้าง: `grid`, `grid.c12`, `grid.c15`, `grid.c16` เรียก `grid(options?, children?)` หรือ `grid(children)`

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | เขียนโดย `grid.c12`/`c15`/`c16`; ตัวสร้างเปล่าปล่อยให้ `HxGrid` |
| `justifyItems` | ค่า grid justify-items | `'normal'` | การจัดแนวไอเทมตามแกน inline (`start`, `end`, `center`, `stretch`, `normal`) |
| `justifyContent` | ค่า grid justify-content | `'normal'` | การกระจายคอลัมน์ (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`) |
| `alignItems` | `HxGridAlignItems` | `'normal'` | การจัดแนวไอเทมตามแกน block |
| `alignContent` | `HxGridAlignContent` | `'normal'` | การกระจายแถว |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | ช่องว่างคอลัมน์และแถว |

ลูกวางตำแหน่งตัวเองด้วย `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf` และ `gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

ตัวสร้าง: `box(options?, children?)` หรือ `box(children)`

คอนเทนเนอร์จัดกลุ่ม `HxBox` พร้อมพร็อพขนาด ระยะห่าง เส้นขอบ และเซลล์ที่ใช้ร่วมกัน มันส่งต่อโมเดลที่แปลงแล้วไปยังลูกโดยตรง ดังนั้นอินพุตที่ซ้อนอยู่จึงละ `$model` ได้

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

ตัวสร้าง: `panel(options?, children?)`, `panel(options)`, `panel(children)`

แผงที่พับได้พร้อมแถวส่วนหัวและเนื้อหาแบบกริด ลูกเรนเดอร์ภายใน `HxGrid` เนื้อหาและสืบทอดโมเดลของแผง

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `title` | เนื้อหาหน้า | — | ชื่อแผง; รับโหนดหน้าแบบซ้อนได้ |
| `collapsible` | `boolean` | `false` | แผงพับได้หรือไม่ |
| `defaultCollapsed` | `boolean` | `false` | สถานะพับเริ่มต้น |
| `restoreScroll` | `boolean` | `true` | คืนตำแหน่งการเลื่อนเมื่อสลับ |
| `headerJustifyContent` | ค่า flex justify | `'space-between'` | การจัดแนวแกนหลักของส่วนหัว |
| `headerAlignItems`, `headerAlignContent` | ค่า flex align | `'start'` | การจัดแนวแกนขวางของส่วนหัว |
| `headerGapX`, `headerGapY` | `HxGap` | — | ช่องว่างส่วนหัว |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | โทเคน padding ส่วนหัว |
| `$header` | อ็อบเจกต์กลุ่ม DOM | — | `$attrs`, `$style`, `$events` ของ div ส่วนหัว |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | จำนวนคอลัมน์กริดของเนื้อหา |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | ค่าการจัดแนวกริด | `'normal'` | การจัดแนวกริดเนื้อหา |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | ช่องว่างเนื้อหา |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | โทเคน padding เนื้อหา |
| `$body` | อ็อบเจกต์กลุ่ม DOM | — | `$attrs`, `$style`, `$events` ของกริดเนื้อหา |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

ตัวสร้าง: `separator(options?)` โหนดใบที่ไม่มีลูก

| ตัวเลือก | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | เส้นแบ่งแนวนอนหรือแนวตั้ง |
| `color` | `HxColor` | — | โทเคนสีเส้นแบ่ง |
| `size` | `HxSize` | — | ความยาวเส้น (แนวนอน) หรือความสูงแนวตั้ง |

ระยะห่างใช้ `marginX` / `marginY`

## `basic`

ตัวสร้าง: `basic(tag, options?, children?)`

เรนเดอร์อิลิเมนต์พื้นฐาน HX แบบความหมาย `tag` หนึ่งใน `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt` หรือ `fragment`

อิลิเมนต์พื้นฐานไม่รองรับโทเคนขนาด/ระยะห่างของ HxCommonProps, `$visible` หรือ `$disabled`; พวกมันรับเพียง `$model` และกลุ่ม `$attrs` / `$style` / `$events` ตัวจัดการ `$events` ยังใช้ลายเซ็น `(event, model, context)` แท็ก `fragment` เรนเดอร์ `HxFragment` และต้องการโมเดล (ของตัวเองหรือสืบทอด)

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

ตัวสร้าง: `icon(name, options?)` `name` หนึ่งใน 62 พรีเซ็ตไอคอนในตัว (`ICON_NAMES` ที่ส่งออกโดย `@hxbl/page`) ไอคอนเป็นเนื้อหา เหมาะที่สุดเมื่อใช้ภายในปุ่ม เลเบิล และ callout

ไอคอนรับเพียง `marginT`/`marginR`/`marginB`/`marginL`, `$style` และ `data-hx-*` ผ่าน `$attrs` (อ็อบเจกต์หรืออาร์เรย์ของชื่อ `data-hx-*`) พวกมันไม่รองรับพร็อพทั่วไปอื่น tooltip หรือตัวจัดการเหตุการณ์ ดูรายการพรีเซ็ตทั้งหมดได้ที่หน้า [ไอคอน](/components/icons)

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```
