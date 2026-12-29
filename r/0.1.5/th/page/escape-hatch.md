# ช่องทางหลบหนี

คอมโพเนนต์ HX ส่วนใหญ่มีโหนดหน้าอุทิศให้แล้ว สองช่องทางหลบหนีครอบคลุมส่วนที่เหลือ: `hxc` สำหรับคอมโพเนนต์ HX ที่เป็นไปตามข้อตกลงพร็อพของ HX และ `rc` สำหรับคอมโพเนนต์ React มาตรฐานหรือแท็กเนทีฟ

## `hxc`

Constructor: `hxc(component, options?, children?)`

เรนเดอร์คอมโพเนนต์ HX React พร้อมพร็อพหน้าร่วม `component` จำเป็น (ชนิดคอมโพเนนต์หรือชื่อแท็ก) ตัวเลือกถูกแยกโดยอัตโนมัติ:

- ฟิลด์ HX ร่วมที่เก็บบนโหนด: `$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, `minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`, `paddingX`/`paddingY`/`paddingT`/`paddingB`, `marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`, `border`, `borderRadius`, `flexGrow`/`flexAlignSelf`, `gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`, `$attrs`, `$style`, `$events` และ `$tooltip`
- ตัวเลือกอื่น ๆ ทั้งหมดยังอยู่ใน `props` และถูกส่งไปยังคอมโพเนนต์โดยไม่เปลี่ยนแปลง

คอมโพเนนต์ได้รับพร็อพแบบ HX: `$model`/`$field`, สถานะรีแอกทีฟ, โทเคนเลย์เอาต์ร่วมของ HX, DOM groups และ tooltip ที่เรนเดอร์ `$children` ถูกเรนเดอร์เป็นเนื้อหาหน้าและส่งเป็น children ของ React เมื่อไม่ระบุ `$model` คอนเทนเนอร์เลย์เอาต์ HX ของพาเรนต์สามารถให้ได้ผ่านการส่งต่อโมเดลตามปกติ `hxc` เองไม่ใช่ขอบเขตการส่งต่อ แต่ก็ไม่ได้เพิ่มการส่งต่อเองเช่นกัน

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

ใช้ `hxc` เฉพาะคอมโพเนนต์ HX ที่ไม่มี constructor เชิงความหมาย `hxc` ตรวจสอบฟิลด์ร่วม การมีอยู่ของคอมโพเนนต์ รูปร่าง `props` และ DOM groups constructor เชิงความหมายเช่น `input(...)` ควรเลือกใช้เสมอ: มันอธิบายโหนด เลือก wrapper ที่ถูกต้อง และเปิดเผยพร็อพเฉพาะคอมโพเนนต์ที่ระดับบนสุด

## `rc`

Constructor: `rc(component, props?, children?)`

ช่องทางหลบหนีขั้นสูงสำหรับคอมโพเนนต์ React มาตรฐานหรือแท็กเนทีฟโดยไม่มีการจัดการพร็อพ HX `props` ถูกส่งผ่านตามเดิม; children ถูกเรนเดอร์เป็นเนื้อหาหน้าและส่งเป็น positional children `component` จำเป็น (ชนิดคอมโพเนนต์, คอมโพเนนต์ `forwardRef`/`memo` หรือชื่อแท็ก)

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` ไม่แปลงพร็อพ HX, `$model`/`$field`, `$attrs`, `$style`, `$events` หรือ `$tooltip`; มันส่งเพียง `props` และ children ที่เรนเดอร์แล้ว ใช้ `hxc` สำหรับคอมโพเนนต์ HX และเลือก constructor เชิงความหมายสำหรับคอมโพเนนต์ HX ที่มีอยู่

#### Demo: escape

```tsx
import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {flex, hxc, label, page, rc, renderPage} from '@hxbl/page';

const model = ERO.reactive({name: 'Ada Lovelace'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		hxc(HxInput, {
			$field: 'name',
			placeholder: 'Name',
			paddingX: 'sm',
			$attrs: {'data-testid': 'escape-hx-input'}
		}),
		flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
			label('Rendered by rc:'),
			rc('strong', {'data-testid': 'escape-rc-text'}, ['rich React content'])
		])
	])
);
```
