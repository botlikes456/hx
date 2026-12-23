import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Lebar Kolom

Setiap kolom mendeklarasikan \`width\` dan tabel tidak mendeklarasikan apa pun: lebar tabel persis merupakan jumlah lebar kolom (48 + 90 + 140 + 160 + 80 = 518) dan tidak melebar mengikuti kontainer.

<Demo id="advanced"/>

## Lebar Tabel Tetap

Kolom yang sama, tetapi tabelnya sendiri mendeklarasikan \`width: 700px\`. Lebar yang dideklarasikan menjadi nilai minimum: 180px sisanya dibagi rata ke empat kolom data (masing-masing +45), sementara kolom indeks baris tetap dibatasi pada 48.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`lebar-kolom`,children:`Lebar Kolom`}),`
`,(0,t.jsxs)(n.p,{children:[`Setiap kolom mendeklarasikan `,(0,t.jsx)(n.code,{children:`width`}),` dan tabel tidak mendeklarasikan apa pun: lebar tabel persis merupakan jumlah lebar kolom (48 + 90 + 140 + 160 + 80 = 518) dan tidak melebar mengikuti kontainer.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`lebar-tabel-tetap`,children:`Lebar Tabel Tetap`}),`
`,(0,t.jsxs)(n.p,{children:[`Kolom yang sama, tetapi tabelnya sendiri mendeklarasikan `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. Lebar yang dideklarasikan menjadi nilai minimum: 180px sisanya dibagi rata ke empat kolom data (masing-masing +45), sementara kolom indeks baris tetap dibatasi pada 48.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};