# แนวคิดหลัก

## อ็อบเจกต์รีแอกทีฟ

**อ็อบเจกต์รีแอกทีฟ** คืออ็อบเจกต์ JavaScript ที่ถูกห่อใน `Proxy` การอ่าน/เขียนพร็อพเพอร์ตี้ใดก็ถูกดักจับและติดตาม ทำให้ตรวจหาการเปลี่ยนแปลงได้อัตโนมัติ

```ts
import { reactive } from '@hxbl/data';

const root = reactive({
  profile: {
    name: 'Alice',
    age: 30
  },
  tags: ['admin', 'editor']
});
```

### รากเทียบกับที่ซ้อนกัน

- **ReactiveRoot** — อ็อบเจกต์ระดับบนสุดที่สร้างโดย `reactive()` มี API เต็มรูปแบบ: การส่งเหตุการณ์และตัวรับฟังการเปลี่ยนแปลง
- **ReactiveObject** — อ็อบเจกต์หรืออาร์เรย์ที่ซ้อนกันใดก็ได้ มอบหมายการทำงานให้รากของมัน

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### ตัวตนของ Proxy

อ็อบเจกต์รากเป็นข้อมูลอ้างอิงที่เสถียร แต่ **การอ่านอ็อบเจกต์หรืออาร์เรย์ที่ซ้อนกันทุกครั้งจะคืน proxy wrapper ใหม่**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

ค่าอ็อบเจกต์และอาร์เรย์จึงไม่เท่ากันเชิงอ้างอิงข้ามการอ่าน; มีเพียงค่าพื้นฐานที่เท่ากันด้วย `===` อย่าพึ่งพาตัวตนเชิงอ้างอิงสำหรับอ็อบเจกต์หรืออาร์เรย์ที่ซ้อนกัน — ไม่มีการเปรียบเทียบ `===` ไม่ใช้เป็นคีย์ `WeakMap` และไม่เก็บ proxy ที่ซ้อนกันแล้วคาดว่าการอ่านภายหลังจะคืน wrapper เดิม ตัวตนของค่าที่ซ้อนกันคือ **สตริงพาธ** (`user.address.city`, `items.[0]`) ไม่ใช่ข้อมูลอ้างอิงอ็อบเจกต์

เพื่อตัดสินว่าค่าสองค่าที่ซ้อนกันเป็น **อ็อบเจกต์** เดียวกันหรือไม่ ให้แกะทั้งสองแล้วเปรียบเทียบ — ข้อมูลอ้างอิงของ target ดิบ **เสถียร**:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

`pathOf` ตอบคำถาม "อ็อบเจกต์เดียวกัน" ได้เช่นกัน **โดยทั้งสองค่ามาจากรากเดียวกัน** — ภายในรากเดียว พาธหนึ่งแมปกับค่าเดียวพอดี ข้ามราก พาธที่เหมือนกันไม่มีความหมาย — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` เป็น `true` สำหรับอ็อบเจกต์ต่างกันคนละตัวอย่างสิ้นเชิง เพื่อเปรียบเทียบข้ามราก ให้เปรียบเทียบรากด้วย (รากเองเป็นข้อมูลอ้างอิงที่เสถียร):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

ข้อมูลอ้างอิงดิบที่เสถียรยังเป็นเหตุผลเดียวกับเวลาที่ต้องใช้ `revoke` (หัวข้อถัดไป): ใช้เมื่อต้องการอ็อบเจกต์ที่เท่ากันเชิงอ้างอิง — คีย์ `WeakMap`, แคช memoization, การกำจัดรายการซ้ำ หรือส่งข้อมูลให้โค้ดที่ไม่ใช่รีแอกทีฟ ข้อแลกเปลี่ยน: อ็อบเจกต์ที่แกะแล้วถูกตัดขาดจากระบบเหตุการณ์ ดังนั้นการเขียนไปยังมันจะไม่ส่งเหตุการณ์ — ใช้ revoke เพื่อเปรียบเทียบและออกจากโลกของรีแอกทีฟ ไม่ใช่สำหรับแก้ไขข้อมูลที่ยังต้องถูกติดตาม

### การเพิกถอน

แกะอ็อบเจกต์รีแอกทีฟกลับเป็น JavaScript ธรรมดา:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## เหตุการณ์การเปลี่ยนแปลง

การแก้ไขทุกครั้งที่เปลี่ยนค่าที่เก็บไว้จริงจะส่ง `ValueChangedEvent` พร้อมบริบทเต็ม การเขียนค่าเดิม การลบคีย์ที่ไม่มี และการตั้ง `length` ของอาร์เรย์เป็นค่าปัจจุบันจะเงียบ:

```ts
interface ValueChangedEvent {
  root: ReactiveRoot;         // the root reactive object
  parent: ReactiveObject;     // direct parent of the changed property
  oldValue: any;              // value before change (arrays: shallow copy taken at change time)
  newValue: any;              // value after change (arrays: live reference to the current array)
  pathToRoot: PathToRoot;     // absolute path from root (e.g. "user.address.city")
  pathToParent: PathToParent; // path from parent (e.g. "city" or "[0]")
}
```

### กฎการจับคู่พาธ

รูปแบบการรับฟังสี่แบบ:

| แพตเทิร์น | ตรงกับ |
|---------|---------|
| `*` | ทุกอย่างในต้นไม้รีแอกทีฟทั้งหมด |
| `path.*` | ลูกหลานใด ๆ ของ `path` (แต่ไม่ใช่การแทนที่ `path` เอง) |
| `a.*.b` | `b` บนส่วนใดส่วนหนึ่งของ `a` |
| `path` | ตรงกันทุกตัวอักษรเท่านั้น |

ส่วน `*` ตรงกับหนึ่งส่วนพอดี (รวมถึงดัชนีอาร์เรย์) เมื่อตามด้วยส่วนอื่น และตรงกับ subtree ทั้งหมดเมื่อเป็นส่วนสุดท้าย ไม่มีแพตเทิร์น `**` แบบเรียกซ้ำ

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

`*` ตรงกลางของ `items.*.name` ตรงกับอิลิเมนต์อาร์เรย์ใดก็ได้ จึงทำงานกับ `items.[0].name`, `items.[1].name` และอื่น ๆ โปรดทราบว่า `items.*` (ต่อท้าย) หมายถึง subtree ทั้งหมด ขณะที่ `items.*.name` หมายถึงหนึ่งส่วนบวก `name`

`.` และ `*` เป็นอักขระสงวน: ชื่อพร็อพเพอร์ตี้ที่มี `.` จะถูกแยกเป็นหลายส่วนพาธ และพร็อพเพอร์ตี้ชื่อ `*` ถือเป็นไวลด์การ์ด ดังนั้นทั้งสองจึงอ้างอิงเป็นพร็อพเพอร์ตี้ตามตัวอักษรผ่านสัญลักษณ์พาธไม่ได้

พร็อพเพอร์ตี้ที่ชื่อ `*` ตามตัวอักษรยังส่งเหตุการณ์: การเปลี่ยนแปลงของมันถูกส่งหนึ่งครั้งไปยังตัวรับฟังไวลด์การ์ด (การส่งเหตุการณ์กำจัดเส้นทางแบบส่วนตรงและแบบไวลด์การ์ดซ้ำ)

### การเปลี่ยนแปลงของอาร์เรย์

การแก้ไขอาร์เรย์ (`push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill`, `copyWithin`) ถูกตรวจหาอัตโนมัติ:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

เมธอดแก้ไขอาร์เรย์ส่งเหตุการณ์ระดับอาร์เรย์หนึ่งครั้งโดยมี `pathToRoot` เป็น `items` `oldValue` เป็นสำเนาตื้นที่จับตอนเปลี่ยนแปลง — วิธีเดียวที่จะบันทึกว่าอาร์เรย์เป็นอย่างไรก่อนแก้ไขในที่ — ขณะที่ `newValue` เป็น **ข้อมูลอ้างอิงสดของอาร์เรย์ปัจจุบัน**: มันคือค่าที่คุณจะอ่านตอนนี้ ดังนั้นการแก้ไขภายหลังจะสะท้อนในนั้น ให้ถ่ายสำเนา `event.newValue` เอง (เช่น `slice()`) เมื่อต้องเก็บสถานะย้อนหลัง เหตุการณ์ `length` ที่ซ้ำซ้อนถูกระงับ ไวลด์การ์ดต่อท้ายเช่น `items.*` ต้องมีส่วนลูก ดังนั้นจึง **ไม่** ได้รับเหตุการณ์ระดับอาร์เรย์เหล่านี้ — ให้รับฟังที่ `items` แทน การกำหนดดัชนีโดยตรงส่งที่ `items.[index]` การตั้ง `items.length = n` ส่งเหตุการณ์ระดับอาร์เรย์หนึ่งครั้งด้วยสัญญา `oldValue` สำเนา / `newValue` ข้อมูลอ้างอิงสดแบบเดียวกัน

## ValueChangedEvent โดยละเอียด

```ts
const root = reactive({ user: { address: { city: 'NYC' } } });

ERO.on(root, 'user.address.city', (event) => {
  event.root           // === root
  event.parent         // === root.user.address
  event.oldValue       // 'NYC'
  event.newValue       // 'Boston'
  event.pathToRoot     // 'user.address.city'
  event.pathToParent   // 'city'
});

root.user.address.city = 'Boston';
```

## โหมดความเงียบ

ควบคุมว่าจะส่งเหตุการณ์ change หรือไม่:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| โหมด | พฤติกรรม |
|------|----------|
| `loud` | เหตุการณ์ทั้งหมดส่งตามปกติ; ส่งอย่างชัดเจนเพราะ `setValueSilent` มีค่าเริ่มต้น `mute-all` |
| `mute-all` | ไม่มีเหตุการณ์ส่งตลอดการดำเนินการ |
| `mute-leaf` | เฉพาะการเขียนสุดท้ายที่เงียบ; การสร้างพาธกลางทางยังส่งเหตุการณ์ |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
