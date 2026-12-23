import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## الرؤوس متعددة الصفوف

تُدمج الرؤوس عبر \`rows\` / \`cols\`؛ وتعلن الخلايا في صفوف الرأس اللاحقة صفها الابتدائي \`row\`. تدمجها الشبكة في عناوين أعمدة مجمّعة.

<Demo id="multiheader"/>

## الصفوف المتداخلة

يؤدي إلحاق خلية \`{nested: true}\` إلى تحويل كل صف بيانات إلى صف قابل للتوسيع. عند تفعيل \`rowIndex\`، يتشارك المعامل ‎+/−‎ عمود فهرس الصفوف.

<Demo id="nested"/>

## صفوف المجموعات

يمكن لدالة \`columns\` أن تلحق خلايا مجموعات أسفل صفوف محددة: تتبع الخلايا القياسية شبكة الأعمدة، وتستحوذ خلايا \`fullLine\` على العرض الكامل.

<Demo id="groups"/>

## ترقيم الصفحات

يربط \`pagination\` شريط ترقيم سفليًا بالجدول. يتم التقطيع في جسم الجدول؛ وتعيد \`renderPrepare\` الصفوف الكاملة (المفلترة) وتصحح الإجماليات على كائن المعايير في موضعه.

<Demo id="pagination"/>

## أزرار التذييل المدمجة

يفعّل \`buttons\` إجراءات التذييل المعرفة مسبقًا — تُعرض كشريط أزرار وتعمل مباشرة على النموذج المرتبط: \`addInlineRow\` (يلحق صفًا، ويمكن أن يأتي من دالة مصنع)، و\`removeSelectedRows\` (قائمة الإزالة التي تملؤها مربعات اختيار الصفوف)، و\`removeRenderedRows\` (الصفحة الحالية)، و\`removeAllRows\`. وتضع \`custom\` محتوى إضافيًا بجوارها.

<Demo id="add-remove"/>

## التمرير الأفقي

مع تثبيت الأعمدة الأولى، تتمرر الشبكة أفقيًا بينما تبقى الأعمدة الأولى مثبتة. تأخذ خلية مجموعة بالسطر الكامل عرض منطقة التمرير وتبقى مثبتة على حافة البداية المنطقية، فيظل التسمية مرئية بينما يمر المحتوى تحتها.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`الرؤوس-متعددة-الصفوف`,children:`الرؤوس متعددة الصفوف`}),`
`,(0,t.jsxs)(n.p,{children:[`تُدمج الرؤوس عبر `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`؛ وتعلن الخلايا في صفوف الرأس اللاحقة صفها الابتدائي `,(0,t.jsx)(n.code,{children:`row`}),`. تدمجها الشبكة في عناوين أعمدة مجمّعة.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`الصفوف-المتداخلة`,children:`الصفوف المتداخلة`}),`
`,(0,t.jsxs)(n.p,{children:[`يؤدي إلحاق خلية `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` إلى تحويل كل صف بيانات إلى صف قابل للتوسيع. عند تفعيل `,(0,t.jsx)(n.code,{children:`rowIndex`}),`، يتشارك المعامل ‎+/−‎ عمود فهرس الصفوف.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`صفوف-المجموعات`,children:`صفوف المجموعات`}),`
`,(0,t.jsxs)(n.p,{children:[`يمكن لدالة `,(0,t.jsx)(n.code,{children:`columns`}),` أن تلحق خلايا مجموعات أسفل صفوف محددة: تتبع الخلايا القياسية شبكة الأعمدة، وتستحوذ خلايا `,(0,t.jsx)(n.code,{children:`fullLine`}),` على العرض الكامل.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`ترقيم-الصفحات`,children:`ترقيم الصفحات`}),`
`,(0,t.jsxs)(n.p,{children:[`يربط `,(0,t.jsx)(n.code,{children:`pagination`}),` شريط ترقيم سفليًا بالجدول. يتم التقطيع في جسم الجدول؛ وتعيد `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` الصفوف الكاملة (المفلترة) وتصحح الإجماليات على كائن المعايير في موضعه.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`أزرار-التذييل-المدمجة`,children:`أزرار التذييل المدمجة`}),`
`,(0,t.jsxs)(n.p,{children:[`يفعّل `,(0,t.jsx)(n.code,{children:`buttons`}),` إجراءات التذييل المعرفة مسبقًا — تُعرض كشريط أزرار وتعمل مباشرة على النموذج المرتبط: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (يلحق صفًا، ويمكن أن يأتي من دالة مصنع)، و`,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (قائمة الإزالة التي تملؤها مربعات اختيار الصفوف)، و`,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (الصفحة الحالية)، و`,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. وتضع `,(0,t.jsx)(n.code,{children:`custom`}),` محتوى إضافيًا بجوارها.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`التمرير-الأفقي`,children:`التمرير الأفقي`}),`
`,(0,t.jsx)(n.p,{children:`مع تثبيت الأعمدة الأولى، تتمرر الشبكة أفقيًا بينما تبقى الأعمدة الأولى مثبتة. تأخذ خلية مجموعة بالسطر الكامل عرض منطقة التمرير وتبقى مثبتة على حافة البداية المنطقية، فيظل التسمية مرئية بينما يمر المحتوى تحتها.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};