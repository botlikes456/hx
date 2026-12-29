# MCheckbox

## การใช้งานพื้นฐาน

กลุ่มช่องทำเครื่องหมายแบบเลือกได้หลายรายการ เรนเดอร์รายการช่องทำเครื่องหมายจากแหล่งตัวเลือก

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## พร็อพ

| พร็อพ | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลแบบรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | เส้นทางฟิลด์ของโมเดล (เก็บอาร์เรย์ของค่าที่เลือก) |
| `options` | `HxSelectOptions<T>` | — | แหล่งตัวเลือก — อาร์เรย์คงที่ หรือฟังก์ชันที่คืนอาร์เรย์ / พรอมิส ([ดู Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | โหลดตัวเลือกใหม่เมื่อเส้นทางที่กำหนดเปลี่ยนแปลง |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | จะทำอย่างไรกับค่าปัจจุบันเมื่อตัวเลือกเปลี่ยน |
| `toModel` | `(value, context) => any` | — | แปลงอาร์เรย์ที่แสดงว่าติ๊กอยู่เป็นค่าของโมเดล |
| `fromModel` | `(value, context) => Array<any>` | — | แปลงค่าของโมเดลเป็นอาร์เรย์ที่แสดงว่าติ๊กอยู่ |
| `maxChecked` | `number` | — | จำนวนการเลือกพร้อมกันสูงสุด เมื่อถึงขีดจำกัด ตัวเลือกที่ยังไม่ติ๊กจะถูกปิดใช้งาน ส่วนตัวเลือกที่ติ๊กแล้วยังใช้งานได้ |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | ทิศทางเลย์เอาต์ |
| `lanes` | `number` | — | จำนวนคอลัมน์กริด 1–10 (สำหรับเลย์เอาต์ `dir-x` ถูกเพิกเฉยเมื่อทิศทางเป็นแนวตั้ง) |
| `gapX` | size token | — | ระยะห่างแนวนอนระหว่างตัวเลือก |
| `gapY` | size token | — | ระยะห่างแนวตั้งระหว่างตัวเลือก |
| `enterToSwitchValue` | `boolean` | `false` | ปุ่ม Enter สลับค่า |
| `spaceToSwitchValue` | `boolean` | `true` | ปุ่ม Space สลับค่า |
| `$disabled` | `DisabledPropValue<T>` | — | ปิดใช้งานทั้งกลุ่ม |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | ข้อความสถานะกำลังโหลด |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | ข้อความเมื่อไม่มีตัวเลือก |

`option.$disabled` ปิดใช้งานตัวเลือกแต่ละรายการ การเลือกว่างจะถูกเขียนเป็น `(void 0)` และการเปรียบเทียบการเลือกใช้ `==` แบบหลวม

## การนำทางด้วยคีย์บอร์ด

ไม่มีการนำทางด้วยลูกศรระดับกลุ่ม ตัวเลือกแต่ละตัวเป็น tab stop ของตัวเอง; Enter/Space สลับตัวเลือกที่โฟกัส

## การเรนเดอร์

แต่ละตัวเลือกเรนเดอร์เป็น ARIA `<span role="checkbox">` ไม่ใช่อินพุตเนทีฟ ตัวรับฟังเหตุการณ์รายรายการมักไม่จำเป็น — การเลือกถูกจัดการโดยการผูก `$model`/`$field`

## การกำหนดค่าส่วนกลาง

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` ถูก resolve ต่อตัวเลือกจากค่าเริ่มต้นของ checkbox — กำหนดค่าผ่าน `configHxCheckbox` ไม่ใช่ `configHxMCheckbox` มีตัวแปร `HxWithCheckMCheckbox` ที่ห่อไว้แล้ว (ดู [WithCheck](/components/with-check))

## ดูเพิ่มเติม

- [HxMRadio](/components/mradio) — ตัวแปร radio แบบเลือกเดียว
- [HxSelectOptions](/components/common#select-options) — เอกสารอ้างอิงประเภทตัวเลือก

## ช่องแนวนอน

## พร้อมการตรวจสอบความถูกต้อง

การตรวจสอบทำงานเมื่อค่าเปลี่ยนแปลง ยกเลิกการติ๊กทุกตัวเลือก

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
