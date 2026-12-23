# Label

## การใช้งานพื้นฐาน

ป้ายกำกับข้อความที่มีสไตล์พร้อมสถานะ hover/active และการผูกกับโมเดลแบบเลือกได้ เรนเดอร์ `<span>`

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## พร็อพ

| พร็อพ | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | เนื้อหาป้ายกำกับ ใช้ `~` นำหน้าสำหรับคีย์ i18n; พิมพ์ `\~` เพื่อแสดง `~` นำหน้าตามจริง ถูกเพิกเฉยเมื่อระบุทั้ง `$model` และ `$field` |
| `color` | `HxColor` | — | สีข้อความ |
| `opaque` | `boolean` | — | แสดงพื้นหลังทึบหลังข้อความ |
| `clickable` | `boolean` | — | สไตล์ `cursor: pointer` |
| `hoverable` | `boolean` | — | เปิดใช้เอฟเฟกต์การมองเห็นเมื่อ hover |
| `hovered` | `boolean` | — | บังคับสถานะ hover (ควบคุมได้) |
| `active` | `boolean` | — | บังคับสถานะ active/กด (ควบคุมได้) |
| `borderRadius` | `HxBorderRadius` | — | รัศมีขอบ |
| `valueUseI18N` | `boolean` | `false` | ใช้ i18n กับค่าที่อ่านจาก `$model` / `$field` ส่วน `text` แบบคงที่จะถูก resolve จากคำนำหน้า `~` แทน |
| `format` | `HxFormats` | — | ตัวแปลงรูปแบบที่ใช้กับข้อความป้ายกำกับใดก็ได้ รวมถึง `text` แบบคงที่ รหัสที่กำหนดไว้ล่วงหน้า (`ng` / `nf0`-`nf6` (การจัดกลุ่มภาษาอังกฤษ), `df` / `tf` / `dtf`) หรือฟังก์ชัน `(value) => ReactNode`; รหัสอื่นทั้งหมด รวมถึงตัวแปรตามภาษาของรหัสที่กำหนดไว้ล่วงหน้า ต้องลงทะเบียนก่อนผ่าน `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | ระยะห่างแนวนอน (`HxPadding` หรือ `'text-indent'`) |
| `paddingY` | `HxPadding` | — | ระยะห่างแนวตั้ง |
| `indent` | `boolean` | — | คงการเยื้องเนื้อหาแบบอินไลน์ทั้งสองด้าน เช่นเดียวกับ `paddingX="text-indent"` |
| `singleLineEllipsis` *(data attr)* | — | — | ไม่ใช่พร็อพ; อินพุตจะตั้ง `data-hx-label-single-line-ellipsis` บนป้ายกำกับที่มีเฉพาะข้อความ เพื่อให้เรนเดอร์เป็นบรรทัดเดียวพร้อมจุดไข่ปลาเมื่อล้น (ลูกที่เป็นองค์ประกอบยังคงเลย์เอาต์ flex เริ่มต้น) |
| `data-hx-label-input-embed` *(data attr)* | — | — | เครื่องหมายที่ผู้ใช้ตั้งสำหรับป้ายกำกับที่ฝังภายใน prefix/suffix ของกล่องอินพุต; เชื่อมความสูง ระยะห่าง และสีสถานะเข้ากับกล่องอินพุตที่ล้อมรอบ (คอมโพเนนต์ยังตั้งให้เองภายในสำหรับป้ายฝังของตัวเอง) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(data attr)* | — | — | เครื่องหมายที่ผู้ใช้ตั้งสำหรับป้ายข้อความฝังด้านหน้า/ด้านท้ายของอินพุต; ต้องใช้ `data-hx-label-input-embed` เพิ่มระยะห่างแนวนอนมาตรฐาน (ลดเหลือ 4px ด้านที่หันไปทางไอคอนเมื่ออยู่ติดกับป้ายไอคอน) และลบระยะห่างด้านซ้ายที่ซ้ำกันระหว่างป้ายข้อความถัดไปในด้านเดียวกัน อย่าใช้กับป้ายไอคอน |
| `data-hx-label-svg-icon` *(data attr)* | — | — | เครื่องหมายที่ผู้ใช้ตั้งสำหรับป้ายฝังที่มีเฉพาะไอคอน; กำหนดขนาดป้ายเป็นสี่เหลี่ยมจัตุรัสและจัดกึ่งกลางไอคอน ต้องใช้ `data-hx-label-input-embed` และต้องไม่ใช้ร่วมกับเครื่องหมาย prefix/suffix |
| `$model` | `HxObject<T>` | — | โมเดลแบบรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | เมื่อผูกไว้ จะแสดงค่าของฟิลด์โมเดลแทน `text` |

## เหตุการณ์ DOM แบบเนทีฟ

เหตุการณ์ `<span>` ทั้งหมดจะถูกส่งต่อ มีประโยชน์เมื่อเปิด `clickable` หรือ `hoverable`: `onClick`, `onMouseEnter`, `onMouseLeave` นอกเหนือจากนั้น Label มักใช้เพื่อการแสดงผลเท่านั้นและไม่จำเป็นต้องมีตัวรับฟังเหตุการณ์

## การกำหนดค่าส่วนกลาง

กำหนดค่าเริ่มต้นสำหรับ `HxLabel` ทุกตัว ค่าเริ่มต้นจะถูกอ่านตอนเรนเดอร์ ดังนั้นการกำหนดค่าจึงมีผลทั่วทั้งระบบและทันที; พร็อพที่ส่งให้ป้ายกำกับจะชนะเสมอ

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## สถานะแบบโต้ตอบ

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
