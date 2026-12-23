# المفاهيم

لغة DSL للصفحات هي الصيغة التصريحية لمكوّنات HX React: كل عقدة تعرض مكوّن HX واحدًا بالضبط، لذا فإن شجرة الصفحة مطابقة منطقيًا لكتابة المكوّنات نفسها في React/JSX. تشرح هذه الصفحة الاصطلاحات المشتركة بين كل العقد.

## الصفحة شجرة بيانات عادية

تُرجع المُنشئات كائنات عادية تحمل مميّز `$nodeType`. تعيش أبناء الحاويات في `$children`، دائمًا في الآخر. لا يعرض أي مُنشئ شيئًا؛ يحدث العرض فقط في `renderRoot` / `renderPage`.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

المميّز مسبوق بـ `$` حتى لا يتعارض أبدًا مع خاصية مكوّن أو سمة DOM. تقع خصائص المكوّن مثل `color` و`variant` و`$disabled` في المستوى الأعلى للعقدة.

عقد الحاويات هي `flex` و`grid` و`box` و`panel` و`basic` و`overlay` و`dialog` و`drawer`. العقد الأخرى الشبيهة بالحاويات (`tabs`، خلايا الجدول) تحمل محتوى صفحة متشعبًا في حقولها بدلًا من ذلك. تقبل فتحات المحتوى السلاسل والأرقام وعناصر React والمصفوفات وعقد الصفحات المتشعبة حيثما يكون نوع الحقل `PageContentOrReactNode`.

## اصطلاحات استدعاء المُنشئ

يأخذ كل مُنشئ خيارات الأصل أولًا والأبناء أخيرًا؛ ويمكن حذف أي جزء حيثما يكون المكوّن منطقيًا بدونه:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

تتبع المصانع ذات وسيط المحتوى أولًا الفكرة نفسها للتسمية أو الرسالة:

| الاستدعاء | الوسيط الأول | ملاحظات |
| --- | --- | --- |
| `button(text, options?)` | نص التسمية أو المحتوى | `text` مطلوب. |
| `label(text?, options?)` | نص التسمية أو المحتوى | احذف `text` عند الربط عبر `$model`/`$field`؛ و`label(options)` صالح أيضًا. |
| `badge(text?, options?)` | نص الشارة أو المحتوى | احذف `text` عند الربط عبر `$model`/`$field`؛ و`badge(options)` صالح أيضًا. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | نص تسمية عنصر التحكم أو المحتوى | احذف النص عندما يكون عنصر التحكم بلا تسمية؛ و`checkbox(options)` صالح أيضًا. |
| `basic(tag, options?, children?)` | وسم دلالي | `tag` هو أحد قيم `HxBasicTag` أو `fragment`. |
| `icon(name, options?)` | اسم أيقونة إعداد مسبق | يستخدم أحد أسماء الأيقونات المدمجة الـ 62. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | الخيارات فقط | تأخذ متغيرات التنسيق النمط أولًا: `input.number(pattern, options)`. |
| `callout({kind, message, ...})` | الخيارات فقط | يوفّر `callout.<kind>({message, ...})` نوع الإعداد المسبق. |
| `page.flex.*` / `page.grid.*` | الخيارات و/أو الأبناء | يميّز العقدة المبنية كجذر للصفحة. |

## الخصائص والمجموعات الأربع

تُسطَّح خصائص المكوّن في المستوى الأعلى للعقدة. تُفصل أربع مجموعات لأنها تتعلق بـ DOM أو بتركيب مستوى الصفحة بدلًا من خصائص المكوّن:

- `$attrs` — سمات DOM الممررة للعنصر المُعرض.
- `$style` — CSS مضمّن (`CSSProperties`).
- `$events` — معالجات أحداث DOM بتوقيع `(event, model, context)`.
- `$tooltip` — نص، أو محتوى صفحة، أو `{content, position, zIndex, showDelay, hideDelay}`.

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

تقبل `$attrs` كائنًا أو مصفوفة من أسماء السمات:

- الشكل الكائني يربط سمات HTML بقيم عادية. تقبل سمات `data-*` إضافةً دالة `(model, context) => value`، تُعاد حسابها من النموذج عند كل تغيير. لقيم `data-*`، تُعرض `true` كقيمة سمة فارغة، وتحذف `false`/`null`/`undefined` السمة، وتحوَّل القيم الأخرى إلى سلاسل.
- شكل المصفوفة اختصار عندما تكون كل سمة علمًا فارغ السلسلة، مثل `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`.
- داخل الشكل الكائني، تسرد `emptyValued` السمات المكتوبة كسلسلة فارغة، لذا يمكن خلط الأعلام والسمات ذات القيم في كائن واحد:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

تتقدّم الخصائص الصريحة على الاسم نفسه في `emptyValued`. تعتمد أسماء السمات المتاحة على العنصر المُعرض؛ ويسرد قسم `bases` في المفردات تلك الأسماء لكل نوع عنصر.

للتنسيق المخصص أو تحديد موضع المكوّنات، فضّل سمات `data-*` على `className`. كما تكتب المكوّنات سمات `data-hx-*` الخاصة بها تلقائيًا (`data-hx-model-path`، `data-hx-visible`، `data-hx-disabled`، علامات الأغلفة، علامات الحالة، ...). لا تمرر تلك السمات المولدة عبر `$attrs`.

### `$events`

تتلقى المعالجات `(event, model, context)`:

- `event` هو حدث React الاصطناعي.
- `model` هو النموذج التفاعلي المحلول (صريح أو موروث؛ `undefined` عند عدم وجوده).
- `context` هو سياق HX (`overlay`، `checks`، التلميح، التسلسل الهرمي، السمة واللغة).

تعتمد أسماء `onXxx` المتاحة على العنصر المُعرض. معالجات `onClick` للأزرار والتسميات محمية بحارس الحدث المتكرر (AEMT) للمكوّن: بينما لا يزال معالج قيد التشغيل، يُتجاهل النقر الثاني؛ ومعالج يُرجع وعدًا يحتفظ بالحارس حتى يستقر.

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

يقبل الشكل الكائني `content` و`position` و`zIndex` و`showDelay` و`hideDelay` بالضبط. يمكن أن يكون `content` نصًا أو عقدة صفحة أو عقدة React. تقبل الأيقونات والعناصر الأساسية فقط مجموعات DOM التي يدعمها مكوّنها؛ راجع أقسامها للتفاصيل.

## خصائص Hx المشتركة

تسرد كل عقدة فقط الخصائص المشتركة التي يقبلها مكوّنها فعلًا. وهي غير متاحة في كل عقدة.

| الخاصية | الأشكال | المعنى |
| --- | --- | --- |
| `$model` | `HxObject` | النموذج التفاعلي الذي تقرأه العقدة وتكتبه. تنتشره الحاويات (أو النموذج الفرعي المحلول من `$field` الخاص بها) إلى الأبناء المباشرين. |
| `$field` | سلسلة مسار | مسار الحقل نسبةً إلى `$model` الخاص بالعقدة؛ يدعم `a.b` و`a.b.[0]` و`./` و`../` و`/abs`. يُعرَّض المسار المحلول تلقائيًا كـ `data-hx-model-path`. |
| `$visible` | boolean \| `(model) => boolean` \| monitor | ما إذا كان العنصر مرئيًا (الافتراضي `true`). تحصل العناصر المخفية على `data-hx-visible="no"`. |
| `$disabled` | boolean \| `(model) => boolean` \| monitor | ما إذا كان العنصر معطّلًا (الافتراضي `false`). |
| `$readonly` | boolean \| `(model) => boolean` \| monitor | حالة القراءة فقط على منتقيات input وformat-input وtextarea وdatetime. |
| `$change` | `{on, handle}` \| مصفوفة قواعد | مستمع تغيير النموذج؛ أرجِع `'repaint'` (أو مصفوفة تحتويه) لطلب إعادة عرض. |
| الأحجام | `minWidth`، `width`، `maxWidth`، `minHeight`، `height`، `maxHeight` | رموز الحجم (`xs`، `sm`، `md`، `lg`، `xl`). |
| الحشوة | `paddingX`، `paddingY`، `paddingT`، `paddingB` | رموز الحشوة (`xs`، `sm`، `md`، `lg`، `xl`، `none`). |
| الهامش | `marginX`، `marginY`، `marginT`، `marginR`، `marginB`، `marginL` | رموز الهامش (`xs`، `sm`، `md`، `lg`، `xl`، `none`). |
| الحدود | `border`، `borderRadius` | علم الحدود ورمز نصف القطر. |
| موضع الخلية | `flexGrow`، `flexAlignSelf`، `gridRow`، `gridRowSpan`، `gridColumn`، `gridColumnSpan`، `gridJustifySelf`، `gridAlignSelf` | موضع الخلية داخل أصل flex أو grid. تُربط داخليًا بخصائص النمط `fGrow` / `gCol` للمكوّن. |

ملاحظات القابلية للتطبيق:

- تضيف مكوّنات `HxStdProps` الخاصيتين `$visible` + `$change`؛ وتضيف `HxEditProps` الخاصية `$disabled`؛ وتضيف حقول القراءة فقط `$readonly`؛ وتضيف مكوّنات النماذج أحادية الحقل `$model`/`$field` مع كون `$field` مطلوبًا.
- تضيف `HxCommonProps` خصائص الحجم والمسافة والحدود وموضع الخلية؛ وقد تقبل العقد أيضًا مجموعات DOM و`$tooltip` كما هو مدرج في مجموعة حقولها.
- `$disabled` غائبة في `flex` و`grid` و`panel` و`tabs` و`table` و`pagination`. لا تأخذ عقد التراكب رموز الحجم/المسافة؛ بل تعرض حقولًا خاصة بالتراكب بدلًا من ذلك.
- تقبل عناصر `basic` فقط `$model` ومجموعات DOM؛ وتقبل `icon` الهوامش و`$style` وسمات `data-hx-*` في `$attrs` فقط.
- يمر انتشار `$model` عبر `flex` و`grid` و`box` و`panel` و`tabs` و`basic`. تتجاوز `$model` الصريحة للابن الموروثة. تتلقى قوالب التراكب النموذج الممرر إلى `context.overlay.show(id, model)`.

### أشكال الحالة التفاعلية

تعمل أشكال القيمة المنطقية والدالة والمراقب بالطريقة نفسها من أجل `$visible` و`$disabled` و`$readonly`:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

يُقيَّم شكل الدالة عند التركيب وعندما تتغير هوية الدالة، لكنه لا يُعاد تقييمه عند تغييرات النموذج. استخدم شكل المراقب للحالة المعتمدة على النموذج. في المراقب، `on` هو مسار أو مصفوفة مسارات نسبةً إلى `$model`؛ و`handle` يُرجع القيمة المنطقية الجديدة؛ و`default` يوفّر القيمة الأولية دون استدعاء `handle`. تُعامَل القيمة المرتجعة `undefined` كـ `true` لـ `$visible` وكـ `false` لـ `$disabled`/`$readonly`.

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

تقبل `$change` قاعدة واحدة أو مصفوفة قواعد. وتتطلب أن يحل `$model` المسارات ويشترك فيها. أرجِع `null` أو `undefined` أو لا شيء أو أي قيمة أخرى لعدم إعادة العرض.

## ربط النموذج والوراثة

أنشئ نموذجًا باستخدام `ERO.reactive` من [`@hxbl/data`](/data/overview)، واربط الحاوية الجذرية بـ `$model`، ودع الأبناء يستخدمون `$field`:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

تحل الحاوية التي تحمل `$field` ذلك المسار كنموذج فرعي قبل تمريره إلى الأبناء؛ وتواصل الحاويات المتشعبة الانتشار. لذلك يمكن للعقد التابعة حذف `$model` واستخدام `$field` نسبةً إلى النموذج الموروث. يدعم صيغة المسار المسارات المنقطة وفهارس المصفوفات (`items.[0].name`) والأشكال النسبية للنقطة (`./name`) والنسبية للأصل (`../name`) والمطلقة (`/customer.name`).

عند ربط نموذج، يحصل العنصر المُعرض على `data-hx-model-path` بالمسار المحلول، مثل `data-hx-model-path="customer.name"`. يُحذف عندما لا يُربط أي نموذج تفاعلي.

## مغلّفات with-label وwith-check

تعرض عقد النماذج التي تدعم التسمية والتحقق حقول التغليف مباشرةً بدلًا من طلب عقد تخطيط إضافية.

### حقول with-label

توجد `$label` و`$labelTooltip` و`$labelBox` على label وbadge وعلى حقول النماذج المدعومة. مع `$label` أو `$labelTooltip`، تُعرض العقدة عبر `HxWithLabel`، مضيفةً صف تسمية فوق المكوّن. بدونهما، يُعرض المكوّن العادي وتُتجاهل `$labelBox`.

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` هو محتوى صفحة. `icon` يختار `'required'` (الافتراضي)، أو `'info'`، أو `'question'`، أو أي محتوى صفحة/عقدة React مخصصة.

### حقول with-check

توجد `$check` و`alwaysKeepMessageDOM` و`$checkBox` و`$checkMsg` على عقد النماذج ذات غلاف with-check؛ ويدعم upload الخاصيتين `$check` و`$checkMsg` ولكن ليس `$checkBox`.

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` قاعدة واحدة:

- `on` — المسار (المسارات) للمراقبة؛ الافتراضي هو `$field` الخاص بالعقدة. اسرد كل حقل يقرأه `handle`.
- `handle(event, model, context)` — أرجِع `undefined` للنجاح، أو سلسلة لرسالة خطأ، أو `{level: 'warn' | 'error', message: ReactNode}`.
- `scopes` — يحدّ من عمليات الإرسال اليدوية `context.checks.check(...)` التي تشغّل القاعدة؛ وتتجاهله تغييرات القيمة.
- `alwaysKeepMessageDOM` — اعرض عنصر الرسالة دائمًا لمنع انزياح التخطيط.

شغّل عدة فحوص لحقل واحد داخل `handle` واحد وأرجِع أول فشل.

## التدويل

السلاسل الممررة إلى المكوّنات هي مفاتيح i18n عندما تُسبق بـ `~`، مثل `label('~Common.Save')`. تُحل البادئة `~` عبر حزمة لغة HX المثبتة؛ اهرب من التلدة الحرفية بـ `\~`. يمكن للقيم المرتبطة بالنموذج الاشتراك في الترجمة عبر `valueUseI18N` على label وbadge وbutton.

## التحقق والعرض

`validatePage(tree)` يجمع كل مشكلة يجدها بدلًا من رمي استثناء. تتحقق `renderRoot` و`renderPage` أولًا وتُرجعان عنصر خطأ `<pre>` يسرد كل مشكلة عندما تكون الشجرة غير صالحة. انظر [وقت التشغيل والتحقق](/page/runtime).

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```
