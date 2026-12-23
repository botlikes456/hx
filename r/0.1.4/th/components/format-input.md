# FormatInput

## การใช้งานพื้นฐาน

อินพุตแบบมีรูปแบบสำหรับตัวเลข จำนวนเต็ม วันที่ เวลา และวันที่เวลาสร้างผ่าน `HxInputBox(HxFormatInputDispatcher)` สืบทอดพร็อพ HOC ของ `HxInputBox` ทั้งหมด รวมถึงอาร์เรย์ `prefix` / `suffix`

`HxWithCheckFormatInput` เพิ่มการตรวจสอบความถูกต้อง (ดู [WithCheck](/components/with-check))

```tsx
// Unsigned grouped integer, max 7 digits
<HxFormatInput $model={form} $field="amount" pattern="@nugd7" />

// Signed decimal, 5 integer + 2 fraction digits
<HxFormatInput $model={form} $field="price" pattern="@nd5f2" />

// Unsigned, grouped, padded to 2 fixed fraction digits
<HxFormatInput $model={form} $field="total" pattern="@nugd7f2x" />

// Date: year/month/day order
<HxFormatInput $model={form} $field="birthDate" pattern="@d/ymd" />

// Date: month/day/year with dash separator
<HxFormatInput $model={form} $field="eventDate" pattern="@d-mdy" />

// DateTime with seconds
<HxFormatInput $model={form} $field="createdAt" pattern="@d/ymd :hns" />

// Time only
<HxFormatInput $model={form} $field="startTime" pattern="@d:hns" />

// Integer bounded by min/max, zero-padded to 2 digits
<HxFormatInput $model={form} $field="hour" pattern="@iu23z" />

// Integer in an all-negative domain
<HxFormatInput $model={form} $field="temp" pattern="@il-100u-10" />

// Show character placeholders on empty (datetime option, not a prop)
<HxFormatInput $model={form} $field="date" pattern="@d/ymd"
                options={{charPlaceholderOnEmpty: true}} />
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | สตริงแพตเทิร์นหรืออ็อบเจกต์แพตเทิร์นที่แยกวิเคราะห์แล้ว |
| `options` | `HxFormatInputDateTimeOptions` | — | เฉพาะวันที่เวลา: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | เลือกข้อความทั้งหมดเมื่อโฟกัส |
| `emitChangeOnBlur` | `boolean` | `false` | โมเดลถูกเขียนอย่างเงียบ ๆ ทุกครั้งที่เปลี่ยน; เหตุการณ์ change จะยิงเมื่อ blur หรือกด Enter |
| `emitChangeDelay` | `number` | `150` | ความหน่วงก่อนส่งเหตุการณ์ change เมื่อ `emitChangeOnBlur` เป็น `false`; `0` ส่งแบบซิงโครนัส |
| `toModel` | `(display, context) => model` | kit-provided | แปลงข้อความที่แสดงเป็นค่าโมเดล; แต่ละ kit ติดตั้งตัวแปลงของตัวเอง |
| `fromModel` | `(model, context) => display` | kit-provided | แปลงค่าโมเดลเป็นข้อความที่แสดง; แต่ละ kit ติดตั้งตัวแปลงของตัวเอง |

บวกกับพร็อพ HOC ของ `HxInputBox` ทั้งหมด: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox` แอตทริบิวต์ `type` เนทีฟถูกตรึงเป็น `"text"`

`forceUseEnFormat` และ `datetimeCharPlaceholderOnEmpty` เป็น **คีย์การกำหนดค่าส่วนกลาง** ไม่ใช่พร็อพของคอมโพเนนต์ ค่าที่เทียบเท่าของการบังคับ EN ต่อแพตเทิร์นคือโทเคน `e`; แฟล็ก placeholder ของวันที่เวลาต่ออินสแตนซ์อยู่ใน `options.charPlaceholderOnEmpty`

แพตเทิร์นที่ไม่รู้จักจะลดระดับเป็น `HxInput` ธรรมดาอย่างเงียบ ๆ และบันทึกข้อผิดพลาดในคอนโซล

## ไวยากรณ์แพตเทิร์นตัวเลข

ลำดับตายตัว: `@n[u][g][d{N}][f{N}[x]][e]` `@n` เดี่ยว ๆ ใช้ได้

| โทเคน | คำอธิบาย |
|-------|-------------|
| `u` | ไม่มีเครื่องหมาย — ไม่มีเครื่องหมายลบนำหน้า |
| `g` | จัดกลุ่ม — ใช้ตัวคั่นหลักพัน |
| `d{N}` | จำนวนหลักส่วนจำนวนเต็มสูงสุด (`d0` หมายความว่าส่วนจำนวนเต็มต้องเป็น `0`) |
| `f{N}` | จำนวนหลักทศนิยมสูงสุด |
| `x` | การแสดงผลแบบคงที่: เติม **การแสดงผลของโมเดล** ให้มีทศนิยมอย่างน้อย `N` หลัก หลักทศนิยมส่วนเกินของโมเดลจะถูกเก็บไว้; อินพุตที่พิมพ์ยังคงจำกัดที่ `N` |
| `e` | บังคับ locale `en` สำหรับตัวคั่น/การจัดกลุ่ม |

ตัวคั่นการจัดกลุ่มและทศนิยมเป็นไปตามภาษาปัจจุบัน (`333` แบบตะวันตก หรือ `223` แบบอินเดีย); `e` บังคับ `en` การจัดรูปแบบตัวเลขจะตัดทิ้งไม่ใช่ปัดเศษ ขีดจำกัด `d` / `f` เป็นตัวป้องกันการแก้ไข — ค่าโมเดลนอกช่วงจะแสดงโดยไม่แก้ไข

ตัวอย่าง:
- `@nugd7` → จำนวนเต็มไม่มีเครื่องหมายแบบจัดกลุ่ม สูงสุด 7 หลัก
- `@nd5f2` → ทศนิยมมีเครื่องหมาย 5 หลักจำนวนเต็ม + 2 หลักทศนิยม
- `@nugd7f2x` → ไม่มีเครื่องหมาย จัดกลุ่ม แสดงผลเติมทศนิยม 2 หลัก

`toModel` คืน `number` เมื่อการแปลงไม่สูญเสียข้อมูล มิฉะนั้นคืนสตริงมาตรฐาน ข้อความที่ไม่ถูกต้องจะผ่านไปตามเดิม

## ไวยากรณ์แพตเทิร์นจำนวนเต็ม

แพตเทิร์น: `@i[l{low}][u{upper}][z]`

แพตเทิร์นขนาดเบาสำหรับจำนวนเต็มธรรมดา — ไม่มีกฎเครื่องหมาย ไม่มีการจัดกลุ่ม ไม่มีทศนิยม ต้องมีขอบเขตอย่างน้อยหนึ่ง (`l` / `u`); `@i` เดี่ยว ๆ จะลดระดับลง

| โทเคน | คำอธิบาย |
|-------|-------------|
| `l{low}` | ค่าต่ำสุดที่อนุญาต อาจเป็นลบ ถ้าไม่ระบุ = `0` หรือ `-Infinity` เมื่อ `u` เป็นลบ |
| `u{upper}` | ค่าสูงสุดที่อนุญาต อาจเป็นลบ; ถ้าไม่ระบุ = ไม่มีขีดจำกัด |
| `z` | เติมศูนย์นำหน้าการแสดงผลให้กว้างเท่าจำนวนหลักของ `upper`; ถูกเพิกเฉยเมื่อ `min < 0` หรือ `max` ไม่มีขีดจำกัด |

หมายเหตุพฤติกรรม:
- อินพุตค่าลบถูกเปิดตามโดเมน: เมื่อ `min < 0` (เช่น `@il-5u59`) เครื่องหมายลบนำหน้าจะพิมพ์ได้
- `max` ที่เป็นลบอย่างเดียว (`@iu-10`) หมายถึงไม่มีขอบเขตล่าง: โดเมนคือ `(-∞, -10]`
- ขอบเขตเปรียบเทียบเป็นสตริง ค่าขนาดใดก็แม่นยำ; ค่าที่เกิน `Number.MAX_SAFE_INTEGER` จะอยู่ในโมเดลเป็นสตริง

ตัวอย่าง:
- `@iu23z` → อินพุตชั่วโมง 0-23 เติมศูนย์เป็น 2 หลัก
- `@il-100u-10` → โดเมนเป็นค่าลบทั้งหมด
- `@iu-10` → ค่าใดก็ได้ต่ำกว่า -10

## ไวยากรณ์แพตเทิร์นวันที่เวลา

แพตเทิร์น: `@d[/-ymd ][:hns]` อักขระหลัง `@d` กำหนดลำดับการแสดงผลและตัวคั่น

- `y` ปี, `m` เดือน, `d` วัน
- `h` ชั่วโมง, `n` นาที, `s` วินาที
- `/`, `-`, `:` เป็นตัวคั่น; ช่องว่างคั่นระหว่างวันที่กับเวลา

รูปแบบที่ใช้ได้รวมถึง `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns` และรูปแบบกะทัดรัดเช่น `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns` ขณะแก้ไข `.` ใช้แทน `/`, `-`, `:` และ `T` ใช้แทนช่องว่าง

กฎไวยากรณ์ (การฝ่าฝืนจะบันทึกข้อผิดพลาดและลดระดับลง):

- ส่วนวันที่ต้องติดกัน: `yd` ไม่ถูกต้อง
- ส่วนเวลาต้องติดกันและอยู่ในลำดับ `h < n < s`; `s` ต้องมี `n`
- ตัวคั่นต้องมีอย่างน้อยสองส่วนในกลุ่มของมัน
- `h` ที่มีส่วนวันที่ใด ๆ ต้องมี `d`
- นาที/วินาทีที่ไม่มีชั่วโมงห้ามมีส่วนวันที่เลย
- ตัวคั่นช่องว่างต้องมีทั้งกลุ่มวันที่และกลุ่มเวลา

### ตัวเลือกวันที่เวลาและค่าโมเดล

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` จะส่งสตริง `valueFormat` เต็มเสมอ; ส่วนที่ขาดจากแพตเทิร์นที่พิมพ์จะมาจาก `options.defaultValue` มิฉะนั้นเป็น `0` ดังนั้นแพตเทิร์นเฉพาะเวลาอย่าง `@d:hns` จะเขียน `0000/00/00T14:30:00` เว้นแต่คุณจะตั้ง `valueFormat` (เช่น `'h:n:s'`)

**ไม่มีการตรวจสอบช่วง**: `2024/13/40` ถูกยอมรับและส่งผ่านแบบเติมเต็ม นอกจากนี้ไม่มีการควบคุมทีละขั้นด้วยปุ่มลูกศรใน kit ใดเลย

## พฤติกรรมอื่น

- การคัดลอกก่อนอื่นจะสะสมค่าที่แสดงที่รอดำเนินการ (เมื่อ `emitChangeOnBlur` เปิดอยู่) จากนั้นเขียนค่า **โมเดล** (ไม่ใช่ข้อความที่แสดง) ลงคลิปบอร์ดและเรียก `preventDefault`
- การวางถูกบล็อกเว้นแต่คุณจะส่งพร็อพ `onDrop`
- เมื่อ blur การแสดงผลจะถูกคำนวณใหม่จากโมเดลและเขียนใหม่เมื่อต่างกัน
- ขณะมีการเรียบเรียง IME ข้อความจะผ่านไปโดยไม่มีการแก้ไขจาก kit; ค่าที่แก้ไขแล้วจะถูกยืนยันเมื่อสิ้นสุดการเรียบเรียง
- การลบตัวคั่นการจัดกลุ่มหรือตัวคั่นวันที่จะไม่มีผลและเลื่อน caret ผ่านไป; Backspace และ Delete จะลงคนละด้านของตัวคั่น
- ค่าคงที่ที่ส่งออก: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern` บวกกับคลาส kit และ parser ของตัวเลข/จำนวนเต็ม/วันที่เวลา

## เหตุการณ์ DOM แบบเนทีฟ

คำแนะนำเชิงปฏิบัติเช่นเดียวกับ [HxInput](/components/input): `onChange` / `onInput` มีให้ใช้แต่มักซ้ำซ้อน — การเปลี่ยนแปลงค่าจัดการโดย `$model` / `$field` `onFocus` / `onBlur` / `onKeyDown` เป็นสิ่งที่ใช้ประโยชน์ได้บ่อยที่สุด

## สถานะแข่งขันการส่งล่าช้า (ข้อจำกัดที่ทราบ)

เมื่อ `emitChangeOnBlur: false` และ `emitChangeDelay` เป็นค่าบวก (ค่าเริ่มต้น 150 ms) โมเดลจะถูกอัปเดตอย่างเงียบ ๆ ทุกครั้งที่กดแป้น ขณะที่เหตุการณ์ change จะยิงหลังจากความหน่วง หากค่าโมเดลถูกเปลี่ยนจาก **ภายนอก** ภายในช่วงเวลานั้น เหตุการณ์ที่หน่วงไว้อาจมีค่า `old` / `new` ที่ล้าสมัย

- การ **แสดงผล** ไม่ได้รับผลกระทบ: มันคำนวณจากค่าโมเดลขณะเรนเดอร์
- เฉพาะ payload ของเหตุการณ์ที่อาจล้าสมัย; ผู้บริโภคควรถือโมเดลเป็นแหล่งความจริง
- `emitChangeOnBlur: true` ไม่มีสถานะแข่งขันเช่นนี้ — เหตุการณ์จะยิงครั้งเดียวเมื่อ blur

## การกำหนดค่าส่วนกลาง

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` ถูกกำหนดค่าใหม่ทุกครั้งโดยไม่มีเงื่อนไข ดังนั้นการเรียก config ที่ไม่ระบุค่านี้จะรีเซ็ตเป็นค่าที่ส่งมา (ใช้ชื่อทั้งหมด)

## ชุดแพตเทิร์น

kit ที่มีมาให้: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit` ลงทะเบียนใน `HxFormatInputPatternKitsInner` คลาสฐานแบบ abstract ไม่ได้ส่งออกจาก barrel ของแพ็กเกจ ดังนั้นจึงยังไม่สามารถสร้าง kit กำหนดเองโดยการขยายมันได้; `HxFormatInputPatternKitsInner.register(builder)` รับ builder ที่คืน `[kit, remainingProps]` หรือ `false`

## เศษส่วนคงที่

## พร้อมการตรวจสอบความถูกต้อง

การตรวจสอบความถูกต้องทำงานเมื่อมีการเปลี่ยนแปลง พิมพ์ `0` หรือล้างฟิลด์

## แพตเทิร์นวันที่

แพตเทิร์นวันที่ใช้คำนำหน้า `@d` และควบคุมลำดับฟิลด์และตัวคั่น ขณะแก้ไข `.` ใช้แทน `/`, `-`, `:` และ `T` แทนช่องว่าง

ค่าโมเดลยังคงอยู่ใน `options.valueFormat` (ค่าเริ่มต้น `y/m/dTh:n:s`) โดยเป็นอิสระจากแพตเทิร์นการแสดงผล — ฟิลด์ `@d-mdy` ด้านบนยังอ่าน `2026/12/09` จากโมเดลและแสดงเป็น `12-09-2026`

## ชุดจำนวนเต็ม

แพตเทิร์นจำนวนเต็มใช้คำนำหน้า `@i` และตั้งใจให้เบากว่า kit ตัวเลข (`@n`) อย่างชัดเจน: ไม่มีการจัดกลุ่ม ไม่มีทศนิยม ไม่มีโทเคนเครื่องหมาย — มีเพียงขอบเขตล่าง/บนแบบเลือกได้และการเติมศูนย์ ต้องมีขอบเขตอย่างน้อยหนึ่ง (`l` หรือ `u`); `@i` เดี่ยว ๆ จะลดระดับลง ขอบเขตเปรียบเทียบเป็นสตริง ค่าที่เกิน `Number.MAX_SAFE_INTEGER` จึงยังคงแม่นยำ

| แพตเทิร์น | ความหมาย |
|---------|---------|
| `@iu23z` | 0–23 แสดงด้วยศูนย์นำหน้า (`09`) |
| `@il-100u-10` | โดเมนเป็นค่าลบทั้งหมด เครื่องหมายลบพิมพ์ได้ |
| `@iu-10` | ไม่มีขอบเขตล่าง สูงสุด -10 |

เปรียบเทียบกับ kit ตัวเลขด้านล่าง: `@nugd7` จัดกลุ่มหลักและไม่มีเครื่องหมาย; `@nd5f2` ยอมให้มีเครื่องหมายและทศนิยมสองหลัก

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({total: 98.5, price: 123.456});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 1234567, price: 123.45, total: 98.5});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
	</div>
);
```


#### Demo: date-patterns

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	ymd: '2026/12/09',
	mdy: '2026/12/09',
	datetime: '2026/12/09T10:30:45'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="@d/ymd"/>
		<HxFormatInput $model={model} $field="ymd" pattern="@d/ymd"/>
		<HxLabel text="@d-mdy"/>
		<HxFormatInput $model={model} $field="mdy" pattern="@d-mdy"/>
		<HxLabel text="@d/ymd :hns"/>
		<HxFormatInput $model={model} $field="datetime" pattern="@d/ymd :hns"/>
	</HxFlex>
);
```


#### Demo: integer-kit

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxFormatInput, HxLabel} from '@hxbl/components';

const model = ERO.reactive({hour: 9, offset: -20, amount: 1234567, price: 123.45});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 300}}>
		<HxLabel text="@iu23z — integer, 0-23, zero padded"/>
		<HxFormatInput $model={model} $field="hour" pattern="@iu23z"/>
		<HxLabel text="@il-100u-10 — integer, negative domain"/>
		<HxFormatInput $model={model} $field="offset" pattern="@il-100u-10"/>
		<HxLabel text="@nugd7 — number, grouped digits"/>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxLabel text="@nd5f2 — number, sign + decimals"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 10});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckFormatInput
			$model={model}
			$field="amount"
			pattern="@nugd7"
			$check={{handle: (_event, m) => ((m as {amount?: number}).amount ?? 0) > 0 ? void 0 : 'Amount must be greater than zero'}}
		/>
	</div>
);
```
