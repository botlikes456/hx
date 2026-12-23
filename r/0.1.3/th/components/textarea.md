# Textarea

## การใช้งานพื้นฐาน

อินพุตข้อความหลายบรรทัด เรนเดอร์ `<textarea>`

`HxWithCheckTextarea` เพิ่มการตรวจสอบความถูกต้อง (ดู [WithCheck](/components/with-check))

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์ของโมเดล |
| `selectAll` | `boolean` | `true` | เลือกข้อความทั้งหมดเมื่อโฟกัส |
| `autoRows` | `boolean \| number` | — | ขยายอัตโนมัติให้พอดีเนื้อหา `true` ขยายโดยไม่มีขีดจำกัด; ตัวเลขจำกัดความสูงที่จำนวนแถวนั้นและมีผลเฉพาะเมื่อมากกว่า `rows` (มิฉะนั้นปิดการขยายอัตโนมัติ) CSS `max-height` ยังมีผลในโหมด `true` |
| `rows` | `number` | `5` | จำนวนแถวที่มองเห็นเริ่มต้น ไม่ถูกจำกัดต่ออินสแตนซ์; ค่าเริ่มต้นส่วนกลางถูกจำกัดอย่างน้อย `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | พฤติกรรมการปรับขนาดโดยผู้ใช้; `dir-x` แนวนอน, `dir-y` แนวตั้ง |
| `placeholder` | `ReactNode` | — | โอเวอร์เลย์ข้อความตัวแทนที่เรนเดอร์ในกล่อง ไม่ใช่แอตทริบิวต์ `placeholder` เนทีฟ แสดงในสถานะ disabled และ readonly ด้วยขณะค่าว่าง |
| `charLimit` | `number` | — | แสดงตัวนับ `<count> / <limit>` ข้าง textarea แสดงผลเท่านั้น อินพุตไม่ถูกตัด ถูกซ่อนเมื่อ disabled หรือ readonly |
| `$domBox` | HTML attributes | — | แอตทริบิวต์เพิ่มเติมบน `<div>` wrapper |
| `emitChangeOnBlur` | `boolean` | `false` | โมเดลถูกเขียนอย่างเงียบ ๆ ทุกครั้งที่เปลี่ยน; เหตุการณ์ change จะยิงเมื่อ blur หรือ Enter |
| `emitChangeDelay` | `number` | `150` | เมื่อ `emitChangeOnBlur` เป็น `false` ความหน่วงก่อนส่งเหตุการณ์ change ค่าลบถูกจำกัดเป็น 0 |

`name` มีค่าเริ่มต้นเป็นพาธโมเดลเมื่อไม่ระบุ

## เหตุการณ์ DOM แบบเนทีฟ

**ที่ใช้บ่อย**: `onFocus`, `onBlur`, `onKeyDown` (เช่น Ctrl+Enter เพื่อส่ง)

**มีให้แต่โดยทั่วไปไม่จำเป็น**: `onChange`, `onInput` — การเปลี่ยนแปลงค่าจัดการโดยการผูก `$model`/`$field` แบบรีแอกทีฟ

**มีให้ถ้าจำเป็น**: `onBeforeInput`, `onKeyUp`, `onKeyPress`, `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onCompositionStart`, `onCompositionEnd`, `onCompositionUpdate` (เหตุการณ์ IME จัดการภายใน), `onTouchStart`, `onTouchEnd`, `onPointerDown`, `onPointerUp`

**แอตทริบิวต์เนทีฟที่ถูกยกเว้น**: `disabled` (ใช้ `$disabled`), `value`, `placeholder` (ใช้พร็อพ `placeholder` ของคอมโพเนนต์), `readOnly` (ใช้ `$readonly`), `rows` (ใช้พร็อพ `rows` ของคอมโพเนนต์), `cols`, `wrap`, `children`, `minLength`, `maxLength`, `required`, `color`

แอตทริบิวต์ `<textarea>` มาตรฐานอื่น ๆ (รวมถึง `autoFocus`, `spellCheck`) จะถูกส่งต่อ

## การกำหนดค่าส่วนกลาง

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## ขยายอัตโนมัติ

## พร้อมการตรวจสอบความถูกต้อง

การตรวจสอบความถูกต้องทำงานเมื่อมีการเปลี่ยนแปลง ลบข้อความให้เหลือน้อยกว่า 10 อักขระ

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```
