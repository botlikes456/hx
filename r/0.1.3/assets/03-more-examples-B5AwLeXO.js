import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Kolombreedtes

Elke kolom declareert een \`width\` en de tabel declareert er geen: de tabel is precies de som van de kolombreedtes (48 + 90 + 140 + 160 + 80 = 518) en rekt niet uit naar de container.

<Demo id="advanced"/>

## Vaste tabelbreedte

Dezelfde kolommen, maar de tabel zelf declareert \`width: 700px\`. De gedeclareerde breedtes worden minimums: de resterende 180px wordt gelijk verdeeld over de vier gegevenskolommen (elk +45), terwijl de rij-indexkolom begrensd blijft op 48.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`kolombreedtes`,children:`Kolombreedtes`}),`
`,(0,t.jsxs)(n.p,{children:[`Elke kolom declareert een `,(0,t.jsx)(n.code,{children:`width`}),` en de tabel declareert er geen: de tabel is precies de som van de kolombreedtes (48 + 90 + 140 + 160 + 80 = 518) en rekt niet uit naar de container.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`vaste-tabelbreedte`,children:`Vaste tabelbreedte`}),`
`,(0,t.jsxs)(n.p,{children:[`Dezelfde kolommen, maar de tabel zelf declareert `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. De gedeclareerde breedtes worden minimums: de resterende 180px wordt gelijk verdeeld over de vier gegevenskolommen (elk +45), terwijl de rij-indexkolom begrensd blijft op 48.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};