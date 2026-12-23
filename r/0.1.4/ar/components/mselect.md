# MSelect

## الاستخدام الأساسي

قائمة اختيار متعدد منسدلة مبنية على [Select](/components/select) الفردية — نفس النافذة المنبثقة والتصفية وسلوك لوحة المفاتيح، مع دلالات اختيار متعدد: قيمة النموذج مصفوفة من قيم الخيارات المحددة، وتتبدّل التحديدات في النافذة المنبثقة، وتُعرض الخيارات المحددة كشارات قابلة للإزالة في حقل الإدخال.

يضيف `HxWithCheckMSelect` التحقق (انظر [WithCheck](/components/with-check)).

يمكن أن تكون قيمة النموذج بأي شكل عبر المحوّلات `toModel`/`fromModel`؛ وبدونها يحمل الحقل مصفوفة التحديد البسيطة. يكتب التحديد الفارغ `(void 0)` في النموذج.

في الوضع المدمج تُعرض الخيارات المحددة على سطر واحد؛ وتُطوى الخيارات الفائضة في شارة `+N`. وفي الوضع الافتراضي (غير المدمج) يُعرض كل خيار محدد كشارة مع زر إزالة.

Delete (أو Backspace على Mac) على **حقل اختيار الإدخال** يمسح **كل** التحديدات عبر `clearValue()` — ويتطلب هذا المسار `clearable`. وعلى **شارة** فردية يزيل ذلك التحديد الواحد — زر إزالة الشارة وDelete / Backspace على مستوى الشارة يتطلبان فقط ألا يكون المكوّن `$disabled`، بغض النظر عن `clearable`. تُعلَّم الخيارات المحددة بأيقونة تحقق في النافذة المنبثقة، وفي الوضع المدمج تُرتَّب أيضًا في الأعلى (ويفرض ترتيب الخيارات، عند تمكينه، داخل كل مجموعة).

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## الخصائص

مثل [خصائص Select](/components/select#props)، إضافةً إلى:

القيمة الافتراضية لـ `clearable` هي `true` في `HxMSelect` (القائمة الفردية ليس لها افتراضي)؛ كوّنها عامًّا عبر `configHxMSelect({ clearable: false })`.

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | حوّل مصفوفة العرض المحددة إلى قيمة النموذج |
| `fromModel` | `(value, context) => Array<any>` | — | حوّل قيمة النموذج إلى مصفوفة العرض المحددة |
| `compact` | `boolean` | `false` | عرض بسطر واحد مع طيّ الفائض في شارة `+N`؛ تُرتَّب الخيارات المحددة في الأعلى في النافذة المنبثقة |

مدعومة أيضًا (بنفس المعاني في `HxSelect`): `downIcon`، `placeholderKey`، `filterPlaceholderKey`، `optionsOnLoadKey`، `noOptionsKey`، `optionsDependsOn`، `onOptionsChange` (الافتراضي `'clear'`)، `enterToOpenPopup` (الافتراضي `false`)، `spaceToOpenPopup` (الافتراضي `true`)، `sameWidthAtMinimum` (الافتراضي `true`).

لا توجد خاصية `maxChecked` في `HxMSelect`؛ فـ `HxMCheckbox` فقط هو الذي يقيّد عدد التحديدات. تبقى النافذة المنبثقة مفتوحة أثناء تبديل الخيارات، وتُقارَن الخيارات بـ `==` غير الصارم.

## خصائص النافذة المنبثقة (HxMSelectPopup)

مثل [خصائص نافذة Select المنبثقة](/components/select#popup-props-hxselectpopup)، مع قيم المفاتيح الافتراضية نفسها للتدويل كما في القائمة الفردية.

## التنقل بلوحة المفاتيح

مثل [تنقل Select بلوحة المفاتيح](/components/select#keyboard-navigation)، مع اختلافين: Delete / Backspace على الإدخال يمسح **كل** التحديدات (وDelete / Backspace على مستوى الشارة يزيل تلك الشارة فقط)، وTab على المشغّل يركز حقل التصفية فقط في الوضع المدمج أو عندما لا يُحدَّد شيء — ومع وجود شارات مُعروضة تشارك الشارات في ترتيب Tab الافتراضي.

## نظام الأحداث الداخلي

يحاكي `EventEmitter` الخاص بـ Select تحت أسماء `EvtHxMSelect_*`:
- `EvtHxMSelect_OptionSelectedChange` — نقر/تبديل خيار (الإدخال يحدّث النموذج)
- `EvtHxMSelect_OptionDeselect` — إزالة خيار عبر زر إزالة الشارة (النافذة المنبثقة تمسح علامتها النشطة)
- `EvtHxMSelect_OptionDeselectAll` — مسح كل التحديدات (النافذة المنبثقة تمسح كل العلامات النشطة)
- `EvtHxMSelect_HoverPreviousOption` — السهم لأعلى
- `EvtHxMSelect_HoverNextOption` — السهم لأسفل
- `EvtHxMSelect_SelectHoverOption` — Enter على المميّز
- `EvtHxMSelect_ClosePopup` — Escape أو النقر خارجًا
- `EvtHxMSelect_GetSelect` — المشغّل يطلب عقدة DOM للقائمة
- `EvtHxMSelect_GetFilterInput` — المشغّل يطلب عقدة DOM لحقل التصفية

## التكوين العام

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

متاح أيضًا عبر واجهة الإعدادات المتسلسلة: `HxSettings.mSelect({...})`.

## خيارات غير متزامنة

## مع التحقق

يُشغَّل التحقق عند التغيير. امسح التحديد بزر ×.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
