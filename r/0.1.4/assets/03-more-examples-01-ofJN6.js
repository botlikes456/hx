import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## عرض الأعمدة

يعلن كل عمود عن \`width\` بينما لا يعلن الجدول عن أي عرض: عرض الجدول هو مجموع عروض الأعمدة تمامًا (48 + 90 + 140 + 160 + 80 = 518) ولا يتمدد ليملأ الحاوية.

<Demo id="advanced"/>

## عرض الجدول الثابت

نفس الأعمدة، لكن الجدول نفسه يعلن \`width: 700px\`. تصبح العروض المعلنة حدودًا دنيا: تُقسَّم الـ 180px المتبقية بالتساوي على أعمدة البيانات الأربعة (‎+45 لكل عمود)، بينما يبقى عمود فهرس الصفوف مقيَّدًا بـ 48.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`عرض-الأعمدة`,children:`عرض الأعمدة`}),`
`,(0,t.jsxs)(n.p,{children:[`يعلن كل عمود عن `,(0,t.jsx)(n.code,{children:`width`}),` بينما لا يعلن الجدول عن أي عرض: عرض الجدول هو مجموع عروض الأعمدة تمامًا (48 + 90 + 140 + 160 + 80 = 518) ولا يتمدد ليملأ الحاوية.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`عرض-الجدول-الثابت`,children:`عرض الجدول الثابت`}),`
`,(0,t.jsxs)(n.p,{children:[`نفس الأعمدة، لكن الجدول نفسه يعلن `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. تصبح العروض المعلنة حدودًا دنيا: تُقسَّم الـ 180px المتبقية بالتساوي على أعمدة البيانات الأربعة (‎+45 لكل عمود)، بينما يبقى عمود فهرس الصفوف مقيَّدًا بـ 48.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};