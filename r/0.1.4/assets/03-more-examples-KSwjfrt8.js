import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Spaltenbreiten

Jede Spalte deklariert eine \`width\` und die Tabelle deklariert keine: Die Tabelle ist genau die Summe der Spaltenbreiten (48 + 90 + 140 + 160 + 80 = 518) und dehnt sich nicht auf den Container aus.

<Demo id="advanced"/>

## Feste Tabellenbreite

Dieselben Spalten, aber die Tabelle selbst deklariert \`width: 700px\`. Die deklarierten Breiten werden zu Mindestbreiten: Die verbleibenden 180px werden gleichmäßig auf die vier Datenspalten verteilt (je +45), während die Zeilenindex-Spalte bei 48 gedeckelt bleibt.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`spaltenbreiten`,children:`Spaltenbreiten`}),`
`,(0,t.jsxs)(n.p,{children:[`Jede Spalte deklariert eine `,(0,t.jsx)(n.code,{children:`width`}),` und die Tabelle deklariert keine: Die Tabelle ist genau die Summe der Spaltenbreiten (48 + 90 + 140 + 160 + 80 = 518) und dehnt sich nicht auf den Container aus.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`feste-tabellenbreite`,children:`Feste Tabellenbreite`}),`
`,(0,t.jsxs)(n.p,{children:[`Dieselben Spalten, aber die Tabelle selbst deklariert `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. Die deklarierten Breiten werden zu Mindestbreiten: Die verbleibenden 180px werden gleichmäßig auf die vier Datenspalten verteilt (je +45), während die Zeilenindex-Spalte bei 48 gedeckelt bleibt.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};