# OptionsLabel

## الاستخدام الأساسي

مكوّن عرض يحوّل قيمة مربوطة (مفردة أو مصفوفة) إلى تسميات الخيارات. يستخدم نفس خط أنابيب الخيارات الذي يستخدمه `HxSelect` (مصفوفة ثابتة أو دالة خيارات متزامنة/غير متزامنة). يُعرض كـ `<span>`.

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

يُعرض الخيار المطابق كـ `option.selectedLabel ?? option.label`. مطابقة القيم ليست صارمة (`==`)، لذا تُطابق القيمة الرقمية في النموذج قيمة رقمية في الخيار. تُعكس القيمة المطابقة أيضاً على السمة `data-hx-options-label-value`.

## الحالات (`data-hx-options-label-state`)

| الحالة | الشرط | المحتوى |
|-------|-----------|---------|
| `loading` | لم تُحَل الخيارات بعد | `optionsOnLoadKey` |
| `no-options` | أُعيدت الخيارات كمصفوفة فارغة | `noOptionsKey` |
| `no-value` | القيمة المربوطة null/undefined | فارغ |
| `option-found` | طابقت قيمة مفردة، أو طابقت كل قيم المصفوفة | التسمية (أو التسميات) المطابقة، وتُدمج المصفوفة بـ `,` |
| `some-option-not-found` | مصفوفة بمطابقات جزئية | التسميات المطابقة فقط، وتُتجاهل القيم المفقودة |
| `option-not-found` | قيمة مفردة غير مطابقة، أو مصفوفة بلا أي مطابقة | `optionNotFoundKey` (مفردة) / فارغ (مصفوفة) |

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي (مطلوب) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار القيمة المطلوب عرضها |
| `options` | `HxSelectOptions<T>` | — | مصدر الخيارات: مصفوفة ثابتة أو دالة متزامنة أو غير متزامنة |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | مسارات النموذج التي تطلق إعادة تحميل الخيارات |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | تعديل القيمة عند إعادة تحميل الخيارات عبر `optionsDependsOn`؛ مع `'clear'` تؤدي إعادة التحميل إلى تعيين القيمة إلى `null` كلما كانت غير null (وليس فقط عندما تختفي من الخيارات الجديدة) |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | نص حالة التحميل |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | نص حالة عدم وجود خيارات |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | نص حالة عدم العثور على الخيار |

## التكوين العام

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## قيم المصفوفة

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```
