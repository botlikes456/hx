# @hxbl/data

إدارة بيانات تفاعلية قائمة على الوكيل (proxy) لـ TypeScript. بلا اعتماديات، قابلة لهز الشجرة (tree-shakeable)، وبأمان أنواع كامل.

## الميزات الأساسية

- **تفاعلية متداخلة** — تُغلَّف الكائنات والمصفوفات تلقائياً في وكلاء (proxies)
- **تتبع التغييرات عبر المسارات** — اشترك في التغييرات على أي عمق بمسارات الترميز النقطي
- **الاستماع بأحرف البدل** — طابق جميع التغييرات (`*`)، أو شجرة فرعية (`user.*`)، أو أي مقطع واحد (`items.*.name`)
- **التنقل في التسلسل الهرمي** — التنقل صعوداً وهبوطاً في الشجرة التفاعلية: الأب، والجذر، وحل المسارات
- **فك الوكيل (Revocation)** — إرجاع الكائنات التفاعلية إلى JavaScript العادي
- **أدوات مسارات مُنمَّطة** — `get`/`set` سليمة للوصول العميق مع استدلال كامل بالأنواع

## التثبيت

```bash
pnpm add @hxbl/data
```

## مثال سريع

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## خريطة API

| الفئة | API | الوصف |
|----------|-----|-------------|
| الإنشاء | `reactive()` | إنشاء كائن تفاعلي جذري (يجب أن تكون المصفوفات متداخلة لا جذوراً) |
| الاستماع | `ERO.on()` | الاشتراك في التغييرات |
| | `ERO.off()` | إلغاء الاشتراك |
| | `ERO.emit()` | إطلاق حدث تغيير يدوياً |
| | `ERO.changeEventOf()` | بناء حدث تغيير دون إطلاقه |
| الفحص | `ERO.isReactiveRoot()` | فحص ما إذا كان الكائن جذراً تفاعلياً |
| | `ERO.isReactiveObject()` | فحص ما إذا كان الكائن تفاعلياً |
| التنقل | `ERO.rootOf()` | الحصول على الجذر من أي كائن متداخل |
| | `ERO.parentOf()` | الحصول على الأب |
| | `ERO.pathOf()` | حل المسار من أي عقدة وإليها |
| | `ERO.pathToRoot()` | الحصول على المسار المطلق من الجذر |
| | `ERO.pathToParent()` | الحصول على مقطع المسار من الأب |
| | `ERO.loosePathOf()` | مثل `pathOf`، لكنه يُعيد `undefined` للإدخال الفارغ (null) |
| الوصول إلى القيم | `ERO.getValue()` | الحصول على القيمة عند مسار (عادٍ أو تفاعلي) |
| | `ERO.setValue()` | تعيين القيمة عند مسار (يُطلق الأحداث) |
| | `ERO.setValueSilent()` | تعيين القيمة دون أحداث |
| فك الوكيل | `ERO.revoke()` | فك الكائن التفاعلي ← كائن عادي |
| أدوات | `ERO.fake()` | إنشاء كائن تفاعلي وهمي |
| | `get()` / `set()` | التنقل منخفض المستوى في المسارات |
| | `parsePath()` | تحليل `"a.b.[0].c"` إلى مقاطع |
| | `EventEmitter` | pub/sub مستقل |
