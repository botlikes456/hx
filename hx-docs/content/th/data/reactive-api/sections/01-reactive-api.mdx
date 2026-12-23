# เอกสารอ้างอิง Reactive API

## `reactive(target, options?)`

สร้างอ็อบเจกต์รากรีแอกทีฟ คืน proxy ที่ส่งเหตุการณ์ change เมื่อมีการแก้ไขที่ซ้อนกันใด ๆ

```ts
function reactive<T extends object>(
  target: T,
  options?: ReactiveOptions
): ReactiveRoot & T
```

```ts
const state = reactive({ count: 0, items: ['a', 'b'] });
// state is both ReactiveRoot AND { count, items }
```

รากต้องเป็นอ็อบเจกต์ การส่งอาร์เรย์จะโยน `Error('Root cannot be an array.')`; อาร์เรย์รองรับเป็นพร็อพเพอร์ตี้ที่ซ้อนกัน (`reactive({ items: [] })`)

### ตัวเลือก

`ReactiveOptions` ปัจจุบันว่างเปล่าและสงวนไว้สำหรับการขยายในอนาคต หากต้องการรับฟังการเปลี่ยนแปลง ให้ใช้ `ERO.on(state, '*', listener)`; ไม่มีตัวเลือก callback `onChanged`

---

## `ERO` — ExposedReactiveObject

`ERO` เป็นคลาสสแตติกแบบ singleton ที่ให้ API สาธารณะ เมธอดทั้งหมดเป็น static

```
import { ERO } from '@hxbl/data';
```

---

## สัญลักษณ์พาธ

พาธค่าและแพตเทิร์นเหตุการณ์ใช้รูปแบบจุด/วงเล็บเดียวกัน:

| สัญลักษณ์ | ตัวอย่าง | ใช้โดย | ความหมาย |
|----------|---------|---------|---------|
| พาธแบบจุด | `user.address.city` | ทั้งหมด | การเข้าถึงพร็อพเพอร์ตี้ที่ซ้อนกัน |
| ดัชนีอาร์เรย์ | `items.[0].name` | ทั้งหมด | อิลิเมนต์อาร์เรย์หนึ่งรายการ; ต่อกันสำหรับอาร์เรย์ซ้อน |
| พาธสัมพัทธ์ | `address.city` | `pathOf`, `getValue`, `setValue`, `setValueSilent` | สัมพันธ์กับอ็อบเจกต์ที่ให้มา |
| จุดสัมพัทธ์ | `./city`, `../name`, `../../age` | เดียวกัน | `./` ลงไปจากอ็อบเจกต์, `../` ขึ้นไปพาเรนต์ |
| สัมบูรณ์ | `/user.name` | เดียวกัน | จากราก; มีเพียง `/` นำหน้าที่พิเศษ ส่วนยังใช้ `.` |
| ไวลด์การ์ดส่วนกลาง | `*` | `on`, `off`, `emit` | ทุกการเปลี่ยนแปลง |
| ไวลด์การ์ด subtree | `user.*` | เดียวกัน | ลูกหลานใด ๆ ของ `user` ไม่ใช่ `user` เอง |
| ไวลด์การ์ดตรงกลาง | `items.*.name` | เดียวกัน | `name` บนส่วนเดียวใด ๆ ของ `items` |
| ไวลด์การ์ดนำหน้า | `*.name` | เดียวกัน | `name` บนพร็อพเพอร์ตี้รากใด ๆ |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

ไวลด์การ์ดเป็นแพตเทิร์นสำหรับ `ERO.on` / `off` / `emit` เท่านั้น; `get`, `set`, `getValue`, `setValue` และ `pathOf` ถือ `*` เป็นชื่อส่วนตามตัวอักษร `.` และ `*` เป็นอักขระสงวน ดังนั้นชื่อพร็อพเพอร์ตี้ที่มี `.` หรือเท่ากับ `*` จึงอ้างอิงผ่านสัญลักษณ์พาธไม่ได้

---

### `ERO.on(obj, path, listener)`

สมัครรับการเปลี่ยนแปลงที่พาธ

```ts
ERO.on(
  obj: any,        // any reactive object (root or nested)
  path: string,    // "*" | "path.*" | "a.*.b" | "*.name" | "path"
  listener: (event: ValueChangedEvent) => void
): void
```

```ts
const state = reactive({
  user: { name: 'John', age: 30 },
  items: [{ name: 'first' }, { name: 'second' }]
});

// Global: catch everything
ERO.on(state, '*', (e) => {
  console.log(`[global] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Branch: catch user subtree
ERO.on(state, 'user.*', (e) => {
  console.log(`[user] ${e.pathToRoot}: ${e.oldValue} → ${e.newValue}`);
});

// Exact: only user.name changes
ERO.on(state, 'user.name', (e) => {
  console.log(`[name] ${e.oldValue} → ${e.newValue}`);
});

// Middle wildcard: name of any item
ERO.on(state, 'items.*.name', (e) => {
  console.log(`[item] ${e.pathToRoot}`);
});
```

ส่วน `*` ที่ตามด้วยส่วนอื่นตรงกับหนึ่งส่วนพอดี (รวมถึงดัชนีอาร์เรย์) เช่น `items.*.name` ส่วน `*` ต่อท้ายตรงกับ subtree ทั้งหมด เช่น `user.*` `.` และ `*` เป็นอักขระสงวน ดังนั้นชื่อพร็อพเพอร์ตี้ที่มี `.` หรือเท่ากับ `*` จึงอ้างอิงเป็นส่วนพาธตามตัวอักษรไม่ได้

callback รับ `ValueChangedEvent` เต็มรูปแบบ

---

### `ERO.off(obj, path, listener)`

ยกเลิกการสมัครรับ

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

พาธต้องตรงกับที่ส่งให้ `ERO.on()` ทุกประการ

---

### `ERO.emit(obj, key, oldValue, newValue)`

ส่งเหตุการณ์ change ด้วยมือโดยไม่แก้ไขอ็อบเจกต์

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

สำหรับอิลิเมนต์อาร์เรย์ ให้ส่งสตริงดัชนีล้วน (`'2'` ไม่ใช่ `'[2]'`); มันถูกห่อภายในเป็น `[2]`

มีประโยชน์สำหรับแพตเทิร์นการแก้ไขกำหนดเองหรือการซิงก์สถานะภายนอก

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

สร้างเหตุการณ์ change ที่ `ERO.emit` จะส่ง โดยไม่ส่งจริง

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

ไม่มีตัวรับฟังทำงานและอ็อบเจกต์ไม่ถูกแก้ไข `oldValue` / `newValue` เป็นค่าที่ให้มา ไม่ได้อ่านจากอ็อบเจกต์

---

### `ERO.isReactiveRoot(obj)`

type guard สำหรับ `ReactiveRoot`

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

type guard สำหรับอ็อบเจกต์รีแอกทีฟใดก็ได้ (รากหรือที่ซ้อนกัน)

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

รับอ็อบเจกต์รีแอกทีฟรากจากลูกหลานที่ซ้อนกันใดก็ได้

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

รับพาเรนต์ คืน `undefined` หาก obj เป็นราก

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

พาธสัมบูรณ์จากรากถึงอ็อบเจกต์นี้

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

ส่วนพาธจากพาเรนต์ถึงอ็อบเจกต์นี้

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

แก้พาธสัมบูรณ์ รองรับการเดินแบบสัมพัทธ์

```ts
const root = reactive({
  user: { name: 'John', address: { city: 'NY' } },
  age: 30
});
const address = root.user.address;

// Absolute path of this object
ERO.pathOf(address);           // 'user.address'

// Relative: ./ goes deeper
ERO.pathOf(address, './city'); // 'user.address.city'

// Relative: ../ goes up
ERO.pathOf(address, '../name');// 'user.name'

// Multiple levels up
ERO.pathOf(address, '../../age'); // 'age'

// Absolute: / resets to root
ERO.pathOf(address, '/age');  // 'age'
```

---

### `ERO.getValue(obj, path)`

ที่ได้ค่าตัวหนึ่ง ทำงานบนทั้งอ็อบเจกต์ธรรมดาและรีแอกทีฟ สำหรับอ็อบเจกต์รีแอกทีฟ รองรับพาธสัมพัทธ์/สัมบูรณ์

```ts
// Plain object
ERO.getValue({ a: { b: 1 } }, 'a.b');  // 1

// Reactive with relative path
const state = reactive({ user: { name: 'John', age: 30 } });
const user = state.user;
ERO.getValue(user, './name');  // 'John'
ERO.getValue(user, '/user.age'); // 30 — only the leading / is stripped; segments still use .
```

---

### `ERO.setValue(obj, path, value)`

ตั้งค่า ส่งเหตุการณ์บนอ็อบเจกต์รีแอกทีฟ สร้างพาธกลางทางอัตโนมัติ

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

ด้วยพาธสัมพัทธ์:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

ตั้งค่าโดยไม่ส่งเหตุการณ์ ทำงานโดยตรงบนอ็อบเจกต์ธรรมดาใต้ชั้น `mode` มีค่าเริ่มต้น `mute-all`:

- `mute-all` (ค่าเริ่มต้น): ไม่มีเหตุการณ์ change เลย
- `mute-leaf`: เฉพาะใบเงียบ; การสร้างพาธกลางทางส่งเหตุการณ์
- `loud`: ส่งเหตุการณ์ change ทั้งหมด เหมือน `ERO.setValue`

```ts
const state = reactive({ user: { name: 'John' } });

// No events at all (default mode)
ERO.setValueSilent(state, 'user.name', 'Jane');
ERO.setValueSilent(state, 'user.name', 'Jane', 'mute-all');

// Only the leaf is silent; intermediate creation fires
ERO.setValueSilent(state, 'user.newField', 'value', 'mute-leaf');
```

---

### `ERO.revoke(obj)`

แกะออก คืนอ็อบเจกต์ JavaScript ธรรมดาที่ไม่มี proxy

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

สร้างอ็อบเจกต์รีแอกทีฟจำลองที่บันทึกข้อผิดพลาดทุกการเข้าถึง มีประโยชน์สำหรับการทดสอบหรือสถานะตัวแทน

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

เหมือน `pathOf` แต่คืน `undefined` สำหรับอินพุต null/undefined (ไม่โยนข้อผิดพลาด)

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

`ERO.reactive()` และ `ERO.loosePathOf()` ยังมีให้บน facade; `loosePathOf` คืน `undefined` แทนการโยนข้อผิดพลาดเมื่ออินพุตหายไป

---

## ข้อผิดพลาดและข้อยกเว้นในตัวรับฟัง

- `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` โยนข้อผิดพลาดสำหรับ target ที่ไม่ใช่รีแอกทีฟ: `Cannot expose a null or undefined value.`, `Cannot expose a non-object value.` หรือ `Cannot expose a non-reactive object value.`
- ระหว่างการส่งเหตุการณ์ ตัวรับฟังที่โยนข้อผิดพลาดจะถูกดักและรายงานด้วย `console.error`; ตัวรับฟังถัดไปยังทำงาน
- `set` / `setValue` ลบพร็อพเพอร์ตี้ของอ็อบเจกต์เมื่อส่วนพาธสุดท้ายได้รับ `null` หรือ `undefined` สำหรับดัชนีอาร์เรย์ ช่องนั้นถูกตั้งเป็น `null` แทน
- การเขียนค่าเดิม การลบคีย์ที่ไม่มี และการตั้ง `length` เป็นค่าปัจจุบันจะเงียบ (ไม่มีเหตุการณ์)
- การกำหนดอ็อบเจกต์รีแอกทีฟเข้าสู่อ็อบเจกต์รีแอกทีฟอื่นจะเก็บ target ที่แกะแล้ว; `reactive(existingReactive)` แกะก่อน `indexOf` / `lastIndexOf` / `includes` บนอาร์เรย์รีแอกทีฟจะแกะค่าที่ค้นหาอัตโนมัติ
