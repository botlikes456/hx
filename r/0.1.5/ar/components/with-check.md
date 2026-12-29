# WithCheck

## الاستخدام الأساسي

HOC للتحقق ومكوّن رسالة مستقل. يتحقق من بيانات النموذج عبر دوال `handle` مخصّصة تُستثار بمراقبة الحقول التفاعلية.

---

## HxWithCheck (HOC)

يغلّف أي مكوّن تفاعلي بالتحقق. يشترك داخليًا في تغييرات الحقول عبر `ERO.on()`، ويستدعي دالة `handle` عندما تتغير الحقول المراقَبة، ويعرض النتيجة كرسالة خطأ/تحذير أسفل المكوّن المغلَّف.

هناك نقطتا دخول:

- `HxWithCheckWithSupplyOn(C, options)` يوفّر مسار المراقبة عند الإنشاء عبر `options.$supplyOn` المطلوب.
- `HxWithCheck(C)` يوفّر `$supplyOn` لكل نسخة عبر الخصائص.

عند وجود كليهما، تكون `options.$supplyOn` عند الإنشاء لها الأولوية على خاصية النسخة.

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

مع `HxWithCheck(C)`، مرّر `$supplyOn` على كل نسخة بدلًا من ذلك:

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

### الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي |
| `$check` | `DynamicCheck` | — | فحص التحقق (قاعدة واحدة)، انظر DynamicCheck أدناه |
| `$supplyOn` | `(props: P) => string \| string[]` | — | يُعيد مسار (مسارات) الحقل للمراقبة؛ يُستخدم كـ `on` للفحوصات التي تحذف `on` الخاص بها. متاح على `HxWithCheck`؛ خيارات الإنشاء لها الأولوية |
| `alwaysKeepMessageDOM` | `boolean` | `false` | اعرض عنصر DOM للرسالة دائمًا لمنع انزياح التخطيط |
| `$domCheckBox` | HTML attributes | — | سمات إضافية على `<div>` الغلاف |
| `$domCheckMsg` | HTML attributes | — | سمات إضافية على `<span>` الرسالة |

تُقبل كذلك كل خاصية من خصائص المكوّن المغلَّف وتُمرَّر إليه. يحلّ الـ HOC `$visible` و`$disabled` و`$readonly` بنفسه — بالصيغ نفسها من منطقي / دالة / مراقب كما في أي مكوّن آخر (تُقيَّم صيغة الدالة عند التركيب / إعادة عرض المكوّن الأصلي ولا تتبع تغييرات النموذج؛ استخدم صيغة المراقب للتغييرات المدفوعة بالنموذج) — ويمرّر القيم المنطقية المحلولة للأسفل، لذا يتفق المكوّن المغلَّف و`<div>` الغلاف دائمًا على الحالة. تُستهلك خصائص التخطيط (`fGrow`، `fAlignSelf`، `gRow`، `gRows`، `gCol`، `gCols`، `gJustifySelf`، `gAlignSelf`) بواسطة الغلاف بدلًا من المكوّن المغلَّف، وتُكتب `data-hx-visible` و`data-hx-disabled` و`data-hx-readonly` المحلولة على `<div data-hx-with-check-box="">` الخاص بغلاف التخطيط إلى جانبها، حتى يمكن تنسيق الغلاف من الخارج. يحمل الغلاف أيضًا `data-hx-with-check=""`، لكن فقط عندما تُعلَن قاعدة `$check`.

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

تأخذ `$check` قاعدة واحدة. شغّل عدة فحوصات للحقل نفسه داخل `handle` واحد وأعِد أول فشل؛ وعندما يعتمد الفحص على حقول أخرى، اذكرها جميعًا في `on`.

- **`on`**: أي مسار (مسارات) حقل في النموذج يجب مراقبته. عند حذفه، يستخدم الـ HOC `$supplyOn` — خيار الإنشاء في `HxWithCheckWithSupplyOn` أو خاصية `$supplyOn` في `HxWithCheck` (عادةً `$field` للمكوّن المغلَّف). بدونهما، لا تعمل القاعدة عند تغيّر القيم: يُسجَّل تحذير، ولا تعمل القاعدة إلا عند [إرسالها يدويًا](#manual-check). المكوّنات المبنية مسبقًا فقط (المُنشأة بـ `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`) توفّر `$field` تلقائيًا.
- **`handle`**: يُستدعى عند تغيّر حقل مراقَب وعند إرسال القاعدة يدويًا. أعِد `undefined` للنجاح، أو `string` لرسالة خطأ، أو `{ level, message }` لرسائل مستوى التحذير/الخطأ (تحذير=أصفر، خطأ=أحمر).
- **`scopes`**: تحدّ القاعدة بالإرسالات اليدوية التي تسمّي أحد هذه النطاقات؛ تتجاهلها تغييرات القيم. انظر [الفحص اليدوي](#manual-check).

### أنماط شائعة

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

عندما تكون `true`، يوجد عنصر DOM للرسالة دائمًا (بنص فارغ عند عدم وجود خطأ). يمنع ذلك انزياح التخطيط عند ظهور رسائل التحقق أو اختفائها.

لا ينطبق إلا عند إعلان قاعدة `$check`: بدون `handle` غير فارغ لا يكون للعلامة أي تأثير، ولا يُعرض أي DOM للرسالة إطلاقًا.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### الفحص اليدوي

يسجّل كل مكوّن متحقَّق منه قاعدته لدى المزوّد، لذا فإن استدعاءً واحدًا يشغّلها جميعًا، مثلًا عند الإرسال. يشغّل `useHxContext().checks.check(callback, options?)` القواعد المسجَّلة ويحدّث رسائلها. تتلقى دالة رد النداء كائنًا واحدًا وتُستدعى بشكل غير متزامن: عندما تُعيد قاعدة رسالة، تستدعي `callback({ hasError: true, errors })` بعد تشغيل كل القواعد وعرض الرسائل؛ وعندما لا تُعيد أي قاعدة رسالة، تستدعي `callback({ hasError: false })` بمجرد تشغيل القواعد. تقبل `options` النطاقات `scopes` (الصيغ نفسها كـ `$check.scopes`)، إضافةً إلى `autofocus` و`ignoreWarn`، وقيمهما الافتراضية تأتي من `configHxWithCheckContext`.

- `hasError` بقيمة `true` عندما تُعيد قاعدة واحدة على الأقل رسالة. المستوى `warn` يُحتسب.
- يسرد `errors` النتائج بالترتيب الذي شُغّلت به القواعد، كل منها `{ error, context, el }`: قيمة `HxCheckResultWithLevel`، وسياق المكوّن الذي أثارها، وعنصر رسالته.
- `el` يساعد فقط في التمرير إلى الرسالة أو تركيزها. هو عنصر الرسالة بمجرد عرض ذلك العنصر، ويكون غائبًا عندما لا تعرض القاعدة رسالة.
- يحدّد `scopes` القواعد التي تُشغَّل. القاعدة التي لديها `scopes` تعمل فقط لإرسال يسمّي أحدها. القاعدة التي تحتوي `HxAnyCheckScope` في `scopes` أو التي بلا `scopes` تعمل في كل إرسال. الإرسال الذي بلا `scopes` أو الذي يحتوي `HxAnyCheckScope` في مصفوفته يشغّل كل القواعد.

لكل قاعدة ميزانية استدعاء مقدارها `invokeTimeout` (الافتراضي 100 مللي ثانية، والحد الأدنى 100). القاعدة التي ترمي بشكل متزامن، أو لا تُبلغ بالعودة ضمن الميزانية، تُفشِل الإرسال بشكل مغلق: تتلقى دالة رد النداء `{ hasError: true, errors: [] }`. `errors` فارغة عمدًا بدلًا من كونها قائمة جزئية، لذا تعامل مع `hasError: true` بلا أخطاء على أنها «تعذّر تقييم قاعدة».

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

تتلقى القاعدة حدث تغيير يكون `pathToParent` فيه هو `HxManualCheckField`، لأن أية قيمة لم تتغير.

---

## HxCheckMessage

رسالة تحقق مستقلة — مفيدة عندما يجب أن تظهر الرسالة منفصلة عن حقل الإدخال، أو للتحقق عبر الحقول غير المرتبط بحقل إدخال واحد.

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

### الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي |
| `$check` | `DynamicCheck` | — | فحص التحقق (قاعدة واحدة) |
| `$checkProps` | `P` | — | خصائص تُمرَّر إلى `$supplyOn` |
| `$supplyOn` | `(props: P) => string \| string[]` | — | يُعيد مسار (مسارات) الحقل للمراقبة؛ يُستخدم كـ `on` للفحوصات التي لا تحدد `on` الخاص بها |
| `alwaysKeepMessageDOM` | `boolean` | `false` | اعرض DOM الرسالة دائمًا |

أثناء عرض رسالة، يحمل العنصر `data-hx-checked="warn"` أو `data-hx-checked="error"`.

---

## المكوّنات المتحقَّق منها المبنية مسبقًا

أُنشئ كل منها عبر `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` (أما نوعا textarea وupload فهما أغلفة مكتوبة يدويًا). تقبل كل خصائص المكوّن الأساسي إضافةً إلى `$check` و`alwaysKeepMessageDOM` و`$domCheckBox` و`$domCheckMsg`:

| المكوّن | الأساس |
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

## إنشاء مكوّن متحقَّق منه مخصّص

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

عند توفير `$supplyOn` — سواء كخيار الإنشاء في `HxWithCheckWithSupplyOn` أو كخاصية النسخة في `HxWithCheck` — فإن أي `DynamicCheck` تحذف `on` ستستخدمها كمسار مراقبتها. إذا وُفِّر كلاهما، يفوز خيار الإنشاء. هكذا يعمل `HxWithCheckInput` — يُستنتج `on` من `$field`.

## التكوين العام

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
