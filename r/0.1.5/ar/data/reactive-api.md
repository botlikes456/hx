# مرجع الـ API التفاعلي

## `reactive(target, options?)`

ينشئ كائناً تفاعلياً جذرياً. يُعيد وكيلاً يُطلق أحداث تغيير عند أي تعديل متداخل.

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

يجب أن يكون الجذر كائناً. تمرير مصفوفة يرمي `Error('Root cannot be an array.')`؛ وتُدعم المصفوفات كخصائص متداخلة (`reactive({ items: [] })`).

### الخيارات

`ReactiveOptions` فارغ حالياً ومحجوز للتوسعات المستقبلية. للاستماع إلى التغييرات، استخدم `ERO.on(state, '*', listener)`؛ ولا يوجد خيار دالة رد اتصال `onChanged`.

---

## `ERO` — ExposedReactiveObject

`ERO` هو الصنف الساكن الأحادي (singleton) الذي يوفّر API العام. جميع الطرق ساكنة.

```
import { ERO } from '@hxbl/data';
```

---

## ترميزات المسارات

تتشارك مسارات القيم وأنماط الأحداث صيغة النقطة/الأقواس نفسها:

| الترميز | مثال | يُستخدم في | المعنى |
|----------|---------|---------|---------|
| مسار نقطي | `user.address.city` | الكل | الوصول إلى خاصية متداخلة |
| فهرس مصفوفة | `items.[0].name` | الكل | عنصر مصفوفة واحد؛ سلسل للمصفوفات المتداخلة |
| مسار نسبي | `address.city` | `pathOf`، `getValue`، `setValue`، `setValueSilent` | نسبي إلى الكائن المُعطى |
| نقطي نسبي | `./city`، `../name`، `../../age` | نفسه | ينزل `./` من الكائن، وينتقل `../` إلى أبيه |
| مطلق | `/user.name` | نفسه | من الجذر؛ الشرطة المائلة الافتتاحية `/` وحدها خاصة، والمقاطع لا تزال تستخدم `.` |
| حرف بدل عام | `*` | `on`، `off`، `emit` | كل تغيير |
| حرف بدل للشجرة الفرعية | `user.*` | نفسه | أي سليل لـ `user`، وليس `user` نفسه |
| حرف بدل وسطي | `items.*.name` | نفسه | `name` على أي مقطع واحد من `items` |
| حرف بدل افتتاحي | `*.name` | نفسه | `name` على أي خاصية في الجذر |

```ts
const root = reactive({ user: { name: 'John', address: { city: 'NY' } } });
const address = root.user.address;

ERO.pathOf(address, 'city');         // 'user.address.city'
ERO.pathOf(address, './city');       // 'user.address.city'
ERO.pathOf(address, '../name');      // 'user.name'
ERO.pathOf(address, '../');          // 'user' — a bare prefix yields the path of the target object
ERO.getValue(address, '/user.name'); // 'John'
```

أحرف البدل أنماط فقط لـ `ERO.on` / `off` / `emit`؛ أما `get` و`set` و`getValue` و`setValue` و`pathOf` فتعامل `*` كاسم مقطع حرفي. `.` و`*` محجوزان، لذا لا يمكن الإشارة إلى أسماء الخصائص التي تحتوي `.` أو تساوي `*` عبر ترميز المسار.

---

### `ERO.on(obj, path, listener)`

اشترك في التغييرات عند مسار.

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

المقطع `*` المتبوع بمقطع آخر يطابق مقطعاً واحداً بالضبط (بما في ذلك فهارس المصفوفات)، مثل `items.*.name`. أما `*` في النهاية فيطابق الشجرة الفرعية كاملة، مثل `user.*`. `.` و`*` حرفان محجوزان، لذا لا يمكن الإشارة إلى أسماء الخصائص التي تحتوي `.` أو تساوي `*` كمقاطع مسار حرفية.

تتلقى دالة رد الاتصال كائن `ValueChangedEvent` الكامل.

---

### `ERO.off(obj, path, listener)`

إلغاء الاشتراك.

```ts
const listener = (e: ValueChangedEvent) => console.log(e.pathToRoot);

ERO.on(state, 'count', listener);
state.count = 1;   // fires

ERO.off(state, 'count', listener);
state.count = 2;   // does NOT fire
```

يجب أن يطابق المسار ما مُرِّر إلى `ERO.on()` بالضبط.

---

### `ERO.emit(obj, key, oldValue, newValue)`

أطلق حدث تغيير يدوياً دون تعديل الكائن.

```ts
ERO.emit(state, 'count', 0, 99);
// Listeners registered on 'count' fire; 'count.*' does not (a trailing * needs a child segment)
```

لعنصر مصفوفة، مرّر سلسلة الفهرس المجردة (`'2'`، لا `'[2]'`)؛ فهي تُغلَّف داخلياً كـ `[2]`.

مفيد لأنماط التعديل المخصصة أو لمزامنة الحالة الخارجية.

---

### `ERO.changeEventOf(obj, key, oldValue, newValue)`

ابنِ حدث التغيير الذي كان `ERO.emit` سيُطلقه، دون إطلاقه.

```ts
const event = ERO.changeEventOf(state.user, 'name', 'John', 'Jane');
// { root, parent, oldValue: 'John', newValue: 'Jane', pathToRoot: 'user.name', pathToParent: 'name' }
```

لا يُنفَّذ أي مستمع ولا يُعدَّل الكائن. `oldValue` / `newValue` هما القيمتان المُعطاتان، ولا تُقرآن من الكائن.

---

### `ERO.isReactiveRoot(obj)`

حارس نوع لـ `ReactiveRoot`.

```ts
const root = reactive({ x: 1 });
const nested = root.x; // not an object

ERO.isReactiveRoot(root);    // true
ERO.isReactiveRoot(nested);  // false
```

---

### `ERO.isReactiveObject(obj)`

حارس نوع لأي كائن تفاعلي (جذر أو متداخل).

```ts
const root = reactive({ user: {} });
const user = root.user;

ERO.isReactiveObject(root);  // true
ERO.isReactiveObject(user);  // true (nested objects are also proxied)
ERO.isReactiveObject(123);   // false
```

---

### `ERO.rootOf(obj)`

الحصول على الكائن التفاعلي الجذري من أي سليل متداخل.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const address = root.user.address;

ERO.rootOf(address) === root;  // true
```

---

### `ERO.parentOf(obj)`

الحصول على الأب. يُعيد `undefined` إذا كان obj هو الجذر.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;

ERO.parentOf(user) === root;     // true
ERO.parentOf(root) === undefined; // true
```

---

### `ERO.pathToRoot(obj)`

المسار المطلق من الجذر إلى هذا الكائن.

```ts
const root = reactive({ user: { address: { city: 'NY' } } });
const city = root.user.address;

ERO.pathToRoot(city);  // 'user.address'
```

---

### `ERO.pathToParent(obj)`

مقطع المسار من الأب إلى هذا الكائن.

```ts
const root = reactive({ user: { name: 'John' }, items: ['a', 'b'] });

ERO.pathToParent(root.user);  // 'user'
ERO.pathToParent(root.items); // 'items'
```

---

### `ERO.pathOf(obj, andPath?)`

حل مسار مطلق. يدعم التنقل النسبي.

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

الحصول على قيمة. يعمل على الكائنات العادية والتفاعلية معاً. وبالنسبة للكائنات التفاعلية، يدعم المسارات النسبية/المطلقة.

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

تعيين قيمة. يُطلق الأحداث على الكائنات التفاعلية. يُنشئ المسارات الوسيطة تلقائياً.

```ts
const state = reactive({ user: { name: 'John' } });

ERO.setValue(state, 'user.name', 'Jane');  // fires event
ERO.setValue(state, 'user.address.city', 'NY'); // creates intermediate objects
```

مع المسارات النسبية:

```ts
const address = state.user.address; // created above
ERO.setValue(address, './zip', '10001');
ERO.setValue(address, '../name', 'Bob');
```

---

### `ERO.setValueSilent(obj, path, value, mode?)`

تعيين دون إطلاق أحداث. يعمل مباشرةً على الكائن العادي الأساسي. `mode` افتراضياً `mute-all`:

- `mute-all` (الافتراضي): لا أحداث تغيير على الإطلاق
- `mute-leaf`: الطرف فقط صامت؛ وإنشاء المسار الوسيط يُطلق أحداثاً
- `loud`: يُطلق جميع أحداث التغيير، مثل `ERO.setValue`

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

فك الغلاف. يُعيد كائن JavaScript العادي بلا وكلاء.

```ts
const reactiveObj = reactive({ x: 1 });
const plain = ERO.revoke(reactiveObj);

plain.x = 2;         // no events fired
reactiveObj.x = 3;   // events fire (proxy still active)
```

---

### `ERO.fake()`

أنشئ كائناً تفاعلياً وهمياً يسجّل الأخطاء عند أي وصول. مفيد للاختبار أو لحالات العناصر النائبة.

```ts
const fake = ERO.fake<{ name: string }>();
fake.name;     // console.error: "Always returns undefined, when getter[name] called..."
fake.name = 1; // console.error: "Always returns true, when setter[name] called..."
```

---

### `ERO.loosePathOf(obj?, andPath?)`

مثل `pathOf` لكنه يُعيد `undefined` للإدخال الفارغ/غير المعرّف (بلا رمي).

```ts
ERO.loosePathOf(null);        // undefined
ERO.loosePathOf(someObj);     // same as ERO.pathOf(someObj)
```

تتوفر أيضاً `ERO.reactive()` و`ERO.loosePathOf()` على الواجهة؛ وتُعيد `loosePathOf` قيمة `undefined` بدلاً من الرمي عند إدخال مفقود.

---

## الأخطاء واستثناءات المستمعين

- ترمي `ERO.on` / `off` / `emit` / `changeEventOf` / `rootOf` / `pathOf` / `pathToRoot` / `pathToParent` استثناءً لهدف غير تفاعلي: `Cannot expose a null or undefined value.`، أو `Cannot expose a non-object value.`، أو `Cannot expose a non-reactive object value.`
- أثناء الإرسال، يُلتقط المستمع الذي يرمي استثناءً ويُبلَّغ عنه عبر `console.error`؛ والمستمعون اللاحقون يستمرون في العمل.
- تحذف `set` / `setValue` خاصية كائن عندما يتلقى المقطع الأخير من المسار `null` أو `undefined`. أما لفهرس مصفوفة فتُعيَّن الخانة إلى `null` بدلاً من ذلك.
- الكتابات بالقيمة نفسها، وحذف مفتاح غير موجود، وتعيين `length` إلى قيمته الحالية كلها صامتة (بلا حدث).
- تعيين كائن تفاعلي داخل كائن تفاعلي آخر يخزّن هدفه المفكوك؛ و`reactive(existingReactive)` يفك الغلاف أولاً. وتفكّ `indexOf` / `lastIndexOf` / `includes` على المصفوفات التفاعلية القيمة المبحوث عنها تلقائياً.
