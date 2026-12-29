# FormatInput

## الاستخدام الأساسي

حقل إدخال منسق للأعداد والأعداد الصحيحة والتواريخ والأوقات والتواريخ مع الأوقات. يُنشأ عبر `HxInputBox(HxFormatInputDispatcher)`. يرث كل خصائص HOC الخاصة بـ `HxInputBox`، بما في ذلك مصفوفتي `prefix` / `suffix`.

تضيف `HxWithCheckFormatInput` التحقق (انظر [WithCheck](/components/with-check)).

```tsx
// Unsigned grouped integer, max 7 digits
<HxFormatInput $model={form} $field="amount" pattern="@nugd7" />

// Signed decimal, 5 integer + 2 fraction digits
<HxFormatInput $model={form} $field="price" pattern="@nd5f2" />

// Unsigned, grouped, padded to 2 fixed fraction digits
<HxFormatInput $model={form} $field="total" pattern="@nugd7f2x" />

// Date: year/month/day order
<HxFormatInput $model={form} $field="birthDate" pattern="@d/ymd" />

// Date: month/day/year with dash separator
<HxFormatInput $model={form} $field="eventDate" pattern="@d-mdy" />

// DateTime with seconds
<HxFormatInput $model={form} $field="createdAt" pattern="@d/ymd :hns" />

// Time only
<HxFormatInput $model={form} $field="startTime" pattern="@d:hns" />

// Integer bounded by min/max, zero-padded to 2 digits
<HxFormatInput $model={form} $field="hour" pattern="@iu23z" />

// Integer in an all-negative domain
<HxFormatInput $model={form} $field="temp" pattern="@il-100u-10" />

// Show character placeholders on empty (datetime option, not a prop)
<HxFormatInput $model={form} $field="date" pattern="@d/ymd"
                options={{charPlaceholderOnEmpty: true}} />
```

## الخصائص

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | سلسلة النمط أو كائن نمط محلَّل |
| `options` | `HxFormatInputDateTimeOptions` | — | للتاريخ/الوقت فقط: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | تحديد كل النص عند التركيز |
| `emitChangeOnBlur` | `boolean` | `false` | يُكتب النموذج بصمت في كل تغيير؛ ويُطلق حدث التغيير عند فقدان التركيز أو Enter |
| `emitChangeDelay` | `number` | `150` | التأخير قبل إطلاق حدث التغيير عندما تكون `emitChangeOnBlur` هي `false`؛ و`0` يُطلقه تزامنيًا |
| `toModel` | `(display, context) => model` | يوفره الكيت | يحوّل نص العرض إلى قيمة نموذج؛ وكل كيت يثبت محوّله الخاص |
| `fromModel` | `(model, context) => display` | يوفره الكيت | يحوّل قيمة النموذج إلى نص العرض؛ وكل كيت يثبت محوّله الخاص |

بالإضافة إلى كل خصائص HOC الخاصة بـ `HxInputBox`: `$model` و`$field` و`placeholder` و`prefix` و`suffix` و`$disabled` و`$readonly` و`$domInputBox`. سمة `type` الأصلية ثابتة على `"text"`.

`forceUseEnFormat` و`datetimeCharPlaceholderOnEmpty` هما **مفتاحان في التكوين العام**، لا خاصيتان للمكوّن. المكافئ لكل نمط لفرض EN هو الرمز `e`؛ وراية النص الإرشادي للتاريخ/الوقت لكل نسخة تعيش في `options.charPlaceholderOnEmpty`.

النمط غير المعروف يتدهور بصمت إلى `HxInput` عادي ويسجل خطأ في وحدة التحكم.

## صيغة نمط الأعداد

الترتيب الثابت: `@n[u][g][d{N}][f{N}[x]][e]`. و`@n` المجردة صالحة.

| Token | Description |
|-------|-------------|
| `u` | غير موقّع — بلا سالب بادئ |
| `g` | تجميع — فواصل الآلاف |
| `d{N}` | الحد الأقصى لأرقام الجزء الصحيح (`d0` تعني أن الجزء الصحيح يجب أن يكون `0`) |
| `f{N}` | الحد الأقصى لأرقام الكسر |
| `x` | عرض ثابت: حشو **عرض النموذج** إلى `N` رقمًا كسريًا على الأقل. تُحفظ أرقام الكسر الزائدة في النموذج؛ ويظل الإدخال المكتوب مقيَّدًا بـ `N` |
| `e` | فرض لغة `en` للفواصل/التجميع |

تتبع فواصل التجميع والفاصلة العشرية اللغة الحالية (`333` غربي أو `223` هندي)؛ و`e` تفرض `en`. تقطع تنسيقات الأعداد بدلًا من التقريب. حدود `d` / `f` هي حراس تحرير — وقيمة النموذج خارج النطاق تُعرض دون تعديل.

أمثلة:
- `@nugd7` → عدد صحيح غير موقّع ومجمّع، بحد أقصى 7 أرقام
- `@nd5f2` → عدد عشري موقّع، 5 أرقام صحيحة + 2 كسرية
- `@nugd7f2x` → غير موقّع، مجمّع، يُحشى العرض إلى رقمين كسريين

تُعيد `toModel` عددًا (`number`) عندما يكون التحويل بلا خسارة، وإلا فالسلسلة القياسية. النص غير الصالح يمر كما هو.

## صيغة نمط الأعداد الصحيحة

النمط: `@i[l{low}][u{upper}][z]`

نمط خفيف للأعداد الصحيحة العادية — لا قواعد إشارة، ولا تجميع، ولا كسور عشرية. يلزم حد واحد على الأقل (`l` / `u`)؛ و`@i` المجردة تتدهور.

| Token | Description |
|-------|-------------|
| `l{low}` | أقل قيمة مسموحة، قد تكون سالبة. عند حذفها = `0`، أو `-Infinity` عندما تكون `u` سالبة |
| `u{upper}` | أعلى قيمة مسموحة، قد تكون سالبة؛ عند حذفها = بلا حد |
| `z` | حشو العرض بالأصفار إلى عرض أرقام `upper`؛ يُتجاهل عندما يكون `min < 0` أو كان `max` بلا حد |

ملاحظات السلوك:
- يُفعَّل الإدخال السالب بالنطاق: عندما يكون `min < 0` (مثل `@il-5u59`) يصبح السالب البادئ قابلًا للكتابة.
- `max` سالب وحده (`@iu-10`) يعني بلا حد من الأدنى: النطاق هو `(-∞, -10]`.
- تُقارن الحدود كسلاسل، لذا القيم بأي مقدار دقيقة؛ والقيم التي تتجاوز `Number.MAX_SAFE_INTEGER` تبقى سلاسل في النموذج.

أمثلة:
- `@iu23z` → إدخال ساعة 0-23، محشو إلى رقمين
- `@il-100u-10` → نطاق سالب بالكامل
- `@iu-10` → أي قيمة أقل من -10

## صيغة نمط التاريخ والوقت

النمط: `@d[/-ymd ][:hns]`. تحدد الأحرف بعد `@d` ترتيب العرض والفواصل.

- `y` سنة، `m` شهر، `d` يوم
- `h` ساعة، `n` دقيقة، `s` ثانية
- `/` و`-` و`:` فواصل؛ والمسافة تفصل التاريخ عن الوقت

تشمل الصيغ الصالحة `@d/ymd` و`@d-mdy` و`@d/ymd :hns` و`@d:hns` والصيغ المدمجة مثل `@dymd` و`@dhns` و`@d:h` و`@d:hn` و`@d:ns`. أثناء التحرير، يُقبل `.` بديلًا عن `/` و`-` و`:`، وتقوم `T` مقام المسافة.

قواعد التركيب (المخالفات تسجل خطأً وتتدهور):

- يجب أن تكون أجزاء التاريخ متجاورة: `yd` غير صالحة.
- يجب أن تكون أجزاء الوقت متجاورة وبترتيب `h < n < s`؛ و`s` تتطلب `n`.
- الفاصل يتطلب جزأين على الأقل في مجموعته.
- `h` مع أي جزء تاريخ تتطلب `d`.
- الدقيقة/الثانية بدون ساعة تمنع أجزاء التاريخ كليًا.
- فاصل المسافة يتطلب مجموعة تاريخ ومجموعة وقت معًا.

### خيارات التاريخ/الوقت وقيمة النموذج

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

تُصدر `toModel` دائمًا سلسلة `valueFormat` الكاملة؛ والأجزاء الغائبة من النمط المكتوب تأتي من `options.defaultValue`، وإلا من `0`. لذا فإن نمط الوقت فقط مثل `@d:hns` يكتب `0000/00/00T14:30:00` ما لم تضبط `valueFormat` (مثل `'h:n:s'`).

**لا يوجد تحقق من النطاق**: يُقبل `2024/13/40` ويمر محشوًا. ولا توجد أيضًا عناصر تحكم بخطوات الأسهم في أي كيت.

## سلوك آخر

- يبدأ النسخ (Copy) أولًا باعتماد أي قيمة عرض معلقة (عند تفعيل `emitChangeOnBlur`)، ثم يكتب **قيمة النموذج** (لا نص العرض) إلى الحافظة ويستدعي `preventDefault`.
- يُحظر الإسقاط (Drop) ما لم تمرر خاصية `onDrop`.
- عند فقدان التركيز يُشتق العرض من النموذج مرة أخرى ويُعاد كتابته عندما يختلف.
- بينما تكون تركيبة IME نشطة، يمر النص دون تصحيح من الكيت؛ وتُعتمد القيمة المصححة عند انتهاء التركيبة.
- حذف فاصل التجميع أو التاريخ عملية بلا أثر تحرّك المؤشر إلى ما بعدها؛ وBackspace وDelete يهبطان على جانبي فاصل مختلفين.
- الثوابت المصدَّرة: `HxFormatDefaultDatePattern` و`HxFormatDefaultTimePattern` و`HxFormatDefaultDateTimePattern`، إضافة إلى أصناف كيتات الأعداد/الأعداد الصحيحة/التاريخ والوقت والمحللات.

## أحداث DOM الأصلية

نفس الإرشادات العملية مثل [HxInput](/components/input): `onChange` / `onInput` متاحان لكنهما عادةً زائدان عن الحاجة — فتغييرات القيمة تُعالج بواسطة `$model` / `$field`. و`onFocus` / `onBlur` / `onKeyDown` هي الأكثر فائدة عمومًا.

## سباق الإطلاق المؤجل (قيد معروف)

مع `emitChangeOnBlur: false` و`emitChangeDelay` موجب (الافتراضي 150 ms)، يُحدَّث النموذج بصمت في كل ضغطة مفتاح بينما يُطلق حدث التغيير بعد التأخير. إذا تغيرت قيمة النموذج **خارجيًا** داخل تلك النافذة، فقد يحمل الحدث المؤجل قيمتي `old` / `new` قديمتين.

- **العرض** لا يتأثر أبدًا: فهو مشتق من قيمة النموذج أثناء العرض.
- فقط حمولة الحدث قد تكون قديمة؛ وعلى المستهلكين اعتبار النموذج مصدر الحقيقة.
- `emitChangeOnBlur: true` لا يملك هذا السباق — تُطلق الأحداث مرة واحدة عند فقدان التركيز.

## التكوين العام

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

تُعاد إعادة تعيين `datetimeValueFormat` دون شرط، لذا فإن استدعاء تكوين يحذفها يعيدها إلى القيمة الممررة (استخدم الكائن الكامل).

## كيتات الأنماط

الكيتات المدمجة: `HxFormatInputNumberPatternKit` و`HxFormatInputIntegerPatternKit` و`HxFormatInputDateTimePatternKit`، مسجلة في `HxFormatInputPatternKitsInner`. الصنف الأساسي المجرد غير مصدَّر من برميل الحزمة، لذا لا يمكن حاليًا تأليف كيتات مخصصة بتمديده؛ و`HxFormatInputPatternKitsInner.register(builder)` يقبل builder يعيد `[kit, remainingProps]` أو `false`.

## الكسر الثابت

## مع التحقق

يعمل التحقق عند التغيير. اكتب `0` أو امسح الحقل.

## أنماط التاريخ

تستخدم أنماط التاريخ البادئة `@d` وتتحكم في ترتيب الحقول والفواصل. أثناء التحرير، يُقبل `.` بديلًا عن `/` و`-` و`:`، وتقوم `T` مقام المسافة.

تبقى قيم النموذج في `options.valueFormat` (الافتراضي `y/m/dTh:n:s`)، بمعزل عن نمط العرض — فحقل `@d-mdy` أعلاه لا يزال يقرأ `2026/12/09` من النموذج ويعرضه بصيغة `12-09-2026`.

## مجموعة الأعداد الصحيحة

تستخدم أنماط الأعداد الصحيحة البادئة `@i` وهي أخف عمدًا من مجموعة الأعداد (`@n`): لا تجميع، ولا كسور، ولا رموز إشارة — فقط حدّ أدنى/أعلى اختياري وحشو بالأصفار. يلزم حد واحد على الأقل (`l` أو `u`)؛ و`@i` المجردة تتدهور. تُقارن الحدود كسلاسل، لذا تبقى القيم التي تتجاوز `Number.MAX_SAFE_INTEGER` دقيقة.

| Pattern | Meaning |
|---------|---------|
| `@iu23z` | 0–23، يُعرض بصفر بادئ (`09`) |
| `@il-100u-10` | نطاق سالب بالكامل، تصبح الإشارة قابلة للكتابة |
| `@iu-10` | غير محدود أدنى، حتى -10 |

قارن مع مجموعة الأعداد أدناه: `@nugd7` تجمّع الأرقام وهي غير موقعة؛ و`@nd5f2` تسمح بإشارة وكسرين عشريين.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({total: 98.5, price: 123.456});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 1234567, price: 123.45, total: 98.5});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
	</div>
);
```


#### Demo: date-patterns

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	ymd: '2026/12/09',
	mdy: '2026/12/09',
	datetime: '2026/12/09T10:30:45'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="@d/ymd"/>
		<HxFormatInput $model={model} $field="ymd" pattern="@d/ymd"/>
		<HxLabel text="@d-mdy"/>
		<HxFormatInput $model={model} $field="mdy" pattern="@d-mdy"/>
		<HxLabel text="@d/ymd :hns"/>
		<HxFormatInput $model={model} $field="datetime" pattern="@d/ymd :hns"/>
	</HxFlex>
);
```


#### Demo: integer-kit

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxFormatInput, HxLabel} from '@hxbl/components';

const model = ERO.reactive({hour: 9, offset: -20, amount: 1234567, price: 123.45});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 300}}>
		<HxLabel text="@iu23z — integer, 0-23, zero padded"/>
		<HxFormatInput $model={model} $field="hour" pattern="@iu23z"/>
		<HxLabel text="@il-100u-10 — integer, negative domain"/>
		<HxFormatInput $model={model} $field="offset" pattern="@il-100u-10"/>
		<HxLabel text="@nugd7 — number, grouped digits"/>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxLabel text="@nd5f2 — number, sign + decimals"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 10});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckFormatInput
			$model={model}
			$field="amount"
			pattern="@nugd7"
			$check={{handle: (_event, m) => ((m as {amount?: number}).amount ?? 0) > 0 ? void 0 : 'Amount must be greater than zero'}}
		/>
	</div>
);
```
