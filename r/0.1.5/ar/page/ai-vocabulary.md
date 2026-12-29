# مفردات الذكاء الاصطناعي

**وكلاء الذكاء الاصطناعي: اقرأ `@hxbl/page/ai/vocabulary.json` (المثبّت في
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) قبل كتابة شيفرة الصفحة أو مراجعتها أو
إصلاحها، واتبع قائمة التحقق لسير العمل في `AGENTS.md` الخاص بالحزمة.** عند تمكين إرشادات
الذكاء الاصطناعي يسجّل وقت التشغيل رسالة إرشادية تشير إلى
المفردات عند كل عملية تحقق أو عرض.

تُشحن مفردات الصفحة كأصل JSON عادي:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

وهي متاحة دون تشغيل المكتبة ودون الاعتماد على تصديرات وقت التشغيل. ملف JSON هو أثر الذكاء الاصطناعي الوحيد: لا يُصدَّر أي شيء عن المفردات في وقت التشغيل.

## بنية البيان

| الحقل | المحتوى |
| --- | --- |
| `version` | نسخة الحزمة التي أنتجت البيان. |
| `description` | ملخص من فقرة واحدة للغة DSL. |
| `guide` | كيفية قراءة الملف: قواعد الشجرة، وتهجئة العقد، ومجموعات DOM والتلميح، ومعالجة العناصر، والبحث عن الأنواع، وقابلية تطبيق الخصائص المشتركة، وحذف القيم الافتراضية، وقوالب التراكب، ومصفوفة `patterns`. |
| `example` | تعبير صفحة كامل وصالح. |
| `nodes` | إدخال واحد لكل نوع عقدة، بترتيب التسجيل. |
| `wrap_nodes` | أغلفة مستوى الصفحة (`page.flex`، `page.grid`) ومصانعها. |
| `types` | أسماء الأنواع المشتركة (`HxGap`، `HxColor`، `HxGridColumns`، ...) مع قيمها المسموحة. |
| `bases` | لكل نوع عنصر مُعرض: أسماء `attrs` الممررة وأسماء معالجات `events`. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | صفوف كتالوج العقد (`area`، `node`، `role`). |
| `composition` | صادرات التركيب فقط وأدوارها. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | أربعة أمثلة صفحات كاملة من `design` JSON -> `dsl` (قائمة، تفاصيل/تحرير، نموذج إنشاء، لوحة معلومات). |
| `skill_materialization` | إرشادات لتجسيد الأنماط/المرجع في مهارات مشروع المضيف. |

يحمل كل إدخال في `nodes` ما يلي:

- `type` — مميّز `$nodeType` (`$hx-flex`، `$hx-button`، `hxc`، `rc`، ...).
- `description` — دور العقدة في جملة واحدة.
- `element` — مفتاح في `bases` يسمّي سمات العنصر المُعرض وأحداثه؛ العقد التي تعرض مكوّنات عشوائية (مثل `rc`) تحذفه وتوثّق حقولها الخاصة.
- `fields` — قائمة حقول العقدة. يحمل كل حقل إما `required: true` أو `optional: true` فقط، بالإضافة إلى `type`، و`values` اختيارية (القيم الحرفية المسموحة)، و`default`، و`defaultConfig`، و`description`.
- `authoring` — كيفية تأليف العقدة في الشيفرة:
  - `factories` — أسماء المُنشئات/المصانع (`flex`، `flex.horizontal`، `callout.info`، ...).
  - `call` — اصطلاح الاستدعاء والوسائط المطلوبة.
  - `notes` — قواعد المتغيرات وفروق المكوّنات.
  - `wraps` — اسم إدخال `wrap_nodes` المنطبق على هذه العقدة، إن وُجد.
  - `examples` — العقدة نفسها من استدعاء أدنى إلى استدعاء ممتلئ تمامًا، بالترتيب.

الحقول التي ليس لها `type` مُدرج تستخدم السلسلة الموصوفة بـ `type`؛ وعندما يتطابق `type` مع مفتاح تحت `types`، يدرج ذلك الإدخال القيم المسموحة. `default` هو القيمة المستخدمة عند حذف الحقل، و`defaultConfig` يسمّي إدخال `configHx*` / `HxSettings` الذي يمكنه تجاوز ذلك الافتراضي. احذف الحقول التي تساوي قيمتها الفعلية الافتراضي.

## قواعد القراءة

القواعد الأساسية في حقل `guide`:

- الصفحة عقدة جذر واحدة: `$hx-flex` أو `$hx-grid`. العقد كائنات تحمل `$nodeType` والحقول المدرجة تحت `nodes`؛ تتشعب الأبناء عبر `$children`، وتُكتب دائمًا في الآخر. الحاويات هي `flex` و`grid` و`box` و`panel` و`basic` و`overlay` و`dialog` و`drawer`؛ أما `tabs` و`table` فتحمل محتوى صفحة متشعبًا في حقولها بدلًا من ذلك.
- تأخذ المُنشئات خيارات الأصل أولًا والأبناء أخيرًا؛ ويمكن حذف أي جزء حيث يكون ذلك صالحًا. تحافظ المصانع ذات المحتوى أولًا على ترتيب حقولها (`button(text, options?)`، `basic(tag, options?, children?)`، `input.number(pattern, options)`). تستخدم عقد JSON العادية `$nodeType` و`$children`، وليس `type`/`children`.
- تقبل قيم المحتوى في `$children` وفتحات المحتوى سلاسل غير فارغة وأرقامًا وعناصر React وعقد صفحات أو مصفوفات؛ وتُرفض السلاسل الفارغة و`null` والقيم المنطقية والكائنات العادية. تمر عناصر React دون تغيير ولا تُترجم أو تُسلسل. تتلقى عقد محتوى خلايا الجدول الصف كـ `$model`، بينما لا ترث عقد عناوين رأس الجدول/الفرز/التصفية نموذج الجدول.
- توسيع التنسيق والتخطيط: خصائص الرموز فقط (padding/margin 4/8/12/16/20px، gapX 8/16/24/32/40px، gapY 4/8/12/16/20px، أعمدة grid 12/15/16)؛ `paddingY` محجوب على flex/grid/box (استخدم `paddingT`+`paddingB`)؛ تستخدم القيم الدقيقة فتحات `$style` (`--hx-padding-*-this`، `--hx-cell-gap-*-this`، `--hx-margin-*-this`) أو CSS غير الطبقي؛ الهوامش الرقمية -10..10px عبر `$attrs` `data-hx-margin-t/r/b/l`؛ موضع grid يبدأ من 1 وقيمته 1..16 على أبناء HxGrid المباشرين مع `gridColumnSpan` صريح.
- تكامل المضيف: مرجع `api.json` يغطي حزمة HxRoot/المزود، وHxSettings/configHx*، والخطافات المُصدَّرة، والأدوات المساعدة، وإضافات مزود التقويم، ومكوّنات اختيار الجدول؛ لا تعتمد على وثائق أو شيفرة خارجية.
- التسليم من البداية إلى النهاية: اتبع `spec-or-chat-to-page-delivery-workflow` (عاير الجمهور -> وضّح بالافتراضات -> صمّم JSON -> نفّذ -> تحقق -> تحقق بصريًا -> سلّم مع الافتراضات).
- تقع خصائص المكوّن في المستوى الأعلى. تُفصل `$attrs` و`$style` و`$events` و`$tooltip`. تقبل `$attrs` كائنًا (بما في ذلك دوال `data-*` التفاعلية ومصفوفة `emptyValued`) أو مصفوفة سلاسل من أسماء أعلام فارغة القيمة؛ وتأتي أسماء السمات والأحداث المتاحة من `bases[element]`. تولّد المكوّنات سمات `data-hx-*` الخاصة بها؛ وتُدار داخليًا ولا يجب كتابتها عبر `$attrs`.
- ترتبط الحقول المسبوقة بـ `$` بالنموذج التفاعلي: `$model` هو الكائن، و`$field` هو المسار؛ وتقبل `$visible` و`$disabled` و`$readonly` أشكال القيمة المنطقية أو الدالة أو المراقب؛ وتقبل `$change` قواعد تُرجع `'repaint'`؛ و`$check` قاعدة تحقق تحمل `on` و`handle` و`scopes` اختيارية؛ وتُعرض `$label`/`$labelTooltip`/`$labelBox` عبر `HxWithLabel`.
- تنتشر `$model` عبر حاويات `flex` و`grid` و`box` و`panel` و`tabs` و`basic` (مع حل `$field` الخاص بالحاوية أولًا)؛ ويمكن للعقد التابعة حذف `$model`. تتجاوز `$model` الصريحة للابن الموروثة. يتلقى محتوى التراكب النموذج الممرر إلى `context.overlay.show(id, model)`.
- تُطبَّق الخصائص المشتركة انتقائيًا لكل عقدة. راجع `fields` الخاصة بالعقدة؛ لا تفترض وجود خاصية مشتركة في كل عقدة.
- عقد التراكب قوالب تُسجَّل بمعرّف `id` فريد. تستخدم اختصارات المعالجات المسماة اسم الطريقة كمعرّف (`dialog.edit(...)`، `alert.question.deleteConfirm(...)`، `toast.info.infoToast(...)`)؛ وتتطلب استدعاءات الإعداد المسبق المباشرة `id` صريحًا. أطِلق عبر `context.overlay.show(id, model)`؛ وأخفِ عبر `context.overlay.hide(instanceHandle, callback?)` أو `findClosestHxOverlayInstance(context)?.hide(...)` داخل محتوى التراكب.
- معالجات الأحداث ودوال خصائص `$` هي شيفرة، وليست JSON. تتلقى المعالجات `(event, model, context)`.
- أنماط السيناريوهات المحددة هي خطافات `data-hx-*` اختيارية تمرر عبر `$attrs` (مثل `data-hx-label-input-embed` مع `data-hx-label-input-prefix`/`-suffix` و`data-hx-label-svg-icon`)؛ انظر نمط `scenario-specific-style-hooks`.
- وقت التشغيل: استورد `@hxbl/components/hx-components.css` مرة واحدة في نقطة دخول التطبيق. تُرجع `validatePage(tree)` جامعًا؛ استدعِ `.result()` للحصول على `{valid, errors}`. تغلّف `renderRoot` بـ `HxRoot`، وتعرض `renderPage` بدونه، وتُرجع الأشجار غير الصالحة عنصر خطأ `<pre>`. التحقق ورسالة console الإرشادية `[hx-page]` للذكاء الاصطناعي مفعلة في التطوير ومعطلة في الإنتاج ويمكن تجاوزهما عبر `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` يعيد الافتراضي)؛ انظر موضوع المرجع `runtime`.
- لا تختلق حقولًا غير مدرجة. في الشيفرة، ابنِ العقد باستخدام أحد `authoring.factories` عبر `authoring.call`؛ وكـ JSON عادي، أصدر كائنات العقد مباشرة مع `$nodeType`.

## الأنماط الموصى بها

`patterns` يسرد قدرات HX الأصلية مع أمثلة ملموسة. الإدخالات هي:

| النمط | متى يُستخدم |
| --- | --- |
| `reactive-model-and-inherited-binding` | بناء نماذج أو صفحات قابلة للتحرير تقرأ بيانات التطبيق التفاعلية وتكتبها. |
| `native-check-validation-and-label-wrapper` | يحتاج حقل نموذج إلى تسمية وعلامة مطلوب/تلميح ورسائل تحقق مضمّنة. |
| `form-value-conversion-and-commit` | قيم النموذج المخزنة لها شكل مختلف عن قيم عناصر التحكم المعروضة، أو تحتاج عناصر التحكم إلى توقيت تثبيت مخصص. |
| `form-submit-and-check-dispatch` | إرسال نموذج، أو حفظ تراكب، أو تشغيل مرور تحقق محدود النطاق بعد ربط الحقول بـ $check. |
| `reactive-visibility-disabled-readonly` | تعتمد الحقول أو الأقسام أو الإجراءات على قيم نموذج أخرى دون إعادة تركيب المكوّنات. |
| `native-tooltip-and-label-tooltip` | شرح عنصر تحكم أو تعليق عند التحويم. |
| `overlay-templates-and-context` | عرض الحوارات أو الأدراج أو التأكيدات أو التنبيهات أو الإشعارات. |
| `data-table-with-criteria` | عرض القوائم مع الفرز أو التصفية أو البحث الضبابي أو الترقيم أو إجراءات التذييل. |
| `table-nested-and-group-rows` | يحتاج الجدول إلى صفوف تفاصيل قابلة للتوسيع تحت صفوف البيانات، أو صفوف ملخص/مجموعة، أو أعمدة مثبتة. |
| `table-inline-add-and-bulk-removal` | يحتاج الجدول إلى إنشاء صفوف مضمّنة أو إزالة جماعية مدمجة مع مربعات اختيار تحديد الصفوف. |
| `dynamic-option-controls` | يحتاج select أو multi-select أو checkbox/radio مجمّع أو تسمية خيار للقراءة فقط إلى خيارات ثابتة أو غير متزامنة أو تابعة. |
| `layout-containers-and-model-propagation` | تركيب البطاقات أو أقسام الصفحة أو الشبكات أو النماذج ذات التبويبات. |
| `native-dom-groups-and-events` | تحتاج عقدة إلى سمات HTML أو CSS مضمّن أو معالجات أحداث DOM أو سمات data-* تفاعلية. |
| `content-slots-and-react-nodes` | تعبئة الأبناء أو التسميات أو خلايا الجدول أو التبويبات أو الخيارات أو التلميحات أو محتوى التذييل بنص عادي أو أرقام أو عناصر React أو عقد صفحات متشعبة. |
| `scenario-specific-style-hooks` | يحتاج حقل إدخال إلى تسميات بادئة/لاحقة أو أيقونات مدمجة، أو إلى نمط مرئي آخر خاص بالسيناريو من نوع data-hx-*. |
| `upload-format-and-datetime-fields` | جمع الملفات أو الأرقام/الأعداد الصحيحة/التواريخ والأوقات المنسقة أو قيم التقويم. |
| `grid-layout-containers` | اختيار كيفية وضع الأبناء داخل الحاويات القائمة على الشبكة (HxGrid، جسم panel، جسم tab، table والحاويات غير الشبكية). |
| `grid-column-span-defaults` | وضع الأبناء داخل شبكة أو جسم panel أو جسم tabs أو جذر شبكة الصفحة. |
| `layout-spacing-and-extension` | اختيار قيم margin/padding/gap، أو تجاوز مسافات دقيقة، أو توسيع نظام الرموز/الفتحات المسبق دون كسر التخطيط. |
| `grid-rows-columns-and-cell-placement` | وضع الخلايا على صفوف/أعمدة grid محددة، أو امتداد الصفوف، أو إصلاح صفوف/أعمدة التخطيط التي تنطوي أو تتجاوز. |
| `plain-text-props-not-label-nodes` | تمرير نص ثابت إلى خصائص المكوّن التي تقبل محتوى صفحة، أو تعيين رؤوس panel/tabs والعناصر النائبة والرسائل ومفاتيح جدول/ترقيم. |
| `table-row-actions-and-row-height` | وضع الإجراءات أو الأزرار داخل خلايا جسم الجدول، أو استخدام محتوى تذييل مخصص، أو الرغبة في صفوف جدول أطول. |
| `tabs-header-plain-text` | تعريف رؤوس التبويبات، خاصة مع الأيقونات أو التسميات المخصصة. |
| `reactive-model-reads-and-repaint` | تعديل نموذج تفاعلي من معالجات الأحداث، أو تبديل أعلام تؤثر في حقول أخرى، أو عرض قيمة مشتقة من حقل نموذج. |
| `explicit-vertical-padding` | إضافة حشوة أو مسافة رأسية إلى حاوية flex/grid/box/panel/actions أو عقدة HX أخرى. |
| `actions-popup-width` | استخدام قائمة إجراءات منسدلة كابن مستقل لحاوية كتلة (box، جسم panel كتلي، تدفق كتلة الصفحة) بدلًا من داخل صف flex. |
| `page-visual-composition` | تركيب صفحة أو عرض واقعي ليبدو كشاشة منتج بدلًا من بيئة اختبار مكوّنات. |
| `layout-tokens-and-component-metrics` | اختيار الأحجام والفراغات والحشوات وارتفاعات الصفوف/الرؤوس وعروض النوافذ المنبثقة والمحاذاة للصفحات الحقيقية. |
| `ero-model-path-and-array-gotchas` | ربط نماذج ERO التفاعلية وتعديلها، والاشتراك في التغييرات، والتعامل مع المصفوفات أو المسارات المتشعبة. |
| `page-initializer-and-states` | تهيئة صفحة تحتاج إلى تفويض أو معلمات صفحة أو نموذج غير متزامن قبل العرض، والتعامل مع حالات التحميل/الخطأ عند حدود الصفحة. |
| `runtime-validation-and-render-config` | التحقق من شجرة مولدة، أو تركيب صفحة في تطبيق، أو تبديل تحقق الصفحة وإرشادات الذكاء الاصطناعي في التطوير أو الإنتاج. |
| `host-settings-and-extension-apis` | تكوين افتراضيات HX عالميًا، أو تغليف تطبيق المضيف بـ HxRoot، أو بناء مكوّنات React للمضيف/عقد مخصصة باستخدام الخطافات والأدوات المُصدَّرة. |
| `panel-layout-and-collapse` | بناء أقسام قابلة للطي أو حاويات شبيهة بالبطاقات باستخدام HxPanel. |
| `tabs-layout-and-body-container` | تركيب صفحات ذات تبويبات والتحكم في حجم وتخطيط رأس/جسم التبويب. |
| `table-layout-metrics-and-columns` | ضبط أبعاد الجدول وعروض الأعمدة والتمرير والرؤوس وفهرس الصفوف أو تخطيط التذييل. |
| `form-control-sizing-and-commit` | تخطيط النماذج وضبط أحجام input/select/date-time/checkbox/radio والعناصر النائبة وتوقيت التثبيت. |
| `overlay-and-popup-sizing` | ضبط أحجام الحوارات والأدراج والتنبيهات والإشعارات ونوافذ actions/select المنبثقة والتلميحات والتعامل مع تركيز التراكب. |
| `keyboard-and-focus-behavior` | تصميم نماذج أو قوائم أو تبويبات أو ترقيم أو تراكبات بسلوك لوحة مفاتيح وتركيز متوقع. |
| `upload-io-and-validation` | بناء عناصر تحكم رفع الملفات مع التحقق والتقدم وإعادة المحاولة والمعاينة. |
| `date-time-formats-and-calendars` | بناء حقول التاريخ أو الوقت أو التاريخ والوقت مع التنسيقات أو تقاويم اللغة أو التحقق. |
| `styling-tokens-slots-and-rtl` | تجاوز مظهر المكوّنات، أو استخدام الرموز، أو بناء صفحات تدعم RTL/السمة. |
| `enterprise-page-shell-and-breadcrumbs` | تصميم صفحة مؤسسية داخلية تحتاج إلى عنوان صفحة وتنقل مسارات ومحتوى لوحات وهيكل صفحة متسق. |
| `enterprise-layout-columns-and-panels` | تخطيط نموذج مؤسسي أو صفحة تفاصيل أو لوحة معلومات بحقول من 3 أو 4 أعمدة ولوحات مجمعة متعددة. |
| `sticky-bottom-action-bar` | يحتاج نموذج أو صفحة تفاصيل أو تحرير إلى إجراءات رئيسية وثانوية مثبتة أسفل نافذة العرض أو حاوية التمرير. |
| `spec-or-chat-to-page-delivery-workflow` | تحويل مواصفة مكتوبة أو قصة مستخدم أو طلب محادثة غير رسمي إلى صفحة HX مكتملة — دليل اللعب الأعلى الذي يركّب أنماط سير العمل وDSL الأخرى. |
| `audience-and-background-calibration` | في بداية أي محادثة لتصميم صفحة أو مساعدة في الشيفرة، قبل طرح أسئلة المتطلبات أو اقتراح تخطيط. |
| `spec-to-design-json-first` | بدء صفحة جديدة من مواصفة منتج أو قصة مستخدم أو وصف لقطة شاشة أو عقد API. |
| `design-discovery-qa` | المتطلبات قصيرة أو غامضة؛ اسأل قبل تثبيت تصميم الصفحة وبنية JSON والواجهة. |
| `loading-empty-error-no-permission-states` | ضمان أن الصفحة تتعامل مع حالات التحميل والفراغ والخطأ وعدم وجود صلاحية بدلًا من المسار السعيد فقط. |
| `responsive-narrow-layout-without-breakpoints` | جعل صفحة مؤسسية قابلة للاستخدام في مضيفات ضيقة أو مدمجة عندما لا تملك لغة DSL خصائص نقاط توقف. |
| `accessibility-labels-focus-keyboard` | تصميم نماذج وأشرطة أدوات وتراكبات وجداول تحتاج إلى أن تكون قابلة للاستخدام بلوحة المفاتيح والتقنيات المساعدة. |
| `destructive-confirmation-and-feedback` | تحتوي الصفحة على إجراءات حذف أو تعطيل أو إعادة تعيين أو إرسال أو غيرها من الإجراءات المحفوفة بالمخاطر التي تحتاج إلى تأكيد وتغذية راجعة واضحة للنجاح/الخطأ. |
| `list-page-toolbar-filters-and-bulk-actions` | بناء صفحة قائمة/جدول مؤسسية مع عوامل تصفية وفرز وبحث وترقيم وإجراءات صفوف وإزالة جماعية آمنة. |
| `visual-verification-loop` | بعد توليد صفحة أو تعديلها، قبل إخبار المستخدم بأنها جاهزة. |
| `i18n-setup-and-language-switching` | بناء صفحة يجب أن تعرض لغات متعددة وتتيح للمستخدمين تبديل اللغة في وقت التشغيل. |
| `theme-switching-and-built-in-skins` | دعم السمات الفاتحة أو الداكنة أو التابعة للنظام أو المخصصة في صفحة تطبيق. |
| `custom-skin-token-overrides` | إنشاء سمة ذات علامة تجارية، أو واجهة مخصصة، أو إعادة تنسيق منطقة صفحة دون كتابة CSS خاص بالمكوّن. |
| `realistic-showcase-story` | بناء عرض توضيحي موحّد أو سيناريو Storybook يمارس الكتالوج بأكمله. |
| `escape-hatch-hxc-and-rc` | مكوّن HX ليس له مُنشئ صفحة دلالي بعد، أو تحتاج صفحة إلى مكوّن React قياسي أو وسم أصلي داخل الشجرة. |
| `custom-page-node-registration` | يحتاج مشروع المضيف إلى نوع عقدة صفحة مخصص مع تحقق وعرض خاصين به يتجاوزان hxc وrc. |
| `page-testing-and-verification` | كتابة اختبارات وحدة أو تكامل أو دخان قصصي للصفحات المبنية بـ @hxbl/page. |
| `debugging-invalid-page-trees` | validatePage يبلّغ عن عقد غير صالحة أو renderPage/renderRoot يُرجع عنصر خطأ `<pre>` بدلًا من الصفحة. |
| `static-page-files-and-separated-functions` | تنظيم ملفات مصدر الصفحة: إبقاء التخطيط ودوال الصفحة المحلية واستدعاءات البيانات البعيدة ثابتة ومفصولة لكل صفحة. |

`example` لكل نمط هو سلسلة شيفرة مدمجة تعرض التركيبة الموصى بها.

## مصدر المفردات

مجلد `ai/` هو الطبقة الموجّهة للذكاء الاصطناعي في `@hxbl/page`. يقع خارج `src` لأنه ليس جزءًا من وقت تشغيل الحزمة؛ ويكتبه البناء إلى `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (يُنشر `vocabulary.json` فقط تحت `dist/ai/`). يشحن جذر الحزمة أيضًا `AGENTS.md` وقسم `For AI agents` في README يشير إلى المفردات.

| المسار | الغرض |
| --- | --- |
| `ai/types.ts` | عقد البيان: `NodeSpec`، `NodeFieldSpec`، `NodeAuthoring`، `FieldEntry`، `NodeFields`، `ElementBase`، `TypeValues`، `UsagePattern`. |
| `ai/field.ts` | مساعدات لإدخالات جدول الحقول الاختيارية والمطلوبة. |
| `ai/registry.ts` | سجل المواصفات (`registerNodeSpec`، `nodeSpecs`) الذي يحاكي سجل عقد وقت التشغيل. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | أربعة أمثلة صفحات كاملة من design JSON -> DSL. |
| `ai/spec/base.ts` | أساسات العناصر وقيم الأنواع المشتركة (`HxColor`، `HxGap`، ...). |
| `ai/spec/common.ts` | أوصاف الحقول المشتركة (`$model`، `$field`، `$visible`، `$change`، `$disabled`، `$readonly`، خصائص الحجم/المسافة/الخلية، ومجموعات DOM، والتلميح، وحقول with-check وwith-label). |
| `ai/spec/groups.ts` | مجموعات أسماء الحقول المشتركة حتى تعلن كل عقدة بالضبط كتلة الخصائص المشتركة التي يقبلها مكوّنها. |
| `ai/builder/std.ts` | يجمع `composeFields` و`markRequired` قائمة حقول العقدة. |
| `ai/components/<name>/` | مجلد واحد لكل عقدة: `fields.ts` هو جدول الحقول المُدار يدويًا؛ `builder.ts` يوثّق ويسجل `NodeSpec` الخاص بها؛ `index.ts` يعيد تصدير كليهما. |
| `ai/components/index.ts` | مساحة أسماء واحدة لكل عقدة بترتيب تسجيل المفردات. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | ملاحظات تأليف لطبقة الذكاء الاصطناعي (لا تُنسخ إلى `dist/`). |
| `AGENTS.md` | دليل دخول وكيل الذكاء الاصطناعي في جذر الحزمة المشحون مع الحزمة. |

كل عقدة تقبل ثلاثة أنواع من الحقول:

- **خصائص المكوّن** — جداول حقول مُدارة يدويًا تُراجع كالشيفرة، وتُبقى متزامنة مع أنواع خصائص المكوّن. عند تغيير خاصية مكوّن، حدّث `fields.ts` الخاص به في التغيير نفسه.
- **خصائص Hx المشتركة ومجموعات DOM** — تُوصف مرة واحدة في `ai/spec/common.ts`؛ ويسرد جدول حقول العقدة أسماء الخصائص المشتركة التي يرثها عبر المجموعات.
- **دلالات التأليف** — تُكتب لكل عقدة في `ai/components/<name>/builder.ts`: الوصف، ومرجع العنصر، وقائمة المصانع، وتوقيع الاستدعاء، والملاحظات، والأمثلة المرتبة.

يؤكد `test/ai-spec.test.ts` أن قائمة حقول كل عقدة تغطي حقولها بالضبط بالإضافة إلى الإدخالات المشتركة — لا شيء ناقص ولا شيء زائد — وأن required/optional يبقيان متنافيين، وأن كل أساس عنصر موجود وكل نمط استخدام حسن التكوين. ويؤكد `test/acceptance.test.ts` أن لكل عقدة تجهيزات مُنشئ/عرض، وأن كل حقل يرفض قيمة غير صالحة بخطأ يسمّي الحقل، وأن الخصائص المشتركة المرئية/التفاعلية تعرض سمات بياناتها.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
