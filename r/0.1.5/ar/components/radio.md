# Radio

## الاستخدام الأساسي

زر اختيار فردي (radio) مربوط بحقل في النموذج.

يضيف `HxWithCheckRadio` التحقق (انظر [WithCheck](/components/with-check)).

```tsx
<HxRadio $model={form} $field="gender" values={['male', 'female']} text="Male" />

// Allow deselect by clicking the already-checked radio
<HxRadio
  $model={form} $field="option"
  values={['A', undefined]}
  allowUnchecked
  text="Option A"
/>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار الحقل في النموذج |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | القيمة الأولى = محددة، الثانية = غير محددة. العنصر الثالث الاختياري `(modelValue) => boolean` يُستدعى فقط عندما لا تساوي قيمة النموذج أياً من القيمتين الأوليين |
| `allowUnchecked` | `boolean` | `false` | يسمح بإلغاء تحديد زر اختيار محدد مسبقاً؛ ينطبق على النقر ولوحة المفاتيح |
| `text` | `ReactNode` | — | نص التسمية بجانب زر الاختيار |
| `enterToSwitchValue` | `boolean` | `false` | مفتاح Enter يبدّل القيمة |
| `spaceToSwitchValue` | `boolean` | `true` | مفتاح المسافة يبدّل القيمة |
| `$visible` | `VisiblePropValue<T>` | `true` | نفس الأشكال الثلاثة لـ `$disabled`، عبر `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | يحجب النقر ولوحة المفاتيح ويزيل عنصر التحكم من ترتيب Tab |
| `$change` | `ChangePropValue<T>` | — | مستمع (أو مستمعون) تُستدعى بـ `(event, model, context)` عند تغيّر مسار مُراقَب |

## العرض والأحداث

يعرض عنصر التحكم عنصر ARIA من نوع `<span role="radio">` وليس `<input>` أصلياً. لا يؤدي التبديل إلا إلى استدعاء `ERO.setValue` وإعادة العرض، لذا لا يُطلق حدث `change` أصلي — تفاعل عبر `$model` / `$field` أو `onClick` على الجذر.

## التكوين العام

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## السماح بإلغاء التحديد

## مع التحقق

يعمل التحقق عند التغيير. انقر على زر الاختيار المحدد مرة أخرى لإلغاء تحديده.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="option" values={['A', void 0]} allowUnchecked text="Option A"/>
		<HxRadio $model={model} $field="option" values={['B', void 0]} allowUnchecked text="Option B"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({gender: 'male'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="gender" values={['male', void 0]} text="Male"/>
		<HxRadio $model={model} $field="gender" values={['female', void 0]} text="Female"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckRadio
			$model={model}
			$field="option"
			values={['A', void 0]} allowUnchecked text="Choose A"
			$check={{handle: (_event, m) => (m as {option?: string}).option ? void 0 : 'An option is required'}}
		/>
	</div>
);
```
