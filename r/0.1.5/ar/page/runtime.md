# وقت التشغيل والتحقق

لا تبني المُنشئات سوى بيانات عادية. يتحقق وقت التشغيل من الشجرة ويعرضها كعناصر HX React. تُصدَّر نقاط الدخول العامة من جذر الحزمة إلى جانب أنواع العقد وفئة `HxPageRuntime`.

## العرض

### `renderRoot(node, initializer?)`

يتحقق من الشجرة ويعرضها ويلف النتيجة في `HxRoot`، بحيث يمكن تركيب العنصر المُعاد مباشرة دون إعداد موفّر إضافي. يجب أن تكون العقدة الجذر عقدة `$hx-flex` أو `$hx-grid` (استخدم `page.flex` أو `page.grid` لتمييزها كجذر للصفحة).

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

يتحقق من الشجرة ويعرضها دون لفّها في `HxRoot`. استخدمه عندما يوفر التطبيق بالفعل `HxRoot` (على سبيل المثال داخل هيكل التطبيق أو العروض التوضيحية للتوثيق). يقبل كل من `renderRoot` و`renderPage` كائن [`PageInitOptions`](#page-initialization) اختياريًا. عندما تكون الشجرة غير صالحة، يُرجعان عنصر `<pre>` بدلًا من رمي استثناء؛ ويسرد نص العنصر كل مشكلة تحقق في أسطر مرقّمة بالشكل `Path=..., Message=...`:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

يمر العرض على الشجرة بشكل تعاودي: تُرسل عقد الصفحة إلى المُعرِّض المسجَّل لنوع `$nodeType` الخاص بها، وتُعرض المصفوفات وخانات المحتوى بشكل تعاودي، وتمرّ عقد React دون تغيير.

### تهيئة الصفحة

يقبل `renderRoot(node, initializer?)` و`renderPage(node, initializer?)` كائن `PageInitOptions` لإعداد غير متزامن على مستوى الصفحة:

| الخيار | النوع | السلوك |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | اختياري. يحلّ التصريح الحالي ويُمرَّر إلى جلب النموذج. |
| `params` | `() => PageParameters` | اختياري. يقرأ معاملات الصفحة بشكل متزامن وتُمرَّر إلى جلب النموذج. |
| `model` | `(params?, auth?) => Promise<M extends object>` | اختياري. يجلب نموذج الصفحة؛ تُرفق النتيجة كـ `$model` للجذر قبل العرض. |
| `ReadyPage` | `FC<ReadyPageProps>` | اختياري. يعرض `{page}` أثناء انتظار التهيئة. |
| `ErrorPage` | `FC<ErrorPageProps>` | اختياري. يعرض `{page, error, reload}` عندما يرمي `authorize` أو `params` أو `model` استثناءً؛ استدعاء `reload()` يعيد ضبط التهيئة ويعيد المحاولة. |
| `Page` | `FC<PageProps>` | اختياري. غلاف متقدم يستبدل الافتراضي `PageWithHxRoot` (لـ `renderRoot`) أو `PageWithoutHxRoot` (لـ `renderPage`)؛ يستقبل `{page, options}`. |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

تعمل التهيئة عند تركيب الصفحة وتُعاد ضبطها/إعادة تشغيلها كلما تغيرت خاصية `page`. يُشغَّل `authorize` و`params` و`model` بهذا الترتيب؛ ويؤدي أي فشل إلى ضبط حالة الخطأ وعرض `ErrorPage` بدلًا من الصفحة. يعمل التحقق قبل التهيئة، لذا فإن الصفحة التي تربط عناصرها الفرعية `$field` ينبغي أن تحمل `$model` جذريًا مؤقتًا (كما في الأعلى) أو تعطّل التحقق.

## التحقق

### `validatePage(tree)`

يتحقق من أي شجرة تنتجها المُنشئات أو تُكتب كبيانات عادية، ويجمع كل المشكلات بدلًا من رمي استثناء. يمتلك المُجمِّع المُعاد الدالة `result()`:

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

تُبلّغ العقدة التي تفتقر إلى `$nodeType` عن مسار العقدة نفسه:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

شكل النتيجة هو:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

تحدد المسارات العقدة والحقل الفاشلين: مسار الجذر هو `$nodeType` الجذر؛ تُعنون العناصر الفرعية بالشكل `parent[index] > $hx-child`؛ وتستخدم الحقول المتداخلة `parent.field` أو `parent > $tooltip > $hx-child`.

يفحص التحقق ما يلي:

- شكل العقدة ووجود `$nodeType` وتسجيله؛ تبلّغ أنواع العقد غير المعروفة عن `Unknown node type "..."`.
- الحقول المطلوبة وأنواع الحقول وقيم enum والقيم الحرفية وقيم المحتوى (سلاسل غير فارغة، عقد صفحة، عقد React، مصفوفات).
- الحالة التفاعلية وقواعد التغيير وقواعد التحقق ومفاتيح/مواضع/تأخيرات التلميحات ومجموعات DOM (`$attrs`/`$style`/`$events`) وحقول with-label/with-check.
- ربط النموذج: `$model` مطلوب ما لم توفره حاوية سلف عبر نشر النموذج؛ و`$field` مطلوب في عقد النماذج ذات الحقل الواحد.
- معرّفات قوالب التراكب: يجب أن تكون المعرّفات فريدة في شجرة الصفحة بأكملها (حتى لو أُشير إلى كائن العقدة نفسه مرتين، وهي ما تزال مرفوضة كنسخة مكررة)، مع تجاهل بيانات النموذج وعناصر React أثناء المرور.

### مفاتيح التكوين

التحقق ورسالة إرشاد الذكاء الاصطناعي في وحدة التحكم `[hx-page]` مفعّلان افتراضيًا خارج بيئة الإنتاج ومعطّلان في الإنتاج (`NODE_ENV=production` أو `import.meta.env.PROD` / `MODE=production`). في الإنتاج، تُرجع `validatePage(tree).result()` القيمة `{valid: true, errors: []}` دون المرور على الشجرة، ويعرض `renderPage` / `renderRoot` مباشرة.

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

تُسجَّل رسالة الإرشاد عند كل عملية تحقق أو عرض بغض النظر عن نجاح التحقق أو فشله، وبشكل مستقل عن مفتاح التحقق.

## التصديرات والأنواع

يُصدِّر جذر الحزمة (`@hxbl/page`) ما يلي:

- المُنشئات: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- الثوابت: `ICON_NAMES`.
- وقت التشغيل: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- الأنواع: أنواع العقد والخيارات مثل `PageContentNode`، `PageContentOrReactNode`، `PageContentNodeValidationResult`، `PageContentNodeValidationError`، `PageInitOptions`، `PageProps`، `ReadyPageProps`، `ErrorPageProps`، `PageAuthorization`، `PageParameters`، `FlexNode`، `GridNode`، `InputNode`، `TableNode`، وأنواع العقد/الخيارات الخاصة بكل مكوّن.

`HxPageRuntime` هي الفئة التي تقف خلف مساعدات وقت التشغيل المُصدَّرة. تحتوي على سجل العقد (`register(type, render, validate)`)، والطرق `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`، ومساعدات مصنع العقد (`buildContentNode`، `isContentNode`، `isReactNode`، `isChildrenNodes`، `isNodeOptions`) والمساعدات المشتركة (`resolveAttrs`، `resolveDomAttrs`، `buildDomGroup`، `buildReactProps`، `renderTooltip`، `renderWithLabelTooltip`، `buildWithLabelProps`، `validateDomGroup`، `validateTooltip`، `validateContentValue`، `validateChildren`، ...). لا تحتاج الصفحات القياسية إلى استدعائها مباشرة؛ إنها عامة للتكاملات المتقدمة والعمل على العقد المخصصة.

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```
