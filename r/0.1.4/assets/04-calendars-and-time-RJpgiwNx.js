import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Vários sistemas de calendário

O popup segue \`calendarLocale\`; o provedor de cada calendário não gregoriano precisa ser habilitado antes (\`Date*Utils.enable()\`). Abra qualquer seletor para ver o cabeçalho específico do calendário, os nomes dos meses e o tratamento de eras. A entrada numérica mantém o formato gregoriano \`y/m/d\`, a menos que \`displayFormat\` seja uma função.

<Demo id="calendars"/>

## Data e hora

As partes de hora são detectadas a partir de \`displayFormat\`. Os popups abaixo adicionam colunas de hora / minuto / segundo e os atalhos Início / Meio-dia / Fim; o segundo seletor para nos minutos.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`vários-sistemas-de-calendário`,children:`Vários sistemas de calendário`}),`
`,(0,t.jsxs)(n.p,{children:[`O popup segue `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`; o provedor de cada calendário não gregoriano precisa ser habilitado antes (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). Abra qualquer seletor para ver o cabeçalho específico do calendário, os nomes dos meses e o tratamento de eras. A entrada numérica mantém o formato gregoriano `,(0,t.jsx)(n.code,{children:`y/m/d`}),`, a menos que `,(0,t.jsx)(n.code,{children:`displayFormat`}),` seja uma função.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`data-e-hora`,children:`Data e hora`}),`
`,(0,t.jsxs)(n.p,{children:[`As partes de hora são detectadas a partir de `,(0,t.jsx)(n.code,{children:`displayFormat`}),`. Os popups abaixo adicionam colunas de hora / minuto / segundo e os atalhos Início / Meio-dia / Fim; o segundo seletor para nos minutos.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};