# MCheckbox

## الاستخدام الأساسي

مجموعة مربعات اختيار متعددة التحديد. تعرض قائمة من مربعات الاختيار من مصدر خيارات.

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | نموذج تفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل النموذج (يحتوي مصفوفة من القيم المحددة) |
| `options` | `HxSelectOptions<T>` | — | مصدر الخيارات — مصفوفة ثابتة، أو دالة تعيد مصفوفة / promise ([انظر Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | إعادة تحميل الخيارات عند تغيّر المسار (أو المسارات) المحددة |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | ما يُفعل بالقيمة الحالية عند تغيّر الخيارات |
| `toModel` | `(value, context) => any` | — | تحويل مصفوفة العرض المحددة إلى قيمة النموذج |
| `fromModel` | `(value, context) => Array<any>` | — | تحويل قيمة النموذج إلى مصفوفة العرض المحددة |
| `maxChecked` | `number` | — | الحد الأقصى للتحديدات المتزامنة. عند بلوغ الحد، تصبح الخيارات غير المحددة معطّلة؛ أما المحددة فتبقى مفعّلة |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | اتجاه التخطيط |
| `lanes` | `number` | — | عدد أعمدة الشبكة، من 1 إلى 10 (لتخطيط `dir-x`، ويُتجاهل عندما يكون الاتجاه عموديًا) |
| `gapX` | size token | — | الفراغ الأفقي بين الخيارات |
| `gapY` | size token | — | الفراغ العمودي بين الخيارات |
| `enterToSwitchValue` | `boolean` | `false` | مفتاح Enter يبدّل القيمة |
| `spaceToSwitchValue` | `boolean` | `true` | مفتاح المسافة يبدّل القيمة |
| `$disabled` | `DisabledPropValue<T>` | — | يعطّل المجموعة بأكملها |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | نص حالة التحميل |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | نص حالة عدم وجود خيارات |

يعطّل `option.$disabled` خيارًا بعينه. يُكتب التحديد الفارغ كـ `(void 0)`، وتستخدم مساواة التحديد `==` المتساهل.

## التنقل بلوحة المفاتيح

لا يوجد تنقل بالأسهم على مستوى المجموعة. كل خيار موضع توقف مستقل في التنقل بالجدولة؛ ويبدّل Enter/Space الخيار الذي يحمل التركيز.

## العرض

يعرض كل خيار عنصر `<span role="checkbox">` من ARIA، وليس input أصليًا. نادرًا ما تكون مستمعات الأحداث الفردية مطلوبة — إذ تُدار عملية التحديد عبر ربط `$model`/`$field`.

## التكوين العام

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

تُحل `enterToSwitchValue` / `spaceToSwitchValue` لكل خيار من افتراضيات مربع الاختيار — فاضبطهما عبر `configHxCheckbox`، وليس `configHxMCheckbox`. يتوفر متغير مغلّف مسبقًا `HxWithCheckMCheckbox` (انظر [WithCheck](/components/with-check)).

## انظر أيضًا

- [HxMRadio](/components/mradio) — متغير اختيار مفرد بنمط راديو
- [HxSelectOptions](/components/common#select-options) — مرجع نوع الخيارات

## مسارات أفقية

## مع التحقق

يعمل التحقق عند التغيير. ألغِ تحديد كل خيار.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
