# Actions

## การใช้งานพื้นฐาน

เมนูการดำเนินการแบบดร็อปดาวน์ — รวมปุ่มทริกเกอร์กับป็อปอัปที่มีรายการการดำเนินการ

`tailing` รองรับเฉพาะอิลิเมนต์ `HxButton` ทั้งแบบแบนหรือซ้อนในอาร์เรย์ อาร์เรย์แบนถือเป็นหนึ่งกลุ่ม ส่วนอาร์เรย์ที่ซ้อนกันคือกลุ่มที่คั่นด้วยเส้นแบ่ง อิลิเมนต์อื่นจะถูกบันทึกแล้วทิ้งไป `leading` ยังรองรับ `HxLabel` (แสดงเป็นข้อความทริกเกอร์) หรือกลุ่มของปุ่ม (อาร์เรย์ของ `HxButton` ไม่ใช่ fragment) ซึ่งในกรณีนั้นจะมีปุ่มไอคอน "More" (จุดไข่ปลา) ต่อท้ายเพื่อเปิดป็อปอัป

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

ปุ่มในป็อปอัปจะถูกบังคับเป็น `variant="ghost"` ส่วน `color` จะถูกแทรกเฉพาะเมื่อรายการไม่ได้กำหนดค่าไว้ การคลิกรายการจะปิดป็อปอัปโดยอัตโนมัติ

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ (ไม่บังคับ) |
| `$visible` | `VisiblePropValue<T>` | `true` | มีสามรูปแบบเดียวกับ `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | ปิดใช้งานทริกเกอร์และนำออกจากลำดับการ Tab |
| `$change` | `ChangePropValue<T>` | — | ตัวรับฟังเหตุการณ์ที่ถูกเรียกด้วย `(event, model, context)` เมื่อพาธที่เฝ้าดูเปลี่ยน |
| `color` | `HxColor` | `'primary'` | สีของปุ่มทริกเกอร์ |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | รูปแบบของปุ่มทริกเกอร์ |
| `leading` | `HxActionsLeading` | — | เนื้อหาทริกเกอร์ (คลิกเพื่อสลับเปิด/ปิดป็อปอัป) ค่าเริ่มต้นเป็นปุ่ม "More" (จุดไข่ปลา) เมื่อไม่ได้ระบุ |
| `tailing` | `HxActionsTailing` | **necessary** | เนื้อหาดร็อปดาวน์ของป็อปอัป |
| `zIndex` | `number` | `2000` | z-index ของป็อปอัป; `configHxActions({zIndex})` จะแทนที่ค่าเริ่มต้นร่วมของป็อปอัป |
| `gapToEdge` | `number` | `5` | ระยะห่างขั้นต่ำระหว่างป็อปอัปกับขอบวิวพอร์ต (px) ไม่ใช่กับทริกเกอร์; ใช้ค่าเริ่มต้นร่วมของป็อปอัป โดย `configHxActions({gapToEdge})` จะแทนที่ |
| `popupPosition` | `'top' \| 'bottom'` | — | บังคับให้ป็อปอัปอยู่ด้านล่าง / ด้านบนของทริกเกอร์แทนการตรวจหาอัตโนมัติ |
| `popupAlignTo` | `'left' \| 'right'` | — | บังคับให้จัดแนวแนวนอนกับทริกเกอร์; เป็นแบบเชิงตรรกะ จึงกลับด้านใน RTL |

บวกกับพร็อพคอนเทนเนอร์ `HxFlex` (padding / margin / border, `alignItems`, `alignContent`, `justifyContent`, `gapY` และพร็อพเซลล์ flex / grid; `direction` และ `wrap` ถูกตรึงเป็น `dir-x` / no-wrap บนทริกเกอร์)

## คอมโพเนนต์ย่อย

`HxActionsLeadingContent` / `HxActionsTailingContent` ภายใน **ไม่** ถูกส่งออกจาก barrel ของแพ็กเกจ หน้าที่ของมัน: leading จัดการการแสดง/ซ่อน การตรวจจับการคลิกภายนอก และเหตุการณ์แป้นพิมพ์; tailing เรนเดอร์ป็อปอัปและจัดการ hover ผ่าน `data-hx-hover`

การนำทางด้วยแป้นพิมพ์จะวนกลับและข้ามรายการที่ปิดใช้งาน ป็อปอัปจะกว้างอย่างน้อยเท่าทริกเกอร์ (`sameWidthAtMinimum`)

## การนำทางด้วยแป้นพิมพ์

- **Escape** — ปิดป็อปอัป
- **Enter / Space** — เมื่อป็อปอัปเปิดอยู่ เลือกรายการที่กำลัง hover อยู่
- **Arrow Up / Down** — เมื่อป็อปอัปปิดอยู่ ให้เปิด; เมื่อเปิดอยู่ ให้เลื่อน hover ไปยังรายการก่อนหน้า / ถัดไป

## เหตุการณ์ DOM แบบเนทีฟ

เหตุการณ์ทั้งหมดบนปุ่มทริกเกอร์และเนื้อหาป็อปอัปจะถูกส่งต่อ ในทางปฏิบัติ การโต้ตอบทำผ่านเหตุการณ์ของเนื้อหา `leading`/`tailing` เอง (`onClick` บนรายการเมนู) โดยมีการนำทางด้วยแป้นพิมพ์จัดการภายใน

## การกำหนดค่าส่วนกลาง

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## การดำเนินการแบบจัดกลุ่ม

`leading` รองรับกลุ่มของปุ่ม และจะเพิ่มปุ่มทริกเกอร์ More (จุดไข่ปลา) ต่อท้ายเพื่อเปิดป็อปอัป

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```
