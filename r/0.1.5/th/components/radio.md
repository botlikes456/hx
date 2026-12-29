# Radio

## การใช้งานพื้นฐาน

ปุ่มตัวเลือกเดี่ยวที่ผูกกับฟิลด์ของโมเดล

`HxWithCheckRadio` เพิ่มการตรวจสอบความถูกต้อง (ดู [WithCheck](/components/with-check))

```tsx
<HxRadio $model={form} $field="gender" values={['male', 'female']} text="Male" />

// Allow deselect by clicking the already-checked radio
<HxRadio
  $model={form} $field="option"
  values={['A', undefined]}
  allowUnchecked
  text="Option A"
/>
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์ของโมเดล |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | ค่าที่ 1 = ถูกเลือก, ค่าที่ 2 = ไม่ถูกเลือก อิลิเมนต์ที่ 3 แบบเลือกได้ `(modelValue) => boolean` จะถูกเรียกเฉพาะเมื่อค่าโมเดลไม่เท่ากับสองค่าหลัก |
| `allowUnchecked` | `boolean` | `false` | อนุญาตให้ยกเลิกการเลือกปุ่มตัวเลือกที่ถูกเลือกอยู่แล้ว; ใช้กับการคลิกและแป้นพิมพ์ |
| `text` | `ReactNode` | — | ข้อความเลเบิลข้างปุ่มตัวเลือก |
| `enterToSwitchValue` | `boolean` | `false` | กด Enter เพื่อสลับ |
| `spaceToSwitchValue` | `boolean` | `true` | กด Space เพื่อสลับ |
| `$visible` | `VisiblePropValue<T>` | `true` | มีสามรูปแบบเดียวกับ `$disabled` ผ่าน `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | บล็อกการคลิกและแป้นพิมพ์พร้อมนำคอนโทรลออกจากลำดับการ Tab |
| `$change` | `ChangePropValue<T>` | — | ตัวรับฟังเหตุการณ์ที่ถูกเรียกด้วย `(event, model, context)` เมื่อพาธที่เฝ้าดูเปลี่ยน |

## การเรนเดอร์และเหตุการณ์

คอนโทรลเรนเดอร์เป็น ARIA `<span role="radio">` ไม่ใช่ `<input>` แบบเนทีฟ การสลับเพียงเรียก `ERO.setValue` แล้วเรนเดอร์ใหม่ ดังนั้นจึงไม่มีเหตุการณ์ `change` แบบเนทีฟเกิดขึ้น — ให้ตอบสนองผ่าน `$model` / `$field` หรือ `onClick` บนรูท

## การกำหนดค่าส่วนกลาง

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## อนุญาตให้ยกเลิกการเลือก

## พร้อมการตรวจสอบความถูกต้อง

การตรวจสอบความถูกต้องทำงานเมื่อมีการเปลี่ยนแปลง คลิกปุ่มตัวเลือกที่ถูกเลือกอีกครั้งเพื่อยกเลิกการเลือก

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="option" values={['A', void 0]} allowUnchecked text="Option A"/>
		<HxRadio $model={model} $field="option" values={['B', void 0]} allowUnchecked text="Option B"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({gender: 'male'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="gender" values={['male', void 0]} text="Male"/>
		<HxRadio $model={model} $field="gender" values={['female', void 0]} text="Female"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckRadio
			$model={model}
			$field="option"
			values={['A', void 0]} allowUnchecked text="Choose A"
			$check={{handle: (_event, m) => (m as {option?: string}).option ? void 0 : 'An option is required'}}
		/>
	</div>
);
```
