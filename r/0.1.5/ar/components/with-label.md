# WithLabel

## الاستخدام الأساسي

HOC للتسمية يضع صف تسمية فوق أي مكوّن تفاعلي. تُعرض التسمية عبر `HxLabel`، لذا تُترجم السلاسل التي تبدأ بـ `~` كمفاتيح تدويل. يُربط تلميح (tooltip) اختياري بأيقونة بجوار التسمية.

---

## HxWithLabel (HOC)

يغلّف أي مكوّن تفاعلي بصف تسمية: الصف الأول يحتوي `$label` وأيقونة التلميح، والصف الثاني يحتوي المكوّن المغلَّف. الغلاف حاوية flex عمودية؛ ويأخذ المكوّن المغلَّف العرض الكامل. يحلّ الـ HOC `$visible` و`$disabled` و`$readonly` ويمرّر القيم المنطقية المحلولة إلى المكوّن المغلَّف، ويستهلك خصائص التخطيط (`fGrow`، `fAlignSelf`، `gRow`، `gRows`، `gCol`، `gCols`، `gJustifySelf`، `gAlignSelf`) بنفسه، ويكتبها على `<div data-hx-with-label-box="">` الخاص بالغلاف.

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | محتوى التسمية المعروض عبر `HxLabel`. أضف البادئة `~` لمفاتيح التدويل |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | تلميح معروض على أيقونة التسمية؛ احذفه لإخفاء الأيقونة |
| `$domLabelBox` | HTML attributes | — | سمات إضافية على `<div>` الغلاف |

### `$labelTooltip`

يوسّع خيارات التلميح المشتركة (`content`، `position`، `zIndex`، `showDelay`، `hideDelay`) بحقل `icon`. يُربط التلميح بالأيقونة فقط.

| `icon` | الأيقونة المعروضة | اللون |
|--------|---------------|-------|
| `'required'` (الافتراضي) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| أي `ReactNode` | يُعرض كما هو | — |

تحصل `info` و`question` على هامش إضافي في البداية المنطقية حتى لا تقترب صورتُهما الدائرية كثيرًا من نص التسمية.

### سمات البيانات

| السمة | الاستخدام |
|-----------|-------|
| `data-hx-with-label-box` | `<div>` الغلاف؛ يستقبل خصائص التخطيط وخصائص HTML الخاصة بالغلاف |
| `data-hx-with-label-row` | `<div>` الصف الأول الذي يحتوي التسمية والأيقونة |
| `data-hx-with-label-text` | عنصر `HxLabel` للتسمية |
| `data-hx-with-label-icon` | عنصر `HxLabel` للأيقونة |
| `data-hx-with-label-icon-kind` | نوع الأيقونة المُعدّ مسبقًا: `required` / `info` / `question`؛ غائب لأيقونة مخصّصة |

---

## إنشاء مكوّن مُعنوَن

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

أبقِ مكوّنًا مغلَّفًا واحدًا لكل وحدة (أو لكل `const`) بدلًا من استدعاء `HxWithLabel` داخل دالة عرض، حتى يحافظ React على هوية المكوّن مستقرة.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
