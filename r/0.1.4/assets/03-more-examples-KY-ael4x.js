import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Lebar Lajur

Setiap lajur mengisytiharkan \`width\` dan jadual tidak mengisytiharkan apa-apa: jadual adalah jumlah tepat lebar lajur (48 + 90 + 140 + 160 + 80 = 518) dan tidak meregang ke bekas.

<Demo id="advanced"/>

## Lebar Jadual Tetap

Lajur yang sama, tetapi jadual itu sendiri mengisytiharkan \`width: 700px\`. Lebar yang diisytiharkan menjadi minimum: baki 180px dibahagikan sama rata antara empat lajur data (setiap satu +45), manakala lajur indeks baris kekal dihadkan pada 48.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`lebar-lajur`,children:`Lebar Lajur`}),`
`,(0,t.jsxs)(n.p,{children:[`Setiap lajur mengisytiharkan `,(0,t.jsx)(n.code,{children:`width`}),` dan jadual tidak mengisytiharkan apa-apa: jadual adalah jumlah tepat lebar lajur (48 + 90 + 140 + 160 + 80 = 518) dan tidak meregang ke bekas.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`lebar-jadual-tetap`,children:`Lebar Jadual Tetap`}),`
`,(0,t.jsxs)(n.p,{children:[`Lajur yang sama, tetapi jadual itu sendiri mengisytiharkan `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. Lebar yang diisytiharkan menjadi minimum: baki 180px dibahagikan sama rata antara empat lajur data (setiap satu +45), manakala lajur indeks baris kekal dihadkan pada 48.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};