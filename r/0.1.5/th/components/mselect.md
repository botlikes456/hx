# MSelect

## การใช้งานพื้นฐาน

ดร็อปดาวน์แบบเลือกได้หลายรายการที่อิงกับ [Select](/components/select) แบบเดี่ยว — มีป๊อปอัป ตัวกรอง และพฤติกรรมคีย์บอร์ดเดียวกัน แต่มีอรรถศาสตร์การเลือกหลายรายการ: ค่าของโมเดลเป็นอาร์เรย์ของค่าตัวเลือกที่เลือก การเลือกสลับในป๊อปอัป และตัวเลือกที่เลือกจะแสดงเป็นป้ายที่ลบได้ในอินพุต

`HxWithCheckMSelect` เพิ่มการตรวจสอบความถูกต้อง (ดู [WithCheck](/components/with-check))

ค่าของโมเดลสามารถมีรูปแบบใดก็ได้ผ่านตัวแปลง `toModel`/`fromModel` หากไม่มี ฟิลด์จะเก็บอาร์เรย์การเลือกธรรมดา การเลือกว่างจะเขียน `(void 0)` ลงในโมเดล

ในโหมดกระชับ ตัวเลือกที่เลือกจะแสดงในบรรทัดเดียว ตัวเลือกที่ล้นจะพับเป็นป้าย `+N` ในโหมดเริ่มต้น (ไม่กระชับ) แต่ละตัวเลือกที่เลือกจะแสดงเป็นป้ายพร้อมปุ่มลบ

การกด Delete (หรือ Backspace บน Mac) บน **อินพุต select** จะล้าง **การเลือกทั้งหมด** ผ่าน `clearValue()` — เส้นทางนี้ต้องมี `clearable` ส่วนบน **ป้าย** แต่ละอันจะลบการเลือกนั้นเท่านั้น — ปุ่มลบต่อป้ายและการกด Delete / Backspace ระดับป้ายต้องการเพียงว่าคอมโพเนนต์ไม่ถูก `$disabled` โดยไม่ขึ้นกับ `clearable` ตัวเลือกที่เลือกจะถูกทำเครื่องหมายด้วยไอคอนถูกในป๊อปอัป และในโหมดกระชับจะถูกจัดเรียงขึ้นด้านบนด้วย (การเรียงตัวเลือกเมื่อเปิดใช้ยังคงมีผลภายในแต่ละกลุ่ม)

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## พร็อพ

เหมือนกับ [พร็อพของ Select](/components/select#props) และเพิ่ม:

`clearable` มีค่าเริ่มต้นเป็น `true` สำหรับ `HxMSelect` (select เดี่ยวไม่มีค่าเริ่มต้น) กำหนดค่าทั่วทั้งระบบด้วย `configHxMSelect({ clearable: false })`

| พร็อพ | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | แปลงอาร์เรย์ที่แสดงว่าถูกเลือกเป็นค่าของโมเดล |
| `fromModel` | `(value, context) => Array<any>` | — | แปลงค่าของโมเดลเป็นอาร์เรย์ที่แสดงว่าถูกเลือก |
| `compact` | `boolean` | `false` | การเรนเดอร์บรรทัดเดียวโดยพับส่วนล้นเป็นป้าย `+N`; ตัวเลือกที่เลือกจะถูกจัดเรียงขึ้นด้านบนในป๊อปอัป |

รองรับเพิ่มเติม (ความหมายเดียวกับบน `HxSelect`): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange` (ค่าเริ่มต้น `'clear'`), `enterToOpenPopup` (ค่าเริ่มต้น `false`), `spaceToOpenPopup` (ค่าเริ่มต้น `true`), `sameWidthAtMinimum` (ค่าเริ่มต้น `true`)

ไม่มีพร็อพ `maxChecked` บน `HxMSelect` มีเพียง `HxMCheckbox` ที่จำกัดจำนวนการเลือก ป๊อปอัปจะคงเปิดอยู่ขณะสลับตัวเลือก และตัวเลือกเปรียบเทียบด้วย `==` แบบหลวม

## พร็อพของป๊อปอัป (HxMSelectPopup)

เหมือนกับ [พร็อพป๊อปอัปของ Select](/components/select#popup-props-hxselectpopup) โดยมีค่าเริ่มต้นคีย์ i18n เดียวกันกับ select เดี่ยว

## การนำทางด้วยคีย์บอร์ด

เหมือนกับ [การนำทางด้วยคีย์บอร์ดของ Select](/components/select#keyboard-navigation) โดยมีความต่างสองประการ: Delete / Backspace บนอินพุตจะล้าง **การเลือกทั้งหมด** (Delete / Backspace ระดับป้ายลบเฉพาะป้ายนั้น) และ Tab บนทริกเกอร์จะโฟกัสอินพุตตัวกรองเฉพาะในโหมดกระชับหรือเมื่อไม่มีอะไรถูกเลือก — เมื่อมีป้ายที่เรนเดอร์อยู่ ป้ายจะเข้าร่วมลำดับ Tab เริ่มต้น

## ระบบเหตุการณ์ภายใน

สะท้อน `EventEmitter` ของ select ภายใต้ชื่อ `EvtHxMSelect_*`:
- `EvtHxMSelect_OptionSelectedChange` — คลิก/สลับตัวเลือก (อินพุตอัปเดตโมเดล)
- `EvtHxMSelect_OptionDeselect` — ลบตัวเลือกผ่านปุ่มลบบนป้าย (ป๊อปอัปล้างเครื่องหมาย active ของมัน)
- `EvtHxMSelect_OptionDeselectAll` — ล้างการเลือกทั้งหมด (ป๊อปอัปล้างเครื่องหมาย active ทั้งหมด)
- `EvtHxMSelect_HoverPreviousOption` — ลูกศรขึ้น
- `EvtHxMSelect_HoverNextOption` — ลูกศรลง
- `EvtHxMSelect_SelectHoverOption` — Enter บนรายการที่ไฮไลต์
- `EvtHxMSelect_ClosePopup` — Escape หรือคลิกด้านนอก
- `EvtHxMSelect_GetSelect` — ทริกเกอร์ขอโหนด DOM ของ select
- `EvtHxMSelect_GetFilterInput` — ทริกเกอร์ขอโหนด DOM ของอินพุตตัวกรอง

## การกำหนดค่าส่วนกลาง

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

ยังใช้ได้ผ่าน API การตั้งค่าแบบเชื่อมต่อ: `HxSettings.mSelect({...})`

## ตัวเลือกแบบอะซิงก์

## พร้อมการตรวจสอบความถูกต้อง

การตรวจสอบทำงานเมื่อค่าเปลี่ยนแปลง ล้างการเลือกด้วยปุ่ม ×

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
