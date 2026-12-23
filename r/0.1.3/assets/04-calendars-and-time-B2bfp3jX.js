import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Sistemi di calendario multipli

Il popup segue \`calendarLocale\`; il provider di ogni calendario non gregoriano deve essere abilitato prima (\`Date*Utils.enable()\`). Apri un selettore qualsiasi per vedere l'intestazione, i nomi dei mesi e la gestione delle ere specifici del calendario. L'input numerico mantiene il formato gregoriano \`y/m/d\`, a meno che \`displayFormat\` non sia una funzione.

<Demo id="calendars"/>

## Data e ora

Le parti temporali vengono rilevate da \`displayFormat\`. I popup seguenti aggiungono le colonne ora / minuto / secondo e le scorciatoie Start / Noon / End; il secondo selettore si ferma ai minuti.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`sistemi-di-calendario-multipli`,children:`Sistemi di calendario multipli`}),`
`,(0,t.jsxs)(n.p,{children:[`Il popup segue `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`; il provider di ogni calendario non gregoriano deve essere abilitato prima (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). Apri un selettore qualsiasi per vedere l'intestazione, i nomi dei mesi e la gestione delle ere specifici del calendario. L'input numerico mantiene il formato gregoriano `,(0,t.jsx)(n.code,{children:`y/m/d`}),`, a meno che `,(0,t.jsx)(n.code,{children:`displayFormat`}),` non sia una funzione.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`data-e-ora`,children:`Data e ora`}),`
`,(0,t.jsxs)(n.p,{children:[`Le parti temporali vengono rilevate da `,(0,t.jsx)(n.code,{children:`displayFormat`}),`. I popup seguenti aggiungono le colonne ora / minuto / secondo e le scorciatoie Start / Noon / End; il secondo selettore si ferma ai minuti.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};