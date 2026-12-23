# المفاهيم الأساسية

## الكائنات التفاعلية

**الكائن التفاعلي** هو كائن JavaScript مغلَّف بوكيل (`Proxy`). تُعترض كل قراءة/كتابة للخاصية وتُتتبَّع، مما يتيح اكتشاف التغييرات تلقائياً.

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

### الجذر مقابل المتداخل

- **ReactiveRoot** — الكائن الأعلى الذي يُنشئه `reactive()`. يملك API الكامل: إطلاق الأحداث ومستمعات التغيير.
- **ReactiveObject** — أي كائن أو مصفوفة متداخلة. يفوّض العمليات إلى جذره.

```ts
const root = reactive({ user: { name: 'John' } });
const user = root.user;        // ReactiveObject (nested)
const name = user.name;        // plain string (primitive)

ERO.isReactiveRoot(root);      // true
ERO.isReactiveRoot(user);      // false
ERO.isReactiveObject(user);    // true
ERO.isReactiveObject(name);    // false — primitives aren't proxied
```

### هوية الوكيل

الكائن الجذري مرجع ثابت، لكن **كل قراءة لكائن أو مصفوفة متداخلة تُعيد غلاف وكيل جديداً**:

```ts
const root = reactive({ user: { name: 'John' }, tags: ['a'] });

root === root;                    // true — the root is stable
root.user === root.user;          // false — a new proxy on every read
root.tags === root.tags;          // false — arrays too
root.user.name === root.user.name; // true — primitives pass through as-is
```

لذا لا تتساوى قيم الكائنات والمصفوفات بالمرجع أبداً عبر القراءات؛ القيم الأولية فقط تتساوى مع `===`. لا تعتمد على هوية المرجع للكائنات أو المصفوفات المتداخلة أبداً — لا مقارنات بـ `===`، ولا مفاتيح `WeakMap`، ولا تخزين وكيل متداخل مع توقع أن تُعيد قراءة لاحقة الغلاف نفسه. هوية القيمة المتداخلة هي **سلسلة مسارها** (`user.address.city`، `items.[0]`)، لا مرجع كائنها.

لتحديد ما إذا كانت قيمتان متداخلتان هما **الكائن نفسه**، افكّ غلافهما وقارن — فمرجع الهدف الخام **ثابت بالفعل**:

```ts
const a = root.user;
const b = root.user;
a === b;                                        // false — fresh proxies
ERO.revoke(a) === ERO.revoke(b);                // true — same underlying object
ERO.pathOf(a) === ERO.pathOf(b);                // true — same root, same path, necessarily the
                                                //        same in-memory object — but different proxies
```

تجيب `pathOf` أيضاً عن سؤال "الكائن نفسه"، **بشرط أن تأتي القيمتان من الجذر نفسه** — فداخل الجذر الواحد يُقابل المسار قيمة واحدة بالضبط. أما عبر الجذور المختلفة فالمسارات المتطابقة بلا معنى — `ERO.pathOf(root.user) === ERO.pathOf(otherRoot.user)` تكون `true` لكائنين مختلفين تماماً. وللمقارنة عبر الجذور، قارن الجذور أيضاً (فالجذر نفسه مرجع ثابت):

```ts
someRoot === event.root && ERO.pathOf(a) === ERO.pathOf(b);
```

المرجع الخام الثابت هو أيضاً بالضبط سبب وحين حاجتك إلى `revoke` (القسم التالي): استخدمه كلما احتجت كائناً متساوي المرجع — كمفاتيح `WeakMap`، أو ذاكرات تخزين مؤقت للتحويل، أو إزالة التكرار، أو تسليم البيانات إلى كود غير تفاعلي. المقايضة: الكائن المفكوك منفصل عن نظام الأحداث، لذا لم تعد الكتابات عليه تُطلق أحداثاً — استخدم revoke للمقارنة وللخروج من العالم التفاعلي، لا لتعديل بيانات ما زلت تريد تتبعها.

### فك الوكيل (Revocation)

فك غلاف كائن تفاعلي لإرجاعه إلى JavaScript عادي:

```ts
const reactiveObj = reactive({ x: 1, y: 2 });
const plain = ERO.revoke(reactiveObj);
// plain === { x: 1, y: 2 } (no proxy, no events)
```

## أحداث التغيير

كل تعديل يُغيّر قيمة مخزنة فعلاً يُطلق `ValueChangedEvent` بالسياق الكامل. الكتابات بالقيمة نفسها، وحذف مفتاح غير موجود، وتعيين `length` لمصفوفة إلى قيمته الحالية كلها صامتة:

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

### قواعد مطابقة المسارات

أربعة أنماط للاستماع:

| النمط | يطابق |
|---------|---------|
| `*` | كل شيء في الشجرة التفاعلية بأكملها |
| `path.*` | أي سليل للمسار `path` (لكن ليس استبدال `path` نفسه) |
| `a.*.b` | `b` على أي مقطع واحد من `a` |
| `path` | تطابق تام فقط |

المقطع `*` يطابق مقطعاً واحداً بالضبط (بما في ذلك فهارس المصفوفات) عندما يتبعه مقطع آخر، ويطابق الشجرة الفرعية كاملةً عندما يكون المقطع الأخير. لا يوجد نمط `**` عودي.

```ts
const obj = reactive({ user: { name: 'John', age: 30 } });

ERO.on(obj, '*', (e) => console.log('global:', e.pathToRoot));
ERO.on(obj, 'user.*', (e) => console.log('user subtree:', e.pathToRoot));
ERO.on(obj, 'user.name', (e) => console.log('exact name:', e.pathToRoot));

obj.user.name = 'Jane';  // all three fire
obj.user.age = 31;       // '*' and 'user.*' fire, 'user.name' does NOT
```

المقطع `*` في منتصف `items.*.name` يطابق أي عنصر مصفوفة، لذا يُنفَّذ لـ `items.[0].name` و`items.[1].name` وهكذا. لاحظ أن `items.*` (في النهاية) يعني الشجرة الفرعية كاملة، بينما `items.*.name` يعني مقطعاً واحداً زائد `name`.

`.` و`*` حرفان محجوزان: اسم الخاصية الذي يحتوي `.` يُقسَّم إلى مقاطع مسار متعددة، والخاصية المسماة `*` تُعامل كحرف بدل، لذا لا يمكن الإشارة إلى أيهما كخاصية حرفية عبر ترميز المسار.

الخاصية المسماة حرفياً `*` لا تزال تُطلق أحداثاً: يُسلَّم تغييرها مرة واحدة لمستمعي أحرف البدل (فالإرسال يزيل تكرار فرعي المقطع المطابق وحرف البدل).

### تغييرات المصفوفات

تُكتشف تعديلات المصفوفات (`push`، `pop`، `shift`، `unshift`، `splice`، `sort`، `reverse`، `fill`، `copyWithin`) تلقائياً:

```ts
const obj = reactive({ items: [1, 2, 3] });

ERO.on(obj, 'items', (e) => {
  console.log(e.pathToRoot, e.oldValue, '→', e.newValue);
});

obj.items.push(4);  // fires once: path 'items', [1,2,3] → [1,2,3,4]
obj.items[0] = 10;  // fires once: path 'items.[0]', 1 → 10
```

تُطلق دالة التعديل حدثاً واحداً على مستوى المصفوفة يكون `pathToRoot` فيه `items`. `oldValue` نسخة سطحية تُؤخذ وقت التغيير — وهي الطريقة الوحيدة لالتقاط شكل المصفوفة قبل تعديلها في الموضع — بينما `newValue` **مرجع حي للمصفوفة الحالية**: أي القيمة التي ستقرأها الآن، لذا تنعكس التعديلات اللاحقة فيه. خُذ لقطة لـ `event.newValue` بنفسك (مثلاً `slice()`) عندما تحتاج إلى حفظ حالة تاريخية. يُكبت حدث `length` المكرر. حرف البدل في النهاية مثل `items.*` يتطلب مقطعاً فرعياً، لذا **لا** يتلقى هذه الأحداث على مستوى المصفوفة — استمع إلى `items` بدلاً من ذلك. تعيين الفهرس مباشرةً يُطلق الحدث عند `items.[index]`. تعيين `items.length = n` يُطلق حدثاً واحداً على مستوى المصفوفة مع العقد نفسه: نسخة `oldValue` ومرجع `newValue` الحي.

## ValueChangedEvent بالتفصيل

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

## أنماط الكتمان

تحكّم فيما إذا كانت أحداث التغيير تُطلق أم لا:

```ts
type ValueSetSilenceMode = 'loud' | 'mute-all' | 'mute-leaf';
```

| النمط | السلوك |
|------|----------|
| `loud` | تُطلق جميع الأحداث عادةً؛ مرّره صراحةً لأن `setValueSilent` افتراضياً `mute-all` |
| `mute-all` | لا تُطلق أي أحداث طوال العملية |
| `mute-leaf` | الكتابة النهائية فقط صامتة؛ وإنشاء المسار الوسيط لا يزال يُطلق أحداثاً |

```ts
const obj = reactive({ user: { name: 'John' } });

// Normal: fires event
ERO.setValue(obj, 'user.name', 'Jane');

// Silent: no event
ERO.setValueSilent(obj, 'user.name', 'Jane', 'mute-all');
```
