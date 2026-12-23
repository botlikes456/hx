import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Varios sistemas de calendario

El popup sigue a \`calendarLocale\`; el proveedor de cada calendario no gregoriano debe habilitarse primero (\`Date*Utils.enable()\`). Abre cualquier selector para ver el encabezado específico del calendario, los nombres de meses y el manejo de eras. La entrada numérica conserva el \`y/m/d\` gregoriano a menos que \`displayFormat\` sea una función.

<Demo id="calendars"/>

## Fecha y hora

Las partes de hora se detectan a partir de \`displayFormat\`. Los popups siguientes añaden columnas de hora / minuto / segundo y los atajos Start / Noon / End; el segundo selector se detiene en los minutos.

<Demo id="time"/>

`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`varios-sistemas-de-calendario`,children:`Varios sistemas de calendario`}),`
`,(0,t.jsxs)(n.p,{children:[`El popup sigue a `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`; el proveedor de cada calendario no gregoriano debe habilitarse primero (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). Abre cualquier selector para ver el encabezado específico del calendario, los nombres de meses y el manejo de eras. La entrada numérica conserva el `,(0,t.jsx)(n.code,{children:`y/m/d`}),` gregoriano a menos que `,(0,t.jsx)(n.code,{children:`displayFormat`}),` sea una función.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`fecha-y-hora`,children:`Fecha y hora`}),`
`,(0,t.jsxs)(n.p,{children:[`Las partes de hora se detectan a partir de `,(0,t.jsx)(n.code,{children:`displayFormat`}),`. Los popups siguientes añaden columnas de hora / minuto / segundo y los atajos Start / Noon / End; el segundo selector se detiene en los minutos.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};