# MRadio

## الاستخدام الأساسي

مجموعة أزرار اختيار فردي (radio) لاختيار قيمة واحدة. تعرض قائمة من أزرار الاختيار انطلاقاً من مصدر للخيارات.

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
/>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار الحقل في النموذج |
| `options` | `HxSelectOptions<T>` | — | مصدر الخيارات ([انظر Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | إعادة تحميل الخيارات عند تغيّر المسار (أو المسارات) المحدد |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | ما يُفعل بالقيمة الحالية عند تغيّر الخيارات |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | اتجاه التخطيط |
| `lanes` | `number` | — | عدد أعمدة الشبكة، من 1 إلى 10 (لتخطيط `dir-x`، ويُتجاهل عندما يكون الاتجاه عمودياً) |
| `gapX` | size token | — | الفراغ الأفقي بين الخيارات |
| `gapY` | size token | — | الفراغ العمودي بين الخيارات |
| `enterToSwitchValue` | `boolean` | `false` | مفتاح Enter يبدّل القيمة |
| `spaceToSwitchValue` | `boolean` | `true` | مفتاح المسافة يبدّل القيمة |
| `$disabled` | `DisabledPropValue<T>` | — | يعطّل المجموعة بأكملها |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | نص حالة التحميل |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | نص حالة عدم وجود خيارات |

`option.$disabled` يعطّل خياراً بعينه. مقارنة الاختيار صارمة باستخدام `===`. لا وجود لـ `toModel` / `fromModel`، ولا يوجد `allowUnchecked` على مستوى المجموعة — النقر على الخيار المحدد لا يلغي اختياره أبداً.

## التنقل بلوحة المفاتيح

لا يوجد تنقل بالأسهم على مستوى المجموعة. كل خيار نقطة تركيز (tab stop) مستقلة؛ يحدد Enter/Space الخيار الذي يحمل التركيز.

## العرض

يُعرض كل خيار كعنصر ARIA من نوع `<span role="radio">` وليس input أصلياً. نادراً ما تُحتاج مستمعات الأحداث الفردية — إذ يتولى ربط `$model`/`$field` التعامل مع الاختيار.

## التكوين العام

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

يُحدَّد `enterToSwitchValue` / `spaceToSwitchValue` لكل خيار من القيم الافتراضية لـ radio — لذا اضبطهما عبر `configHxRadio` وليس `configHxMRadio`. توجد نسخة `HxWithCheckMRadio` مُغلّفة مسبقاً (انظر [WithCheck](/components/with-check)).

## انظر أيضاً

- [HxMCheckbox](/components/mcheckbox) — نسخة الاختيار المتعدد
- [HxRadio](/components/radio) — زر اختيار فردي

## التخطيط العمودي

## مع التحقق

يعمل التحقق عند التغيير. اختر Large.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
