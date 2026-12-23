# WithCheck

## การใช้งานพื้นฐาน

HOC การตรวจสอบความถูกต้องและคอมโพเนนต์ข้อความแบบเดี่ยว ตรวจสอบข้อมูลโมเดลผ่านฟังก์ชัน `handle` ที่กำหนดเองซึ่งทริกเกอร์โดยการเฝ้าดูฟิลด์แบบรีแอกทีฟ

---

## HxWithCheck (HOC)

ห่อคอมโพเนนต์รีแอกทีฟใดก็ได้ด้วยการตรวจสอบความถูกต้อง ภายในสมัครรับการเปลี่ยนแปลงฟิลด์ผ่าน `ERO.on()`, เรียกฟังก์ชัน `handle` เมื่อฟิลด์ที่เฝ้าดูเปลี่ยน และแสดงผลเป็นข้อความข้อผิดพลาด/คำเตือนใต้คอมโพเนนต์ที่ถูกห่อ

มีจุดเข้าสองจุด:

- `HxWithCheckWithSupplyOn(C, options)` จัดหาพาธเฝ้าดูตอนสร้างผ่าน `options.$supplyOn` ที่จำเป็น
- `HxWithCheck(C)` จัดหา `$supplyOn` ต่ออินสแตนซ์ผ่านพร็อพ

เมื่อมีทั้งสอง `options.$supplyOn` ตอนสร้างมีลำดับความสำคัญสูงกว่าพร็อพอินสแตนซ์

```tsx
import { HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn supplies the monitor path for rules that omit `on`
const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
  $supplyOn: props => props.$field
});

<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      const v = model.email;
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+$/.test(v)) return 'Invalid email format';
      return undefined;  // pass
    },
  }}
/>
```

ด้วย `HxWithCheck(C)` ให้ส่ง `$supplyOn` บนแต่ละอินสแตนซ์แทน:

```tsx
import { HxWithCheck } from '@hxbl/components';

const ValidatedInput = HxWithCheck(HxInput);

<ValidatedInput
  $model={form}
  $field="email"
  $supplyOn={props => props.$field}
  $check={{ handle: validateEmail }}
/>
```

### พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ |
| `$check` | `DynamicCheck` | — | การตรวจสอบ (กฎเดียว) ดู DynamicCheck ด้านล่าง |
| `$supplyOn` | `(props: P) => string \| string[]` | — | คืนพาธฟิลด์ที่จะเฝ้าดู; ใช้เป็น `on` สำหรับ check ที่ไม่ได้ระบุ `on` ของตัวเอง มีบน `HxWithCheck`; ตัวเลือกตอนสร้างมีลำดับความสำคัญสูงกว่า |
| `alwaysKeepMessageDOM` | `boolean` | `false` | เรนเดอร์อิลิเมนต์ DOM ของข้อความเสมอเพื่อป้องกันการเลื่อนเลย์เอาต์ |
| `$domCheckBox` | HTML attributes | — | แอตทริบิวต์เพิ่มเติมบน `<div>` wrapper |
| `$domCheckMsg` | HTML attributes | — | แอตทริบิวต์เพิ่มเติมบน `<span>` ข้อความ |

พร็อพทุกตัวของคอมโพเนนต์ที่ถูกห่อก็รับเช่นกันและส่งต่อให้มัน HOC แปลง `$visible`, `$disabled` และ `$readonly` เอง — รูปแบบบูลีน / ฟังก์ชัน / ตัวเฝ้าดูเดียวกับคอมโพเนนต์อื่น (รูปแบบฟังก์ชันประเมินตอนเมานต์ / เรนเดอร์พาเรนต์ใหม่และไม่ตามการเปลี่ยนแปลงโมเดล; ใช้รูปแบบตัวเฝ้าดูสำหรับการเปลี่ยนแปลงจากโมเดล) — และส่งบูลีนที่แปลงแล้วลงไป ดังนั้นคอมโพเนนต์ที่ถูกห่อและ `<div>` wrapper จึงเห็นสถานะตรงกันเสมอ พร็อพเลย์เอาต์ (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`) ถูกใช้โดย wrapper แทนคอมโพเนนต์ที่ถูกห่อ และ `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly` ที่แปลงแล้วจะถูกเขียนบน `<div data-hx-with-check-box="">` ของ wrapper เลย์เอาต์พร้อมกัน ดังนั้น wrapper จึงจัดสไตล์จากภายนอกได้ wrapper ยังมี `data-hx-with-check=""` ด้วย แต่เฉพาะเมื่อประกาศกฎ `$check`

### DynamicCheck

```ts
interface DynamicCheck<T extends object> {
  on?: string | string[];          // field path(s) to monitor; $supplyOn applies when omitted
  handle: MonitorCheckFunc<T>;     // validation function
  scopes?: string | string[];      // scopes of the manual dispatches that run this rule
}

type MonitorCheckFunc<T> = (
  event: ValueChangedEvent,        // the change event that triggered validation, or the manual one
  model: HxObject<T>,              // the reactive model
  context: HxContext               // component context
) => HxCheckResult;

type HxCheckResult =
  | undefined                      // pass — no error
  | string                         // error message (shown in red)
  | { level: 'warn' | 'error'; message: ReactNode };  // message with level
```

`$check` รับกฎเดียว รันหลาย check ในฟิลด์เดียวกันภายใน `handle` หนึ่งตัวแล้วคืนความล้มเหลวแรก; เมื่อ check ขึ้นกับฟิลด์อื่น ให้ระบุทั้งหมดใน `on`

- **`on`**: พาธฟิลด์ของโมเดลที่จะเฝ้าดู เมื่อไม่ระบุ HOC ใช้ `$supplyOn` — ตัวเลือกตอนสร้างบน `HxWithCheckWithSupplyOn` หรือพร็อพ `$supplyOn` บน `HxWithCheck` (โดยทั่วไปคือ `$field` ของคอมโพเนนต์ที่ถูกห่อ) หากไม่มีทั้งสอง กฎจะไม่รันเมื่อค่าเปลี่ยน: บันทึกคำเตือน และกฎจะรันเฉพาะเมื่อถูก [ส่งด้วยตนเอง](#manual-check) มีเพียงคอมโพเนนต์สำเร็จรูป (สร้างด้วย `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) ที่จัดหา `$field` โดยอัตโนมัติ
- **`handle`**: ถูกเรียกเมื่อฟิลด์ที่เฝ้าดูเปลี่ยน และเมื่อกฎถูกส่งด้วยตนเอง คืน `undefined` เพื่อผ่าน, `string` สำหรับข้อความข้อผิดพลาด หรือ `{ level, message }` สำหรับข้อความระดับ warn/error (warn=เหลือง, error=แดง)
- **`scopes`**: จำกัดกฎให้ใช้เฉพาะการส่งด้วยตนเองที่ระบุหนึ่งใน scope เหล่านี้; การเปลี่ยนค่าไม่สนใจ ดู [Manual check](#manual-check)

### รูปแบบทั่วไป

```tsx
// Single-field validation (omitting `on` — only works when $supplyOn is provided)
<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      if (!model.email) return 'Required';
      return undefined;
    },
  }}
/>

// Multi-field validation (explicit `on`)
<ValidatedInput
  $model={form}
  $field="confirmPassword"
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
/>

// Several checks on one field: one handle returns the first failure
<ValidatedInput
  $model={form}
  $field="username"
  $check={{
    handle: (event, model) => {
      if (!model.username) return 'Username is required';
      if (model.username.length < 3) return 'At least 3 characters';
      return undefined;
    },
  }}
/>

// Warning-level message (yellow, non-blocking)
$check={{
  handle: (event, model) => {
    if (model.stock < 10) return { level: 'warn', message: 'Low stock' };
    return undefined;
  },
}}
```

### alwaysKeepMessageDOM

เมื่อเป็น `true` อิลิเมนต์ DOM ของข้อความจะมีอยู่เสมอ (ข้อความว่างเมื่อไม่มีข้อผิดพลาด) สิ่งนี้ป้องกันการเลื่อนเลย์เอาต์เมื่อข้อความตรวจสอบปรากฏ/หายไป

มีผลเฉพาะเมื่อประกาศกฎ `$check`: หากไม่มี `handle` ที่ไม่เป็น null แฟล็กไม่มีผล และไม่มี DOM ข้อความถูกเรนเดอร์เลย

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### การตรวจด้วยตนเอง

คอมโพเนนต์ที่ตรวจสอบทุกตัวลงทะเบียนกฎกับ provider ดังนั้นการเรียกครั้งเดียวจะรันทั้งหมด เช่น ตอนส่งฟอร์ม `useHxContext().checks.check(callback, options?)` รันกฎที่ลงทะเบียนและอัปเดตข้อความของมัน callback รับอ็อบเจกต์เดียวและถูกเรียกแบบอะซิงโครนัส: เมื่อกฎคืนข้อความมันจะเรียก `callback({ hasError: true, errors })` หลังกฎทั้งหมดรันและข้อความถูกเรนเดอร์; เมื่อไม่มีกฎคืนข้อความ จะเรียก `callback({ hasError: false })` เมื่อกฎรันเสร็จ `options` รับ `scopes` (รูปแบบเดียวกับ `$check.scopes`) บวกกับ `autofocus` และ `ignoreWarn` ซึ่งค่าเริ่มต้นมาจาก `configHxWithCheckContext`

- `hasError` เป็น `true` เมื่อมีกฎอย่างน้อยหนึ่งคืนข้อความ ระดับ `warn` นับด้วย
- `errors` แสดงผลลัพธ์ตามลำดับที่กฎรัน แต่ละรายการ `{ error, context, el }`: `HxCheckResultWithLevel`, คอนเท็กซ์ของคอมโพเนนต์ที่ยกมัน, และอิลิเมนต์ข้อความของมัน
- `el` ช่วยเฉพาะการเลื่อนไปหรือโฟกัสข้อความ มันเป็นอิลิเมนต์ข้อความเมื่ออิลิเมนต์นั้นถูกเรนเดอร์ และไม่มีเมื่อกฎไม่เรนเดอร์ข้อความ
- `scopes` เลือกกฎที่จะรัน กฎที่มี `scopes` รันเฉพาะการส่งที่ระบุหนึ่งในนั้น กฎที่มี `HxAnyCheckScope` ใน `scopes` หรือไม่มี `scopes` รันทุกการส่ง การส่งที่ไม่มี `scopes` หรือมี `HxAnyCheckScope` ในอาร์เรย์ รันทุกกฎ

แต่ละกฎมีงบการเรียกรัน `invokeTimeout` (ค่าเริ่มต้น 100 ms, ต่ำสุด 100) กฎที่ throw แบบซิงโครนัสหรือไม่รายงานกลับภายในงบจะทำให้การส่งล้มเหลวแบบปิด: callback ได้ `{ hasError: true, errors: [] }` `errors` ว่างเปล่าโดยตั้งใจแทนรายการบางส่วน ดังนั้นถือ `hasError: true` ที่ไม่มี errors ว่า "ไม่สามารถประเมินกฎได้"

```tsx
const context = useHxContext();

// run every rule, save when none of them returned a message
const onSave = () => {
  context.checks.check(({ hasError }) => {
    if (!hasError) save();
  });
};

// run the rules of the "save" scope, and every rule that runs on every dispatch
context.checks.check(onChecked, { scopes: 'save' });
```

```tsx
// a rule that only the "save" dispatch runs
$check={{ scopes: ['save'], handle: (event, model) => model.agreed ? undefined : 'Confirm the terms' }}
```

กฎได้รับเหตุการณ์ change ที่ `pathToParent` เป็น `HxManualCheckField` เพราะไม่มีค่าเปลี่ยน

---

## HxCheckMessage

ข้อความตรวจสอบแบบเดี่ยว — มีประโยชน์เมื่อข้อความควรปรากฏแยกจากอินพุต หรือสำหรับการตรวจข้ามฟิลด์ที่ไม่ผูกกับอินพุตเดียว

```tsx
<HxCheckMessage
  $model={form}
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
  $checkProps={{}}
  $supplyOn={() => ['password', 'confirmPassword']}
/>
```

### พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ |
| `$check` | `DynamicCheck` | — | การตรวจสอบ (กฎเดียว) |
| `$checkProps` | `P` | — | พร็อพที่ส่งต่อให้ `$supplyOn` |
| `$supplyOn` | `(props: P) => string \| string[]` | — | คืนพาธฟิลด์ที่จะเฝ้าดู; ใช้เป็น `on` สำหรับ check ที่ไม่ได้ระบุ `on` ของตัวเอง |
| `alwaysKeepMessageDOM` | `boolean` | `false` | เรนเดอร์ DOM ข้อความเสมอ |

ขณะแสดงข้อความ อิลิเมนต์ถือ `data-hx-checked="warn"` หรือ `data-hx-checked="error"`

---

## คอมโพเนนต์ที่ตรวจสอบสำเร็จรูป

แต่ละตัวสร้างผ่าน `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (ตัวแปร textarea และ upload เป็น wrapper ที่เขียนด้วยมือ) รับพร็อพของคอมโพเนนต์ฐานทั้งหมดบวกกับ `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`:

| คอมโพเนนต์ | ฐาน |
|-----------|------|
| `HxWithCheckInput` | `HxInput` |
| `HxWithCheckFormatInput` | `HxFormatInput` |
| `HxWithCheckTextarea` | `HxTextarea` |
| `HxWithCheckSelect` | `HxSelect` |
| `HxWithCheckCheckbox` | `HxCheckbox` |
| `HxWithCheckRadio` | `HxRadio` |
| `HxWithCheckMCheckbox` | `HxMCheckbox` |
| `HxWithCheckMRadio` | `HxMRadio` |
| `HxWithCheckMSelect` | `HxMSelect` |
| `HxWithCheckDateTimePicker` | `HxDateTimePicker` |
| `HxWithCheckTable` | `HxTable` |
| `HxWithCheckUpload` | `HxUpload` |

---

## การสร้างคอมโพเนนต์ที่ตรวจสอบกำหนดเอง

```tsx
import { HxWithCheck, HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn (takes precedence over the instance prop)
const ValidatedCustom = HxWithCheckWithSupplyOn(MyComponent, {
  $supplyOn: (props) => props.$field,  // monitors the component's own $field by default
});

// Per-instance $supplyOn through props
const ValidatedCustomPerInstance = HxWithCheck(MyComponent);
<ValidatedCustomPerInstance $supplyOn={(props) => props.$field} />
```

เมื่อมีการให้ `$supplyOn` — ไม่ว่าจะเป็นตัวเลือกตอนสร้างบน `HxWithCheckWithSupplyOn` หรือพร็อพอินสแตนซ์บน `HxWithCheck` — `DynamicCheck` ใดที่ ละ `on` จะใช้มันเป็นพาธเฝ้าดู หากให้ทั้งสอง ตัวเลือกตอนสร้างชนะ นี่คือวิธีที่ `HxWithCheckInput` ทำงาน — `on` ถูกอนุมานจาก `$field`

## การกำหนดค่าส่วนกลาง

```ts
import { configHxWithCheck, configHxWithCheckContext } from '@hxbl/components';
configHxWithCheck({ alwaysKeepMessageDOM: false });
// defaults used by the manual dispatch
configHxWithCheckContext({ autoFocusFirst: true, ignoreWarn: false, invokeTimeout: 100 });
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithCheckWithSupplyOn} from '@hxbl/components';

const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
	$supplyOn: props => props.$field
});
const model = ERO.reactive({email: ''});

export default () => (
	<div style={{width: 240}}>
		<ValidatedInput
			$model={model}
			$field="email"
			placeholder="you@example.com"
			$check={{
				handle: (_event, m) => (m as {email?: string}).email ? void 0 : 'Email is required'
			}}
		/>
	</div>
);
```
