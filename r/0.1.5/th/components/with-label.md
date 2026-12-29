# WithLabel

## การใช้งานพื้นฐาน

HOC เลเบิลที่วางแถวเลเบิลเหนือคอมโพเนนต์รีแอกทีฟใดก็ได้ เลเบิลเรนเดอร์ผ่าน `HxLabel` ดังนั้นสตริงที่ขึ้นต้นด้วย `~` จะถูกแปลเป็นคีย์ i18n tooltip ที่เลือกได้แนบกับไอคอนข้างเลเบิล

---

## HxWithLabel (HOC)

ห่อคอมโพเนนต์รีแอกทีฟใดก็ได้ด้วยแถวเลเบิล: แถวแรกถือ `$label` และไอคอน tooltip แถวที่สองถือคอมโพเนนต์ที่ถูกห่อ wrapper เป็นคอนเทนเนอร์ flex แนวตั้ง; คอมโพเนนต์ที่ถูกห่อใช้ความกว้างเต็ม HOC แปลง `$visible`, `$disabled` และ `$readonly` และส่งบูลีนที่แปลงแล้วไปยังคอมโพเนนต์ที่ถูกห่อ และใช้พร็อพเลย์เอาต์ (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) เอง โดยเขียนลงบน `<div data-hx-with-label-box="">` ของ wrapper

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | เนื้อหาเลเบิลที่เรนเดอร์ผ่าน `HxLabel` ขึ้นต้นด้วย `~` สำหรับคีย์ i18n |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | tooltip ที่แสดงบนไอคอนเลเบิล; ไม่ระบุเพื่อซ่อนไอคอน |
| `$domLabelBox` | HTML attributes | — | แอตทริบิวต์เพิ่มเติมบน `<div>` wrapper |

### `$labelTooltip`

ขยายตัวเลือก tooltip ร่วม (`content`, `position`, `zIndex`, `showDelay`, `hideDelay`) ด้วยฟิลด์ `icon` tooltip แนบกับไอคอนเท่านั้น

| `icon` | ไอคอนที่เรนเดอร์ | สี |
|--------|---------------|-------|
| `'required'` (ค่าเริ่มต้น) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| `ReactNode` ใดก็ได้ | เรนเดอร์ตามเดิม | — |

`info` และ `question` ได้ระยะขอบ inline-start เพิ่มเติมเพื่อให้รูปทรงวงกลมไม่ชิดข้อความเลเบิลเกินไป

### แอตทริบิวต์ข้อมูล

| แอตทริบิวต์ | การใช้งาน |
|-----------|-------|
| `data-hx-with-label-box` | `<div>` wrapper; รับพร็อพเลย์เอาต์และพร็อพ HTML ของ wrapper |
| `data-hx-with-label-row` | `<div>` แถวแรกที่ถือเลเบิลและไอคอน |
| `data-hx-with-label-text` | span `HxLabel` ของเลเบิล |
| `data-hx-with-label-icon` | span `HxLabel` ของไอคอน |
| `data-hx-with-label-icon-kind` | ชนิดไอคอนที่ตั้งไว้ล่วงหน้า: `required` / `info` / `question`; ไม่มีสำหรับไอคอนที่กำหนดเอง |

---

## การสร้างคอมโพเนนต์ที่มีเลเบิล

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

เก็บคอมโพเนนต์ที่ถูกห่อหนึ่งตัวต่อโมดูล (หรือต่อ `const`) แทนการเรียก `HxWithLabel` ภายในฟังก์ชันเรนเดอร์ เพื่อให้ React รักษาเอกลักษณ์ของคอมโพเนนต์ไว้ได้เสถียร


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
