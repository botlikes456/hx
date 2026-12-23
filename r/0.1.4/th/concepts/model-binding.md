# การผูกโมเดล

โมเดลมาจาก [`@hxbl/data`](/data/overview); คอมโพเนนต์ผูกกับมันผ่านพร็อพสองตัวคือ `$model` และ `$field` หน้านี้ครอบคลุมว่าโมเดลคืออะไรและกฎการผูกที่คอมโพเนนต์ทั้งหมดใช้ร่วมกัน

## โมเดลรีแอกทีฟคืออะไร

`reactive()` ห่ออ็อบเจกต์ธรรมดาใน `Proxy` การอ่านและเขียนถูกดักจับ อ็อบเจกต์ที่ซ้อนกันถูกห่อเมื่อเข้าถึง และทุกการเปลี่ยนแปลงส่งเหตุการณ์ที่ถือค่าเก่า ค่าใหม่ และพาธจากราก:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

อ็อบเจกต์รากต้องเป็นอ็อบเจกต์; อาร์เรย์รองรับเป็นพร็อพเพอร์ตี้ที่ซ้อนกัน ไม่ใช่ราก พาธอ้างถึงต้นไม้ด้วยเครื่องหมายจุด (`user.name`, `items.[0].name`) และขับเคลื่อนทั้งการเข้าถึงค่า (`ERO.getValue` / `ERO.setValue`) และการสมัครรับ (`ERO.on`) ดู [ภาพรวม `@hxbl/data`](/data/overview) สำหรับ API เลเยอร์ข้อมูลทั้งหมด

## คอมโพเนนต์ใช้ข้อมูลรีแอกทีฟอย่างไร

### รูปแบบ `$model` / `$field`

คอมโพเนนต์ที่รองรับแบบฟอร์มทุกตัวรับ:

- `$model` — อ็อบเจกต์รีแอกทีฟ (`HxObject<T>`)
- `$field` — พาธเข้าไปในอ็อบเจกต์นั้น (`ModelPath<T> | HxDataPath`)

คอมโพเนนต์อ่านด้วย `ERO.getValue(model, field)` และเขียนด้วย `ERO.setValue(model, field, value)` หรือด้วย `ERO.setValueSilent()` เมื่อการเขียนไม่ควรส่งเหตุการณ์ change (เช่น การ debounce อินพุต)

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### การส่งต่อโมเดลอัตโนมัติ

`$model` ถูกส่งต่อไปยังลูกหลานผ่าน `DOMUtils.interposeToChildren()` ประกาศครั้งเดียวบนคอนเทนเนอร์ แล้วลูกของมันสามารถผูกด้วย `$field` อย่างเดียว:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

หากไม่มีบรรพบุรุษที่ให้ `$model` ลูกที่ผูกจะได้รับ `undefined` และโยนข้อผิดพลาดเมื่ออ่านฟิลด์ นี่ตั้งใจ: คอนโทรลที่มี `$field` แต่ไม่มีโมเดลไม่มีค่าให้แสดงหรือเขียน ดังนั้นการตั้งค่าผิดจะปรากฏทันทีแทนการเรนเดอร์อินพุตว่าง `$field` ที่แปลงเป็น `null` ต่างกัน — คอนเทนเนอร์จะสร้าง `{}` ในช่องนั้นและลูกยังคงผูกอยู่

### รูปแบบพาธฟิลด์

`$field` ใช้สัญลักษณ์เดียวกับ `@hxbl/data` โดยแก้เทียบกับ `$model` ของคอมโพเนนต์:

| รูปแบบ | ตัวอย่าง | ความหมาย |
|------|---------|---------|
| พาธแบบจุด | `user.name` | สัมพันธ์กับ `$model` |
| จุดสัมพัทธ์ | `./name`, `../name` | ลงไปจาก / ขึ้นไปจาก `$model` |
| สัมบูรณ์ | `/user.name` | จากรากรีแอกทีฟ; ส่วนยังใช้ `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

ทั้งสามผูกฟิลด์เดียวกัน ไวลด์การ์ด (`*`) เป็นแพตเทิร์นเหตุการณ์เท่านั้น ไม่ได้ยอมรับใน `$field`

### พร็อพสถานะรีแอกทีฟ

`$visible`, `$disabled` และ `$readonly` รับสามรูปแบบ:

- `boolean` — ค่าคงที่
- `(model) => boolean` — ประเมินตอนเมานต์และเมื่อ identity เปลี่ยน; ไม่ถูกประเมินใหม่เมื่อโมเดลเปลี่ยน จึงเหมาะกับค่าที่คงที่ตลอดอายุการเรนเดอร์ของพาเรนต์
- `{on, handle, default}` — ตัวเฝ้าดู `on` เป็นพาธโมเดลหรืออาร์เรย์ของพาธ, `handle(event, model, context)` ทำงานเมื่อพาธใดพาธหนึ่งนั้นเปลี่ยน, และ `default` ให้ค่าเริ่มต้น `$visible` มีค่าเริ่มต้น `true`; `$disabled` และ `$readonly` มีค่าเริ่มต้น `false`

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

ค่าเริ่มต้นมาจาก `default`; `handle` ไม่ถูกเรียกเพื่อคำนวณค่านั้น ตัวจัดการตัวเฝ้าดูต้องถือโมเดลเป็นแบบอ่านอย่างเดียว

### การสมัครรับแบบละเอียด

คอมโพเนนต์สมัครรับพาธที่ตนใช้จริงผ่าน `ERO.on` `useDataMonitor` แปลงพร็อพสถานะข้างต้นเป็นการสมัครรับบนพาธที่ประกาศ และเรียก `forceUpdate()` เฉพาะเมื่อ `visible` / `disabled` / `readonly` เปลี่ยนจริง หรือเมื่อตัวจัดการ `$change` ขอให้วาดใหม่ การผูกค่าสมัครรับพาธ `$field` โดยตรง — ตัวอย่างเช่น `HxLabel` ลงทะเบียนตัวรับฟังบนพาธที่ผูก ดังนั้นการเขียนโมเดลจากภายนอกจะรีเฟรชข้อความ

การเปลี่ยนแปลงจึงปลุกคอมโพเนนต์ที่ผูกกับพาธนั้น ไม่ใช่ต้นไม้ React ทั้งต้น นี่คือเหตุผลที่โมเดลขนาดใหญ่สามารถใช้ร่วมกันโดยคอมโพเนนต์จำนวนมากโดยไม่ทำให้ทุกการกดแป้นกลายเป็นการเรนเดอร์ทั้งต้นไม้ ค่าใช้จ่ายคือโมเดลไม่ใช่สถานะ React: React จะไม่สังเกตการแก้ไขโดยตรงเว้นแต่คอมโพเนนต์จะสมัครรับมัน
