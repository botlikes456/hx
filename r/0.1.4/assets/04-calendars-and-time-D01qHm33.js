import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Meerdere kalendersystemen

De popup volgt \`calendarLocale\`; de provider van elke niet-Gregoriaanse kalender moet eerst worden ingeschakeld (\`Date*Utils.enable()\`). Open een willekeurige kiezer om de kalenderspecifieke kop, maandnamen en tijdperkafhandeling te zien. De numerieke invoer behoudt de Gregoriaanse \`y/m/d\`, tenzij \`displayFormat\` een functie is.

<Demo id="calendars"/>

## Datum en tijd

Tijdonderdelen worden gedetecteerd uit \`displayFormat\`. De popups hieronder voegen uur-/minuut-/secondekolommen toe en de snelkoppelingen Start / Middag / Einde; de tweede kiezer stopt bij minuten.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`meerdere-kalendersystemen`,children:`Meerdere kalendersystemen`}),`
`,(0,t.jsxs)(n.p,{children:[`De popup volgt `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`; de provider van elke niet-Gregoriaanse kalender moet eerst worden ingeschakeld (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). Open een willekeurige kiezer om de kalenderspecifieke kop, maandnamen en tijdperkafhandeling te zien. De numerieke invoer behoudt de Gregoriaanse `,(0,t.jsx)(n.code,{children:`y/m/d`}),`, tenzij `,(0,t.jsx)(n.code,{children:`displayFormat`}),` een functie is.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`datum-en-tijd`,children:`Datum en tijd`}),`
`,(0,t.jsxs)(n.p,{children:[`Tijdonderdelen worden gedetecteerd uit `,(0,t.jsx)(n.code,{children:`displayFormat`}),`. De popups hieronder voegen uur-/minuut-/secondekolommen toe en de snelkoppelingen Start / Middag / Einde; de tweede kiezer stopt bij minuten.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};