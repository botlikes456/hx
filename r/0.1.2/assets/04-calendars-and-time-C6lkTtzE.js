import{t as e}from"./index-CMa1cN_f.js";var t=e(),n=void 0,r=`## Multiple Calendar Systems

The popup follows \`calendarLocale\`; each non-Gregorian calendar's provider must be enabled first (\`Date*Utils.enable()\`). Open any picker to see the calendar-specific header, month names and era handling. The numeric input keeps the Gregorian \`y/m/d\` unless \`displayFormat\` is a function.

<Demo id="calendars"/>

## Date and Time

Time parts are detected from \`displayFormat\`. The popups below add hour / minute / second columns and the Start / Noon / End shortcuts; the second picker stops at minutes.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`multiple-calendar-systems`,children:`Multiple Calendar Systems`}),`
`,(0,t.jsxs)(n.p,{children:[`The popup follows `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`; each non-Gregorian calendar's provider must be enabled first (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). Open any picker to see the calendar-specific header, month names and era handling. The numeric input keeps the Gregorian `,(0,t.jsx)(n.code,{children:`y/m/d`}),` unless `,(0,t.jsx)(n.code,{children:`displayFormat`}),` is a function.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`date-and-time`,children:`Date and Time`}),`
`,(0,t.jsxs)(n.p,{children:[`Time parts are detected from `,(0,t.jsx)(n.code,{children:`displayFormat`}),`. The popups below add hour / minute / second columns and the Start / Noon / End shortcuts; the second picker stops at minutes.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};