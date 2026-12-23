# طبقات التراكب

تصف عقد التراكب قوالب `HxOverlay` و`HxDialog` و`HxDrawer` و`HxAlert` و`HxToast`. وهي غير مرئية حتى تُعرض. يُسجَّل كل قالب بمعرّف نصي فريد؛ ويبلّغ `validatePage` عن المعرّفات المكررة.

## القوالب والمقابض المسماة

- تأخذ المُنشئات المباشرة `id` صريحًا: `dialog({id: 'edit', ...}, children)`.
- تثبّت الاختصارات ذات المقابض المسماة المعرّف على اسم الطريقة: يسجّل `dialog.edit(options, children?)` المعرّف `'edit'`، ويسجّل `drawer.filters(...)` المعرّف `'filters'`، ويسجّل `overlay.detail(...)` المعرّف `'detail'`.
- تعمل مقابض التنبيه والإشعار السريع الأساسية بالطريقة نفسها: يسجّل `alert.confirm(...)` و`toast.notice(...)` أسماء الطريقتين المذكورتين.
- تستخدم مقابض التنبيه والإشعار السريع المعدّة مسبقًا طرقًا متداخلة: يسجّل `alert.question.deleteConfirm(...)` المعرّف `'deleteConfirm'`، ويسجّل `toast.info.infoToast(...)` المعرّف `'infoToast'`. إن إنشاء اسم مستعار للإعداد المسبق يحافظ على السلوك: `const infoToast = toast.info; infoToast.customHandle(...)`.
- لا تزال استدعاءات الإعدادات المسبقة المباشرة (مثل `alert.question({...})` أو `toast.success({...})`) تتطلب `id` صريحًا وفريدًا حتى لا تتصادم حالات متعددة أبدًا.

شغّل القوالب من معالجات الأحداث، التي تكون وسيطتها الثالثة `HxContext`:

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- يعرض `context.overlay.show(id, model)` القالب ويمرر `model` إلى محتواه. يُدرَج النموذج في المحتوى، لذا يمكن لعقد الصفحة داخل التراكب حذف `$model` وربط `$field` نسبةً إلى النموذج المعروض.
- أخفِ التراكب من الخارج باستخدام `context.overlay.hide(instanceHandle, callback?)` مع مقبض الحالة الأصلي الممرر إلى دالة رد نداء العرض.
- لإجراءات الإغلاق المعروضة داخل محتوى التراكب، استورد `findClosestHxOverlayInstance` من `@hxbl/components` واستدعِ `findClosestHxOverlayInstance(context)?.hide(...)`. يمرّ على التسلسل الهرمي للسياق حتى أقرب حالة تراكب، لذا فهو يعمل فقط داخل محتوى التراكب ويُرجع `undefined` خارج التراكبات؛ لا تستخدمه كبديل عام لمقبض الحالة الأصلي.

تقبل عقد التراكب مجموعات DOM و`$tooltip` حيث يدعمها المحتوى المعروض لها، ويتوفر `$model` على عقدة القالب. وهي لا ترث رموز الحجم/التباعد الخاصة بـ `HxCommonProps`.

## `overlay`

المُنشئ: `overlay({id, role, ...options}, children?)` أو `overlay.<handle>({role, ...options}, children?)`. يُشترط `id` و`role` في المصنع الأساسي؛ ويزوّد اختصار المقبض `id`.

قالب تراكب أساسي بدور صريح. الحقول:

| الخيار | النوع | الوصف |
| --- | --- | --- |
| `id` | `string` | معرّف قالب فريد مطلوب في الاستدعاءات المباشرة. |
| `role` | `HxOverlayRole` | الدور المطلوب: `alert`، `dialog`، `drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`، `toast-tl`/`toast-tr`/`toast-br`/`toast-bl`. |
| `width` | `HxSize` | رمز عرض التراكب. |
| `maxHeight` | `HxSize` | رمز أقصى ارتفاع للتراكب. |
| `autoGrabFocus` | `boolean` | الاستحواذ على التركيز عند الفتح. |
| `zIndex` | `number` | ترتيب مكدس البوابة. |
| `hideOnClickBackdrop` | `boolean` | الإغلاق عند النقر على الخلفية. |
| `hideOnEscape` | `boolean` | الإغلاق عند الضغط على Escape. |
| `tabTrap` | `boolean` | حصر تركيز لوحة المفاتيح داخل التراكب. |

تقبل العناصر الفرعية محتوى الصفحة وتستقبل النموذج المعروض. تُطبَّق مجموعات DOM و`$tooltip` على حاوية محتوى التراكب.

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

المُنشئ: `dialog({id, ...options}, children?)` أو `dialog.<handle>({...options}, children?)`. يُشترط `id` في الاستدعاءات المباشرة.

قالب حوار مشروط بالدور `"dialog"`. يعرض `HxDialog` ويقبل `width` و`maxHeight` و`autoGrabFocus` و`zIndex` و`hideOnClickBackdrop` و`hideOnEscape` و`tabTrap`. تستقبل العناصر الفرعية النموذج المعروض؛ وتُطبَّق مجموعات DOM و`$tooltip` على حاوية محتوى الحوار.

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

المُنشئ: `drawer({id, position?, ...options}, children?)` أو `drawer.<handle>({position?, ...options}, children?)`. يُشترط `id` في الاستدعاءات المباشرة.

قالب درج جانبي يُعرض باستخدام `HxDrawer`. يقبل حقول العرض نفسها الخاصة بـ `dialog` بالإضافة إلى `position`:

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | حافة الدرج. |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

المُنشئات: `alert({id, kind, message, ...options})` و`alert.<handle>({kind, message, ...options})` والإعداد المسبق `alert.<preset>({id, message, ...options})` والمقبض المعدّ مسبقًا `alert.<preset>.<handle>({message, ...options})`.

قالب تراكب التنبيه: `HxAlert` الأساسي أو المتغيرات المبنية مسبقًا `HxInfoAlert` و`HxSuccessAlert` و`HxWarnAlert` و`HxErrorAlert` و`HxQuestionAlert`. الإعدادات المسبقة هي `info` و`success` و`warn` و`error` و`question`. تتطلب الاستدعاءات المباشرة `id`؛ وتستخدم طرق المقبض الأساسية والمعدّة مسبقًا اسم الطريقة كمعرّف.

| الخيار | النوع | الوصف |
| --- | --- | --- |
| `id` | `string` | معرّف فريد مطلوب في الاستدعاءات المباشرة. |
| `kind` | `HxCalloutKind \| page content` | نوع معدّ مسبقًا أو أيقونة مخصصة؛ مطلوب في المصنع الأساسي. |
| `message` | page content | الرسالة الرئيسية المطلوبة. |
| `leadingFooter`, `tailingFooter` | page content | أزرار تذييل مخصصة؛ للمصنع الأساسي فقط. |
| `confirm` | function | دالة رد نداء الموافقة في الإعدادات المسبقة `info` و`success` و`warn` و`error`. |
| `yes` | function | دالة رد نداء التأكيد المطلوبة في `alert.question`. |
| `no` | function | دالة رد نداء الإلغاء الاختيارية في `alert.question`. |
| `width`, `autoGrabFocus`, `zIndex`, `tabTrap` | overlay display fields | خيارات الحجم والتركيز والمكدس. |

يستخدم إغلاق التنبيه دلالات المكوّن: لا يُغلق التنبيه عند النقر على الخلفية أو ضغط Escape. تستبدل المتغيرات المعدّة مسبقًا التذييلات المبنية يدويًا. استخدم `alert.question` للتأكيدات.

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

المُنشئات: `toast({id, type, message, ...options})` و`toast.<handle>({type, message, ...options})` والإعداد المسبق `toast.<preset>({id, message, ...options})` والمقبض المعدّ مسبقًا `toast.<preset>.<handle>({message, ...options})`.

قالب إشعار سريع: `HxToast` الأساسي أو المتغيرات المبنية مسبقًا `HxInfoToast` و`HxSuccessToast` و`HxQuestionToast` و`HxWarnToast` و`HxErrorToast`. الإعدادات المسبقة هي `info` و`success` و`question` و`warn` و`error`. تتطلب الاستدعاءات المباشرة `id`؛ وتستخدم طرق المقبض اسم الطريقة كمعرّف.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `id` | `string` | مطلوب في الاستدعاءات المباشرة | معرّف فريد. |
| `type` | `HxCalloutKind \| page content` | — | نوع معدّ مسبقًا أو أيقونة مخصصة في المصنع الأساسي. |
| `message` | page content | — | الرسالة المطلوبة. |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | زاوية الإشعار السريع. |
| `dismissDelay` | `boolean \| number` | — | مفتاح الإغلاق التلقائي أو المهلة. |
| `onDismissed` | function | — | دالة رد نداء الإغلاق. |
| `leadingFooter`, `tailingFooter` | page content | — | تذييلات مخصصة؛ للمصنع الأساسي فقط. |
| `zIndex` | `number` | — | ترتيب مكدس البوابة. |

تعرض الإشعارات السريعة المعدّة مسبقًا زر إغلاق. تُغلق `info` و`success` و`question` و`warn` تلقائيًا افتراضيًا؛ وتبقى `error` مفتوحة. لا يدعم الإشعار السريع خصائص التخطيط المشتركة.

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

لا يمتلك الإشعار السريع حقول `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus`. راجع [التراكب](/components/overlay) و[التنبيه](/components/alert) و[الإشعار السريع](/components/toast).

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```
