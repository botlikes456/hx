# Table

## الاستخدام الأساسي

جدول بيانات يدعم الرؤوس متعددة الصفوف ودمج الخلايا والصفوف المتداخلة وصفوف المجموعات وعمود فهرس الصفوف الاختياري. يُعرض داخل `<div>` بتخطيط CSS grid.

```tsx
// Basic table: each cell binds to a field of the row model
const model = ERO.reactive({
    employees: [
        {id: 'A001', name: 'Alice', department: 'Engineering'},
        {id: 'A002', name: 'Bob', department: 'Marketing'}
    ]
});

<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', width: 64},
        {title: 'Name'},
        {title: 'Department'}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="department"/>}
    ]}/>
```

```tsx
// Multi-row header with merged cells
<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', rows: 2, width: 64},
        {title: 'Person', cols: 3},
        {title: 'Score', rows: 2, width: 100},
        {title: 'Name', row: 2},
        {title: 'Age', row: 2},
        {title: 'Department', row: 2}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="age"/>},
        {content: <HxLabel $field="department"/>},
        {content: <HxLabel $field="score"/>}
    ]}/>
```

```tsx
// With row index column
<HxTable $model={model} $field="employees" rowIndex rowIndexMinWidth={48}
         headers={headers} columns={columns}/>
```

## الخصائص

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | خلايا الرأس؛ يجب أن تشكل مصفوفة كاملة (انظر أدناه) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | خلايا الأعمدة، أو دالة تعيدها لكل صف بيانات |
| `fixedStartColumns` | `number` | — | عدد الأعمدة الأولى المثبتة (sticky) عند حافة البداية المنطقية أثناء التمرير الأفقي؛ تُعامل `0` كإيقاف |
| `fixedEndColumns` | `number` | — | عدد الأعمدة الأخيرة المثبتة (sticky) عند حافة النهاية المنطقية أثناء التمرير الأفقي؛ تُعامل `0` كإيقاف |
| `rowIndex` | `boolean` | `false` | إظهار عمود فهرس الصفوف |
| `rowIndexMinWidth` | `number` | `40` | الحد الأدنى لعرض عمود فهرس الصفوف بالبكسل |
| `rowIndexMaxWidth` | `number` | `48` | الحد الأقصى لعرض عمود فهرس الصفوف بالبكسل؛ يُتجاهل عندما يكون أصغر من `rowIndexMinWidth` |
| `border` | `boolean` | `true` | إظهار الحدود |
| `borderRadius` | `HxBorderRadius` | `'md'` | نصف قطر الحدود |
| `columnGridLines` | `boolean` | `false` | إظهار خطوط الشبكة بين الأعمدة |
| `rowGridLines` | `boolean` | `false` | إظهار خطوط الشبكة بين صفوف البيانات (انظر [خطوط الشبكة](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | إظهار خلفية متناوبة للصفوف |
| `scrollHeight` | `number` | — | الحد الأقصى لارتفاع الرأس والجسم بالبكسل؛ يظهر شريط تمرير رأسي عند تجاوز المحتوى له، ويبقى الرأس مثبتًا في الأعلى أثناء التمرير |
| `renderAsForm` | `boolean` | `false` | قبول كائن كصف واحد لمحاكاة عرض النموذج؛ يُستخدم غالبًا مع `ignoreHeaders`. يُعرض الكائن كصف واحد، والمصفوفة تُعرض كصفوف قياسية مع تعطيل تحويم الصف، ويُعامل null/undefined كمصفوفة (يُعرض صف عدم وجود البيانات عندما تكون فارغة) |
| `nestedRow` | `boolean` | `false` | ما إذا كان الجدول قد يحتوي على خلايا متداخلة؛ يجب ضبطه على `true` عندما تعيد دالة `columns` خلايا تحتوي على خلية متداخلة (تُكتشف مصفوفات `columns` الثابتة تلقائيًا) |
| `nestedRowOperatorWidth` | `number` | `32` | عرض عمود معامل التوسيع/الطي بالبكسل عندما لا يتشارك عمود فهرس الصفوف |
| `nestedRowHover` | `boolean` | `false` | ما إذا كان الصف المتداخل يحصل على تمييز تحويم خاص به. عند `true` (مع `nestedRowIndependentHover`): يؤدي تحويم الخلية المتداخلة إلى تمييزها مع خلية المعامل؛ عند `true` (بدون الاستقلالية): تنضم الخلية المتداخلة إلى تمييز الصف القياسي؛ عند `false`: يؤدي تحويم الخلية المتداخلة إلى تمييز الخلايا القياسية بدلًا منها |
| `nestedRowIndependentHover` | `boolean` | `true` | ما إذا كان تحويم الصف المتداخل يعمل بشكل مستقل عن الخلايا القياسية (في الاتجاهين)؛ خلايا المجموعات دائمًا تُحوَّم بشكل مستقل |
| `ignoreHeaders` | `boolean` | `false` | تخطي عرض الرأس (يصبح صف الشبكة الأول صف جسم) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | نص أو مفتاح i18n لصف عدم وجود البيانات |
| `pagination` | `HxTablePaginationProps<PT>` | — | عرض شريط ترقيم الصفحات في التذييل ([انظر أدناه](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | أزرار إجراءات التذييل ومحتوى مخصص ([انظر أدناه](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | تخطيط التذييل: `'page-end'` يضع ترقيم الصفحات في النهاية والأزرار في البداية، و`'page-start'` يبدلهما |
| `acrossPagesRemoveQueue` | `boolean` | `true` | ما إذا كانت قائمة الإزالة تحتفظ بالصفوف المحددة في الصفحات الأخرى؛ `false` يُبقي فقط صفوف الصفحة الحالية في القائمة |
| `sortColumns` | `HxTableSortColumns` | — | الأعمدة القابلة للفرز واتجاهاتها الابتدائية ([انظر أدناه](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | أعمدة التصفية وقيمها الابتدائية ([انظر أدناه](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | وضع تشغيل التصفية الضبابية: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([انظر أدناه](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | نص أو مفتاح i18n لنص إرشادي لحقل التصفية الضبابية ([انظر أدناه](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index لنافذة الفرز المنبثقة |
| `sortPopupGapToEdge` | `number` | — | الحد الأدنى للفجوة بين نافذة الفرز المنبثقة وحافة منفذ العرض |
| `filterPopupZIndex` | `number` | — | z-index لنافذة التصفية المنبثقة |
| `filterPopupGapToEdge` | `number` | — | الحد الأدنى للفجوة بين نافذة التصفية المنبثقة وحافة منفذ العرض |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | معالج تغيير معايير ترقيم الصفحات/الفرز/التصفية — خطاف الجلب اختياري — القبول (resolve) يقبل التغيير، والرفض (reject) يتراجع عنه ([انظر أدناه](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | اشتقاق الصفوف المطلوب عرضها من النموذج والمعايير الحالية ([انظر أدناه](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **مطلوب.** النموذج التفاعلي (يُمرَّر تلقائيًا إلى المكوّنات الفرعية) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **مطلوب.** مسار حقل النموذج |

## HxTableHeaderCell

| Field | Type | Description |
|-------|------|-------------|
| `title` | `ReactNode` | عنوان الرأس |
| `width` | `string \| number` | عرض مسار العمود. الرقم ينتج `minmax(<n>px, auto)` (حد أدنى، فيمكن للعمود أن يتمدد)؛ والسلسلة التي تحتوي على استدعاء دالة CSS (`minmax()`، `fit-content()`، `calc()`، …)، أو تنتهي بـ `fr`، أو تحتوي على `auto` تُستخدم كمسار كما هي؛ والسلاسل الأخرى تصبح الحد الأدنى لمسار `minmax(<width>, auto)` |
| `indent` | `HxPadding` | الحشو المنطقي للخلية |
| `row` | `number` | رقم الصف (يبدأ من 1)؛ مطلوب للخلايا غير الموجودة في الصف الأول |
| `col` | `number` | رقم العمود (يبدأ من 1)؛ افتراضيًا ترتيب التصريح |
| `rows` | `number` | عدد الصفوف التي تمتد إليها الخلية؛ مطلوب فقط عندما يكون >= 2 |
| `cols` | `number` | عدد الأعمدة التي تمتد إليها الخلية؛ مطلوب فقط عندما يكون >= 2 |

لا توجد حقول `tipTitle` / `tipContent`؛ ضمّن تلميحًا في عقدة `title` إذا لزم الأمر. يُعلَن `minWidth` و`maxWidth` في النوع لكنهما **لا يُطبَّقان** بواسطة التخطيط — فقط `width` يتحكم في الحجم.

يجب أن يشكل الرأس مصفوفة. تُملأ الفجوات تلقائيًا بخلايا مساعدة فارغة؛ وتُتجاهل الخلايا المتداخلة مع تسجيل خطأ في وحدة التحكم.

## HxTableColumnCell

يصف كل عنصر في `columns` (أو ما تعيده دالة `columns`) خلية جسم واحدة لكل صف بيانات: `content` (يُعرض مع إدراج نموذج الصف)، و`indent` للحشو المنطقي، ونفس حقول الدمج الخاصة بخلية الرأس: `row`، `col`، `rows`، `cols`. يجب أن يطابق عدد الأعمدة `headerColumnCount`؛ ويجب أن تبقى الخلايا المدمجة ضمن مصفوفة الرأس.

## الصفوف المتداخلة وصفوف المجموعات

عندما تكون `columns` دالة، يمكن للخلايا المعادة أن تلحق صفوفًا إضافية أسفل صف بيانات محدد. هذا غير مرئي لمصفوفة `columns` الثابتة — فخلايا المجموعات عادةً تنطبق فقط على بعض الصفوف لا جميعها.

### الخلية المتداخلة

يؤدي إلحاق عنصر واحد بـ `nested: true` (النوع `HxTableNestedCell`) في نهاية المصفوفة المعادة إلى إضافة صف متداخل قابل للتوسيع أسفل كل صف بيانات. تمتد الخلية المتداخلة عبر جميع الأعمدة عدا الأول (خلية معامل التوسيع/الطي):

```tsx
const columns: HxTableColumnCells = [
    {content: <HxLabel $field="id"/>},
    {content: <HxLabel $field="name"/>},
    {content: <HxLabel $field="department"/>},
    {
        nested: true,
        content: <HxLabel $field="detail"/>
    }
];
```

- يتشارك معامل التوسيع/الطي (‎+/−‎) عمود فهرس الصفوف عند تفعيل `rowIndex`؛ وإلا يُدرج عمود معامل بعرض `nestedRowOperatorWidth` بكسل كعمود أول.
- عندما يتشارك المعامل عمود فهرس الصفوف، يؤدي التحويم عليه إلى استبدال رقم الصف بأيقونة المعامل؛ ويُعرض رقم الصف في غير ذلك.
- ينهار الصف المتداخل إلى ارتفاع صفري؛ ويؤدي توسيعه إلى تنمية الصف. عندما لا يحتوي جدول به خلايا متداخلة على عمود `rowIndex`، يجب ضبط `nestedRow` على `true` (مع تفعيل `rowIndex` أو مع مصفوفة `columns` ثابتة، يُكتشف ذلك تلقائيًا).

### خلايا المجموعات

يؤدي إلحاق مصفوفة أخرى في نهاية الخلايا المعادة إلى إضافة صف مجموعة أسفل الصف القياسي. تحتوي المصفوفة على خلايا مجموعة قياسية (‏`HxTableColumnCell` عادية تتبع شبكة أعمدة الجدول، بما في ذلك عمود فهرس الصفوف/المعامل) وخلايا مجموعة بالسطر الكامل اختياريًا:

- **خلية مجموعة قياسية** — `HxTableColumnCell` عادية؛ توضع على شبكة الأعمدة مثل صف عادي، وتدعم دمج `cols` / `rows` و`content`.
- **خلية مجموعة بالسطر الكامل** — تُعلَن بـ `fullLine: true` (النوع `HxTableGroupFullLineCell`)؛ تستحوذ على جميع الأعمدة تلقائيًا، وتتجاهل `col` / `cols`، وتبقى دائمًا مثبتة على حافة البداية المنطقية (ويُضبط عرضها على عرض الجدول الكامل حتى تبقى سليمة أثناء التمرير الأفقي).
- عندما تمتد خلية مجموعة عبر عدة صفوف (`rows >= 2` أو عدة خلايا بالسطر الكامل متراصة)، يجب أن تحدد الخلايا التي تبدأ في صف غير الأول `row` (يبدأ من 1، **ويُعاد ضبطه إلى 1 داخل خلايا المجموعة**، بصرف النظر عن عدد الصفوف التي تشغلها الخلايا القياسية).
- يمكن خلط الخلايا القياسية وخلايا السطر الكامل: تشكّل الخلايا القياسية سطر المجموعة الأول، ثم تأخذ كل خلية سطر كامل سطرًا تاليًا بأكمله.
- تُلحق خلايا المجموعات بعد الخلية المتداخلة (عند وجودهما معًا)، وينطبق صف المجموعة فقط على صف البيانات الذي أنتجه.

```tsx
// "columns" function appending group rows under low/high-score rows
const columns: HxTableColumnCellsFunc = ($model, array, row, rowIndex) => {
    const score = row.score as number;
    const stdCells: HxTableColumnCells = [
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="score"/>}
    ];
    if (score < 80) {
        // standard group cells following the column grid
        return [...stdCells, [
            {content: 'Remark', cols: 2},
            {content: `Low score (${score}), attention required`, cols: 4}
        ]];
    }
    if (score >= 90) {
        // full-line group cell grabbing all columns
        return [...stdCells, [
            {fullLine: true, content: `Excellent score (${score})`}
        ]];
    }
    return stdCells;
};
```

## التمرير الرأسي

يحدد `scrollHeight` الارتفاع الأقصى لمحتوى الجدول (الرأس والجسم) بالبكسل؛ وعند تجاوز المحتوى له يظهر شريط تمرير رأسي. يبقى الرأس مرئيًا أثناء التمرير: تثبت خلايا الرأس في أعلى حاوية التمرير (تحتفظ خلايا كل صف رأس بإزاحتها الخاصة للتثبيت، مما يدعم الرؤوس متعددة الصفوف). يمكن أن تفيض الأعمدة أفقيًا أيضًا عندما يتجاوز مجموع عروضها عرض الجدول؛ ويتمرر الرأس أفقيًا معها. عند تفعيل `rowIndex`، يثبت عمود فهرس الصفوف على حافة البداية المنطقية أثناء التمرير الأفقي (تتداخل خلية رأسه مع خلايا الرأس الأخرى المثبتة في الأعلى، والتي تتراكم فوق خلايا الجسم العادية). تُبقي `fixedStartColumns` / `fixedEndColumns` أول/آخر N أعمدة مثبتة عند حافتي البداية/النهاية المنطقية بالطريقة نفسها (تُقاس لكل عمود شبكة، لذا تعمل مع الرؤوس متعددة الصفوف والخلايا المدمجة)؛ وتُرسم حدود آخر عمود مثبت بلون الحدود الأقوى `--hx-border-color-fix` لتباينها مع خطوط الشبكة العادية. يمتد صف عدم وجود البيانات عبر جميع الأعمدة ويثبت أيضًا على حافة البداية المنطقية، مع الحفاظ على منطقة التحويم سليمة أثناء التمرير.

### الأعمدة المثبتة

يعدّ `fixedStartColumns` و`fixedEndColumns` أعمدة الشبكة، بما في ذلك عمود فهرس الصفوف. يثبت المثال عمودي فهرس الصفوف وID في البداية وScore في النهاية؛ مرّر الجدول جانبيًا لرؤيتهما ثابتين في مكانهما.

## خطوط الشبكة

يرسم `columnGridLines` و`rowGridLines` حدودًا رفيعة على الحواف الداخلية للشبكة:

- **خطوط شبكة الأعمدة** تمتد بين الأعمدة؛ ولا تحتفظ الحافة الخارجية لآخر عمود بأي خط.
- **خطوط شبكة الصفوف** (`rowGridLines`) تمتد بين صفوف البيانات. لا يُرسم خط عند الحافة السفلية لآخر صف بيانات — فتلك الحدود هي بالفعل الحافة السفلية للجدول نفسه، وخط شبكة صف هناك سيضاعفها.
- الخلية التي لا تصل إلى نهاية الكتلة لقالب صفها (خلية مدمجة رأسيًا تمتد عبر صفوف شبكة أكثر من جيرانها) تعرض دائمًا حدها السفلي الخاص. هذه هي حدود الخلية نفسها، لا خط شبكة، لذا لا توجد إعدادات تبدّلها؛ وتبقى مرئية حتى داخل آخر صف بيانات لأن أسفلها هو داخل امتداد رأسي، لا الحافة السفلية للجدول.

## ترقيم الصفحات والفرز والتصفية

يشكّل ترقيم الصفحات والفرز والتصفية **خط أنابيب معايير** واحدًا: الخصائص تعلن عنها ودالتان تديرانها.

- `pagination` / `sortColumns` / `filterColumns` — إعلان شريط التذييل والأعمدة القابلة للفرز وأعمدة التصفية، مع معاييرها الابتدائية (تُقرأ قيم ترقيم الصفحات من نموذج ترقيم الصفحات، واتجاهات الفرز من `defaultMethod` لكل عمود، وقيم التصفية من `defaultValue` لكل عمود).
- `fuzzyFilter` — وضع تشغيل التصفية الضبابية: `'none'` لا يعرض حقل إدخال ضبابيًا؛ `'enter'` يعتمد عند Enter فقط؛ `'enter+blur'` يعتمد أيضًا عند فقدان التركيز عندما يتغير النص (بحيث يطابق النص المرئي دائمًا المعايير المطبقة بعد مغادرة الحقل)؛ `'change'` يعتمد بتأخير (debounced) أثناء الكتابة (ملائم للجهة العميل، ومبذّر للجهة الخادم). ضغطات Enter آمنة مع IME (فالـ Enter الذي يؤكد تركيبة لا يعتمد) ومؤخرة (debounced)، لذا تنطوي الضغطات السريعة في تغيير واحد. تؤخر `'change'` وضغطات Enter بمقدار 200 ms؛ اعتماد فقدان التركيز في `'enter+blur'` يشتعل فورًا، وفقط عندما يختلف النص عن آخر قيمة معتمدة.
- `fuzzyPlaceholderKey` — نص أو مفتاح i18n يُعرض في حقل التصفية الضبابية؛ يمكن ضبطه أيضًا عبر `configHxTable`. ينتهي الافتراضي (`~HxCommon.TableFuzzyPlaceholder`) بعبارة "enter to search" — عندما لا يعتمد وضع `fuzzyFilter` على Enter (`'change'`)، عدّل الصياغة عبر `configHxTable` أو هذه الخاصية؛ يُفضّل صياغة عامة واحدة على تجاوزات لكل جدول.
- `onCriteriaChanged` — معالج التغيير، يُستدعى لكل تغيير في المعايير. اختياري: يُعرض شريط ترقيم الصفحات من تصريح `pagination` وشريط الأدوات من تصريحات `sortColumns` / `filterColumns` / `fuzzyFilter`، بصرف النظر عن هذا المعالج. بدونه لا يتم جلب شيء — تبقى تغييرات المعايير محلية (تقطيع في الجهة العميل و`renderPrepare`)؛ وفّره للجداول العاملة من الجهة الخادم.
- `renderPrepare` — يشتق الصفوف المطلوب عرضها من النموذج والمعايير الحالية.

تزرع `pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` خط الأنابيب عند العرض الأول؛ وتغييرها في عرض لاحق مدعوم. يوفّق الجدول بين المعايير المطبقة: تُحتفظ الإدخالات التي بقيت تعريفاتها، وتُحذف الإدخالات التي ذهبت تعريفاتها (أو تغيّر نوع تصفيتها)، وتُسقط الضبابية/ترقيم الصفحات عند اختفاء تصريحاتها، ويُزرع ترقيم الصفحات عند ظهوره. عندما تغيّرت المعايير المطبقة فعليًا، يُطلق تغيير معايير من النوع `'props-change'` عبر `onCriteriaChanged` ويُعاد رسم شريط الأدوات والجسم. مع ذلك، أبقِ التصريحات ثابتة قدر الإمكان — فكل تغيير يكلف عملية جلب بيانات عند توفير معالج، والكائنات المُعاد إنشاؤها داخليًا في كل عرض للمضيف تُفعّل التوفيق (الرخيص) في كل إعادة عرض للمضيف.

### خط أنابيب المعايير

ينتج كل تغيير (حجم الصفحة، رقم الصفحة، الفرز، التصفية، الضبابي، أو تغيير خصائص التصريح) لقطة معايير `HxTableDataCriteria` — الجزء المتغير مع كل ما تراكم حتى الآن:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

تُمرَّر اللقطة إلى `onCriteriaChanged($model, data, context)`:

- **اللقطة قابلة للتعديل** — تُحتفظ التعديلات التي تُجرى في المعالج (مثل إعادة حساب `totalPages` بعد الجلب) في المعايير المطبقة.
- **القبول (resolve)** لاعتماد التغيير: تُحدَّث المعايير ويُعاد عرض جسم الجدول بها.
- **الرفض (reject)** للإلغاء: يُتراجع عن التفاعل وتبقى المعايير السابقة.

عند العرض، يشغّل الجسم `renderPrepare($model, data, context)` بالمعايير الحالية ثم يقطع الصفوف المعادة وفق قيم نموذج ترقيم الصفحات — ورقم الصفحة خارج النطاق يرجع إلى الصفحة الأخيرة (25 عنصرًا، الصفحة 5، الحجم 10 → آخر 5 عناصر).

تغيير الصفحة — برقم الصفحة أو بحجم الصفحة — يعيد أيضًا موضع تمرير المحتوى إلى الأعلى وإلى البداية المنطقية. تغييرات التصفية والفرز والضبابية تحافظ على الموضع الحالي: فمجموعات نتائجها عادةً تتغير في المكان، والمتصفح يقيّد الموضع فقط عندما لا يعد المحتوى الجديد يمتد لنفس المسافة.

### onCriteriaChanged

معالج التغيير، يُستدعى لـ**كل** تغيير في المعايير — حجم الصفحة ورقم الصفحة والفرز والتصفية والضبابي وتغييرات خصائص التصريح (`type: 'props-change'`). القبول (resolve) يعتمد التغيير؛ والرفض (reject) يلغي ويتراجع عنه (فالجلب الفاشل يُبقي الصفحة السابقة). اللقطة قابلة للتعديل، وبعد عرض الجسم التالي يقارن الجدول معايير ترقيم الصفحات فيه بنموذج ترقيم الصفحات ويكتب الفروق صامتًا — لذا التصحيحات التي تجريها على `data.pagination` (الإجماليات، رقم الصفحة المصحح) تنتهي على شريط التذييل دون عمل إضافي.

تعتمد كيفية كتابته على مكان تخزين البيانات:

- **الجهة الخادم** (النموذج يحمل صفحة واحدة): اجلب الصفوف الجديدة إلى النموذج، ثم صحّح الإجماليات على اللقطة — ورقم الصفحة عندما يتجاوز الطلب الإجماليات.

```tsx
const onCriteriaChanged: HxTableOnCriteriaChanged<Model> = async (_, data) => {
    const {pageNumber = 1, pageSize = 10} = data.pagination!;
    const {rows, total} = await fetchApi('/api/employees', {pageNumber, pageSize});
    model.employees = rows;
    data.pagination!.totalItems = total;
    data.pagination!.totalPages = Math.ceil(total / pageSize);
    if (pageNumber > data.pagination!.totalPages) {
        data.pagination!.pageNumber = 1;
    }
};
// renderPrepare omitted — resolving the promise is the whole contract
```

- **الجهة العميل** (النموذج يحمل كل شيء): عادةً فقط قبّل (resolve) — تغييرات الفرز والتصفية والضبابية ورقم الصفحة لا تغيّر مجموعة البيانات أبدًا، وتغييرات حجم الصفحة تُصحح تلقائيًا بينما لا يزال `totalItems` مساويًا لطول مجموعة البيانات الكاملة (انظر التنبيه تحت `renderPrepare`). العمل الحقيقي يعيش في `renderPrepare` (أدناه).
- **هجين** (الصفوف تُجلب من الخادم، والضبابي/التصفية/الفرز تُطبَّق على الصفحة الحالية محليًا): اقبل (resolve) ودع `renderPrepare` يقوم بالعمل المحلي.

ملاحظات: لأن النموذج يحمل صفحة واحدة فقط، فإن التقطيع في الجهة الخادم يقيّد `pageNumber` إلى `1`، لذا يعود عمود فهرس الصفوف إلى `1` في كل صفحة — فقط وضع الجهة العميل يواصله عبر الصفحات. المعالج الذي لا يصحح الإجماليات أبدًا يترك شريط ترقيم الصفحات على قيمه السابقة.

### التزامن

طلب تغيير معايير واحد فقط يكون قيد التنفيذ في وقت واحد. تُقرأ لقطة المعايير من المعايير المطبقة عند بدء التغيير وتُكتب مرة أخرى بعد قبول (resolve) `onCriteriaChanged`، وقد تعود الاستجابات البعيدة بترتيب مختلف عن إرسالها. لذلك فإن التغيير الثاني الذي يصل بينما لا يزال الأول قيد التشغيل **يُرفض فورًا**: تتلقى دالة رد الاتصال الخاصة به `false` مع خطأ، ولا تُمس المعايير المطبقة ولا يُعاد رسم الجسم.

الرفض بدلًا من الانتظار في قائمة: القائمة ستنتهي رغم ذلك بـ"الطلب الأول ينجح، والثاني يفشل"، ولا توجد حالة نهائية يمكن الدفاع عنها للرجوع إليها — فهدف الطلب الثاني لم يُطبَّق أبدًا، بينما عنصر التحكم الذي بدأه يعرضه بالفعل.

ما يفعله كل مصدر عند رفضه:

- **ترقيم الصفحات** — يُعيد `HxPagination` رقم الصفحة / حجم الصفحة إلى القيمة التي كانت عليه قبل التفاعل، بحيث تطابق القيمة المعروضة المعايير المطبقة دائمًا. وبينما تغييره الخاص قيد التنفيذ، يغطي الشريط أيضًا بتراكب تحميل (`pointer-events: auto`) ويضبط `data-hx-temporary-paralysis` على قائمتي اختيار رقم الصفحة وحجم الصفحة، فلا يمكن بدء تغيير ثانٍ من الواجهة على أي حال.
- **الفرز / التصفية** — تبقى النافذة المنبثقة مفتوحة ولا يُطبَّق شيء؛ وتبقى حالة التحرير المحلية، فيمكن للمستخدم التأكيد مرة أخرى لاحقًا. مسح الفرز/التصفية يتصرف بالطريقة نفسها.
- **الضبابي** — انظر [التباعد الضبابي](#the-fuzzy-divergence).

تغيير خصائص التصريح (`type: 'props-change'`) غير محجوب عمدًا بهذا الحارس: فهو تغيير كبير، وحجبه سيترك الجدول على معايير قديمة. وقد يتداخل مع طلب مستخدم بدأ في النافذة نفسها؛ وهذا مقبول.

### تراكب الرفض

كل تغيير مرفوض يعرض التراكب `HxTableCriteriaChangeRequestRejected`، المُصدَّر من `@hxbl/components`. عرض تراكب بمعرّف ليس له قالب هو عملية صامتة بلا أثر، لذا لا يكلف شيئًا حتى يشترك التطبيق فيه:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- يُعرض تراكب واحد لكل عملية مرفوضة — نقرة واحدة على تأكيد نافذة منبثقة، أو اعتماد ضبابي مؤخر (debounced) واحد لكل نافذة 200 ms.
- يحمل `$model` الخاص بالتراكب `{type}` (`'page-number-change'`، `'sort-change'`، `'fuzzy-change'`، …)، فيمكن للقالب تنويع رسالته لكل مصدر.
- اضبط تأخير الإخفاء: بدونه تتراكم العمليات المرفوضة كإشعارات يجب على المستخدم إخفاؤها يدويًا.

### التباعد الضبابي

الضبابي هو المصدر الوحيد الذي لا يمكن التراجع عن نيته، لأن النية تعيش في حقل الإدخال وتخص كتابة المستخدم. يحتفظ الحقل بقيمتين: النص، و`lastCommittedValue`، وهو النص الذي حاول اعتمادَه. يُقدِّم الاعتماد `lastCommittedValue` **قبل** استدعاء `fuzzyChange`، فيتقدّم حتى عندما لا يُطبَّق التغيير.

يترك ذلك طريقتين للوصول إلى الحالة الظاهرة نفسها على الشاشة — يُظهر الحقل النص X بينما لا تزال المعايير الضبابية المطبقة تحمل قيمة أقدم:

- **مرفوض بواسطة الحارس** — لا يصل الطلب أبدًا إلى `onCriteriaChanged`.
- **مُرسَل وفاشل** — خرج الطلب وفشل؛ ويبقي الجسم بيانات النص الضبابي السابق.

كلاهما يصحح نفسه عند الاعتماد الضبابي الناجح التالي: تحرير النص (وضع `'change'` يعتمد عند التأخير التالي) أو ضغط Enter مرة أخرى. لاحظ أن `'enter+blur'` **لا** يعيد المحاولة عند فقدان التركيز بعد اعتماد مرفوض أو فاشل: فمعالج فقدان التركيز يتخطى عندما يساوي النص `lastCommittedValue`، الذي تقدم بالفعل. يلزم تحرير النص أو ضغط Enter.

التباعد مستقل عن التزامن — فأي طلب ضبابي فاشل يترك الحالة نفسها — لذا فهو خاصية لمشغّل الضبابي، لا لحارس الطلبات قيد التنفيذ.

### renderPrepare

يشتق الصفوف التي يعرضها الجسم بتطبيق التصفية والفرز وترقيم الصفحات. يعمل في **كل عرض للجسم** ويتلقى كائن المعايير **الحي** — لا نسخة — وهذا ما يجعل عقد ترقيم الصفحات أدناه يعمل. تصل الكلمات والمعايير الضبابية **محلَّلة** — مصفوفات `and` / `or` من المصطلحات، لا النص المكتوب — لذا ينفذ `renderPrepare` دلالات المطابقة بنفسه (نافذة التصفية المنبثقة تعيد تسلسلها إلى نص للعرض فقط). بالإضافة إلى ذلك يقطع الجدول الصفوف المعادة وفق قيم نموذج ترقيم الصفحات؛ ورقم الصفحة خارج النطاق يرجع إلى الصفحة الأخيرة (25 عنصرًا، الصفحة 5، الحجم 10 → آخر 5 عناصر).

- **الجهة الخادم**: عادةً غير مضبوط — فالنموذج يحمل الصفوف المطلوب عرضها بالفعل؛ اضبطه فقط للمعالجة الإضافية لكل عرض فوق الصفوف المجلوبة.
- **الجهة العميل**: طبّق التصفية والفرز على مجموعة البيانات الكاملة في الذاكرة، وأعد الصفوف المطابقة، وصحّح ترقيم الصفحات المفلتر (العقد أدناه).

```tsx
const model = ERO.reactive({
    employees: [...],
    pagination: {pageNumber: 1, pageSize: 5, totalPages: 2, totalItems: 8}
});

<HxTable
    $model={model}
    $field="employees"
    headers={headers}
    columns={columns}
    rowIndex
    pagination={{ $model: model, $field: 'pagination', allowedPageSizes: [5, 10] }}
    onCriteriaChanged={async () => {
        // resolving is enough — the filtered totals are fixed in renderPrepare
    }}
    renderPrepare={(_, criteria) => {
        let rows = applyFilterAndSort(model.employees, criteria);
        if (criteria.pagination != null) {
            // fix the filtered pagination by MUTATING criteria.pagination in place
            criteria.pagination.totalItems = rows.length;
            criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / (criteria.pagination.pageSize ?? 5)));
            criteria.pagination.pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
        }
        return rows;
    }}/>
```

- **هجين**: تُطبَّق الضبابية/التصفية/الفرز على الصفحة الحالية فقط؛ أعد الصفوف المعالجة واترك `criteria.pagination` دون مساس.

عقد تصحيح ترقيم الصفحات: اكتب الإجماليات المفلترة ورقم صفحة صالحًا ضمن النطاق عبر **تعديل `criteria.pagination` في موضعه** — لا تستبدل الكائن أبدًا. بعد إرجاع `renderPrepare`، يقارن الجدول معايير ترقيم الصفحات بنموذج ترقيم الصفحات ويكتب صامتًا أي فرق، ثم يعيد رسم شريط التذييل — حيث تُحاذى `pageSize` في المعايير مع القيمة الحالية لنموذج ترقيم الصفحات أولًا، فلا تغيرها الكتابة الخلفية أبدًا؛ وبعد أن تستبدل تصفية مجموعة الصفوف، يعرض الشريط الصفحة والإجماليات المصححة دون عمل إضافي. أبقِ التصحيح عادمًا (idempotent) (`renderPrepare` يعمل في كل عرض): قيّد (clamp)، ولا تُعد ضبط أبدًا — فـ `pageNumber = 1` غير المشروط سيبتلع التنقل بين الصفحات. وبمجرد أن تعيش الإجماليات المفلترة في نموذج ترقيم الصفحات، لم يعد التصحيح التلقائي لحجم الصفحة متطابقًا (`totalItems` لم يعد مساويًا لطول مجموعة البيانات الكاملة) — والتقييد أعلاه يغطي ذلك المسار بالفعل.

### تصريحات الفرز والتصفية

- `sortColumns`: `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. يحدد `key` العمود في معايير الفرز؛ ويزرع `defaultMethod` الاتجاه الابتدائي.
- `filterColumns`: `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. يحدد `type` محرر النافذة المنبثقة وشكل القيمة: `words` — نص حر تفصل فيه المسافات بين البدائل وتدمج الفواصل بينها بـ and، وتُشذَّب القيم الافتراضية وتُحوَّل إلى أحرف صغيرة مع اعتبار الفراغ بلا قيمة؛ `select` / `m-select` — اختيار من `options` (غياب `options` يخفض العمود إلى `words`)، قيمة خيار واحدة أو متعددة؛ `range` — قيمتان تحددان فاصلًا (`between` = ضمن، `not-between` = خارج)؛ تُشذَّب الحدود مع اعتبار الفراغ بلا قيمة، ويُسقط صف النطاق الذي حدوداه فارغتان عند تأكيد نافذة التصفية. `defaultMethod` افتراضيًا `match` (`between` لـ `range`)؛ ويزرع `defaultValue` المعايير الابتدائية.
- `fuzzyFilter`: `HxTableFuzzyFilterMode`، الافتراضي `'none'` — وضع تشغيل التصفية الضبابية (`'none'` / `'enter'` / `'enter+blur'` / `'change'`، انظر صف الخصائص أعلاه للدلالات). يمكن ضبطه أيضًا عالميًا عبر `configHxTable`. أيًّا كان الوضع، يُحلَّل النص المعتمد ببناء الكلمات (المسافات = بدائل، الفواصل = and) إلى `HxTableFuzzyCriteria` ويقود خط أنابيب المعايير مثل أي تفاعل آخر.

### شريط الأدوات

يُعرض شريط الأدوات فوق المحتوى عندما يُعلَن عن واحد على الأقل من `sortColumns` / `filterColumns` (مصفوفات غير فارغة) أو `fuzzyFilter !== 'none'`؛ وإلا لا يُعرض شريط أدوات على الإطلاق. له صفان:

- **صف المعايير** — حقل الإدخال الضبابي (عند تفعيله)، وزر الفرز، وزر التصفية.
- **صف المعايير المطبقة** — يُعرض عندما تكون معايير الفرز أو التصفية نشطة: شارة لكل عمود فرز مطبق (مع أيقونة asc/desc) ولكل تصفية مطبقة (تسمية الطريقة + القيمة)، بالإضافة إلى زر مسح المعايير. يزيل المسح معايير الفرز والتصفية لكنه يبقي النص الضبابي؛ ويعتمد نوع المعايير المُصدَر على ما كان موجودًا (`'clear-sort-and-filter'` أو `'sort-change'` أو `'filter-change'`).

تحرر نافذة الفرز المنبثقة قائمة أعمدة مرتبة: تبديل asc/desc لكل عمود، والنقل لأعلى/لأسفل والإزالة لكل صف، وقائمة اختيار لإضافة عمود، وأزرار تأكيد / إلغاء / مسح. يطبّق التأكيد `'sort-change'` ويغلق النافذة فقط عندما يقبل المعالج (resolve) — فالرفض (reject) في `onCriteriaChanged` يبقي النافذة مفتوحة بالتعديلات المرحلية. تحاكي نافذة التصفية ذلك: قائمة اختيار لإضافة عمود، وقائمة منسدلة للطريقة مقيدة بنوع العمود (`match` / `not-match` مقابل `between` / `not-between`)، ومحرر قيمة لكل نوع (حقل إدخال نصي، أو `HxSelect` / `HxMSelect`، أو حقلا إدخال لحدّي النطاق)، وإسقاط صفوف النطاق الفارغة تمامًا عند التأكيد، وتأكيد / إلغاء / مسح بنفس سلوك الإغلاق عند القبول.

### مفاتيح i18n لشريط الأدوات والنوافذ المنبثقة

| Prop | Default | Purpose |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | قائمة اختيار إضافة عمود في نافذة الفرز، لا أعمدة متبقية |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | تسمية إضافة عمود في نافذة الفرز |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | قائمة اختيار نافذة الفرز، خيارات فارغة |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | مفاتيح `Apply` / `Discard` / `Clear` | أزرار تذييل نافذة الفرز |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | تسميات طرق words/select/m-select |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | تسميات طرق range |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | قائمة اختيار إضافة عمود في نافذة التصفية، لا أعمدة متبقية |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | النص الإرشادي لحقل قيمة words |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | تسمية إضافة عمود في نافذة التصفية |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | قائمة اختيار نافذة التصفية، خيارات فارغة |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | مفاتيح `Apply` / `Discard` / `Clear` | أزرار تذييل نافذة التصفية |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | زر مسح صف المعايير المطبقة |

### شريط التذييل

يضع `footerLayout` شريط ترقيم الصفحات وأزرار الإجراءات على جانبي التذييل المتقابلين: `'page-end'` (الافتراضي) يضع ترقيم الصفحات في النهاية والأزرار في البداية، و`'page-start'` يبدلهما. لا يُعرض التذييل إلا بعد تهيئة تخطيط الجدول، مع الرأس والجسم؛ وعند عدم وجود ترقيم صفحات ولا أي زر تذييل، يُخفى التذييل.

تُمرَّر خصائص ترقيم الصفحات إلى `HxPagination` ([انظر HxPagination](/components/pagination))، عدا `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` — فهي غير مقبولة هنا وتُوجَّه عبر `onCriteriaChanged` بدلًا من ذلك. يتحكم `keepPageNumberWhenSizeChange` (الافتراضي `true`) في ضبط رقم الصفحة التلقائي عند تغيير حجم الصفحة في الجهة العميل — `true` يحافظ على الصفحة الحالية (مقيَّدة بالصفحة الأخيرة عند خروجها عن النطاق)، و`false` يعود دائمًا إلى الصفحة 1؛ وينطبق الضبط بينما يظل `totalItems` مساويًا لطول مجموعة البيانات الكاملة (انظر التنبيه تحت `renderPrepare`). في وضع الجهة العميل يواصل عمود فهرس الصفوف عبر الصفحات؛ وفي وضع الجهة الخادم يعود إلى `1` لكل صفحة. في وضع الجهة العميل، يجب أن يوجد `totalPages` / `totalItems` في نموذج ترقيم الصفحات قبل العرض.

يفعّل `buttons` الإجراءات المدمجة؛ ولا يُعرض أي منها إلا عند تفعيله (ويُجمَّع أي اثنين منها أو أكثر في شريط أزرار):

| Field | Type | Description |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | يضيف صفًا إلى النموذج — كائنًا فارغًا، أو الكائن الذي تعيده دالة المصنع — ويعرضه في موضعه |
| `removeSelectedRows` | `boolean` | يزيل الصفوف في قائمة الإزالة |
| `removeRenderedRows` | `boolean` | يزيل الصفوف المعروضة حاليًا (الصفحة الحالية) |
| `removeAllRows` | `boolean` | يمسح النموذج |
| `custom` | `ReactNode` | محتوى إضافي يُعرض بجوار الأزرار المدمجة |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | مفتاح i18n أو عقدة لتسمية كل زر؛ والقيم الافتراضية العامة تعيش في `HxTableDefaults` و`configHxTable` |

الصفوف المحددة للإزالة تعيش في قائمة إزالة على مستوى الجدول مكشوفة عبر `HxTableContext`: `selectToRemoveQueue(rows, selected)`، و`askSelectedOfRemoveQueue(callback)`، و`askIfRowIsSelectedOfRemoveQueue(row, callback)`، و`askRenderedRows(callback)`. ويكشف `HxTableBodyRowContext` عن `selectToRemoveQueue(selected)` و`isSelectedOfRemoveQueue(callback)` و`rowData()` و`remove()` للمحتوى المعروض داخل صف. تُقلَّم القائمة إلى مجموعة البيانات الحالية كلما سُئلت؛ وتحدد `acrossPagesRemoveQueue` إضافةً إلى ذلك ما إذا كانت الصفوف المحددة في الصفحات الأخرى تبقى فيها أم صفوف الصفحة الحالية فقط.

تُوفَّر عناصر تحكم تحديد الصفوف والرؤوس كمكوّنات معرّفة مسبقًا، يُقصد استخدامها مباشرة في `columns` / `headers`:

- `HxTableRowSelectToRemoveQueue` — مربع اختيار لخلية صف يبدّل عضوية ذلك الصف في قائمة الإزالة؛ و`HxTableRowSelectToCategory({name})` يفعل الشيء نفسه لفئة مسماة.
- `HxTableHeaderSelectToRemoveQueue` — مربع اختيار تحديد الكل لرأس عمود التحديد، يغطي صفوف الصفحة الحالية؛ ويعيد اشتقاق حالته عند تحديد الصفوف أو إضافتها أو إزالتها أو تغير الصفحة. و`HxTableHeaderSelectToCategory({name})` يحاكيه لفئة.

يمكن قيادة التحديد من منظورين، وكل منهما يستمع إلى حدث الآخر:

- **منظور الصفوف** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` تغيّر صفوفًا ملموسة، عادةً صفًا واحدًا. عنصر تحكم يعمل بهذه الطريقة (مربع اختيار الصف) يستمع إلى أحداث المعروضات، `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`.
- **منظور الصفوف المعروضة** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` تغيّر كل صف معروض حاليًا. عنصر تحكم يعمل بهذه الطريقة (مربع اختيار تحديد الكل في الرأس) يستمع إلى أحداث الصفوف، `onSelectToRemoveQueue` / `onSelectToCategory`.

لذلك لا يعود التغيير أبدًا إلى الجانب الذي بدأه: التحديد الجماعي لا يُصدر أحداث الصفوف، وتحديد الصف الواحد لا يُصدر أحداث المعروضات.

تُكشف الفئات المسماة عبر `HxTableContext` باسم `selectToCategory(rows, name, selected)`، و`askIfRowIsSelectedOfCategory(row, name, callback)`، و`askSelectedRowsOfCategory(name, callback)`، و`clearRowsOfCategory(name?)`؛ ويكشف `HxTableBodyRowContext` المجموعة نفسها محصورة بالصف الحالي.

## تحويم الصف

يؤدي التحويم على أي خلية جسم إلى تمييز صف البيانات كله الذي تنتمي إليه (يحافظ الصف على خلفية التحويم حتى عبر الخلايا المدمجة رأسيًا). ويبقى الصف تحت المؤشر مميزًا أيضًا عند الانتقال بين خلاياه هو.

عند وجود خلايا متداخلة أو مجموعات، ينقسم الصف إلى ثلاث مناطق تحويم، لكل منها تمييزها الخاص:

- **الخلايا القياسية** (بما فيها خلية فهرس الصفوف / المعامل) تُحوَّم دائمًا معًا كصف واحد.
- **خلايا المجموعات** تُحوَّم دائمًا بشكل مستقل: تحويم خلية مجموعة يميز خلايا المجموعة لتلك الصف فقط، ولا يميز الخلايا القياسية أعلاه ولا الخلية المتداخلة أدناه.
- **الخلية المتداخلة**: تتحكم فيها خاصيتا التحويم.

  | `nestedRowIndependentHover` | `nestedRowHover` | تحويم الصف القياسي | تحويم الخلية المتداخلة |
  |---|---|---|---|
  | `true` (الافتراضي) | `true` | الخلايا القياسية فقط | الخلية المتداخلة + خلية المعامل |
  | `true` (الافتراضي) | `false` | الخلايا القياسية فقط | الخلايا القياسية (مثل تحويم الصف القياسي) |
  | `false` | `true` | الخلايا القياسية + الخلية المتداخلة | الخلايا القياسية + الخلية المتداخلة (منطقة واحدة كاملة) |
  | `false` | `false` | الخلايا القياسية فقط | الخلايا القياسية (مثل تحويم الصف القياسي) |

## سياقات الجدول

يشارك الجدول في سلسلة سياق التسلسل الهرمي (انظر [Hooks](/components/hooks)): يسجل `HxTableProvider` و`HxTableBodyProvider` و`HxTableBodyRowProvider` / `HxTableBodyCellProvider` (لكل صف/خلية) السياقات `HxTableContext` و`HxTableBodyContext` و`HxTableBodyRowContext` و`HxTableBodyCellContext`. يربط جذر الجدول وعلامة بداية الجسم وكل خلية جسم عناصر DOM الخاصة بها، لذا تحل عمليات البحث من جهة DOM من داخل خلية السياقين: سياق الخلية وسياق الجدول؛ ومستويا الصف والجسم يمكن الوصول إليهما عبر سلسلة React فقط (فلا الصف ولا الجسم يملكان عقدة DOM خاصة بهما).

يملك `HxTableBodyContext` حالة توسيع الصف المتداخل، مفهرسة بكائن الصف الخام المُستدعى بـ `ERO.revoke` — فبيانات الصف الوسيطة والخام لنفس الصف تتشارك إدخالًا واحدًا. ويكشف `useHxTableBody` عن `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`؛ وتكشف سياقات الصف والخلية عن `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` للمحتوى المعروض داخل خلية للاستعلام عن صفه وتبديله — ومعاملات التوسيع/الطي في عمود فهرس الصفوف تفوّض إلى الطرق نفسها. و`findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` يحلان السياقات من `HxContext`.

## سلوك إضافي

- يعدّ `fixedStartColumns` عمود فهرس الصفوف كعمود الشبكة 1.
- يعطّل `renderAsForm` تحويم الصفوف.
- يمرّر `pagination` كل `HxPaginationProps` عدا دوال رد الاتصال الثلاث للتغيير: `$model` (افتراضيًا نموذج الجدول)، و`$field`، و`read`، و`write`، و`allowedPageSizes` (افتراضيًا `[20]`)، و`showPageSize`، و`loading`، ومفاتيح i18n.
- يقبل `configHxTable` أيضًا `headerCellIndent` / `bodyCellIndent` (افتراضيًا `'sm'`).
- يصدّر البرميل (barrel) ‏`HxTable`، و`HxTableType`، و`configHxTable`، و`HxTableSettings`، وكل نوع في `table/types.ts`، وسلسلة السياق — `HxTableProvider` / `useHxTable`، و`HxTableBodyProvider` / `useHxTableBody`، و`HxTableBodyRowProvider` / `useHxTableBodyRow`، و`HxTableBodyCellProvider` / `useHxTableBodyCell`، إضافة إلى أنواع السياق والمعايير التي تعرفها. ولا تُصدَّر `HxTableBody` و`HxTableToolbar` و`HxTableFooter` والمكوّنات الداخلية الأخرى.

## أحداث DOM الأصلية

جميع أحداث `<div>` القياسية تُمرَّر عبر `HxHtmlElementProps`.

## التكوين العام

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## عرض الأعمدة

يعلن كل عمود عن `width` بينما لا يعلن الجدول عن أي عرض: عرض الجدول هو مجموع عروض الأعمدة تمامًا (48 + 90 + 140 + 160 + 80 = 518) ولا يتمدد ليملأ الحاوية.

## عرض الجدول الثابت

نفس الأعمدة، لكن الجدول نفسه يعلن `width: 700px`. تصبح العروض المعلنة حدودًا دنيا: تُقسَّم الـ 180px المتبقية بالتساوي على أعمدة البيانات الأربعة (‎+45 لكل عمود)، بينما يبقى عمود فهرس الصفوف مقيَّدًا بـ 48.

## الرؤوس متعددة الصفوف

تُدمج الرؤوس عبر `rows` / `cols`؛ وتعلن الخلايا في صفوف الرأس اللاحقة صفها الابتدائي `row`. تدمجها الشبكة في عناوين أعمدة مجمّعة.

## الصفوف المتداخلة

يؤدي إلحاق خلية `{nested: true}` إلى تحويل كل صف بيانات إلى صف قابل للتوسيع. عند تفعيل `rowIndex`، يتشارك المعامل ‎+/−‎ عمود فهرس الصفوف.

## صفوف المجموعات

يمكن لدالة `columns` أن تلحق خلايا مجموعات أسفل صفوف محددة: تتبع الخلايا القياسية شبكة الأعمدة، وتستحوذ خلايا `fullLine` على العرض الكامل.

## ترقيم الصفحات

يربط `pagination` شريط ترقيم سفليًا بالجدول. يتم التقطيع في جسم الجدول؛ وتعيد `renderPrepare` الصفوف الكاملة (المفلترة) وتصحح الإجماليات على كائن المعايير في موضعه.

## أزرار التذييل المدمجة

يفعّل `buttons` إجراءات التذييل المعرفة مسبقًا — تُعرض كشريط أزرار وتعمل مباشرة على النموذج المرتبط: `addInlineRow` (يلحق صفًا، ويمكن أن يأتي من دالة مصنع)، و`removeSelectedRows` (قائمة الإزالة التي تملؤها مربعات اختيار الصفوف)، و`removeRenderedRows` (الصفحة الحالية)، و`removeAllRows`. وتضع `custom` محتوى إضافيًا بجوارها.

## التمرير الأفقي

مع تثبيت الأعمدة الأولى، تتمرر الشبكة أفقيًا بينما تبقى الأعمدة الأولى مثبتة. تأخذ خلية مجموعة بالسطر الكامل عرض منطقة التمرير وتبقى مثبتة على حافة البداية المنطقية، فيظل التسمية مرئية بينما يمر المحتوى تحتها.

#### Demo: add-remove

```tsx
import {ERO} from '@hxbl/data';
import {
	HxButton,
	HxLabel,
	HxTable,
	HxTableHeaderSelectToRemoveQueue,
	HxTableRowSelectToRemoveQueue
} from '@hxbl/components';

let sequence = 3;

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		buttons={{
			addInlineRow: () => {
				const current = sequence++;
				return {id: `A${String(current).padStart(3, '0')}`, name: `Employee ${current}`, department: 'Engineering'};
			},
			removeSelectedRows: true,
			removeRenderedRows: true,
			removeAllRows: true,
			custom: <HxButton text="Export" variant="ghost"/>
		}}
	/>
);
```


#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: fixed-columns

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', location: 'Shanghai', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', location: 'Beijing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', location: 'Shenzhen', score: 85}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			fixedEndColumns={1}
			headers={[
				{title: 'ID', width: 120},
				{title: 'Name', width: 160},
				{title: 'Department', width: 200},
				{title: 'Location', width: 180},
				{title: 'Score', width: 90}
			]}
			columns={[
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="department"/>},
				{content: <HxLabel $field="location"/>},
				{content: <HxLabel $field="score"/>}
			]}
		/>
	</div>
);
```


#### Demo: fixed-table-width

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		style={{width: 700}}
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: grid-lines

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85},
		{id: 'A004', name: 'David', department: 'Engineering', score: 64}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		style={{width: 640}}
		columnGridLines
		rowGridLines
		stripeRow={false}
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: groups

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Score', width: 100}
		]}
		columns={(_model, _rows, row) => {
			const std = [
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="score"/>},
				{nested: true, content: <HxLabel $field="detail"/>}
			];
			const score = (row as {score?: number}).score ?? 0;
			if (score < 80) {
				return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
			}
			if (score >= 90) {
				return [...std, [{fullLine: true, content: `Excellent score (${score})`}]] as unknown as HxTableRtColumnCells;
			}
			return std as unknown as HxTableRtColumnCells;
		}}
	/>
);
```


#### Demo: horizontal-scroll

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			headers={[
				{title: 'ID', width: 180},
				{title: 'Name', width: 260},
				{title: 'Department', width: 260},
				{title: 'Score', width: 140}
			]}
			columns={(_model, _rows, row) => {
				const std = [
					{content: <HxLabel $field="id"/>},
					{content: <HxLabel $field="name"/>},
					{content: <HxLabel $field="department"/>},
					{content: <HxLabel $field="score"/>},
					{nested: true, content: <HxLabel $field="detail"/>}
				];
				const score = (row as {score?: number}).score ?? 0;
				if (score < 80) {
					return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
				}
				return std as unknown as HxTableRtColumnCells;
			}}
		/>
	</div>
);
```


#### Demo: multiheader

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', age: 32, department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', age: 41, department: 'Marketing', score: 78}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', rows: 2, width: 64},
			{title: 'Person', cols: 3},
			{title: 'Score', rows: 2, width: 100},
			{title: 'Name', row: 2},
			{title: 'Age', row: 2},
			{title: 'Department', row: 2}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="age"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: nested

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', detail: 'Joined 2019 · Team lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', detail: 'Joined 2021 · Remote · Part-time'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{nested: true, content: <HxLabel $field="detail"/>}
		]}
	/>
);
```


#### Demo: pagination

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const employees = Array.from({length: 23}, (_, index) => ({
	id: `A${String(index + 1).padStart(3, '0')}`,
	name: `Employee ${index + 1}`,
	department: index % 2 === 0 ? 'Engineering' : 'Marketing'
}));

const model = ERO.reactive({
	employees,
	pagination: {pageNumber: 1, pageSize: 5, totalPages: 5, totalItems: employees.length}
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		rowIndex
		pagination={{$model: model, $field: 'pagination', allowedPageSizes: [5, 10]}}
		onCriteriaChanged={async () => void 0}
	/>
);
```


#### Demo: select-category

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToCategory, HxTableRowSelectToCategory} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToCategory name="approve"/>, width: 40},
			{title: <HxTableHeaderSelectToCategory name="archive"/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToCategory name="approve"/>},
			{content: <HxTableRowSelectToCategory name="archive"/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: select-remove

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToRemoveQueue, HxTableRowSelectToRemoveQueue} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: sort-filter

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

interface Person {
	id: string;
	name: string;
	department: string;
	score: number;
}

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Engineering', score: 85},
		{id: 'A004', name: 'David', department: 'Finance', score: 64},
		{id: 'A005', name: 'Eve', department: 'Marketing', score: 96}
	]
});

const cellText = (row: Person, key: string) => String((row as unknown as Record<string, unknown>)[key] ?? '').toLowerCase();
const matchesFuzzy = (row: Person, fuzzy: unknown) => {
	const contains = (term: unknown) => cellText(row, 'name').includes(String(term).toLowerCase())
		|| cellText(row, 'department').includes(String(term).toLowerCase())
		|| cellText(row, 'id').includes(String(term).toLowerCase());
	const groups = Array.isArray(fuzzy) ? fuzzy : [fuzzy];
	return groups.some(group => Array.isArray(group) ? group.every(contains) : contains(group));
};
const matchesFilter = (row: Person, filter: {key: string; method?: string; value?: unknown}) => {
	const method = filter.method ?? 'match';
	const value = filter.value;
	if (method === 'between' || method === 'not-between') {
		const [low, high] = (Array.isArray(value) ? value : []) as Array<string | undefined>;
		const number = Number((row as unknown as Record<string, unknown>)[filter.key]);
		const inRange = (low == null || low === '' || number >= Number(low)) && (high == null || high === '' || number <= Number(high));
		return method === 'between' ? inRange : !inRange;
	}
	const terms = (Array.isArray(value) ? value.flat() : [value]).filter(term => term != null && String(term).trim() !== '');
	if (terms.length === 0) {
		return true;
	}
	const hit = terms.some(term => cellText(row, filter.key).includes(String(term).toLowerCase()));
	return method === 'match' ? hit : !hit;
};

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
		sortColumns={[
			{key: 'name', text: 'Name'},
			{key: 'score', text: 'Score', defaultMethod: 'desc'}
		]}
		filterColumns={[
			{
				key: 'department', text: 'Department', type: 'select',
				options: [
					{value: 'Engineering', label: 'Engineering'},
					{value: 'Marketing', label: 'Marketing'},
					{value: 'Finance', label: 'Finance'}
				]
			},
			{key: 'score', text: 'Score', type: 'range'}
		]}
		fuzzyFilter="enter+blur"
		onCriteriaChanged={async () => void 0}
		renderPrepare={(tableModel, criteria) => {
			let rows = [...tableModel.employees] as unknown as Array<Person>;
			const sort = criteria.sort?.[0];
			if (sort != null) {
				const direction = sort.method === 'desc' ? -1 : 1;
				rows.sort((left, right) => {
					const a = (left as unknown as Record<string, unknown>)[sort.key];
					const b = (right as unknown as Record<string, unknown>)[sort.key];
					if (typeof a === 'number' && typeof b === 'number') {
						return (a - b) * direction;
					}
					return String(a).localeCompare(String(b)) * direction;
				});
			}
			if (criteria.fuzzy != null) {
				rows = rows.filter(row => matchesFuzzy(row, criteria.fuzzy));
			}
			for (const filter of criteria.filter ?? []) {
				rows = rows.filter(row => matchesFilter(row, filter));
			}
			// the preparer's row type is generic; the demo rows are structurally compatible
			return rows as never[];
		}}
	/>
);
```
