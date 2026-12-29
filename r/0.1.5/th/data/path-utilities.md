# ยูทิลิตี้พาธ

`@hxbl/data` มีฟังก์ชันพาธแบบเดี่ยว (`get`, `set`, `parsePath`) และยูทิลิตี้ระดับชนิด TypeScript ที่ทรงพลังสำหรับการเข้าถึงอ็อบเจกต์เชิงลึกที่ปลอดภัยด้านชนิด

## `parsePath(path)`

แยกสตริงพาธที่คั่นด้วยจุดเป็นส่วน

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

อ่านค่าเชิงลึก คืน `undefined` หากไม่มีส่วนใดอยู่

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

ปลอดภัยด้านชนิด — ชนิดที่คืนถูกอนุมานจากพาธ:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

เขียนค่าเชิงลึก สร้างอ็อบเจกต์/อาร์เรย์กลางทางอัตโนมัติ แก้ไขในที่เดิม

```ts
import { set } from '@hxbl/data';

const obj = { user: {} };

// Create intermediate objects
set(obj, 'user.address.city', 'NYC');
// obj === { user: { address: { city: 'NYC' } } }

// Create intermediate arrays
set(obj, 'items.[0].name', 'first');
// obj === { user: { ... }, items: [{ name: 'first' }] }
```

พฤติกรรมของอาร์เรย์:
- ดัชนีเกินขอบเขต → อาร์เรย์ถูกขยายด้วยตัวเติม `null`
- ส่วนถัดไปเป็น `[N]` → สร้างอาร์เรย์กลางทาง
- ส่วนถัดไปเป็นพร็อพเพอร์ตี้ → สร้างอ็อบเจกต์กลางทาง

ความหมายของ null:
- ส่วนสุดท้ายเป็นพร็อพเพอร์ตี้ของอ็อบเจกต์และค่าเป็น `null` / `undefined` → พร็อพเพอร์ตี้นั้นถูก **ลบ**
- ส่วนสุดท้ายเป็นดัชนีอาร์เรย์และค่าเป็น `null` / `undefined` → ช่องนั้นถูกตั้งเป็น `null`

## ชนิดระดับไทป์

### `ModelPath<T>`

ยูเนียนของสตริงพาธที่ถูกต้องทั้งหมดสำหรับชนิด `T` จัดการอ็อบเจกต์ที่ซ้อนกันและอาร์เรย์

```ts
import type { ModelPath } from '@hxbl/data';

interface User {
  name: string;
  address: {
    city: string;
    zip: string;
  };
  tags: string[];
}

type UserPaths = ModelPath<User>;
// "name" | "address" | "address.city" | "address.zip" | "tags" | "tags.[0]"
```

ชนิดอาร์เรย์สร้างพาธ `[number]`:
```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

รับชนิดค่าที่พาธที่ระบุ คืน `never` สำหรับพาธที่ไม่ถูกต้อง

```ts
import type { PathValue } from '@hxbl/data';

interface State {
  count: number;
  user: {
    name: string;
    tags: string[];
  };
}

type T1 = PathValue<State, 'count'>;          // number
type T2 = PathValue<State, 'user.name'>;      // string
type T3 = PathValue<State, 'user.tags.[0]'>;  // string
type T4 = PathValue<State, 'invalid'>;        // never
```

### `StrictPathValue<T, P>`

เหมือน `PathValue` แต่ `P` ถูกจำกัดเป็น `ModelPath<T>` — อนุญาตเฉพาะพาธที่ถูกต้องในระดับชนิด

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

เป็น `'.'` เสมอ ใช้ภายในโดย conditional type

## การใช้ชนิดกับฟังก์ชัน

ชนิดระดับไทป์ทำงานร่วมกับฟังก์ชันรันไทม์:

```ts
function deepGet<T, P extends ModelPath<T>>(obj: T, path: P): PathValue<T, P> | undefined {
  return get(obj, path);
}

// Fully type-safe:
const obj = { user: { name: 'John', age: 30 } };
const name = deepGet(obj, 'user.name'); // typeof name = string | undefined
const age = deepGet(obj, 'user.age');   // typeof age = number | undefined
// deepGet(obj, 'bad.path');            // TYPE ERROR! 'bad.path' is not assignable
```

## กรณีขอบ

### การจัดการค่ากลางเป็น null

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### การเข้าถึงดัชนีบนค่าที่ไม่ใช่อาร์เรย์

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### การลบผ่าน set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
