# Select

## การใช้งานพื้นฐาน

ตัวเลือกแบบดร็อปดาวน์ที่กรอง เรียง และล้างได้ตามต้องการ ใช้ `HxPopup` ภายในสำหรับการวางตำแหน่ง

`HxWithCheckSelect` เพิ่มการตรวจสอบความถูกต้อง (ดู [WithCheck](/components/with-check))

เลเบิลที่เลือกยาวจะถูกตัดด้วยจุดไข่ปลา (บรรทัดเดียว)

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
/>
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์ของโมเดล |
| `options` | `HxSelectOptions<T>` | — | แหล่งตัวเลือก ([ดู Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | โหลดตัวเลือกใหม่เมื่อพาธที่กำหนดเปลี่ยน |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | สิ่งที่ทำกับค่าปัจจุบันเมื่อตัวเลือกเปลี่ยน |
| `clearable` | `boolean` | — | แสดงปุ่มล้าง/X เพื่อรีเซ็ตค่า; ยังเปิดใช้ Delete (และ Backspace บน Mac) |
| `filter` | `boolean \| undefined` | — | แสดงอินพุตตัวกรอง เมื่อไม่ระบุ จะปรากฏเมื่อจำนวนตัวเลือกถึง `filterWhenOptionExceed`; `false` ปิดใช้งาน |
| `sort` | `boolean` | — | เรียงตัวเลือกตามตัวอักษรตามเลเบิล |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | เรนเดอร์เลเบิลของคอนโทรลที่ปิดอยู่จากตัวเลือกที่เลือก (ฟิลด์ `selectedLabel` ของตัวเลือกเองยังมีลำดับความสำคัญสูงกว่า) |
| `placeholder` | `boolean` | `true` | แสดงข้อความตัวแทนเมื่อไม่มีการเลือก |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | ข้อความตัวแทนหรือคีย์ i18n |
| `downIcon` | `ReactNode` | — | ไอคอนดร็อปดาวน์ที่กำหนดเอง |
| `showSelectedOnPopupOpen` | `boolean` | `true` | เลื่อนไป / ไฮไลต์การเลือกปัจจุบันเมื่อเปิด |
| `filterWhenOptionExceed` | `number` | `8` | เปิดใช้ตัวกรองอัตโนมัติเมื่อจำนวนตัวเลือก **>=** ค่านี้ (config จำกัดอย่างน้อย 8) |
| `minPopupWidth` | `number` | — | ความกว้างขั้นต่ำของป็อปอัป (px) |
| `maxPopupHeight` | `number` | `258` | ความสูงสูงสุดของป็อปอัป (px); config จำกัดอย่างน้อย 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | ป็อปอัปกว้างอย่างน้อยเท่าทริกเกอร์ |
| `enterToOpenPopup` | `boolean` | `false` | Enter เปิดป็อปอัปเมื่อปิดอยู่ |
| `spaceToOpenPopup` | `boolean` | `true` | Space เปิดป็อปอัปเมื่อปิดอยู่ |
| `popupPosition` | `'top' \| 'bottom'` | — | บังคับให้ป็อปอัปอยู่ด้านล่าง / ด้านบนของทริกเกอร์แทนการตรวจหาอัตโนมัติ |
| `popupAlignTo` | `'left' \| 'right'` | — | บังคับให้จัดแนวแนวนอนกับทริกเกอร์; เป็นแบบเชิงตรรกะ จึงกลับด้านใน RTL |
| `zIndex` | `number` | — | z-index ของป็อปอัป |
| `gapToEdge` | `number` | — | ระยะห่างขั้นต่ำระหว่างป็อปอัปกับขอบ **วิวพอร์ต** (px) |

## พร็อพของป๊อปอัป (HxSelectPopup)

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | เลเบิลขณะโหลดตัวเลือกแบบ async |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | เลเบิลเมื่อไม่มีตัวเลือกตรง |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | ข้อความตัวแทนอินพุตตัวกรอง |

การกรองเป็นการจับคู่สตริงย่อยของเลเบิลแบบไม่สนตัวพิมพ์เล็ก-ใหญ่ ทำฝั่งไคลเอนต์บนตัวเลือกที่โหลดแล้ว; การพิมพ์ในตัวกรองจะไม่ดึงข้อมูลจากแหล่งตัวเลือกใหม่ ข้อความตัวกรองยังอยู่หลังตัวเลือกเปลี่ยน: เมื่อตัวเลือกใหม่มาถึง ข้อความยังอยู่และถูกใช้ซ้ำกับตัวเลือกเหล่านั้น เมื่อการโหลดครั้งหลังลดลงต่ำกว่า `filterWhenOptionExceed` อินพุตตัวกรองถูกซ่อนและข้อความถูกล้าง คืนค่าตัวเลือกที่ซ่อนไว้

## การนำทางด้วยแป้นพิมพ์

- **Arrow Up / Down** — เมื่อป็อปอัปปิดอยู่ ให้เปิด; เมื่อเปิดอยู่ ให้เลื่อนไฮไลต์ (การจัดการแอตทริบิวต์ DOM หลีกเลี่ยงการเรนเดอร์ใหม่บนรายการขนาดใหญ่) ตัวเลือกที่ปิดใช้งานจะถูกข้าม
- **Enter** — เลือกตัวเลือกที่ไฮไลต์; เมื่อป็อปอัปปิดอยู่ จะเปิดเฉพาะเมื่อตั้ง `enterToOpenPopup`
- **Space** — เมื่อป็อปอัปปิดอยู่ เปิดเมื่อตั้ง `spaceToOpenPopup`; เมื่อเปิดอยู่ จะเลือก
- **Escape** — ปิดป็อปอัป
- **Delete** / **Backspace (Mac)** — ล้างค่าเมื่อ `clearable`
- **Tab** — ไม่มี focus trap: บนทริกเกอร์ Tab เลื่อนโฟกัสเข้าอินพุตตัวกรอง; ในตัวกรอง Shift+Tab กลับไปทริกเกอร์ และ Tab ไปยังโหนดที่ tab ได้ถัดไป

## ระบบเหตุการณ์ภายใน

select ใช้ `EventEmitter` สำหรับการสื่อสารระหว่างทริกเกอร์กับป็อปอัป:
- `EvtHxSelect_OptionSelect` — คลิก/เลือกตัวเลือก
- `EvtHxSelect_HoverPreviousOption` — Arrow Up
- `EvtHxSelect_HoverNextOption` — Arrow Down
- `EvtHxSelect_SelectHoverOption` — Enter บนตัวเลือกที่ไฮไลต์
- `EvtHxSelect_ClosePopup` — Escape หรือคลิกภายนอก
- `EvtHxSelect_GetSelect` — ทริกเกอร์ขอโหนด DOM ของ select
- `EvtHxSelect_GetFilterInput` — ทริกเกอร์ขอโหนด DOM ของอินพุตตัวกรอง

## เหตุการณ์ DOM แบบเนทีฟ

อินพุตทริกเกอร์และป็อปอัปส่งต่อเหตุการณ์ DOM มาตรฐานทั้งหมด แต่มักไม่ค่อยจำเป็นในทางปฏิบัติ — การเลือกจัดการโดยการผูก `$model`/`$field` และการนำทางด้วยแป้นพิมพ์จัดการภายใน ใช้ `onFocus`/`onBlur` หากต้องติดตามสถานะโฟกัส

## การกำหนดค่าส่วนกลาง

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## ตัวเลือกแบบ async

## พร้อมการตรวจสอบความถูกต้อง

การตรวจสอบความถูกต้องทำงานเมื่อมีการเปลี่ยนแปลง เลือกประเทศ แล้วล้างด้วยปุ่ม ×

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```
