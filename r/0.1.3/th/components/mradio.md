# MRadio

## การใช้งานพื้นฐาน

กลุ่มปุ่มตัวเลือกแบบเลือกได้รายการเดียว เรนเดอร์รายการปุ่มตัวเลือกจากแหล่งตัวเลือก

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
/>
```

## พร็อพ

| พร็อพ | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลแบบรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | เส้นทางฟิลด์ของโมเดล |
| `options` | `HxSelectOptions<T>` | — | แหล่งตัวเลือก ([ดู Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | โหลดตัวเลือกใหม่เมื่อเส้นทางที่กำหนดเปลี่ยนแปลง |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | จะทำอย่างไรกับค่าปัจจุบันเมื่อตัวเลือกเปลี่ยน |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | ทิศทางเลย์เอาต์ |
| `lanes` | `number` | — | จำนวนคอลัมน์กริด 1–10 (สำหรับเลย์เอาต์ `dir-x` ถูกเพิกเฉยเมื่อทิศทางเป็นแนวตั้ง) |
| `gapX` | size token | — | ระยะห่างแนวนอนระหว่างตัวเลือก |
| `gapY` | size token | — | ระยะห่างแนวตั้งระหว่างตัวเลือก |
| `enterToSwitchValue` | `boolean` | `false` | ปุ่ม Enter สลับค่า |
| `spaceToSwitchValue` | `boolean` | `true` | ปุ่ม Space สลับค่า |
| `$disabled` | `DisabledPropValue<T>` | — | ปิดใช้งานทั้งกลุ่ม |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | ข้อความสถานะกำลังโหลด |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | ข้อความเมื่อไม่มีตัวเลือก |

`option.$disabled` ปิดใช้งานตัวเลือกแต่ละรายการ การเปรียบเทียบการเลือกเป็นแบบเข้มงวด `===` ไม่มี `toModel` / `fromModel` และไม่มี `allowUnchecked` ระดับกลุ่ม — การคลิกตัวเลือกที่เลือกอยู่จะไม่ล้างค่า

## การนำทางด้วยคีย์บอร์ด

ไม่มีการนำทางด้วยลูกศรระดับกลุ่ม ตัวเลือกแต่ละตัวเป็น tab stop ของตัวเอง; Enter/Space เลือกตัวเลือกที่โฟกัส

## การเรนเดอร์

แต่ละตัวเลือกเรนเดอร์เป็น ARIA `<span role="radio">` ไม่ใช่อินพุตเนทีฟ ตัวรับฟังเหตุการณ์รายรายการมักไม่จำเป็น — การเลือกถูกจัดการโดยการผูก `$model`/`$field`

## การกำหนดค่าส่วนกลาง

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` ถูก resolve ต่อตัวเลือกจากค่าเริ่มต้นของ radio — กำหนดค่าผ่าน `configHxRadio` ไม่ใช่ `configHxMRadio` มีตัวแปร `HxWithCheckMRadio` ที่ห่อไว้แล้ว (ดู [WithCheck](/components/with-check))

## ดูเพิ่มเติม

- [HxMCheckbox](/components/mcheckbox) — ตัวแปรแบบเลือกได้หลายรายการ
- [HxRadio](/components/radio) — ปุ่มตัวเลือกเดี่ยว

## เลย์เอาต์แนวตั้ง

## พร้อมการตรวจสอบความถูกต้อง

การตรวจสอบทำงานเมื่อค่าเปลี่ยนแปลง เลือก Large

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
