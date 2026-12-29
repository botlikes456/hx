# Actions

## الاستخدام الأساسي

قائمة إجراءات منسدلة — تجمع زر تشغيل مع نافذة منبثقة تحتوي عناصر إجراءات.

يقبل `tailing` عناصر `HxButton` فقط، مسطّحة أو متداخلة في مصفوفات. المصفوفة المسطّحة تمثّل مجموعة واحدة؛ والمصفوفات المتداخلة مجموعات تفصل بينها حروف فاصلة. أي عنصر آخر يتم تسجيله في السجل واستبعاده. كما يقبل `leading` عنصر `HxLabel` (يُعرض كتسمية لزر التشغيل) أو مجموعة من الأزرار (مصفوفة من `HxButton`، وليس fragment)، وفي هذه الحالة تُضاف زر أيقونة "المزيد" (علامة حذف) لفتح النافذة المنبثقة.

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

تُفرض أزرار النافذة المنبثقة على `variant="ghost"`؛ ويُحقن `color` فقط عندما لا يحدّد العنصر لونًا خاصًا به. يؤدي النقر على أي عنصر إلى إغلاق النافذة المنبثقة تلقائيًا.

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | نموذج تفاعلي اختياري |
| `$visible` | `VisiblePropValue<T>` | `true` | نفس الصيغ الثلاث الخاصة بـ `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | يعطّل زر التشغيل ويزيله من ترتيب التنقل بالجدولة (tab order) |
| `$change` | `ChangePropValue<T>` | — | مستمع (أو مستمعون) يُستدعى بـ `(event, model, context)` عند تغيّر مسار مراقَب |
| `color` | `HxColor` | `'primary'` | لون زر التشغيل |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | نمط زر التشغيل |
| `leading` | `HxActionsLeading` | — | محتوى التشغيل (انقر لتبديل النافذة المنبثقة)؛ افتراضيًا زر أيقونة "المزيد" (علامة حذف) عند حذفه |
| `tailing` | `HxActionsTailing` | **مطلوب** | محتوى القائمة المنسدلة المنبثقة |
| `zIndex` | `number` | `2000` | قيمة z-index للنافذة المنبثقة؛ يتجاوز `configHxActions({zIndex})` الافتراضي المشترك للنافذة المنبثقة |
| `gapToEdge` | `number` | `5` | الحد الأدنى للفراغ بين النافذة المنبثقة وحافة إطار العرض (بالبكسل)، وليس زر التشغيل؛ يتشارك الافتراضيات المشتركة للنافذة المنبثقة، ويتجاوزها `configHxActions({gapToEdge})` |
| `popupPosition` | `'top' \| 'bottom'` | — | فرض ظهور النافذة المنبثقة أسفل / أعلى زر التشغيل بدلًا من الاكتشاف التلقائي |
| `popupAlignTo` | `'left' \| 'right'` | — | فرض المحاذاة الأفقية مع زر التشغيل؛ منطقية، لذا تنعكس في RTL |

إضافةً إلى خصائص حاوية `HxFlex` (الحشو / الهامش / الحدود، و`alignItems`، و`alignContent`، و`justifyContent`، و`gapY` وخصائص خلية flex / grid؛ و`direction` و`wrap` مثبّتتان على `dir-x` / بدون التفاف على زر التشغيل).

## المكوّنات الفرعية

المكوّنان الداخليان `HxActionsLeadingContent` / `HxActionsTailingContent` **غير** مُصدَّرين من حزمة التصدير الرئيسية. مهامهما: يتولى leading الإظهار/الإخفاء واكتشاف النقر خارج العنصر وأحداث لوحة المفاتيح؛ ويتولى tailing عرض النافذة المنبثقة وإدارة التمرير (hover) عبر `data-hx-hover`.

يلتف التنقل بلوحة المفاتيح دَوْرِيًا ويتخطى العناصر المعطّلة. عرض النافذة المنبثقة لا يقل عن عرض زر التشغيل (`sameWidthAtMinimum`).

## التنقل بلوحة المفاتيح

- **Escape** — إغلاق النافذة المنبثقة
- **Enter / Space** — عند فتح النافذة المنبثقة، اختيار العنصر الذي يحوم عليه المؤشر حاليًا
- **Arrow Up / Down** — عند إغلاق النافذة المنبثقة، فتحها؛ وعند فتحها، نقل التمرير إلى العنصر السابق / التالي

## أحداث DOM الأصلية

تُمرَّر جميع الأحداث على زر التشغيل ومحتوى النافذة المنبثقة. عمليًا، تتم التفاعلات عبر أحداث محتوى `leading`/`tailing` نفسها (`onClick` على عناصر القائمة)، مع معالجة التنقل بلوحة المفاتيح داخليًا.

## التكوين العام

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## إجراءات مجمّعة

يقبل `leading` مجموعة من الأزرار؛ وتُضاف زر تشغيل "المزيد" (علامة حذف) لفتح النافذة المنبثقة.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```
