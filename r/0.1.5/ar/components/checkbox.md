# Checkbox

## الاستخدام الأساسي

مربع اختيار مفرد مرتبط بحقل نموذج. تُطابق القيمة مع زوج قيم قابل للتكوين.

يضيف `HxWithCheckCheckbox` التحقق (انظر [WithCheck](/components/with-check)).

```tsx
// Boolean toggle (checked=true, unchecked=false)
<HxCheckbox $model={form} $field="agreed" text="I agree to the terms" />

// Custom value pair
<HxCheckbox $model={form} $field="status" values={['active', 'inactive']} text="Active" />

// Custom checked test as the 3rd element
<HxCheckbox
  $model={form}
  $field="selectAll"
  values={[true, false, (modelValue) => isPartialSelection(modelValue)]}
  text="Select All"
/>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | نموذج تفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل النموذج |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | القيمة الأولى = محدّد، والثانية = غير محدّد. العنصر الثالث الاختياري `(modelValue) => boolean` يُستدعى فقط عندما لا تساوي قيمة النموذج أيًا من الأولين |
| `text` | `ReactNode` | — | نص التسمية المعروض بجوار مربع الاختيار |
| `enterToSwitchValue` | `boolean` | `false` | مفتاح Enter يبدّل القيمة |
| `spaceToSwitchValue` | `boolean` | `true` | مفتاح المسافة يبدّل القيمة |

## العرض والأحداث

يعرض عنصر التحكم `<span role="checkbox">` من ARIA، وليس `<input>` أصليًا؛ ويستدعي التبديل `ERO.setValue` ثم يعيد العرض. لذلك لا يُطلق حدث `change` أصلي — استجب عبر `$model` / `$field` أو `onClick` على الجذر.

يحجب `$disabled` النقر ولوحة المفاتيح ويزيل عنصر التحكم من ترتيب التنقل بالجدولة. `$visible` متاح عبر `HxEditSingleFieldProps`.

تُمرَّر جميع أحداث `<div>` القياسية — شائع الاستخدام: `onKeyDown`، و`onKeyUp`، و`onFocus`، و`onBlur`، و`onClick`، و`onMouseEnter`، و`onMouseLeave`.

## التكوين العام

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## زوج قيم مخصص

## مع التحقق

يعمل التحقق عند التغيير. ألغِ تحديد المربع.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({status: 'active'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="status" values={['active', 'inactive']} text="Active"/>
		<HxCheckbox $model={model} $field="status" values={['inactive', 'active']} text="Inactive"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true, subscribed: false});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="agreed" text="I agree to the terms"/>
		<HxCheckbox $model={model} $field="subscribed" text="Subscribe to updates"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckCheckbox
			$model={model}
			$field="agreed"
			text="I agree to the terms"
			$check={{handle: (_event, m) => (m as {agreed?: boolean}).agreed ? void 0 : 'Please accept the terms'}}
		/>
	</div>
);
```
