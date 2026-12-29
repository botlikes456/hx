# Checkbox

## การใช้งานพื้นฐาน

ช่องทำเครื่องหมายเดี่ยวที่ผูกกับฟิลด์ของโมเดล ค่าจะถูกจับคู่กับคู่ค่าที่กำหนดได้

`HxWithCheckCheckbox` เพิ่มการตรวจสอบความถูกต้อง (ดู [WithCheck](/components/with-check))

```tsx
// Boolean toggle (checked=true, unchecked=false)
<HxCheckbox $model={form} $field="agreed" text="I agree to the terms" />

// Custom value pair
<HxCheckbox $model={form} $field="status" values={['active', 'inactive']} text="Active" />

// Custom checked test as the 3rd element
<HxCheckbox
  $model={form}
  $field="selectAll"
  values={[true, false, (modelValue) => isPartialSelection(modelValue)]}
  text="Select All"
/>
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์ของโมเดล |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | ค่าที่ 1 = ถูกเลือก, ค่าที่ 2 = ไม่ถูกเลือก อิลิเมนต์ที่ 3 แบบเลือกได้ `(modelValue) => boolean` จะถูกเรียกเฉพาะเมื่อค่าโมเดลไม่เท่ากับสองค่าหลัก |
| `text` | `ReactNode` | — | ข้อความเลเบิลที่แสดงข้างช่องทำเครื่องหมาย |
| `enterToSwitchValue` | `boolean` | `false` | กด Enter เพื่อสลับค่า |
| `spaceToSwitchValue` | `boolean` | `true` | กด Space เพื่อสลับค่า |

## การเรนเดอร์และเหตุการณ์

คอนโทรลเรนเดอร์เป็น ARIA `<span role="checkbox">` ไม่ใช่ `<input>` แบบเนทีฟ; การสลับจะเรียก `ERO.setValue` แล้วเรนเดอร์ใหม่ ดังนั้นจะไม่มีเหตุการณ์ `change` แบบเนทีฟเกิดขึ้น — ให้ตอบสนองผ่าน `$model` / `$field` หรือ `onClick` บนรูท

`$disabled` บล็อกการคลิกและแป้นพิมพ์พร้อมนำคอนโทรลออกจากลำดับการ Tab `$visible` ใช้ได้ผ่าน `HxEditSingleFieldProps`

เหตุการณ์ `<div>` มาตรฐานทั้งหมดถูกส่งต่อ — ที่ใช้บ่อย: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`

## การกำหนดค่าส่วนกลาง

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## คู่ค่าที่กำหนดเอง

## พร้อมการตรวจสอบความถูกต้อง

การตรวจสอบความถูกต้องทำงานเมื่อมีการเปลี่ยนแปลง ลองยกเลิกการเลือกช่องนี้

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({status: 'active'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="status" values={['active', 'inactive']} text="Active"/>
		<HxCheckbox $model={model} $field="status" values={['inactive', 'active']} text="Inactive"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true, subscribed: false});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="agreed" text="I agree to the terms"/>
		<HxCheckbox $model={model} $field="subscribed" text="Subscribe to updates"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckCheckbox
			$model={model}
			$field="agreed"
			text="I agree to the terms"
			$check={{handle: (_event, m) => (m as {agreed?: boolean}).agreed ? void 0 : 'Please accept the terms'}}
		/>
	</div>
);
```
