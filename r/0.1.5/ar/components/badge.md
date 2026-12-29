# Badge

## الاستخدام الأساسي

وسم/كبسولة صغيرة للدلالة على الحالة. يُعرض عنصر `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | محتوى الشارة |
| `color` | `HxColor` | `'primary'` | لون النص والخلفية |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | النمط المرئي |
| `size` | `'sm' \| 'std'` | `'sm'` | متغير الحجم |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | نصف قطر الزوايا. `'round'` = كبسولة مستديرة بالكامل |
| `paddingX` | `HxLabelPaddingX` | `'md'` | الحشو الأفقي |
| `valueUseI18N` | `boolean` | `false` | تطبيق التدويل على القيمة المقروءة من `$model` / `$field` |
| `$model` | `HxObject<T>` | — | نموذج تفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل النموذج للنص التفاعلي |

بالإضافة إلى جميع خصائص `HxLabel` ما عدا `opaque` و`borderRadius`. يعرض `variant="solid"` (الافتراضي) التسمية الأساسية مبهمة (opaque)، لذا يملأ اللون الشارة؛ أما `outline` و`dashed` فلا.

## أحداث DOM الأصلية

تُمرَّر جميع أحداث `<span>` القياسية: `onClick`، و`onMouseDown`، و`onMouseUp`، و`onMouseEnter`، و`onMouseLeave`، و`onMouseMove`، و`onFocus`، و`onBlur`. عمليًا، عادةً ما يكون Badge عنصرًا للعرض فقط.

## التكوين العام

يضبط الافتراضيات لكل `HxBadge`. تُقرأ الافتراضيات وقت العرض، لذا يُطبَّق التكوين عالميًا وفورًا؛ والخاصية المرسلة إلى شارة تتغلّب دائمًا.

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## متغيرات الحالة

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```
