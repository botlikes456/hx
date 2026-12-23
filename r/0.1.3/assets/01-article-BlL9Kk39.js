import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`# ماذا لو كانت البيانات هي الحالة، والصفحات لغة DSL، والمنظومة بأكملها موجهة للذكاء الاصطناعي؟

*لا نسخ من useState. لا مزامنة بـ useEffect. لا توصيلات useRef. فقط نماذج تفاعلية، وربط تلقائي، ولغة DSL للصفحات — ومفردات يمكن لوكلاء الذكاء الاصطناعي قراءتها.*

*نُشر أيضاً على [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad).*

هناك بالفعل العديد من مكتبات مكوّنات React. بعضها مصمم بجمال، وبعضها يضم مئات المكوّنات، وبعضها يقدّم كل بدائية وصولية يمكن أن تطلبها. إضافة مكتبة أخرى تحتاج إلى سبب أفضل من "المكتبات الموجودة لم تناسب ذوقنا."

HX هو جوابنا عن ذلك السؤال: **البيانات هي الحالة، والصفحة لغة DSL.** وهو موجود لسبب واحد — **معظم مكتبات مكوّنات React تترك الجزء الصعب للتطبيق.**

تمنحك زراً وحقلاً وجدولاً ونافذة حوار. ثم على التطبيق أن يقرر أين تعيش البيانات، وكيف يصل حقل النموذج إليها، وكيف تصل رسالة التحقق إلى الحقل، وكيف يعرف الزر المعطّل أن النموذج غير صالح، وكيف يبقى الجدول والنموذج متزامنين، وكيف يمنع كل ذلك من التحول إلى كومة من خطافات \`useState\` و\`onChange\` و\`useEffect\`. ذلك الكود اللّاصق هو حيث تقضي معظم تطبيقات React المؤسسية وقتها — وحيث تعيش معظم أخطائها.

يتخذ HX موقفاً من تلك المسألة بدلاً من تركها مفتوحة. فهو ليس مجرد مجموعة عناصر؛ بل منظومة صغيرة من أربع أفكار مترابطة:

1. **النموذج التفاعلي** — طبقة بيانات مستقلة عن الإطار مع أحداث تغيير معنونة بالمسارات.
2. **الربط التلقائي** — تقرأ المكوّنات النموذج وتكتب فيه عبر \`$model\` و\`$field\`.
3. **React بلا حالة** — تعيش حالة الأعمال في النموذج، لا في المكوّنات.
4. **DSLilize** — يمكن وصف الصفحة بأكملها كشجرة بيانات مقروءة.

الأفكار الأربع هي سبب وجود المكتبة. وكل شيء آخر يتبعها — بما في ذلك الطبقة الموجهة للذكاء الاصطناعي: فبما أن الصفحة شجرة بيانات لها مفردات مشحونة ومُختبرة، يمكن للبشر أو الوكيل توليدها والتحقق منها مقابل العقد نفسه. كما أنها تغيّر طريقة تقسيم العمل في الفرق المؤسسية: فيمكن لمصمم أو محلل أعمال أن يصف صفحة في الشجرة نفسها التي يعمّقها المبرمج لاحقاً في موضعها، دون إعادة كتابتها.

## مشكلة الكود اللّاصق

هذا هو نموذج React المعتاد — النمط الذي كتبه كل مطور React مئة مرة:

\`\`\`tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
\`\`\`

يبدأ الأمر صغيراً. ثم تضيف مكتبة نماذج للتحقق، ومخزناً مشتركاً لمزامنة لوحتين، وحالة مشتقة أو \`useEffect\` لتعطيل زر عندما يكون حقل ما فارغاً، ونسخة من بيانات الصف للجدول، وإجراء إعادة تعيين عليه أن يتذكر كل حقل. كل نسخة من الحالة هي موضع آخر يمكن أن تنحرف فيه القيمة.

لا شيء من ذلك انتقاد لـ React. نموذج المكوّن المُتحكَّم به في React بسيط ومتوقع. لكنه يعني أن كل مكتبة مكوّنات مبنية فوقه عليها أن تعيد إلى التطبيق مشكلة التوصيل نفسها.

يحل HX ذلك في طبقة البيانات.

## 01 — النموذج التفاعلي

\`@hxbl/data\` نموذج تفاعلي قائم على الوكيل (proxy) مع **أحداث تغيير معنونة بالمسارات**. تُنشئ كائناً عادياً، وتغلّفه بـ \`reactive()\`، وتعدّله كأي JavaScript عادي:

\`\`\`ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(\`\${event.pathToRoot}: \${event.oldValue} -> \${event.newValue}\`);
});

order.customer.name = 'Grace Hopper';
\`\`\`

يحمل الحدث المسار (\`customer.name\` أو \`items.[0].quantity\`) والقيمة القديمة والقيمة الجديدة. وتعمل أحرف البدل أيضاً: يراقب \`customer.*\` الشجرة الفرعية كاملةً، ويراقب \`*\` كل شيء. والمصفوفات تفاعلية كذلك، لذا تُطلق \`push\` و\`splice\` و\`sort\` وأخواتها تغييرات.

لا تدخل حالة React في هذا المستوى. النموذج مخزن قابل للتغيير يمكن قراءته بشكل متزامن من أي مكان — معالج حدث، أو دالة تحقق، أو خدمة، أو اختبار — دون سؤال React عن القيمة الحالية.

## 02 — الربط التلقائي

ترتبط المكوّنات بذلك النموذج مباشرةً:

\`\`\`tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
\`\`\`

لا يوجد زوج \`value\` / \`onChange\` للكتابة. فالكتابة في الإدخال تكتب عبر الوكيل، وكل مكوّن مشترك في ذلك المسار يتحدث — سواء كان بجوار الإدخال، أو في تبويب آخر، أو في خلية جدول، أو في شريط أدوات يعتمد عليه. لا حاجة إلى سياق مشترك ولا ناقل أحداث ولا إعادة عرض للأب؛ فالتزامن بين المكوّنات ينتج تلقائياً من نظام أحداث النموذج.

كما **يورَّث \`$model\` إلى الأسفل في الشجرة**. عرّفه مرة واحدة على حاوية ولا يحتاج الأبناء إلا إلى \`$field\`:

\`\`\`tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
\`\`\`

الحالات التفاعلية جزء من قصة الربط نفسها. تقبل \`$visible\` و\`$disabled\` و\`$readonly\` قيمة منطقية، أو دالة، أو مراقباً \`{on, handle}\` يعيد التقييم عندما يتغير المسار المراقب. يمكن لزر أن يعتمد على كون \`customer.name\` غير فارغ؛ ويمكن لحقل أن يصبح للقراءة فقط عندما ينقلب \`order.locked\`. ويُعلن التحقق بـ \`$check\` ويعمل عبر النموذج التفاعلي نفسه.

النتيجة نموذج واحد، وأسلوب ربط واحد، وبلا طبقة توصيل بينهما.

## 03 — React بلا حالة

هذه هي الفكرة التي يساء فهمها عادةً، لذا يجدر بنا التحلي بالدقة: **البيانات هي الحالة**.

لا تعني "React بلا حالة" أن تطبيق React ليس فيه أي حالة على الإطلاق. بل يعني أن **حالة الأعمال لا تعيش داخل حالة المكوّنات**. النموذج يملكها. والمكوّنات عارضات صغيرة تشترك في المسارات التي تعرضها وتكتب في المسارات التي تحررها. وتُحجز \`useState\` في React للشؤون الخاصة بالواجهة فقط مثل نافذة منبثقة مفتوحة أو صف مسكون بمؤشر الفأرة.

لذلك نتائج عملية:

- لا يحتفظ نموذج الإدخال بنسخة من السجل الذي يُحرَّر.
- لا يحتفظ الجدول بنسخة من الصفوف التي يعرضها.
- لا يحتاج شريط الأدوات إلى خصائص مثقوبة عبر أربع طبقات لمجرد معرفة ما إذا كان النموذج صالحاً.
- إعادة التعيين تعديل للنموذج، لا جولة في الحالة المحلية لكل مكوّن.

لا تزال المكتبة تستخدم React بشكل عادي: فهي مكوّنات React 18/19 اعتيادية، يعرضها React، مع الخطافات والسياقات حيث تحتاجها التنفيذ. الفرق في مكان وجود مصدر الحقيقة. نموذج عرض React لا يتغير؛ فالمكوّنات تشترك في المسارات صراحةً وتتحدث فقط عندما تتغير المسارات التي تهمها.

وهذا أيضاً يجعل اختبار النموذج سهلاً. يمكنك تعديله، واستدعاء مدقق، والتأكيد على النتيجة دون تركيب شجرة مكوّنات.

## 04 — DSLilize

إذا كانت البيانات هي الحالة، فالسؤال التالي طبيعي: لماذا تكون الصفحة نفسها JSX موصولاً يدوياً؟

تقدم HX حزمة ثانية، \`@hxbl/page\`، تصف الصفحة كـ **شجرة مقروءة من البيانات العادية**. فالصفحة تشبه الصفحة:

\`\`\`ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
\`\`\`

الأسماء نفسها التي تعرفها من مكتبة المكوّنات — \`$model\` و\`$field\` و\`$visible\` و\`$disabled\` و\`$check\` و\`$change\` — تعمل على مستوى الشجرة. تُعيد الدوال البانية كائنات عادية ولا تعرض أي شيء بنفسها. ويتحقق وقت التشغيل من الشجرة ويعرضها عبر مكوّنات \`@hxbl/components\` الحقيقية نفسها.

"DSLilize" هو الفعل الذي نستخدمه لذلك: تحويل الصفحة إلى وصف مقروء قابل للتسلسل. لا يزال TypeScript، ولا يزال يفحصه المترجم، ولا يزال React في الداخل — لكن طبقة التركيب بيانات.

لماذا يهم ذلك؟

- **تُقرأ الصفحة كنتيجتها.** التخطيط والحقول والجداول والإجراءات كلها ظاهرة في شجرة واحدة مُزاحة بدلاً من أن تتناثر عبر ملفات المكوّنات.
- **تتشارك الصفحة كلها نموذجاً واحداً.** يرث الربط والتحقق والحالات التفاعلية والإجراءات من الجذر.
- **يمكن فحصها كبيانات.** لأن الشجرة كائنات عادية، يمكن للأدوات أن تتجول فيها أو تتحقق منها أو تولّدها.
- **صُممت لتقرأها الأدوات.** لأن الشجرة بيانات عادية، يمكن فحصها والتحقق منها وتسلسلها أو توليدها — بما في ذلك بواسطة وكيل ذكاء اصطناعي. يشرح القسم التالي كيف يعمل ذلك.

لن نجادل بأن على كل تطبيق أن يكتب صفحاته كأشجار. يبقى \`@hxbl/components\` مكتبة مكوّنات React عادية، وللغة DSL مخرج (\`hxc\` / \`rc\`) لأي مكوّن React أو وسم أصلي. لكن للصفحات المؤسسية كثيفة النماذج والجداول، فإن وصف الصفحة كبيانات يزيل طبقة أخرى من الكود اللّاصق.

## من المصمم أو محلل الأعمال إلى الإنتاج، دون إعادة كتابة

أحد أغلى التسليمات في فريق البرمجيات المؤسسي يحدث بين من يفهم صفحة العمل ومن ينفذها.

يعرف محلل الأعمال أو المصمم ما ينبغي أن تحتويه شاشة الطلب: أي الحقول تنتمي معاً، وأيها للقراءة فقط بعد الإرسال، وكيف يجلس الجدول تحت النموذج، وأي إجراء يفتح نافذة تأكيد، وأي رسالة تحقق تظهر عندما يكون اسم العميل قصيراً جداً. يعبّرون عن ذلك في تذكرة، أو إطار Figma، أو جدول بيانات، أو اجتماع. ثم يترجم المطور ذلك إلى React: شجرة مكوّنات، وحالة، ومعالجات، وتحقق، وتراكبات. تتغير المتطلبات، ويتغير إطار Figma، وتُحدَّث التذكرة — وتُترجم تنفيذ React مرة أخرى. كل خطوة ترجمة تفقد التفاصيل، ومن يهمهم قواعد العمل لا يستطيعون قراءة الكود حيث تعيش تلك القواعد.

يغيّر HX وسيط ذلك التسليم.

فبما أن الصفحة شجرة عادية من عقد موثقة، يمكن للمصمم أو محلل الأعمال وصفها مباشرةً — يدوياً، أو بتحرير مستند JSON للتصميم، أو بمساعدة مساعد ذكاء اصطناعي يقرأ المفردات المشحونة. يعملون بالمفاهيم نفسها التي يستخدمها التنفيذ: \`flex.vertical\`، و\`grid.c12\`، و\`input\` مع \`$label\`، و\`table\` مع تعريفات أعمدة، و\`button\` يفتح \`$events\` الخاص به نافذة حوار. النتيجة ليست نموذجاً أولياً يجب إعادة كتابته لاحقاً. إنها وصف صفحة مقروء يعبّر بالفعل عن البنية والتسميات والتخطيط ونية التفاعل.

ثم يأخذ المبرمج الشجرة نفسها ويعمّقها في موضعها:

- اربط \`$model\` جذرياً وأضف مسارات \`$field\`؛
- أضف تحقق \`$check\` وقواعد \`$visible\` / \`$disabled\` / \`$readonly\` ومراقبات \`$change\`؛
- اربط معالجات أحداث حقيقية عبر \`$events\` وAPI الـ \`context\` (\`overlay\`، \`checks\`، \`language\`، \`theme\`)؛
- استبدل الخيارات النائبة بمصادر ديناميكية، ووصّل ترقيم الصفحات، واربط التراكبات والتنبيهات المنبثقة؛
- أضف مخارج \`hxc\` / \`rc\` حيث يلزم مكوّن React مخصص.

لا يُرمى شيء بين المرحلتين. الفرق بين "وصف محلل الأعمال" و"صفحة الإنتاج" هو منطق الأعمال نفسه — الربط والتحقق والمعالجات والبيانات — لا إعادة كتابة من مستند مرئي إلى نموذج برمجة مختلف. يمكن للمصمم أن يقرأ الشجرة بعد انتهاء المبرمج. ويمكن لمحلل الأعمال أن يراجع ما إذا كانت القاعدة التي طلبها في المكان الذي قصده فعلاً. وعندما تتغير المتطلبات، يحدث التغيير في مكان واحد مقروء، ويُبلّغ \`validatePage(tree)\` عن الأخطاء البنيوية بمسارات عقد دقيقة قبل أن يفتح أحد المتصفح.

تقسيم العمل هذا ليس عن استبدال المصممين أو المطورين. لا يزال المصممون يملكون التصميم البصري وفروق التفاعل وأنظمة التصميم؛ ولا يزال المطورون يملكون المعمارية وتدفق البيانات والأداء وجودة الإنتاج. ما يختفي هو طبقة الترجمة الفاقدة للتفاصيل بين "ما تعنيه الصفحة" و"ما هي عليه الصفحة". فشجرة الصفحة هي الاثنان معاً. وهذا هو الجزء الذي افتقدته كثير من الفرق المؤسسية: وصف مشترك قابل للتنفيذ للشاشة يصمد عبر التسليم من لغة الأعمال إلى كود الإنتاج.


## موجهة للذكاء الاصطناعي بالتصميم

تضيف كثير من المكتبات اليوم "دعم الذكاء الاصطناعي" كغلاف رقيق: مطالبة، أو صفحة توثيق، أو ربما خادم MCP. يعامل HX وكلاء الذكاء الاصطناعي كمستهلك من الدرجة الأولى للمعمارية نفسها، لأن الأفكار الأربع أعلاه تُنتج بالفعل شيئاً يبرع الوكلاء بشكل غير عادي في التعامل معه: **مفردات محدودة وشجرة بيانات يمكن التحقق منها قبل عرضها.**

تُشحن الطبقة الموجهة للذكاء الاصطناعي داخل \`@hxbl/page\` كمستند JSON واحد، مُصدَّر في \`@hxbl/page/ai/vocabulary.json\`. وهي ليست نثر توثيق مولَّداً بعد الحدث؛ بل هي العقد الذي تفحصه الاختبارات. وتحتوي على:

- **\`nodes\`** — كل عقدة صفحة ودوالها البانية الدقيقة، وحقولها، وأنواعها، وقيمها الافتراضية، وقواعد التحقق وقواعد المحتوى.
- **\`guide\`** — كيفية قراءة الشجرة: شكل العقدة، ومجموعات DOM، وانتشار \`$model\`، وقوالب التراكب ومراجعه.
- **\`patterns\`** — وصفات على شكل مهام ("عندما تحتاج X، اجمع العقد هكذا")، بما في ذلك سير العمل من البداية إلى النهاية من طلب المستخدم إلى صفحة مُتحقق منها: عاير الجمهور، واطرح أسئلة توضيحية مع قيم افتراضية، واكتب مستند JSON تصميم منظم أولاً، ثم اشتق نموذج ERO وشجرة الصفحة، وغطِّ حالات التحميل/الفراغ/الخطأ والوصولية، ثم تحقق بصرياً من النتيجة المعروضة في متصفح.
- **\`reference\`** — مواد مرجعية دقيقة: الرموز، ومقاييس التباعد، وقواعد الشبكة، ودلالات الحقول، وقواعد نموذج البيانات، والتعريب (i18n)، والسمات، وسلوك وقت التشغيل وواجهات المضيف الأصلية.
- **\`page_examples\`** — أمثلة كاملة تقرن مستند JSON تصميم منظم بلغة DSL الصفحة المُتحقق منها لصفحات القوائم، والتفاصيل/التحرير، ونماذج الإنشاء، ولوحات المعلومات.
- **\`skill_materialization\`** — إرشاد لتحويل الأنماط والمدخلات المرجعية إلى مهارات لمشروع المضيف.

إلى جانب ذلك، تشحن الحزمة قائمة تحقق \`AGENTS.md\` تخبر الوكيل بقراءة المفردات أولاً، وتسرد المزالق الأسهل في الخطأ (\`gridColumnSpan\` فقط على الأبناء المباشرين للشبكة، وكائنات المراقبة لـ \`$visible\`/\`$disabled\` المدفوعة بالنموذج، وقواعد \`valueFormat\` للتاريخ/الوقت، و\`hxc\` مقابل \`rc\`، وما إلى ذلك)، وتوثّق كيفية التحقق من صفحة.

لماذا ينجح هذا أفضل من إعطاء الوكيل مكتبة مكوّنات كبيرة والتأمل في أن يُحسن التعامل معها؟

1. **القواعد مغلقة وصريحة.** لا يحتاج الوكيل إلى تخمين ما إذا كانت الخاصية \`paddingY\` أو \`paddingT\`، أو ما إذا كانت القيمة رمزاً أو رقماً بالبكسل، أو أي سمات \`data-hx-*\` تديرها المكتبة. فالمفردات تسرد الحقول المقبولة والقيم الصالحة لكل عقدة.
2. **الصفحات قابلة للتسلسل.** لأن الصفحة شجرة من كائنات عادية، يمكن للوكيل إنتاج مستند JSON تصميم منظم، ثم تحويله إلى شجرة صفحة، والتحقق منها، وشرح خياراته. فالشكل على الشاشة يبقى الشكل في البيانات.
3. **الأخطاء منظمة، لا استثناءات.** يُعيد \`validatePage(tree)\` مُجمِّعاً يُخرج \`.result()\` منه \`{valid, errors}\`؛ ويعرض \`renderPage\` / \`renderRoot\` قائمة مرقمة بصيغة \`Path=..., Message=...\` عندما تكون الشجرة غير صالحة بدلاً من ترك الوكيل بشاشة فارغة أو تتبع مكدس. والتحقق مفعّل افتراضياً خارج الإنتاج ويمكن تبديله صراحةً.
4. **يعيد وقت التشغيل توجيه الوكلاء إلى مصدر الحقيقة.** يسجّل كل تحقق أو عرض رسالة إرشاد خاصة بالتطوير تشير إلى المفردات ودليل الوكيل (قابلة للتكوين عبر \`configHxPageAiGuidance\`)، فيستطيع الوكيل اكتشاف العقد من صفحة فاشلة بدلاً من البحث في الإنترنت.
5. **المفردات مُختبرة، لا طموحة فحسب.** يؤكد \`test/ai-spec.test.ts\` أن جداول الحقول والحقول المشتركة ومجموعات DOM تبقى متزامنة مع عقد وقت التشغيل، وأن كل نمط سليم التكوين. ومعيار القبول صريح: يجب أن يتمكن الوكيل من استخدام كل عقدة بشكل صحيح، واكتشاف القدرات الأصلية، وتخطيط الصفحات دون تجربة وخطأ، واتباع سير عمل التسليم من \`vocabulary.json\` وحده.

يعمل الربط في الاتجاه نفسه. \`$model\` و\`$field\` نصوص تحمل مسارات إلى كائن عادي (\`order.customer\`، \`items.[0].quantity\`)، فيستطيع الوكيل قراءة النموذج نفسه وكتابته بعمليات JSON عادية، وكل مكوّن مرتبط بمسار يحدّث نفسه. والمفردات المشتركة عبر \`@hxbl/components\` و\`@hxbl/data\` و\`@hxbl/page\` تعني أن الوكيل يتعلم القواعد مرة واحدة ويطبقها على الإدخالات والجداول والمنتقيات وحاويات التخطيط والتراكبات على حد سواء.

لا يعني هذا أن صفحات HX "مولَّدة بالذكاء الاصطناعي" أو أن وكيلاً يحل محل المطور. بل يعني أن المكتبة تكشف عقداً مقروءاً للآلة، وتحققاً حتمياً، ومجموعة صغيرة من البدائيات القابلة للتركيب بدلاً من إخفاء السلوك خلف أعراف مكوّنات ضمنية. وهذا مفيد للبشر الذين يقرؤون قاعدة أكواد غير مألوفة أيضاً — فالمفردات نفسها التي تمكن الوكيل من بناء صفحة بشكل صحيح هي ما يجعل شجرة الصفحة مقروءة لزميل جديد.


## التنسيق بلا صراع

ليست حالة React المكان الوحيد الذي تخلق فيه مكتبات المكوّنات احتكاكاً. فالتنسيق هو المكان الآخر.

لا يستخدم HX تقنية CSS-in-JS. تعرض المكوّنات DOM عادياً وتكشف سطح تنسيقها عبر سمات \`data-hx-*\`:

\`\`\`html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
\`\`\`

الحالات مثل التمرير فوق العنصر والتركيز والنشاط والتعطيل والتحديد سمات أيضاً، فتتفاعل CSS مع الحالة أصلياً — والقاعدة نفسها تغطي تركيز الفأرة وتركيز لوحة المفاتيح.

وقراران إضافيان يجعلان التجاوزات مملاً:

- **خصائص مخصصة للخانات (slots).** كل قيمة بصرية خاصية مخصصة \`--hx-*\`. وإعادة التنسيق تعني عادةً إعادة تعريف رمز أو خانة (\`--hx-button-font-family\`، \`--hx-bg-color-this-default\`) بدلاً من مصارعة سلسلة خصوصية.
- **طبقة تتالي واحدة.** كل أوراق أنماط HX تعيش في \`@layer hx\`. وCSS التطبيق غير الطبقي يفوز دائماً بغض النظر عن الخصوصية — لا \`!important\`، ولا حيل \`:where()\`، ولا سباق تسلح في وقت توليد الكود.

كما تعيد المكتبة تعيين ما تملكه فقط: \`box-sizing\` و\`position: relative\` محصوران في \`[data-hx-root]\` / \`[data-hx-portal-root]\`، وإعادة تعيين \`html\` / \`body\` اختيارية. فإسقاط HX في تطبيق قائم لا يمكن أن يغيّر بصمت نموذج صندوق صفحة المضيف.

هذه الخيارات جزء من API. إذا كنت تفضل خصائص \`sx\` وكائنات الأنماط في وقت التشغيل، سيبدو HX صاحب رأي ومنخفض المستوى. وإذا كنت تفضل CSS متوقعاً يمكنك قراءته في أدوات المطور، فستشعر بالارتياح.

## ما في الصندوق

تشحن المنظومة حالياً ثلاث حزم:

- **\`@hxbl/data\`** — النموذج التفاعلي مع أحداث تغيير معنونة بالمسارات وبلا اعتماديات وقت تشغيل.
- **\`@hxbl/components\`** — مكوّنات React: إدخالات وإدخالات منسقة، ومربعات اختيار وأزرار اختيار مفرد، ومنتقيات، ومنتقي تاريخ ووقت متعدد التقويمات، وأزرار وأشرطة إجراءات، وبدائيات تخطيط، ولوحات، وتبويبات، وجداول وترقيم صفحات، وتراكبات (حوار، درج، تنبيه، تنبيه منبثق، نافذة منبثقة)، ورفع ملفات، وتلميحات، وخطافات وأدوات. نحو 35 مكوّناً، وكلها تستخدم مفردات الخصائص نفسها وسمات \`data-hx-*\` وطبقة التتالي نفسها.
- **\`@hxbl/page\`** — لغة DSL للصفحات، والتحقق في وقت التشغيل، ودوال بانية للتراكبات والتخطيط، إضافةً إلى مفردات الذكاء الاصطناعي.

وتستحق بضع ميزات ذكراً خاصاً:

- **منتقي تاريخ ووقت متعدد التقويمات.** بالإضافة إلى التقويم الميلادي، يدعم المنتقي مزودي تقويمات مثل التقويم الياباني الإمبراطوري، والبوذي، والصيني، والعبراني، والإثيوبي، والإسلامي، والفارسي، مع ترويسات وأسماء أشهر ومعالجة حقب لكل تقويم. ويُفعَّل كل مزود صراحةً، ويتشارك التنقل بلوحة المفاتيح والمؤشر حالة تمييز واحدة فلا يملك الفأرة مسار تفاعل يفتقده لوحة المفاتيح.
- **جداول ترتبط بالنموذج.** ترتبط مصفوفات الصفوف وتعريفات الأعمدة والخلايا عبر آلية \`$field\` نفسها المستخدمة في الإدخالات. فتحرير حقل في نموذج وعرضه في لوحة أو جدول آخر لا يحتاج إلى كود مزامنة.
- **رموز تصميم مُنمَّطة.** تستخدم الخصائص اتحادات رموز (\`paddingX="md"\`، \`color="primary"\`، \`borderRadius="md"\`) تُطابق 1:1 خصائص CSS المخصصة. والقيم البكسلية العشوائية تمر عبر \`style\`، لا عبر API الرموز.
- **قنوات أحداث محصورة بالمزود.** تتواصل النوافذ المنبثقة والمنتقيات ومنتقيات التاريخ ورفع الملفات والإجراءات داخلياً عبر مطلقات أحداث محصورة بدلاً من رفع الحالة إلى مزود جذري.

## المقايضات

HX ليس بديلاً مباشراً لمكتبة مكوّنات مُتحكَّم بها، ولا يسعى إلى ذلك. تبنّيه يعني تبنّي آرائه:

- **النموذج صاحب رأي.** تشحن HX طبقة بياناتها وأسلوب ربطها الخاص. إذا كان تطبيقك يملك بالفعل حاوية حالة تحبها، فإن HX لا يتصل بها كما تفعل مكتبة نماذج.
- **يعيش النموذج خارج دورة عرض React.** تعديل النموذج لا يعيد عرض الشجرة بذاته؛ فالمكوّنات تشترك في المسارات صراحةً. هذا ما يجعل التحديثات موجهة والمنطق قابلاً للاختبار، لكنه نموذج ذهني مختلف عن \`useState\`.
- **CSS جزء من API.** إعادة التنسيق تعني كتابة CSS مقابل سمات وخصائص مخصصة موثقة. لا توجد خاصية تنسيق JavaScript للرجوع إليها.
- **المنظومة البيئية فتية.** HX في الإصدار 0.1.x. وسطح المكوّنات كبير، لكن المجتمع والتكاملات الخارجية لا تزال تتشكل.
- **إنها منظومة كاملة، لا حزمة عناصر.** الأفكار الأربع أنفع معاً منها منفصلة. إذا كنت تحتاج زراً فقط، فقد تكون منظومة بيئية أكبر الخيار الأفضل.

يستحق الترخيص أيضاً القراءة قبل التبني: الاستخدام غير التجاري مرخّص بشروط MIT، أما الاستخدام التجاري فيتطلب تسجيلاً مجانياً وشهادة لكل مشروع. والتسجيل التجاري مجاني؛ راجع \`LICENSE\` في المستودع للشروط الدقيقة.

## لمن هذا؟

بُني HX لفرق تكتب تطبيقات داخلية كثيفة البيانات في React: إدارة الطلبات، ونماذج الأنظمة الخلفية، والجداول القابلة للتكوين، ومسارات العمل متعددة الخطوات، والصفحات التي تجمع نموذجاً وتحققاً وإجراءات وتراكبات. وهو أيضاً تجربة في شكل مكتبة المكوّنات عندما تُصمم طبقة البيانات وعقد الربط ووصف الصفحة معاً بدلاً من تثبيتها في ثلاث مكتبات منفصلة.

وهو أيضاً للفرق التي يجب أن يعمل فيها المصممون ومحللو الأعمال والمطورون على صفحة المؤسسة نفسها: فشجرة الصفحة مقروءة للثلاثة، ويمكن للمطور أن يعمّق ما وصفه محلل الأعمال أو المصمم بدلاً من البدء من صورة شاشة.

إذا سبق لك أن نسخت سجلاً إلى حالة React لمجرد أن نموذجاً يمكنه تحريره، أو كتبت \`useEffect\` لتعطيل زر بناءً على حقل، أو صارعت \`!important\` لإعادة تنسيق مكوّن خارجي، فإن HX يستحق نظرة.

## الروابط

- **الصفحة الرئيسية:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **التوثيق:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (المكوّنات):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (لغة DSL للصفحات):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [\`@hxbl/data\`](https://www.npmjs.com/package/@hxbl/data) · [\`@hxbl/components\`](https://www.npmjs.com/package/@hxbl/components) · [\`@hxbl/page\`](https://www.npmjs.com/package/@hxbl/page)

\`\`\`bash
npm install @hxbl/components
\`\`\`
`;function i(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`ماذا-لو-كانت-البيانات-هي-الحالة-والصفحات-لغة-dsl-والمنظومة-بأكملها-موجهة-للذكاء-الاصطناعي`,children:`ماذا لو كانت البيانات هي الحالة، والصفحات لغة DSL، والمنظومة بأكملها موجهة للذكاء الاصطناعي؟`}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.em,{children:`لا نسخ من useState. لا مزامنة بـ useEffect. لا توصيلات useRef. فقط نماذج تفاعلية، وربط تلقائي، ولغة DSL للصفحات — ومفردات يمكن لوكلاء الذكاء الاصطناعي قراءتها.`})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsxs)(n.em,{children:[`نُشر أيضاً على `,(0,t.jsx)(n.a,{href:`https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad`,children:`Medium`}),`.`]})}),`
`,(0,t.jsx)(n.p,{children:`هناك بالفعل العديد من مكتبات مكوّنات React. بعضها مصمم بجمال، وبعضها يضم مئات المكوّنات، وبعضها يقدّم كل بدائية وصولية يمكن أن تطلبها. إضافة مكتبة أخرى تحتاج إلى سبب أفضل من "المكتبات الموجودة لم تناسب ذوقنا."`}),`
`,(0,t.jsxs)(n.p,{children:[`HX هو جوابنا عن ذلك السؤال: `,(0,t.jsx)(n.strong,{children:`البيانات هي الحالة، والصفحة لغة DSL.`}),` وهو موجود لسبب واحد — `,(0,t.jsx)(n.strong,{children:`معظم مكتبات مكوّنات React تترك الجزء الصعب للتطبيق.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`تمنحك زراً وحقلاً وجدولاً ونافذة حوار. ثم على التطبيق أن يقرر أين تعيش البيانات، وكيف يصل حقل النموذج إليها، وكيف تصل رسالة التحقق إلى الحقل، وكيف يعرف الزر المعطّل أن النموذج غير صالح، وكيف يبقى الجدول والنموذج متزامنين، وكيف يمنع كل ذلك من التحول إلى كومة من خطافات `,(0,t.jsx)(n.code,{children:`useState`}),` و`,(0,t.jsx)(n.code,{children:`onChange`}),` و`,(0,t.jsx)(n.code,{children:`useEffect`}),`. ذلك الكود اللّاصق هو حيث تقضي معظم تطبيقات React المؤسسية وقتها — وحيث تعيش معظم أخطائها.`]}),`
`,(0,t.jsx)(n.p,{children:`يتخذ HX موقفاً من تلك المسألة بدلاً من تركها مفتوحة. فهو ليس مجرد مجموعة عناصر؛ بل منظومة صغيرة من أربع أفكار مترابطة:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`النموذج التفاعلي`}),` — طبقة بيانات مستقلة عن الإطار مع أحداث تغيير معنونة بالمسارات.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`الربط التلقائي`}),` — تقرأ المكوّنات النموذج وتكتب فيه عبر `,(0,t.jsx)(n.code,{children:`$model`}),` و`,(0,t.jsx)(n.code,{children:`$field`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`React بلا حالة`}),` — تعيش حالة الأعمال في النموذج، لا في المكوّنات.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DSLilize`}),` — يمكن وصف الصفحة بأكملها كشجرة بيانات مقروءة.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`الأفكار الأربع هي سبب وجود المكتبة. وكل شيء آخر يتبعها — بما في ذلك الطبقة الموجهة للذكاء الاصطناعي: فبما أن الصفحة شجرة بيانات لها مفردات مشحونة ومُختبرة، يمكن للبشر أو الوكيل توليدها والتحقق منها مقابل العقد نفسه. كما أنها تغيّر طريقة تقسيم العمل في الفرق المؤسسية: فيمكن لمصمم أو محلل أعمال أن يصف صفحة في الشجرة نفسها التي يعمّقها المبرمج لاحقاً في موضعها، دون إعادة كتابتها.`}),`
`,(0,t.jsx)(n.h2,{id:`مشكلة-الكود-اللّاصق`,children:`مشكلة الكود اللّاصق`}),`
`,(0,t.jsx)(n.p,{children:`هذا هو نموذج React المعتاد — النمط الذي كتبه كل مطور React مئة مرة:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`user`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.name}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, name: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.email}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, email: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`يبدأ الأمر صغيراً. ثم تضيف مكتبة نماذج للتحقق، ومخزناً مشتركاً لمزامنة لوحتين، وحالة مشتقة أو `,(0,t.jsx)(n.code,{children:`useEffect`}),` لتعطيل زر عندما يكون حقل ما فارغاً، ونسخة من بيانات الصف للجدول، وإجراء إعادة تعيين عليه أن يتذكر كل حقل. كل نسخة من الحالة هي موضع آخر يمكن أن تنحرف فيه القيمة.`]}),`
`,(0,t.jsx)(n.p,{children:`لا شيء من ذلك انتقاد لـ React. نموذج المكوّن المُتحكَّم به في React بسيط ومتوقع. لكنه يعني أن كل مكتبة مكوّنات مبنية فوقه عليها أن تعيد إلى التطبيق مشكلة التوصيل نفسها.`}),`
`,(0,t.jsx)(n.p,{children:`يحل HX ذلك في طبقة البيانات.`}),`
`,(0,t.jsx)(n.h2,{id:`01--النموذج-التفاعلي`,children:`01 — النموذج التفاعلي`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` نموذج تفاعلي قائم على الوكيل (proxy) مع `,(0,t.jsx)(n.strong,{children:`أحداث تغيير معنونة بالمسارات`}),`. تُنشئ كائناً عادياً، وتغلّفه بـ `,(0,t.jsx)(n.code,{children:`reactive()`}),`، وتعدّله كأي JavaScript عادي:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {reactive, ERO} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` order`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  customer: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada Lovelace'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'ada@example.com'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  amount: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1250.5`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(order, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`oldValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} -> ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`newValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`order.customer.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Grace Hopper'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`يحمل الحدث المسار (`,(0,t.jsx)(n.code,{children:`customer.name`}),` أو `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`) والقيمة القديمة والقيمة الجديدة. وتعمل أحرف البدل أيضاً: يراقب `,(0,t.jsx)(n.code,{children:`customer.*`}),` الشجرة الفرعية كاملةً، ويراقب `,(0,t.jsx)(n.code,{children:`*`}),` كل شيء. والمصفوفات تفاعلية كذلك، لذا تُطلق `,(0,t.jsx)(n.code,{children:`push`}),` و`,(0,t.jsx)(n.code,{children:`splice`}),` و`,(0,t.jsx)(n.code,{children:`sort`}),` وأخواتها تغييرات.`]}),`
`,(0,t.jsx)(n.p,{children:`لا تدخل حالة React في هذا المستوى. النموذج مخزن قابل للتغيير يمكن قراءته بشكل متزامن من أي مكان — معالج حدث، أو دالة تحقق، أو خدمة، أو اختبار — دون سؤال React عن القيمة الحالية.`}),`
`,(0,t.jsx)(n.h2,{id:`02--الربط-التلقائي`,children:`02 — الربط التلقائي`}),`
`,(0,t.jsx)(n.p,{children:`ترتبط المكوّنات بذلك النموذج مباشرةً:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`لا يوجد زوج `,(0,t.jsx)(n.code,{children:`value`}),` / `,(0,t.jsx)(n.code,{children:`onChange`}),` للكتابة. فالكتابة في الإدخال تكتب عبر الوكيل، وكل مكوّن مشترك في ذلك المسار يتحدث — سواء كان بجوار الإدخال، أو في تبويب آخر، أو في خلية جدول، أو في شريط أدوات يعتمد عليه. لا حاجة إلى سياق مشترك ولا ناقل أحداث ولا إعادة عرض للأب؛ فالتزامن بين المكوّنات ينتج تلقائياً من نظام أحداث النموذج.`]}),`
`,(0,t.jsxs)(n.p,{children:[`كما `,(0,t.jsxs)(n.strong,{children:[`يورَّث `,(0,t.jsx)(n.code,{children:`$model`}),` إلى الأسفل في الشجرة`]}),`. عرّفه مرة واحدة على حاوية ولا يحتاج الأبناء إلا إلى `,(0,t.jsx)(n.code,{children:`$field`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"email"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`الحالات التفاعلية جزء من قصة الربط نفسها. تقبل `,(0,t.jsx)(n.code,{children:`$visible`}),` و`,(0,t.jsx)(n.code,{children:`$disabled`}),` و`,(0,t.jsx)(n.code,{children:`$readonly`}),` قيمة منطقية، أو دالة، أو مراقباً `,(0,t.jsx)(n.code,{children:`{on, handle}`}),` يعيد التقييم عندما يتغير المسار المراقب. يمكن لزر أن يعتمد على كون `,(0,t.jsx)(n.code,{children:`customer.name`}),` غير فارغ؛ ويمكن لحقل أن يصبح للقراءة فقط عندما ينقلب `,(0,t.jsx)(n.code,{children:`order.locked`}),`. ويُعلن التحقق بـ `,(0,t.jsx)(n.code,{children:`$check`}),` ويعمل عبر النموذج التفاعلي نفسه.`]}),`
`,(0,t.jsx)(n.p,{children:`النتيجة نموذج واحد، وأسلوب ربط واحد، وبلا طبقة توصيل بينهما.`}),`
`,(0,t.jsx)(n.h2,{id:`03--react-بلا-حالة`,children:`03 — React بلا حالة`}),`
`,(0,t.jsxs)(n.p,{children:[`هذه هي الفكرة التي يساء فهمها عادةً، لذا يجدر بنا التحلي بالدقة: `,(0,t.jsx)(n.strong,{children:`البيانات هي الحالة`}),`.`]}),`
`,(0,t.jsxs)(n.p,{children:[`لا تعني "React بلا حالة" أن تطبيق React ليس فيه أي حالة على الإطلاق. بل يعني أن `,(0,t.jsx)(n.strong,{children:`حالة الأعمال لا تعيش داخل حالة المكوّنات`}),`. النموذج يملكها. والمكوّنات عارضات صغيرة تشترك في المسارات التي تعرضها وتكتب في المسارات التي تحررها. وتُحجز `,(0,t.jsx)(n.code,{children:`useState`}),` في React للشؤون الخاصة بالواجهة فقط مثل نافذة منبثقة مفتوحة أو صف مسكون بمؤشر الفأرة.`]}),`
`,(0,t.jsx)(n.p,{children:`لذلك نتائج عملية:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`لا يحتفظ نموذج الإدخال بنسخة من السجل الذي يُحرَّر.`}),`
`,(0,t.jsx)(n.li,{children:`لا يحتفظ الجدول بنسخة من الصفوف التي يعرضها.`}),`
`,(0,t.jsx)(n.li,{children:`لا يحتاج شريط الأدوات إلى خصائص مثقوبة عبر أربع طبقات لمجرد معرفة ما إذا كان النموذج صالحاً.`}),`
`,(0,t.jsx)(n.li,{children:`إعادة التعيين تعديل للنموذج، لا جولة في الحالة المحلية لكل مكوّن.`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`لا تزال المكتبة تستخدم React بشكل عادي: فهي مكوّنات React 18/19 اعتيادية، يعرضها React، مع الخطافات والسياقات حيث تحتاجها التنفيذ. الفرق في مكان وجود مصدر الحقيقة. نموذج عرض React لا يتغير؛ فالمكوّنات تشترك في المسارات صراحةً وتتحدث فقط عندما تتغير المسارات التي تهمها.`}),`
`,(0,t.jsx)(n.p,{children:`وهذا أيضاً يجعل اختبار النموذج سهلاً. يمكنك تعديله، واستدعاء مدقق، والتأكيد على النتيجة دون تركيب شجرة مكوّنات.`}),`
`,(0,t.jsx)(n.h2,{id:`04--dslilize`,children:`04 — DSLilize`}),`
`,(0,t.jsx)(n.p,{children:`إذا كانت البيانات هي الحالة، فالسؤال التالي طبيعي: لماذا تكون الصفحة نفسها JSX موصولاً يدوياً؟`}),`
`,(0,t.jsxs)(n.p,{children:[`تقدم HX حزمة ثانية، `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),`، تصف الصفحة كـ `,(0,t.jsx)(n.strong,{children:`شجرة مقروءة من البيانات العادية`}),`. فالصفحة تشبه الصفحة:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {page, flex, grid, input, select, table, button, label, renderPage} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/page'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` tree`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` page.flex.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`vertical`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapY: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $model: order}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  grid.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`c12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapX: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    input`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Customer'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options: priorityOptions}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    table`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      $field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'items'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      headers: [{title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'SKU'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Item'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Qty'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}],`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      columns: [`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'sku'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'quantity'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    })`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]),`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Submit'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {color: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'primary'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $events: {onClick: submit}})`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` element`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` renderPage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(tree);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`الأسماء نفسها التي تعرفها من مكتبة المكوّنات — `,(0,t.jsx)(n.code,{children:`$model`}),` و`,(0,t.jsx)(n.code,{children:`$field`}),` و`,(0,t.jsx)(n.code,{children:`$visible`}),` و`,(0,t.jsx)(n.code,{children:`$disabled`}),` و`,(0,t.jsx)(n.code,{children:`$check`}),` و`,(0,t.jsx)(n.code,{children:`$change`}),` — تعمل على مستوى الشجرة. تُعيد الدوال البانية كائنات عادية ولا تعرض أي شيء بنفسها. ويتحقق وقت التشغيل من الشجرة ويعرضها عبر مكوّنات `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` الحقيقية نفسها.`]}),`
`,(0,t.jsx)(n.p,{children:`"DSLilize" هو الفعل الذي نستخدمه لذلك: تحويل الصفحة إلى وصف مقروء قابل للتسلسل. لا يزال TypeScript، ولا يزال يفحصه المترجم، ولا يزال React في الداخل — لكن طبقة التركيب بيانات.`}),`
`,(0,t.jsx)(n.p,{children:`لماذا يهم ذلك؟`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`تُقرأ الصفحة كنتيجتها.`}),` التخطيط والحقول والجداول والإجراءات كلها ظاهرة في شجرة واحدة مُزاحة بدلاً من أن تتناثر عبر ملفات المكوّنات.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`تتشارك الصفحة كلها نموذجاً واحداً.`}),` يرث الربط والتحقق والحالات التفاعلية والإجراءات من الجذر.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`يمكن فحصها كبيانات.`}),` لأن الشجرة كائنات عادية، يمكن للأدوات أن تتجول فيها أو تتحقق منها أو تولّدها.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`صُممت لتقرأها الأدوات.`}),` لأن الشجرة بيانات عادية، يمكن فحصها والتحقق منها وتسلسلها أو توليدها — بما في ذلك بواسطة وكيل ذكاء اصطناعي. يشرح القسم التالي كيف يعمل ذلك.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`لن نجادل بأن على كل تطبيق أن يكتب صفحاته كأشجار. يبقى `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` مكتبة مكوّنات React عادية، وللغة DSL مخرج (`,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),`) لأي مكوّن React أو وسم أصلي. لكن للصفحات المؤسسية كثيفة النماذج والجداول، فإن وصف الصفحة كبيانات يزيل طبقة أخرى من الكود اللّاصق.`]}),`
`,(0,t.jsx)(n.h2,{id:`من-المصمم-أو-محلل-الأعمال-إلى-الإنتاج-دون-إعادة-كتابة`,children:`من المصمم أو محلل الأعمال إلى الإنتاج، دون إعادة كتابة`}),`
`,(0,t.jsx)(n.p,{children:`أحد أغلى التسليمات في فريق البرمجيات المؤسسي يحدث بين من يفهم صفحة العمل ومن ينفذها.`}),`
`,(0,t.jsx)(n.p,{children:`يعرف محلل الأعمال أو المصمم ما ينبغي أن تحتويه شاشة الطلب: أي الحقول تنتمي معاً، وأيها للقراءة فقط بعد الإرسال، وكيف يجلس الجدول تحت النموذج، وأي إجراء يفتح نافذة تأكيد، وأي رسالة تحقق تظهر عندما يكون اسم العميل قصيراً جداً. يعبّرون عن ذلك في تذكرة، أو إطار Figma، أو جدول بيانات، أو اجتماع. ثم يترجم المطور ذلك إلى React: شجرة مكوّنات، وحالة، ومعالجات، وتحقق، وتراكبات. تتغير المتطلبات، ويتغير إطار Figma، وتُحدَّث التذكرة — وتُترجم تنفيذ React مرة أخرى. كل خطوة ترجمة تفقد التفاصيل، ومن يهمهم قواعد العمل لا يستطيعون قراءة الكود حيث تعيش تلك القواعد.`}),`
`,(0,t.jsx)(n.p,{children:`يغيّر HX وسيط ذلك التسليم.`}),`
`,(0,t.jsxs)(n.p,{children:[`فبما أن الصفحة شجرة عادية من عقد موثقة، يمكن للمصمم أو محلل الأعمال وصفها مباشرةً — يدوياً، أو بتحرير مستند JSON للتصميم، أو بمساعدة مساعد ذكاء اصطناعي يقرأ المفردات المشحونة. يعملون بالمفاهيم نفسها التي يستخدمها التنفيذ: `,(0,t.jsx)(n.code,{children:`flex.vertical`}),`، و`,(0,t.jsx)(n.code,{children:`grid.c12`}),`، و`,(0,t.jsx)(n.code,{children:`input`}),` مع `,(0,t.jsx)(n.code,{children:`$label`}),`، و`,(0,t.jsx)(n.code,{children:`table`}),` مع تعريفات أعمدة، و`,(0,t.jsx)(n.code,{children:`button`}),` يفتح `,(0,t.jsx)(n.code,{children:`$events`}),` الخاص به نافذة حوار. النتيجة ليست نموذجاً أولياً يجب إعادة كتابته لاحقاً. إنها وصف صفحة مقروء يعبّر بالفعل عن البنية والتسميات والتخطيط ونية التفاعل.`]}),`
`,(0,t.jsx)(n.p,{children:`ثم يأخذ المبرمج الشجرة نفسها ويعمّقها في موضعها:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`اربط `,(0,t.jsx)(n.code,{children:`$model`}),` جذرياً وأضف مسارات `,(0,t.jsx)(n.code,{children:`$field`}),`؛`]}),`
`,(0,t.jsxs)(n.li,{children:[`أضف تحقق `,(0,t.jsx)(n.code,{children:`$check`}),` وقواعد `,(0,t.jsx)(n.code,{children:`$visible`}),` / `,(0,t.jsx)(n.code,{children:`$disabled`}),` / `,(0,t.jsx)(n.code,{children:`$readonly`}),` ومراقبات `,(0,t.jsx)(n.code,{children:`$change`}),`؛`]}),`
`,(0,t.jsxs)(n.li,{children:[`اربط معالجات أحداث حقيقية عبر `,(0,t.jsx)(n.code,{children:`$events`}),` وAPI الـ `,(0,t.jsx)(n.code,{children:`context`}),` (`,(0,t.jsx)(n.code,{children:`overlay`}),`، `,(0,t.jsx)(n.code,{children:`checks`}),`، `,(0,t.jsx)(n.code,{children:`language`}),`، `,(0,t.jsx)(n.code,{children:`theme`}),`)؛`]}),`
`,(0,t.jsx)(n.li,{children:`استبدل الخيارات النائبة بمصادر ديناميكية، ووصّل ترقيم الصفحات، واربط التراكبات والتنبيهات المنبثقة؛`}),`
`,(0,t.jsxs)(n.li,{children:[`أضف مخارج `,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),` حيث يلزم مكوّن React مخصص.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`لا يُرمى شيء بين المرحلتين. الفرق بين "وصف محلل الأعمال" و"صفحة الإنتاج" هو منطق الأعمال نفسه — الربط والتحقق والمعالجات والبيانات — لا إعادة كتابة من مستند مرئي إلى نموذج برمجة مختلف. يمكن للمصمم أن يقرأ الشجرة بعد انتهاء المبرمج. ويمكن لمحلل الأعمال أن يراجع ما إذا كانت القاعدة التي طلبها في المكان الذي قصده فعلاً. وعندما تتغير المتطلبات، يحدث التغيير في مكان واحد مقروء، ويُبلّغ `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` عن الأخطاء البنيوية بمسارات عقد دقيقة قبل أن يفتح أحد المتصفح.`]}),`
`,(0,t.jsx)(n.p,{children:`تقسيم العمل هذا ليس عن استبدال المصممين أو المطورين. لا يزال المصممون يملكون التصميم البصري وفروق التفاعل وأنظمة التصميم؛ ولا يزال المطورون يملكون المعمارية وتدفق البيانات والأداء وجودة الإنتاج. ما يختفي هو طبقة الترجمة الفاقدة للتفاصيل بين "ما تعنيه الصفحة" و"ما هي عليه الصفحة". فشجرة الصفحة هي الاثنان معاً. وهذا هو الجزء الذي افتقدته كثير من الفرق المؤسسية: وصف مشترك قابل للتنفيذ للشاشة يصمد عبر التسليم من لغة الأعمال إلى كود الإنتاج.`}),`
`,(0,t.jsx)(n.h2,{id:`موجهة-للذكاء-الاصطناعي-بالتصميم`,children:`موجهة للذكاء الاصطناعي بالتصميم`}),`
`,(0,t.jsxs)(n.p,{children:[`تضيف كثير من المكتبات اليوم "دعم الذكاء الاصطناعي" كغلاف رقيق: مطالبة، أو صفحة توثيق، أو ربما خادم MCP. يعامل HX وكلاء الذكاء الاصطناعي كمستهلك من الدرجة الأولى للمعمارية نفسها، لأن الأفكار الأربع أعلاه تُنتج بالفعل شيئاً يبرع الوكلاء بشكل غير عادي في التعامل معه: `,(0,t.jsx)(n.strong,{children:`مفردات محدودة وشجرة بيانات يمكن التحقق منها قبل عرضها.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`تُشحن الطبقة الموجهة للذكاء الاصطناعي داخل `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` كمستند JSON واحد، مُصدَّر في `,(0,t.jsx)(n.code,{children:`@hxbl/page/ai/vocabulary.json`}),`. وهي ليست نثر توثيق مولَّداً بعد الحدث؛ بل هي العقد الذي تفحصه الاختبارات. وتحتوي على:`]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`nodes`})}),` — كل عقدة صفحة ودوالها البانية الدقيقة، وحقولها، وأنواعها، وقيمها الافتراضية، وقواعد التحقق وقواعد المحتوى.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`guide`})}),` — كيفية قراءة الشجرة: شكل العقدة، ومجموعات DOM، وانتشار `,(0,t.jsx)(n.code,{children:`$model`}),`، وقوالب التراكب ومراجعه.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`patterns`})}),` — وصفات على شكل مهام ("عندما تحتاج X، اجمع العقد هكذا")، بما في ذلك سير العمل من البداية إلى النهاية من طلب المستخدم إلى صفحة مُتحقق منها: عاير الجمهور، واطرح أسئلة توضيحية مع قيم افتراضية، واكتب مستند JSON تصميم منظم أولاً، ثم اشتق نموذج ERO وشجرة الصفحة، وغطِّ حالات التحميل/الفراغ/الخطأ والوصولية، ثم تحقق بصرياً من النتيجة المعروضة في متصفح.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`reference`})}),` — مواد مرجعية دقيقة: الرموز، ومقاييس التباعد، وقواعد الشبكة، ودلالات الحقول، وقواعد نموذج البيانات، والتعريب (i18n)، والسمات، وسلوك وقت التشغيل وواجهات المضيف الأصلية.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`page_examples`})}),` — أمثلة كاملة تقرن مستند JSON تصميم منظم بلغة DSL الصفحة المُتحقق منها لصفحات القوائم، والتفاصيل/التحرير، ونماذج الإنشاء، ولوحات المعلومات.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`skill_materialization`})}),` — إرشاد لتحويل الأنماط والمدخلات المرجعية إلى مهارات لمشروع المضيف.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`إلى جانب ذلك، تشحن الحزمة قائمة تحقق `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` تخبر الوكيل بقراءة المفردات أولاً، وتسرد المزالق الأسهل في الخطأ (`,(0,t.jsx)(n.code,{children:`gridColumnSpan`}),` فقط على الأبناء المباشرين للشبكة، وكائنات المراقبة لـ `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),` المدفوعة بالنموذج، وقواعد `,(0,t.jsx)(n.code,{children:`valueFormat`}),` للتاريخ/الوقت، و`,(0,t.jsx)(n.code,{children:`hxc`}),` مقابل `,(0,t.jsx)(n.code,{children:`rc`}),`، وما إلى ذلك)، وتوثّق كيفية التحقق من صفحة.`]}),`
`,(0,t.jsx)(n.p,{children:`لماذا ينجح هذا أفضل من إعطاء الوكيل مكتبة مكوّنات كبيرة والتأمل في أن يُحسن التعامل معها؟`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`القواعد مغلقة وصريحة.`}),` لا يحتاج الوكيل إلى تخمين ما إذا كانت الخاصية `,(0,t.jsx)(n.code,{children:`paddingY`}),` أو `,(0,t.jsx)(n.code,{children:`paddingT`}),`، أو ما إذا كانت القيمة رمزاً أو رقماً بالبكسل، أو أي سمات `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` تديرها المكتبة. فالمفردات تسرد الحقول المقبولة والقيم الصالحة لكل عقدة.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`الصفحات قابلة للتسلسل.`}),` لأن الصفحة شجرة من كائنات عادية، يمكن للوكيل إنتاج مستند JSON تصميم منظم، ثم تحويله إلى شجرة صفحة، والتحقق منها، وشرح خياراته. فالشكل على الشاشة يبقى الشكل في البيانات.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`الأخطاء منظمة، لا استثناءات.`}),` يُعيد `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` مُجمِّعاً يُخرج `,(0,t.jsx)(n.code,{children:`.result()`}),` منه `,(0,t.jsx)(n.code,{children:`{valid, errors}`}),`؛ ويعرض `,(0,t.jsx)(n.code,{children:`renderPage`}),` / `,(0,t.jsx)(n.code,{children:`renderRoot`}),` قائمة مرقمة بصيغة `,(0,t.jsx)(n.code,{children:`Path=..., Message=...`}),` عندما تكون الشجرة غير صالحة بدلاً من ترك الوكيل بشاشة فارغة أو تتبع مكدس. والتحقق مفعّل افتراضياً خارج الإنتاج ويمكن تبديله صراحةً.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`يعيد وقت التشغيل توجيه الوكلاء إلى مصدر الحقيقة.`}),` يسجّل كل تحقق أو عرض رسالة إرشاد خاصة بالتطوير تشير إلى المفردات ودليل الوكيل (قابلة للتكوين عبر `,(0,t.jsx)(n.code,{children:`configHxPageAiGuidance`}),`)، فيستطيع الوكيل اكتشاف العقد من صفحة فاشلة بدلاً من البحث في الإنترنت.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`المفردات مُختبرة، لا طموحة فحسب.`}),` يؤكد `,(0,t.jsx)(n.code,{children:`test/ai-spec.test.ts`}),` أن جداول الحقول والحقول المشتركة ومجموعات DOM تبقى متزامنة مع عقد وقت التشغيل، وأن كل نمط سليم التكوين. ومعيار القبول صريح: يجب أن يتمكن الوكيل من استخدام كل عقدة بشكل صحيح، واكتشاف القدرات الأصلية، وتخطيط الصفحات دون تجربة وخطأ، واتباع سير عمل التسليم من `,(0,t.jsx)(n.code,{children:`vocabulary.json`}),` وحده.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`يعمل الربط في الاتجاه نفسه. `,(0,t.jsx)(n.code,{children:`$model`}),` و`,(0,t.jsx)(n.code,{children:`$field`}),` نصوص تحمل مسارات إلى كائن عادي (`,(0,t.jsx)(n.code,{children:`order.customer`}),`، `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`)، فيستطيع الوكيل قراءة النموذج نفسه وكتابته بعمليات JSON عادية، وكل مكوّن مرتبط بمسار يحدّث نفسه. والمفردات المشتركة عبر `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` و`,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` و`,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` تعني أن الوكيل يتعلم القواعد مرة واحدة ويطبقها على الإدخالات والجداول والمنتقيات وحاويات التخطيط والتراكبات على حد سواء.`]}),`
`,(0,t.jsx)(n.p,{children:`لا يعني هذا أن صفحات HX "مولَّدة بالذكاء الاصطناعي" أو أن وكيلاً يحل محل المطور. بل يعني أن المكتبة تكشف عقداً مقروءاً للآلة، وتحققاً حتمياً، ومجموعة صغيرة من البدائيات القابلة للتركيب بدلاً من إخفاء السلوك خلف أعراف مكوّنات ضمنية. وهذا مفيد للبشر الذين يقرؤون قاعدة أكواد غير مألوفة أيضاً — فالمفردات نفسها التي تمكن الوكيل من بناء صفحة بشكل صحيح هي ما يجعل شجرة الصفحة مقروءة لزميل جديد.`}),`
`,(0,t.jsx)(n.h2,{id:`التنسيق-بلا-صراع`,children:`التنسيق بلا صراع`}),`
`,(0,t.jsx)(n.p,{children:`ليست حالة React المكان الوحيد الذي تخلق فيه مكتبات المكوّنات احتكاكاً. فالتنسيق هو المكان الآخر.`}),`
`,(0,t.jsxs)(n.p,{children:[`لا يستخدم HX تقنية CSS-in-JS. تعرض المكوّنات DOM عادياً وتكشف سطح تنسيقها عبر سمات `,(0,t.jsx)(n.code,{children:`data-hx-*`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"danger"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button-variant`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"solid"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  Delete`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`الحالات مثل التمرير فوق العنصر والتركيز والنشاط والتعطيل والتحديد سمات أيضاً، فتتفاعل CSS مع الحالة أصلياً — والقاعدة نفسها تغطي تركيز الفأرة وتركيز لوحة المفاتيح.`}),`
`,(0,t.jsx)(n.p,{children:`وقراران إضافيان يجعلان التجاوزات مملاً:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`خصائص مخصصة للخانات (slots).`}),` كل قيمة بصرية خاصية مخصصة `,(0,t.jsx)(n.code,{children:`--hx-*`}),`. وإعادة التنسيق تعني عادةً إعادة تعريف رمز أو خانة (`,(0,t.jsx)(n.code,{children:`--hx-button-font-family`}),`، `,(0,t.jsx)(n.code,{children:`--hx-bg-color-this-default`}),`) بدلاً من مصارعة سلسلة خصوصية.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`طبقة تتالي واحدة.`}),` كل أوراق أنماط HX تعيش في `,(0,t.jsx)(n.code,{children:`@layer hx`}),`. وCSS التطبيق غير الطبقي يفوز دائماً بغض النظر عن الخصوصية — لا `,(0,t.jsx)(n.code,{children:`!important`}),`، ولا حيل `,(0,t.jsx)(n.code,{children:`:where()`}),`، ولا سباق تسلح في وقت توليد الكود.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`كما تعيد المكتبة تعيين ما تملكه فقط: `,(0,t.jsx)(n.code,{children:`box-sizing`}),` و`,(0,t.jsx)(n.code,{children:`position: relative`}),` محصوران في `,(0,t.jsx)(n.code,{children:`[data-hx-root]`}),` / `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`}),`، وإعادة تعيين `,(0,t.jsx)(n.code,{children:`html`}),` / `,(0,t.jsx)(n.code,{children:`body`}),` اختيارية. فإسقاط HX في تطبيق قائم لا يمكن أن يغيّر بصمت نموذج صندوق صفحة المضيف.`]}),`
`,(0,t.jsxs)(n.p,{children:[`هذه الخيارات جزء من API. إذا كنت تفضل خصائص `,(0,t.jsx)(n.code,{children:`sx`}),` وكائنات الأنماط في وقت التشغيل، سيبدو HX صاحب رأي ومنخفض المستوى. وإذا كنت تفضل CSS متوقعاً يمكنك قراءته في أدوات المطور، فستشعر بالارتياح.`]}),`
`,(0,t.jsx)(n.h2,{id:`ما-في-الصندوق`,children:`ما في الصندوق`}),`
`,(0,t.jsx)(n.p,{children:`تشحن المنظومة حالياً ثلاث حزم:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` — النموذج التفاعلي مع أحداث تغيير معنونة بالمسارات وبلا اعتماديات وقت تشغيل.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` — مكوّنات React: إدخالات وإدخالات منسقة، ومربعات اختيار وأزرار اختيار مفرد، ومنتقيات، ومنتقي تاريخ ووقت متعدد التقويمات، وأزرار وأشرطة إجراءات، وبدائيات تخطيط، ولوحات، وتبويبات، وجداول وترقيم صفحات، وتراكبات (حوار، درج، تنبيه، تنبيه منبثق، نافذة منبثقة)، ورفع ملفات، وتلميحات، وخطافات وأدوات. نحو 35 مكوّناً، وكلها تستخدم مفردات الخصائص نفسها وسمات `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` وطبقة التتالي نفسها.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/page`})}),` — لغة DSL للصفحات، والتحقق في وقت التشغيل، ودوال بانية للتراكبات والتخطيط، إضافةً إلى مفردات الذكاء الاصطناعي.`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`وتستحق بضع ميزات ذكراً خاصاً:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`منتقي تاريخ ووقت متعدد التقويمات.`}),` بالإضافة إلى التقويم الميلادي، يدعم المنتقي مزودي تقويمات مثل التقويم الياباني الإمبراطوري، والبوذي، والصيني، والعبراني، والإثيوبي، والإسلامي، والفارسي، مع ترويسات وأسماء أشهر ومعالجة حقب لكل تقويم. ويُفعَّل كل مزود صراحةً، ويتشارك التنقل بلوحة المفاتيح والمؤشر حالة تمييز واحدة فلا يملك الفأرة مسار تفاعل يفتقده لوحة المفاتيح.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`جداول ترتبط بالنموذج.`}),` ترتبط مصفوفات الصفوف وتعريفات الأعمدة والخلايا عبر آلية `,(0,t.jsx)(n.code,{children:`$field`}),` نفسها المستخدمة في الإدخالات. فتحرير حقل في نموذج وعرضه في لوحة أو جدول آخر لا يحتاج إلى كود مزامنة.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`رموز تصميم مُنمَّطة.`}),` تستخدم الخصائص اتحادات رموز (`,(0,t.jsx)(n.code,{children:`paddingX="md"`}),`، `,(0,t.jsx)(n.code,{children:`color="primary"`}),`، `,(0,t.jsx)(n.code,{children:`borderRadius="md"`}),`) تُطابق 1:1 خصائص CSS المخصصة. والقيم البكسلية العشوائية تمر عبر `,(0,t.jsx)(n.code,{children:`style`}),`، لا عبر API الرموز.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`قنوات أحداث محصورة بالمزود.`}),` تتواصل النوافذ المنبثقة والمنتقيات ومنتقيات التاريخ ورفع الملفات والإجراءات داخلياً عبر مطلقات أحداث محصورة بدلاً من رفع الحالة إلى مزود جذري.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`المقايضات`,children:`المقايضات`}),`
`,(0,t.jsx)(n.p,{children:`HX ليس بديلاً مباشراً لمكتبة مكوّنات مُتحكَّم بها، ولا يسعى إلى ذلك. تبنّيه يعني تبنّي آرائه:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`النموذج صاحب رأي.`}),` تشحن HX طبقة بياناتها وأسلوب ربطها الخاص. إذا كان تطبيقك يملك بالفعل حاوية حالة تحبها، فإن HX لا يتصل بها كما تفعل مكتبة نماذج.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`يعيش النموذج خارج دورة عرض React.`}),` تعديل النموذج لا يعيد عرض الشجرة بذاته؛ فالمكوّنات تشترك في المسارات صراحةً. هذا ما يجعل التحديثات موجهة والمنطق قابلاً للاختبار، لكنه نموذج ذهني مختلف عن `,(0,t.jsx)(n.code,{children:`useState`}),`.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`CSS جزء من API.`}),` إعادة التنسيق تعني كتابة CSS مقابل سمات وخصائص مخصصة موثقة. لا توجد خاصية تنسيق JavaScript للرجوع إليها.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`المنظومة البيئية فتية.`}),` HX في الإصدار 0.1.x. وسطح المكوّنات كبير، لكن المجتمع والتكاملات الخارجية لا تزال تتشكل.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`إنها منظومة كاملة، لا حزمة عناصر.`}),` الأفكار الأربع أنفع معاً منها منفصلة. إذا كنت تحتاج زراً فقط، فقد تكون منظومة بيئية أكبر الخيار الأفضل.`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`يستحق الترخيص أيضاً القراءة قبل التبني: الاستخدام غير التجاري مرخّص بشروط MIT، أما الاستخدام التجاري فيتطلب تسجيلاً مجانياً وشهادة لكل مشروع. والتسجيل التجاري مجاني؛ راجع `,(0,t.jsx)(n.code,{children:`LICENSE`}),` في المستودع للشروط الدقيقة.`]}),`
`,(0,t.jsx)(n.h2,{id:`لمن-هذا`,children:`لمن هذا؟`}),`
`,(0,t.jsx)(n.p,{children:`بُني HX لفرق تكتب تطبيقات داخلية كثيفة البيانات في React: إدارة الطلبات، ونماذج الأنظمة الخلفية، والجداول القابلة للتكوين، ومسارات العمل متعددة الخطوات، والصفحات التي تجمع نموذجاً وتحققاً وإجراءات وتراكبات. وهو أيضاً تجربة في شكل مكتبة المكوّنات عندما تُصمم طبقة البيانات وعقد الربط ووصف الصفحة معاً بدلاً من تثبيتها في ثلاث مكتبات منفصلة.`}),`
`,(0,t.jsx)(n.p,{children:`وهو أيضاً للفرق التي يجب أن يعمل فيها المصممون ومحللو الأعمال والمطورون على صفحة المؤسسة نفسها: فشجرة الصفحة مقروءة للثلاثة، ويمكن للمطور أن يعمّق ما وصفه محلل الأعمال أو المصمم بدلاً من البدء من صورة شاشة.`}),`
`,(0,t.jsxs)(n.p,{children:[`إذا سبق لك أن نسخت سجلاً إلى حالة React لمجرد أن نموذجاً يمكنه تحريره، أو كتبت `,(0,t.jsx)(n.code,{children:`useEffect`}),` لتعطيل زر بناءً على حقل، أو صارعت `,(0,t.jsx)(n.code,{children:`!important`}),` لإعادة تنسيق مكوّن خارجي، فإن HX يستحق نظرة.`]}),`
`,(0,t.jsx)(n.h2,{id:`الروابط`,children:`الروابط`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`الصفحة الرئيسية:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl.vercel.app/`,children:`https://hxbl.vercel.app/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`التوثيق:`}),` `,(0,t.jsx)(n.a,{href:`https://botlikes456.github.io/hx/`,children:`https://botlikes456.github.io/hx/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (المكوّنات):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/components/`,children:`https://hxbl-storybook.vercel.app/components/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (لغة DSL للصفحات):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/page/`,children:`https://hxbl-storybook.vercel.app/page/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub:`}),` `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx`,children:`https://github.com/botlikes456/hx`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`npm:`}),` `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/data`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/components`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/page`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})]}),`
`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};