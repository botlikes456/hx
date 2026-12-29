# Label

## الاستخدام الأساسي

تسمية نصية منسّقة مع حالات التمرير/التنشيط وربط نموذج اختياري. تُعرض عنصر `<span>`.

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | محتوى التسمية. أضف البادئة `~` لمفاتيح التدويل؛ واكتب `\~` لعرض `~` بادئة حرفية. يُتجاهل عند تحديد `$model` و`$field` معًا |
| `color` | `HxColor` | — | لون النص |
| `opaque` | `boolean` | — | إظهار خلفية مبهمة خلف النص |
| `clickable` | `boolean` | — | نمط `cursor: pointer` |
| `hoverable` | `boolean` | — | تفعيل تأثير التمرير المرئي |
| `hovered` | `boolean` | — | فرض حالة التمرير (مُتحكَّم بها) |
| `active` | `boolean` | — | فرض حالة التنشيط/الضغط (مُتحكَّم بها) |
| `borderRadius` | `HxBorderRadius` | — | نصف قطر الحدود |
| `valueUseI18N` | `boolean` | `false` | تطبيق التدويل على القيمة المقروءة من `$model` / `$field`. أما النص الثابت `text` فيُحل من بادئته `~` بدلًا من ذلك |
| `format` | `HxFormats` | — | محوّل التنسيق المطبَّق على أي نص تسمية، بما فيه النص الثابت `text`. رمز محدّد مسبقًا (`ng` / `nf0`-`nf6` (تجميع إنجليزي)، و`df` / `tf` / `dtf`) أو دالة `(value) => ReactNode`؛ وكل رمز آخر، بما فيه المتغيرات المترجمة للرموز المحدّدة مسبقًا، يجب تسجيله أولًا عبر `HxFmt.install(code, func, languageCode?)` |
| `paddingX` | `HxLabelPaddingX` | — | الحشو الأفقي (`HxPadding` أو `'text-indent'`) |
| `paddingY` | `HxPadding` | — | الحشو العمودي |
| `indent` | `boolean` | — | إبقاء المحتوى بمسافة بادئة مضمّنة على الجانبين، مثل `paddingX="text-indent"` |
| `singleLineEllipsis` *(data attr)* | — | — | ليست خاصية؛ تضبط المدخلات `data-hx-label-single-line-ellipsis` على التسميات النصية فقط لتُعرض على سطر واحد مع علامة حذف عند التجاوز (أما العناصر الفرعية للعنصر فتحتفظ بتخطيط flex الافتراضي) |
| `data-hx-label-input-embed` *(data attr)* | — | — | علامة يضبطها المستخدم لتسمية مضمّنة داخل بادئة/لاحقة صندوق إدخال؛ تربط الارتفاع والحشو وألوان الحالة بصندوق الإدخال المحيط (وتضبطها المكوّنات أيضًا داخليًا لتسمياتها المضمّنة) |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(data attr)* | — | — | علامة يضبطها المستخدم للتسميات النصية المضمّنة على الجانب البادئ/التالي من الإدخال؛ تتطلب `data-hx-label-input-embed`، وتضيف الحشو الأفقي القياسي (ويتقلص إلى 4px على الجانب المواجه للأيقونة بجوار تسمية أيقونة) وتزيل الحشو الأيسر المكرر بين التسميات النصية المتعاقبة على الجانب نفسه. لا تستخدمها على تسميات الأيقونات |
| `data-hx-label-svg-icon` *(data attr)* | — | — | علامة يضبطها المستخدم لتسمية مضمّنة بأيقونة فقط؛ تضبط حجم التسمية كمربع وتُوسّط الأيقونة. تتطلب `data-hx-label-input-embed` ويجب ألا تُجمع مع علامات البادئة/اللاحقة |
| `$model` | `HxObject<T>` | — | نموذج تفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | عند الربط، يعرض قيمة حقل النموذج بدلًا من `text` |

## أحداث DOM الأصلية

تُمرَّر جميع أحداث `<span>`. مفيدة عند تفعيل `clickable` أو `hoverable`: `onClick`، و`onMouseEnter`، و`onMouseLeave`. عدا ذلك، عادةً ما تكون Label للعرض فقط ولا تحتاج إلى مستمعي أحداث.

## التكوين العام

يضبط الافتراضيات لكل `HxLabel`. تُقرأ الافتراضيات وقت العرض، لذا يُطبَّق التكوين عالميًا وفورًا؛ والخاصية المرسلة إلى تسمية تتغلّب دائمًا.

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## الحالات التفاعلية

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```
