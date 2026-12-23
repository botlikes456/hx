# Panel

## การใช้งานพื้นฐาน

พาเนลที่พับได้พร้อมหัวเรื่องส่วนหัวและพื้นที่เนื้อหา

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## พร็อพ

| พร็อพ | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลแบบรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | เส้นทางฟิลด์ของโมเดล |
| `title` | `ReactNode` | — | เนื้อหาหัวเรื่องส่วนหัว |
| `border` | `boolean` | `true` | แสดงขอบพาเนล |
| `borderRadius` | `HxBorderRadius` | `'md'` | รัศมีขอบ |
| `collapsible` | `boolean` | `false` | เปิดใช้การพับ/ขยาย |
| `defaultCollapsed` | `boolean` | `false` | เริ่มต้นในสภาพพับ |
| `restoreScroll` | `boolean` | `true` | รีเซ็ตการเลื่อนเนื้อหาไปด้านบนเมื่อพับพาเนล เพื่อให้การขยายอีกครั้งเริ่มที่ตำแหน่งการเลื่อนเริ่มต้น |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | จำนวนคอลัมน์ CSS grid สำหรับเนื้อหา |
| `$domHeader` | HTML attributes | — | แอตทริบิวต์เพิ่มเติมบนองค์ประกอบส่วนหัว |
| `$domBody` | HTML attributes | — | แอตทริบิวต์เพิ่มเติมบนองค์ประกอบเนื้อหา |

พร็อพเลย์เอาต์ส่วนหัว: `headerJustifyContent` (ค่าเริ่มต้น `'space-between'`), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB` พร็อพเลย์เอาต์เนื้อหา: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (ทั้งหมด `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` เนื้อหาทั้งหมดจะถูกวางใน CSS grid ที่มี `bodyColumns` คอลัมน์

`$visible` และ `$change` สืบทอดจาก `HxStdProps`

## คอมโพเนนต์ย่อย

คอมโพเนนต์ภายในเหล่านี้ **ไม่ได้** ส่งออกจาก barrel ของแพ็กเกจ

- **`HxPanelHeader`** — แถวส่วนหัว: หัวเรื่องพร้อมปุ่มพับ ghost เฉพาะ (`data-hx-panel-collapse-button`) ส่วนหัว/หัวเรื่องเองไม่สามารถคลิกได้ และไม่มีการเขียน `aria-expanded`
- **`HxPanelBody`** — พื้นที่เนื้อหา ยังคง mount อยู่เมื่อพับ CSS `data-hx-panel-collapsed` ของรากจะซ่อนมัน
- **`HxPanelProvider`** — บริบทที่ขับเคลื่อนด้วยเหตุการณ์: `checkCollapsed`, `collapse`, `expand` แต่ละตัวมีตัวรับฟัง `on…` / `off…`

## คีย์บอร์ด (โหมดพับได้)

- **Enter / Space** บน **ปุ่ม** พับ — สลับพับ/ขยาย หัวเรื่องไม่ใช่ปุ่มและไม่ตอบสนองต่อปุ่ม

## เหตุการณ์ DOM แบบเนทีฟ

ปุ่มพับจะส่งต่อเหตุการณ์ของปุ่ม; เนื้อหาส่งต่อเหตุการณ์ `<div>` การพับ/ขยายจะถูกกระตุ้นด้วยปุ่มเฉพาะเท่านั้น

## การกำหนดค่าส่วนกลาง

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## พาเนลแบบพับได้

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
