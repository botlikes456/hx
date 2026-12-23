import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Несколько календарных систем

Попап следует \`calendarLocale\`; провайдер каждой негригорианской календарной системы должен быть включён заранее (\`Date*Utils.enable()\`). Откройте любой выборщик, чтобы увидеть специфичный для календаря заголовок, названия месяцев и обработку эры. Числовое поле ввода сохраняет григорианский \`y/m/d\`, если только \`displayFormat\` не является функцией.

<Demo id="calendars"/>

## Дата и время

Части времени определяются по \`displayFormat\`. Попапы ниже добавляют столбцы часов / минут / секунд и ярлыки Start / Noon / End; второй выборщик останавливается на минутах.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`несколько-календарных-систем`,children:`Несколько календарных систем`}),`
`,(0,t.jsxs)(n.p,{children:[`Попап следует `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`; провайдер каждой негригорианской календарной системы должен быть включён заранее (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). Откройте любой выборщик, чтобы увидеть специфичный для календаря заголовок, названия месяцев и обработку эры. Числовое поле ввода сохраняет григорианский `,(0,t.jsx)(n.code,{children:`y/m/d`}),`, если только `,(0,t.jsx)(n.code,{children:`displayFormat`}),` не является функцией.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`дата-и-время`,children:`Дата и время`}),`
`,(0,t.jsxs)(n.p,{children:[`Части времени определяются по `,(0,t.jsx)(n.code,{children:`displayFormat`}),`. Попапы ниже добавляют столбцы часов / минут / секунд и ярлыки Start / Noon / End; второй выборщик останавливается на минутах.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};