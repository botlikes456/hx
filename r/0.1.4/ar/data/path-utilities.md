# أدوات المسارات

يوفر `@hxbl/data` دوال مسارات مستقلة (`get`، `set`، `parsePath`) وأدوات أنواع TypeScript قوية على مستوى النوع للوصول العميق الآمن للكائنات.

## `parsePath(path)`

تقسيم سلسلة مسار مفصولة بالنقاط إلى مقاطع.

```ts
import { parsePath } from '@hxbl/data';

parsePath('user.name');              // ['user', 'name']
parsePath('user.addresses.[0].city'); // ['user', 'addresses', '[0]', 'city']
```

## `get(obj, path)`

قراءة قيمة بعمق. تُعيد `undefined` إذا كان أي مقطع غير موجود.

```ts
import { get } from '@hxbl/data';

const obj = { user: { name: 'John', tags: ['a', 'b'] } };

get(obj, 'user.name');  // 'John'
get(obj, 'user.tags.[0]'); // 'a'
get(obj, 'user.age');   // undefined
```

آمن من حيث الأنواع — يُستنتج نوع الإرجاع من المسار:

```ts
const obj = { user: { name: 'John', age: 30 } };
const name = get(obj, 'user.name'); // type: string | undefined
const age = get(obj, 'user.age');   // type: number | undefined
```

## `set(obj, path, value)`

كتابة قيمة بعمق. يُنشئ الكائنات/المصفوفات الوسيطة تلقائياً. يُعدّل في الموضع نفسه.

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

سلوك المصفوفة:
- فهرس خارج الحدود → تُوسَّع المصفوفة بحشوات `null`
- المقطع التالي هو `[N]` → إنشاء مصفوفة وسيطة
- المقطع التالي خاصية → إنشاء كائن وسيط

دلالات null:
- المقطع الأخير خاصية كائن والقيمة `null` / `undefined` → تُحذف الخاصية
- المقطع الأخير فهرس مصفوفة والقيمة `null` / `undefined` → تُعيَّن الخانة إلى `null`

## أنواع على مستوى النوع

### `ModelPath<T>`

اتحاد جميع سلاسل المسارات الصالحة للنوع `T`. يتعامل مع الكائنات والمصفوفات المتداخلة.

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

أنواع المصفوفات تُنتج مسارات `[number]`:

```ts
type TagPaths = ModelPath<string[]>;
// "[0]"
```

### `PathValue<T, P>`

الحصول على نوع القيمة عند مسار محدد. تُعيد `never` للمسارات غير الصالحة.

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

مثل `PathValue` لكن `P` مقيَّد بـ `ModelPath<T>` — لا يُسمح إلا بالمسارات الصالحة على مستوى النوع.

```ts
type Valid = StrictPathValue<State, 'user.name'>;  // string
// StrictPathValue<State, 'bad'> is a type error: 'bad' does not satisfy ModelPath<State>
```

### `ModelPathDelimiter`

دائماً `'.'`. يُستخدم داخلياً في الأنواع الشرطية.

## استخدام الأنواع مع الدوال

تتكامل الأنواع على مستوى النوع مع دوال وقت التشغيل:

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

## حالات حدية

### معالجة الوسيط null

```ts
set({}, 'a.b', null);
// creates { a: {} } — the intermediate a is created, then b is deleted
```

### الوصول بفهرس على غير مصفوفة

```ts
set({ user: 'string' }, 'user.[0]', 1);
// THROWS: Cannot use array access on non-array property user
```

### الحذف عبر set

```ts
const obj = { a: { b: 1, c: 2 } };
set(obj, 'a.b', null);   // obj === { a: { c: 2 } } — b is deleted
set(obj, 'a.[0]', null); // array slots receive null instead of being deleted
```
