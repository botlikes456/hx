# Select

## الاستخدام الأساسي

قائمة اختيار منسدلة بخيارات تصفية وترتيب ومسح اختيارية. تستخدم `HxPopup` داخليًا للتموضع.

يضيف `HxWithCheckSelect` التحقق (انظر [WithCheck](/components/with-check)).

تُقصّ التسميات الطويلة المختارة بعلامة حذف (سطر واحد).

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
/>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل النموذج |
| `options` | `HxSelectOptions<T>` | — | مصدر الخيارات ([انظر Common](/components/common#select-options)) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | أعد تحميل الخيارات عند تغيّر المسار (المسارات) المحددة |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | ما يُفعل بالقيمة الحالية عند تغيّر الخيارات |
| `clearable` | `boolean` | — | اعرض زر مسح/X لإعادة ضبط القيمة؛ يمكّن أيضًا Delete (وBackspace على Mac) |
| `filter` | `boolean \| undefined` | — | اعرض حقل التصفية. عند حذفه يظهر بمجرد وصول عدد الخيارات إلى `filterWhenOptionExceed`؛ و`false` يعطّله |
| `sort` | `boolean` | — | رتّب الخيارات أبجديًا حسب التسمية |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | اعرض تسمية عنصر التحكم المغلق من الخيار المحدد (ولا يزال حقل `selectedLabel` الخاص بالخيار نفسه له الأولوية) |
| `placeholder` | `boolean` | `true` | هل يُعرض نص النائب عندما لا يُحدَّد شيء |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | نص النائب أو مفتاح التدويل |
| `downIcon` | `ReactNode` | — | أيقونة القائمة المنسدلة المخصّصة |
| `showSelectedOnPopupOpen` | `boolean` | `true` | مرّر إلى / أمِّز التحديد الحالي عند الفتح |
| `filterWhenOptionExceed` | `number` | `8` | مكّن التصفية تلقائيًا عندما يكون عدد الخيارات **>=** هذه القيمة (التكوين يقيّدها إلى 8 على الأقل) |
| `minPopupWidth` | `number` | — | الحد الأدنى لعرض النافذة المنبثقة (px) |
| `maxPopupHeight` | `number` | `258` | الحد الأقصى لارتفاع النافذة المنبثقة (px)؛ التكوين يقيّده إلى 200 على الأقل |
| `sameWidthAtMinimum` | `boolean` | `true` | النافذة المنبثقة بعرض المشغّل على الأقل |
| `enterToOpenPopup` | `boolean` | `false` | يفتح Enter النافذة المنبثقة عندما تكون مغلقة |
| `spaceToOpenPopup` | `boolean` | `true` | تفتح المسافة النافذة المنبثقة عندما تكون مغلقة |
| `popupPosition` | `'top' \| 'bottom'` | — | افرض النافذة المنبثقة أسفل / أعلى المشغّل بدلًا من الاكتشاف التلقائي |
| `popupAlignTo` | `'left' \| 'right'` | — | افرض المحاذاة الأفقية مع المشغّل؛ منطقية، لذا تنعكس في RTL |
| `zIndex` | `number` | — | z-index للنافذة المنبثقة |
| `gapToEdge` | `number` | — | الحد الأدنى للفجوة بين النافذة المنبثقة وحافة **منفذ العرض** (px) |

## خصائص النافذة المنبثقة (HxSelectPopup)

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | التسمية أثناء تحميل الخيارات غير المتزامنة |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | التسمية عند عدم تطابق أي خيارات |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | نائب حقل التصفية |

التصفية هي مطابقة جزء من التسمية غير حسّاسة لحالة الأحرف، تُجرى في جهة العميل على الخيارات المحمّلة؛ والكتابة في حقل التصفية لا تُعيد الاستعلام من مصدر الخيارات. ينجو نص التصفية من تغيّر الخيارات: فعند وصول خيارات جديدة يبقى النص ويُطبَّق عليها مجددًا. وعندما يتقلص تحميل لاحق للخيارات إلى ما دون `filterWhenOptionExceed`، يُخفى حقل التصفية ويُمسح نصه، مع استعادة أي خيارات مخفية.

## التنقل بلوحة المفاتيح

- **السهم لأعلى / لأسفل** — مع إغلاق النافذة المنبثقة يفتحها؛ ومع فتحها ينقل التمييز (تلاعب سمات DOM يتجنب إعادة العرض في القوائم الكبيرة). تُتخطى الخيارات المعطّلة
- **Enter** — يحدّد الخيار المميّز؛ ومع إغلاق النافذة المنبثقة يفتحها فقط عندما تكون `enterToOpenPopup` مضبوطة
- **المسافة** — مع إغلاق النافذة المنبثقة يفتحها عندما تكون `spaceToOpenPopup` مضبوطة؛ ومع فتحها يحدّد
- **Escape** — يغلق النافذة المنبثقة
- **Delete** / **Backspace (Mac)** — يمسح القيمة عندما تكون `clearable` مفعّلة
- **Tab** — لا يوجد فخ تركيز: على المشغّل ينقل Tab التركيز إلى حقل التصفية؛ وفي التصفية يعيد Shift+Tab إلى المشغّل وينقل Tab إلى العقدة القابلة للتركيز التالية

## نظام الأحداث الداخلي

تستخدم القائمة `EventEmitter` للتواصل بين المشغّل والنافذة المنبثقة:
- `EvtHxSelect_OptionSelect` — نقر/تحديد خيار
- `EvtHxSelect_HoverPreviousOption` — السهم لأعلى
- `EvtHxSelect_HoverNextOption` — السهم لأسفل
- `EvtHxSelect_SelectHoverOption` — Enter على المميّز
- `EvtHxSelect_ClosePopup` — Escape أو النقر خارجًا
- `EvtHxSelect_GetSelect` — المشغّل يطلب عقدة DOM للقائمة
- `EvtHxSelect_GetFilterInput` — المشغّل يطلب عقدة DOM لحقل التصفية

## أحداث DOM الأصلية

يمرّر حقل الإدخال المشغّل والنافذة المنبثقة كل أحداث DOM القياسية، لكنك نادرًا ما تحتاجها عمليًا — يُدار الاختيار عبر ربط `$model`/`$field`، ويُعالَج التنقل بلوحة المفاتيح داخليًا. استخدم `onFocus`/`onBlur` إذا احتجت إلى تتبع حالة التركيز.

## التكوين العام

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## خيارات غير متزامنة

## مع التحقق

يُشغَّل التحقق عند التغيير. اختر بلدًا، ثم امسحه بزر ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```
