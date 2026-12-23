# Button

## الاستخدام الأساسي

يُعرض عنصر `<button type="button">`. مشغّل الإجراء الأساسي في النماذج ومربعات الحوار.

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | محتوى تسمية الزر |
| `color` | `HxColor` | `'primary'` | نظام الألوان |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | النمط المرئي |
| `uppercase` | `boolean` | `true` | خاصية CSS `text-transform: uppercase`. عندما يأتي النص من `$field`، يُجبر على الإيقاف ما لم يكن `valueUseI18N` مضبوطًا |
| `valueUseI18N` | `boolean` | `false` | تطبيق ترجمة التدويل على قيمة حقل النموذج عند ضبط `$field`. لا تأثير له عند استخدام `text` |
| `$model` | `HxObject<T>` | — | نموذج تفاعلي لربط القيمة/التعطيل |
| `$field` | `ModelPath<T> \| HxDataPath` | — | عند ضبطه، يُقرأ نص الزر من حقل النموذج هذا ويُتجاهل `text`؛ ويُجبر `uppercase` على الإيقاف ما لم يكن `valueUseI18N` مضبوطًا |
| `$visible` | `VisiblePropValue<T>` | `true` | نفس الصيغ الثلاث الخاصة بـ `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | قيمة منطقية، أو دالة تُقيَّم عند التركيب / إعادة عرض الأصل، أو مراقب `{on, handle}` للحالة المدفوعة بالنموذج |
| `$change` | `ChangePropValue<T>` | — | مستمع (أو مستمعون) يُستدعى بـ `(event, model, context)` عند تغيّر مسار مراقَب |

## أحداث DOM الأصلية

`onClick` هو الحدث الأساسي لـ Button. تُمرَّر جميع أحداث `<button>` القياسية الأخرى لكنها نادرًا ما تُحتاج:

`onClick` محمي بآلية الحدث المتكرر (AEMT): بينما لا يزال المعالج
قيد التنفيذ، يُتجاهل `click` ثانٍ على الزر نفسه. المعالج المتزامن
يحرّر الحماية عند عودته؛ والمعالج الذي يعيد promise
يحتفظ بها حتى يستقر ذلك الـ promise. انظر
[Utilities](/components/utilities#repeated-event-guard) لقواعد الحماية.

**شائع الاستخدام**: `onClick`.

**متاح لكنه عادةً غير ضروري** (يتولى المكوّن إدارة هذه داخليًا): القيمة/التعطيل عبر `$model`/`$disabled`.

**متاح عند الحاجة**: `onFocus`، و`onBlur`، و`onKeyDown`، و`onKeyUp`، و`onMouseEnter`، و`onMouseLeave`، و`onMouseDown`، و`onMouseUp`، و`onMouseMove`، و`onMouseOver`، و`onMouseOut`، و`onTouchStart`، و`onTouchEnd`، و`onTouchMove`، و`onPointerDown`، و`onPointerUp`، و`onPointerEnter`، و`onPointerLeave`.

**السمات الأصلية المستبعدة**: `disabled` (استخدم `$disabled`)، و`type` (مثبّت على `"button"`)، و`value`، و`color`، و`children`، و`defaultValue`، و`defaultChecked`، و`radioGroup`، و`prefix`.

تُمرَّر جميع سمات `<button>` القياسية الأخرى (بما فيها `autoFocus`، و`form`، و`name`).

## التكوين العام

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## الحالة التفاعلية

## جميع الأنماط

كل تركيبة من `color` × `variant`. الأزرار بحروف كبيرة افتراضيًا (خاصية `uppercase`)؛ ويتجاهل `link` التعبئة ويتصرف كنص مضمّن.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```
