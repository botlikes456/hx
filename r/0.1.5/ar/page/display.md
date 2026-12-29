# العرض

تعرض عقد العرض محتوى للقراءة فقط: نص، وسمات حالة، ولافتات تنبيه، ونص عرض الخيارات. وهي تدعم ربط `$model`/`$field` المشترك والحالة التفاعلية ومجموعات DOM حيث يسمح المكوّن الأساسي بذلك.

## `label`

المُنشئ: `label(text?, options?)` أو `label(options)`. يمكن حذف النص عندما تكون التسمية مرتبطة بالنموذج عبر `$model`/`$field`.

يعرض `label` المكوّن `HxLabel`: نصًا ثابتًا، أو قيمة نموذج، أو عقدة صفحة/عقدة React متداخلة.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `text` | page content | — | نص أو عقدة صفحة أو عقدة React؛ السلاسل التي تبدأ بـ `~` هي مفاتيح i18n. |
| `color` | `HxColor` | — | رمز لون النص (`primary`، `success`، `warn`، `danger`، `info`، `waive`). |
| `opaque` | `boolean` | — | عرض خلفية معتمة باستخدام `color`. |
| `clickable` | `boolean` | — | تمكين نمط قابل للنقر. |
| `hoverable` | `boolean` | — | تمكين نمط التمرير. |
| `hovered` | `boolean` | — | فرض حالة التمرير بغض النظر عن المؤشر. |
| `active` | `boolean` | — | تمييز التسمية كـنشطة. |
| `indent` | `boolean` | — | إزاحة المحتوى المضمّن على الجانبين. |
| `valueUseI18N` | `boolean` | `false` | تشغيل ترجمة i18n على القيمة المرتبطة عبر `$model`/`$field`. |
| `format` | `HxFormats` | — | تنسيق القيمة المرتبطة (`df`، `nf0`، `nf2`، ...)؛ يتجاوز ترجمة i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | عرض التسمية عبر `HxWithLabel` عند تعيين `$label` أو `$labelTooltip`. |

تقبل التسميات المرتبطة بالنموذج `$model`/`$field`؛ ويُدعَم `$disabled` و`$visible` و`$change`. خطافات نمط السيناريو مثل `data-hx-label-single-line-ellipsis` هي سمات `data-hx-*` اختيارية تُمرَّر عبر `$attrs`. راجع [مكوّن التسمية](/components/label) لتفاصيل المكوّن الأساسي.

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

المُنشئ: `badge(text?, options?)` أو `badge(options)`. يمكن حذف النص عندما تكون مرتبطة عبر `$model`/`$field`.

شارة مبنية على `HxLabel` لوسمات الحالة والأعداد والتعليقات.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `text` | page content | — | نص الشارة أو عقدة صفحة أو عقدة React. عند تعيين `$model` و`$field`، يأتي نص الشارة من قيمة النموذج بدلًا من ذلك. |
| `color` | `HxColor` | `'primary'` | سمة لون الشارة. |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | النمط البصري. |
| `size` | `'sm' \| 'std'` | `'sm'` | حجم الشارة. |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | نصف قطر الزوايا، بما فيه نصف قطر الحبة. |
| `paddingX` | `HxLabelPaddingX` | `'md'` | الحشو الأفقي، بما فيه `text-indent` للمحاذاة مع إزاحات التسمية. |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | أعلام النمط التفاعلي. |
| `indent` | `boolean` | — | إزاحة المحتوى المضمّن على الجانبين. |
| `valueUseI18N` | `boolean` | `false` | ترجمة قيمة النموذج المرتبطة عبر `$model`/`$field`. |
| `format` | `HxFormats` | — | تنسيق القيمة المرتبطة؛ يتجاوز ترجمة i18n. |
| `$label`, `$labelTooltip`, `$labelBox` | with-label fields | — | اللف عبر `HxWithLabel`. |

تدعم الشارات `$disabled` و`$visible` و`$change`. راجع [مكوّن الشارة](/components/badge).

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

المُنشئات: `callout({kind, message, ...options})` ومصانع الإعدادات المسبقة `callout.info` و`callout.success` و`callout.question` و`callout.warn` و`callout.error`.

لافتة بأيقونة ورسالة. يتطلب النموذج الأساسي `kind`، الذي قد يكون قيمة إعداد مسبق من `HxCalloutKind` (`info`، `success`، `question`، `warn`، `error`) أو عقدة صفحة/عقدة React لأيقونة مخصصة. تملأ مصانع الإعدادات المسبقة النوع ولا تتطلب سوى `message`.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| page content | — | مطلوب في المصنع الأساسي. نوع معدّ مسبقًا أو عقدة أيقونة مخصصة. |
| `message` | page content | — | مطلوب. المحتوى المعروض بجوار الأيقونة. |
| `justifyContent`, `alignItems`, `alignContent` | flex align values | — | محاذاة flex لحاوية اللافتة. |
| `gapX`, `gapY` | `HxGap` | — | الفجوات داخل اللافتة. |

تقبل أيضًا الخصائص المشتركة القياسية لـ `HxFlex` (الحجم، الحشو، الهامش، الحدود، موضع الخلية)، و`$model`، ومجموعات DOM، و`$tooltip`.

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

راجع [مكوّن اللافتة](/components/callout).

## `optionsLabel`

المُنشئ: `optionsLabel({options, $field, ...options})`. يُشترط `options` و`$field`؛ وقد يُورَث `$model`.

يعرض نص العرض للخيار المحدد في النموذج (أو قائمة بالخيارات المحددة). يقبل مصدر الخيارات المشترك الموصوف في [خيارات النماذج والمنتقيات](/page/form-options):

- `options` — مصفوفة ثابتة من `{value, label, selectedLabel?, $visible?, $disabled?}`، أو دالة متزامنة/غير متزامنة `(model, context) => options`.
- `optionsDependsOn` — المسار (أو المسارات) التي يؤدي تغييرها إلى إعادة تحميل الخيارات الديناميكية.
- `onOptionsChange` — `'none'` أو `'clear'` أو دالة تعيين.
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — محتوى الصفحة لحالات التحميل والفراغ وعدم العثور (القيم الافتراضية هي مفاتيح i18n ‏`~HxCommon.SelectOptionsOnLoad` و`~HxCommon.SelectNoOptions` و`~HxCommon.SelectOptionNotFound`).
- `$label`, `$labelTooltip`, `$labelBox` — غلاف with-label.

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

راجع [مكوّن تسمية الخيارات](/components/options-label).

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```
