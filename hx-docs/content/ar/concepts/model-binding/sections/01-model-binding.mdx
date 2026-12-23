# ربط النموذج

يأتي النموذج من [`@hxbl/data`](/data/overview)؛ وترتبط به المكوّنات عبر خاصيتين، `$model` و`$field`. تغطي هذه الصفحة ماهية النموذج وقواعد الربط المشتركة بين جميع المكوّنات.

## ما هو النموذج التفاعلي

يغلّف `reactive()` كائناً عادياً بوكيل (`Proxy`). تُعترض القراءات والكتابات، وتُغلَّف الكائنات المتداخلة عند الوصول إليها، وكل تغيير يُطلق حدثاً يحمل القيمة القديمة والقيمة الجديدة والمسار من الجذر:

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

يجب أن يكون الكائن الجذري كائناً؛ تُدعم المصفوفات كخصائص متداخلة لا كجذر. تعنون المسارات الشجرة بالترميز النقطي (`user.name`، `items.[0].name`) وتقود كلاً من الوصول إلى القيم (`ERO.getValue` / `ERO.setValue`) والاشتراكات (`ERO.on`). راجع [نظرة عامة على `@hxbl/data`](/data/overview) للاطلاع على API طبقة البيانات كاملاً.

## كيف تستخدم المكوّنات البيانات التفاعلية

### نمط `$model` / `$field`

يقبل كل مكوّن قابل للنماذج ما يلي:

- `$model` — كائن تفاعلي (`HxObject<T>`).
- `$field` — مسار داخل ذلك الكائن (`ModelPath<T> | HxDataPath`).

يقرأ المكوّن عبر `ERO.getValue(model, field)` ويكتب عبر `ERO.setValue(model, field, value)`، أو عبر `ERO.setValueSilent()` عندما يجب ألا تُطلق الكتابة أحداث تغيير (مثلاً، تأخير الإدخال).

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### الانتشار التلقائي للنموذج

يُمرَّر `$model` إلى الأبناء عبر `DOMUtils.interposeToChildren()`. عرّفه مرة واحدة على حاوية ويمكن لأبنائها الربط عبر `$field` وحده:

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

إذا لم يقدم أي سلف `$model`، يتلقى الابن المرتبط `undefined` ويرمي استثناءً عند قراءة الحقل. هذا مقصود: عنصر تحكم له `$field` بلا نموذج لا يملك قيمة يعرضها أو يكتبها، لذا يظهر سوء التكوين فوراً بدلاً من عرض إدخال فارغ. أما `$field` الذي يُحل إلى `null` فمختلف — إذ تُنشئ الحاوية `{}` في ذلك الموضع ويبقى الابن مرتبطاً.

### صيغ مسار الحقل

يستخدم `$field` الترميز نفسه المستخدم في `@hxbl/data`، ويُحل مقابل `$model` الخاص بالمكوّن:

| الصيغة | مثال | المعنى |
|------|---------|---------|
| مسار نقطي | `user.name` | نسبي إلى `$model` |
| نقطي نسبي | `./name`، `../name` | ينزل من `$model` / يصعد منه |
| مطلق | `/user.name` | من الجذر التفاعلي؛ والمقاطع لا تزال تستخدم `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

الثلاثة تربط الحقل نفسه. أحرف البدل (`*`) أنماط أحداث فقط؛ ولا تُقبل في `$field`.

### خصائص الحالة التفاعلية

تقبل `$visible` و`$disabled` و`$readonly` ثلاث صيغ:

- `boolean` — قيمة ثابتة.
- `(model) => boolean` — تُقيَّم عند التركيب وعند تغير هويتها؛ ولا يُعاد تقييمها عند تغيرات النموذج، لذا تناسب القيم التي تبقى ثابتة طوال عمر عرض الأب.
- `{on, handle, default}` — مراقب. `on` مسار في النموذج أو مصفوفة مسارات، و`handle(event, model, context)` يُنفَّذ عند تغير أحدها، و`default` يوفّر القيمة الابتدائية. `$visible` افتراضياً `true`؛ و`$disabled` و`$readonly` افتراضياً `false`.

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

تأتي القيمة الابتدائية من `default`؛ ولا يُنفَّذ `handle` لاشتقاقها. يجب أن يعامل معالج المراقب النموذج كقيمة للقراءة فقط.

### اشتراكات دقيقة

تشترك المكوّنات في المسارات التي تستخدمها فعلاً، عبر `ERO.on`. يحوّل `useDataMonitor` خصائص الحالة أعلاه إلى اشتراكات على مساراتها المعلنة ويستدعي `forceUpdate()` فقط عندما يتغير `visible` / `disabled` / `readonly` فعلاً، أو عندما يطلب معالج `$change` إعادة رسم. تشترك روابط القيم في مسار `$field` الخاص بها مباشرةً — فمثلاً يسجّل `HxLabel` مستمعاً على المسار المرتبط حتى تحدّث الكتابات الخارجية على النموذج النص.

لذلك يُوقظ التعديل المكوّنات المرتبطة بذلك المسار، لا شجرة React بأكملها. لهذا السبب يمكن مشاركة نموذج كبير بين مكوّنات كثيرة دون تحويل كل ضغطة مفتاح إلى عرض لكامل الشجرة. الثمن أن النموذج ليس حالة React: فلن يلاحظ React تعديلاً مباشراً ما لم يكن المكوّن مشتركاً فيه.
