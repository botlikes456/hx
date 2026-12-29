# OptionsLabel

## การใช้งานพื้นฐาน

คอมโพเนนต์สำหรับแสดงผลที่แปลงค่าที่ผูกไว้ (ค่าเดี่ยวหรืออาร์เรย์) เป็นป้ายกำกับตัวเลือก ใช้ไปป์ไลน์ตัวเลือกเดียวกับ `HxSelect` (อาร์เรย์คงที่หรือฟังก์ชันตัวเลือกแบบซิงก์/อะซิงก์) เรนเดอร์ `<span>`

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

ตัวเลือกที่ตรงกันจะเรนเดอร์ `option.selectedLabel ?? option.label` การจับคู่ค่าเป็นแบบหลวม (`==`) ดังนั้นค่าของโมเดลที่เป็นตัวเลขจะจับคู่กับค่าตัวเลือกที่เป็นตัวเลข ค่าที่ตรงกันยังถูกสะท้อนบนแอตทริบิวต์ `data-hx-options-label-value`

## สถานะ (`data-hx-options-label-state`)

| สถานะ | เงื่อนไข | เนื้อหา |
|-------|-----------|---------|
| `loading` | ยังไม่ resolve ตัวเลือก | `optionsOnLoadKey` |
| `no-options` | ตัวเลือก resolve เป็นอาร์เรย์ว่าง | `noOptionsKey` |
| `no-value` | ค่าที่ผูกเป็น null/undefined | ว่าง |
| `option-found` | ค่าเดี่ยวตรงกัน หรือทุกค่าในอาร์เรย์ตรงกัน | ป้ายกำกับที่ตรงกัน (อาร์เรย์เชื่อมด้วย `,`) |
| `some-option-not-found` | อาร์เรย์ที่มีการตรงกันบางส่วน | เฉพาะป้ายกำกับที่ตรงกัน ข้ามค่าที่หายไป |
| `option-not-found` | ค่าเดี่ยวไม่ตรง หรืออาร์เรย์ไม่ตรงเลย | `optionNotFoundKey` (ค่าเดี่ยว) / ว่าง (อาร์เรย์) |

## พร็อพ

| พร็อพ | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลแบบรีแอกทีฟ (จำเป็น) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | เส้นทางไปยังค่าที่จะแสดง |
| `options` | `HxSelectOptions<T>` | — | แหล่งตัวเลือก: อาร์เรย์คงที่ ฟังก์ชันซิงก์ หรือฟังก์ชันอะซิงก์ |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | เส้นทางโมเดลที่ทำให้โหลดตัวเลือกใหม่ |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | การปรับค่าเมื่อตัวเลือกโหลดใหม่ผ่าน `optionsDependsOn`; ด้วย `'clear'` การโหลดใหม่จะตั้งค่าเป็น `null` ทุกครั้งที่ค่าไม่เป็น null (ไม่เพียงเมื่อค่าหายไปจากตัวเลือกใหม่) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | ข้อความสถานะกำลังโหลด |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | ข้อความสถานะไม่มีตัวเลือก |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | ข้อความสถานะไม่พบตัวเลือก |

## การกำหนดค่าส่วนกลาง

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## ค่าแบบอาร์เรย์

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```
