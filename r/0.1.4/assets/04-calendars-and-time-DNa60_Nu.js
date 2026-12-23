import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## أنظمة تقويم متعددة

تتبع النافذة المنبثقة \`calendarLocale\`؛ ويجب تفعيل موفّر كل تقويم غير غريغوري أولًا (\`Date*Utils.enable()\`). افتح أي منتقي لرؤية رأس التقويم وأسماء الأشهر ومعالجة الأحقاب الخاصة به. يحتفظ حقل الإدخال الرقمي بصيغة \`y/m/d\` الغريغورية ما لم تكن \`displayFormat\` دالة.

<Demo id="calendars"/>

## التاريخ والوقت

تُكتشف أجزاء الوقت من \`displayFormat\`. تضيف النوافذ المنبثقة أدناه أعمدة الساعة / الدقيقة / الثانية واختصارات Start / Noon / End؛ والمنتقي الثاني يتوقف عند الدقائق.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`أنظمة-تقويم-متعددة`,children:`أنظمة تقويم متعددة`}),`
`,(0,t.jsxs)(n.p,{children:[`تتبع النافذة المنبثقة `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`؛ ويجب تفعيل موفّر كل تقويم غير غريغوري أولًا (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). افتح أي منتقي لرؤية رأس التقويم وأسماء الأشهر ومعالجة الأحقاب الخاصة به. يحتفظ حقل الإدخال الرقمي بصيغة `,(0,t.jsx)(n.code,{children:`y/m/d`}),` الغريغورية ما لم تكن `,(0,t.jsx)(n.code,{children:`displayFormat`}),` دالة.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`التاريخ-والوقت`,children:`التاريخ والوقت`}),`
`,(0,t.jsxs)(n.p,{children:[`تُكتشف أجزاء الوقت من `,(0,t.jsx)(n.code,{children:`displayFormat`}),`. تضيف النوافذ المنبثقة أدناه أعمدة الساعة / الدقيقة / الثانية واختصارات Start / Noon / End؛ والمنتقي الثاني يتوقف عند الدقائق.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};