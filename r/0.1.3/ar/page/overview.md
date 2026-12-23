# @hxbl/page

`@hxbl/page` لغة DSL صغيرة ومقروءة لوصف الصفحات لنظام تصميم HX. تُكتب الصفحة كشجرة عادية، لذا فإن الشيفرة على الشاشة لها الشكل نفسه الذي للصفحة على الشاشة. تُرجع المُنشئات كائنات عادية ولا تعرض أي شيء بذاتها؛ يتحقق `renderRoot` من الشجرة ويعرضها من خلال مكوّنات HX React نفسها الموثقة تحت [`@hxbl/components`](/components/overview).

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## التثبيت

```bash
pnpm add @hxbl/page
```

يتم جلب `@hxbl/components` و`@hxbl/data` تلقائيًا كتبعيات وقت التشغيل. استورد ورقة أنماط المكوّنات مرة واحدة في نقطة دخول تطبيقك، مثل `import '@hxbl/components/hx-components.css';`. تعرض لغة DSL للصفحات مكوّنات HX ولكنها لا تُضمّن CSS الخاص بها.

## البدء السريع

يبني المثال جذر flex عموديًا مع صف إجراءات ويعرضه باستخدام `renderRoot`. يتحقق `renderRoot` من الشجرة ويعرضها ويلف النتيجة في `HxRoot`، بحيث يمكن تركيب العنصر المُعاد مباشرة. استخدم `renderPage` عندما يوفر التطبيق بالفعل `HxRoot`.

## اختيار تخطيط الصفحة

يجب أن يختار جذر الصفحة وضع التخطيط الخاص به أولًا:

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

يأخذ كل مُنشئ خيارات الأب أولًا ثم العناصر الفرعية في النهاية. يمكن حذف أي من الجزأين، لذا فإن `page.flex.vertical([...])` و`page.flex.vertical({gapY: 'md'})` و`page.flex.vertical({gapY: 'md'}, [...])` كلها صالحة.

يبني `page.flex` و`page.grid` عقدتي `$hx-flex` و`$hx-grid` نفسيهما مثل المُنشئين المتداخلين `flex` و`grid`؛ الفرق الوحيد هو علامة `data-hx-page` التي يضيفانها إلى العقدة الجذر. إن جذر الصفحة هو ببساطة عقدة flex أو grid الخارجية — لا يوجد نوع عقدة صفحة منفصل.

## الخيارات والخصائص والمجموعات

يقوم كائن الخيارات بتسطيح خصائص المكوّن على المستوى الأعلى (`gapX`، `alignItems`، `$visible`، `$model`، ...). سمات DOM وCSS ومعالجات الأحداث والتلميح كلها مجموعات منفصلة:

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — سمات DOM التي تُمرَّر كما هي، بما فيها قيم `data-*` التفاعلية.
- `$style` — CSS مضمّن.
- `$events` — معالجات `onXxx` بالتوقيع `(event, model, context)`.
- `$tooltip` — نص أو عقدة صفحة أو `{content, position, showDelay, hideDelay}`.

تقبل كل عقدة المجموعات التي يدعمها عنصرها المعروض؛ راجع [المفاهيم](/page/concepts) للاطلاع على القواعد الكاملة والخصائص المشتركة التي تبدأ بـ `$`.

## فهرس العقد

| العقدة | المعنى |
| --- | --- |
| `page.flex.vertical(children)` أو `(options, children)` | صفحة flex مرتبة من الأعلى إلى الأسفل. |
| `page.flex.horizontal(children)` أو `(options, children)` | صفحة flex مرتبة من اليسار إلى اليمين. |
| `page.grid(children)` أو `(options, children)` | صفحة grid؛ تحدد `page.grid.c12/c15/c16` عدد الأعمدة. |
| `flex` / `flex.horizontal` / `flex.vertical` | حاوية flex متداخلة. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | حاوية grid متداخلة. |
| `box` | حاوية تجميع منسّقة مع نشر النموذج. |
| `panel` | لوحة قابلة للطي مع رأس وجسم grid. |
| `separator` | فاصل أفقي/عمودي. |
| `basic(tag, options?, children?)` | عنصر أساسي دلالي (`div`، `section`، `h1`-`h6`، القوائم، ...) أو `fragment`. |
| `icon(name, options?)` | إعداد أيقونة SVG مدمج. |
| `label(text?, options?)` / `badge(text?, options?)` | تسمية نصية وشارة (مرتبطتان بالنموذج، وتدعمان i18n/التنسيق). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | لافتة تنبيه بأيقونة ورسالة؛ يوفر `callout.info/success/question/warn/error` أنواعًا معدّة مسبقًا. |
| `optionsLabel({options, $field, ...})` | نص العرض للخيار (أو الخيارات) المحددة. |
| `button(text, options?)` | زر؛ `text` نص أو عقدة React أو عقدة صفحة. |
| `actions({tailing, ...})` | قائمة إجراءات منسدلة مع دعم أصلي للنوافذ المنبثقة/لوحة المفاتيح. |
| `buttonBar` / `buttonBar.compact` | شريط أزرار مع مجموعتي بادئة/لاحقة. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | إدخال نص/كلمة مرور مرتبط بـ `$model`/`$field`. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | إدخال تنسيقي للأرقام أو الأعداد الصحيحة أو التاريخ والوقت؛ تملك أنماط التاريخ والوقت `valueFormat` و`defaultValue` و`charPlaceholderOnEmpty`. |
| `textarea(options)` | إدخال نص متعدد الأسطر. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | عناصر تحكم مفردة لمربع اختيار/زر انتقاء. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | عناصر تحكم متعددة وقوائم منسدلة قائمة على الخيارات مع خيارات ثابتة/متزامنة/غير متزامنة. |
| `datetime({...})` / `date({...})` / `time({...})` | منتقيات التاريخ والوقت والتاريخ-الوقت مع نافذة تقويم/وقت منبثقة؛ القيم الافتراضية للعرض هي `@d/ymd :hns` و`@d/ymd` و`@d:hns`. |
| `upload({upload, download, ...})` | رفع عبر زر أو سحب وإفلات أو معرض. |
| `tabs({content, ...})` | تبويبات برؤوس/أجسام محتوى صفحة. |
| `table({headers, columns, ...})` | جدول بيانات مع الفرز والتصفية والبحث الضبابي وتقسيم الصفحات وإجراءات التذييل. |
| `pagination(options)` | عنصر تحكم في تقسيم الصفحات مع ربط النموذج ودوال رد النداء. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | قوالب تراكب بمعرّف فريد؛ تثبّت الاختصارات ذات المقابض المسماة المعرّف على اسم الطريقة، وتستخدم الإعدادات المسبقة مقابض متداخلة أو `id` صريحًا في الاستدعاءات المباشرة. |
| `hxc(component, options?, children?)` | منفذ هروب لمكوّن HX React مع الخصائص المشتركة للصفحة. |
| `rc(type, props?, children?)` | منفذ هروب متقدم لمكوّنات/وسوم React القياسية. |

## خريطة التوثيق

| المجال | الصفحة | المحتويات |
| --- | --- | --- |
| دليل | [نظرة عامة](/page/overview) | التثبيت، البدء السريع، جذور التخطيط، فهرس العقد. |
| دليل | [المفاهيم](/page/concepts) | أشجار البيانات العادية، الخصائص المشتركة، ربط النموذج، التحقق والعرض. |
| التخطيط | [التخطيط](/page/layout) | `flex`، `grid`، `box`، `panel`، `separator`، `basic`، `icon`، رموز التخطيط. |
| العرض | [العرض](/page/display) | `label`، `badge`، `callout`، `optionsLabel`. |
| النماذج | [مدخلات النماذج](/page/form-inputs) | `input`، مدخلات التنسيق، `textarea`، `checkbox`، `radio`. |
| النماذج | [خيارات النماذج والمنتقيات](/page/form-options) | `mCheckbox`، `mRadio`، `select`، `mSelect`، `datetime`/`date`/`time`، `upload`. |
| البنية | [الإجراءات والبنية](/page/actions-structure) | `button`، `actions`، `buttonBar`، `tabs`، `table`، `pagination`. |
| التراكب | [طبقات التراكب](/page/overlays) | `overlay`، `dialog`، `drawer`، `alert`، `toast`، المقابض المسماة، `context.overlay`. |
| التطوير | [منافذ الهروب](/page/escape-hatch) | `hxc` و`rc`. |
| التطوير | [وقت التشغيل والتحقق](/page/runtime) | `renderRoot`، `renderPage`، `validatePage`، نتائج الأخطاء. |
| التطوير | [مفردات الذكاء الاصطناعي](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`، المخطط، الدليل والأنماط. |

## البيانات العادية وتأليف الذكاء الاصطناعي

لأن الشجرة بيانات عادية، يمكن فحصها واختبارها وتخزينها وتوليدها بواسطة الذكاء الاصطناعي:

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

المفردات القابلة للقراءة آليًا هي أصل JSON ثابت يُشحن في `@hxbl/page/ai/vocabulary.json`؛ وهي متاحة دون تشغيل المكتبة ودون الاعتماد على تصديرات وقت التشغيل. راجع [مفردات الذكاء الاصطناعي](/page/ai-vocabulary).

## الترخيص

يُرخَّص الاستخدام غير التجاري بموجب شروط MIT. يتطلب الاستخدام التجاري تسجيلًا وشهادة مجانيين. يجب تسجيل كل مشروع تجاري على حدة. راجع [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
