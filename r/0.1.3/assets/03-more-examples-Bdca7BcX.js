import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Larghezze delle colonne

Ogni colonna dichiara una \`width\` e la tabella non ne dichiara nessuna: la tabella è esattamente la somma delle larghezze delle colonne (48 + 90 + 140 + 160 + 80 = 518) e non si estende al contenitore.

<Demo id="advanced"/>

## Larghezza fissa della tabella

Le stesse colonne, ma la tabella stessa dichiara \`width: 700px\`. Le larghezze dichiarate diventano minime: i restanti 180px vengono divisi equamente tra le quattro colonne di dati (a ciascuna +45), mentre la colonna dell'indice di riga resta limitata a 48.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`larghezze-delle-colonne`,children:`Larghezze delle colonne`}),`
`,(0,t.jsxs)(n.p,{children:[`Ogni colonna dichiara una `,(0,t.jsx)(n.code,{children:`width`}),` e la tabella non ne dichiara nessuna: la tabella è esattamente la somma delle larghezze delle colonne (48 + 90 + 140 + 160 + 80 = 518) e non si estende al contenitore.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`larghezza-fissa-della-tabella`,children:`Larghezza fissa della tabella`}),`
`,(0,t.jsxs)(n.p,{children:[`Le stesse colonne, ma la tabella stessa dichiara `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. Le larghezze dichiarate diventano minime: i restanti 180px vengono divisi equamente tra le quattro colonne di dati (a ciascuna +45), mentre la colonna dell'indice di riga resta limitata a 48.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};