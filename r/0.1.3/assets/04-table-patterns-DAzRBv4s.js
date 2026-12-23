import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Header Multi-Baris

Header bergabung melintasi \`rows\` / \`cols\`; sel di baris header berikutnya mendeklarasikan \`row\` awalnya. Grid menggabungkannya menjadi judul kolom berkelompok.

<Demo id="multiheader"/>

## Baris Bersarang

Menambahkan sel \`{nested: true}\` mengubah setiap baris data menjadi baris yang dapat diperluas. Dengan \`rowIndex\` aktif, operator +/− berbagi kolom indeks baris.

<Demo id="nested"/>

## Baris Grup

Fungsi \`columns\` dapat menambahkan sel grup di bawah baris tertentu: sel standar mengikuti grid kolom, sel \`fullLine\` mengambil seluruh lebar.

<Demo id="groups"/>

## Paginasi

\`pagination\` menyambungkan pager footer ke tabel. Pemotongan terjadi di body tabel; \`renderPrepare\` mengembalikan baris (terfilter) lengkap dan menetapkan total pada objek kriteria di tempat.

<Demo id="pagination"/>

## Tombol Footer Bawaan

\`buttons\` memilih aksi footer yang telah ditetapkan — dirender sebagai button bar dan bekerja langsung pada model yang terikat: \`addInlineRow\` (menambahkan baris, opsional dari pabrik), \`removeSelectedRows\` (antrean hapus yang diisi checkbox baris), \`removeRenderedRows\` (halaman saat ini), dan \`removeAllRows\`. \`custom\` menyisipkan konten tambahan di sebelahnya.

<Demo id="add-remove"/>

## Scroll Horizontal

Dengan kolom awal yang dipin, grid menggulir secara horizontal sementara kolom pertama tetap dipin. Sel grup satu baris penuh mengambil lebar scrollport dan tetap dipin ke tepi inline-start, sehingga labelnya tetap terlihat saat konten menggulir di bawahnya.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`header-multi-baris`,children:`Header Multi-Baris`}),`
`,(0,t.jsxs)(n.p,{children:[`Header bergabung melintasi `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`; sel di baris header berikutnya mendeklarasikan `,(0,t.jsx)(n.code,{children:`row`}),` awalnya. Grid menggabungkannya menjadi judul kolom berkelompok.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`baris-bersarang`,children:`Baris Bersarang`}),`
`,(0,t.jsxs)(n.p,{children:[`Menambahkan sel `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` mengubah setiap baris data menjadi baris yang dapat diperluas. Dengan `,(0,t.jsx)(n.code,{children:`rowIndex`}),` aktif, operator +/− berbagi kolom indeks baris.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`baris-grup`,children:`Baris Grup`}),`
`,(0,t.jsxs)(n.p,{children:[`Fungsi `,(0,t.jsx)(n.code,{children:`columns`}),` dapat menambahkan sel grup di bawah baris tertentu: sel standar mengikuti grid kolom, sel `,(0,t.jsx)(n.code,{children:`fullLine`}),` mengambil seluruh lebar.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`paginasi`,children:`Paginasi`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` menyambungkan pager footer ke tabel. Pemotongan terjadi di body tabel; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` mengembalikan baris (terfilter) lengkap dan menetapkan total pada objek kriteria di tempat.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`tombol-footer-bawaan`,children:`Tombol Footer Bawaan`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` memilih aksi footer yang telah ditetapkan — dirender sebagai button bar dan bekerja langsung pada model yang terikat: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (menambahkan baris, opsional dari pabrik), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (antrean hapus yang diisi checkbox baris), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (halaman saat ini), dan `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),` menyisipkan konten tambahan di sebelahnya.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`scroll-horizontal`,children:`Scroll Horizontal`}),`
`,(0,t.jsx)(n.p,{children:`Dengan kolom awal yang dipin, grid menggulir secara horizontal sementara kolom pertama tetap dipin. Sel grup satu baris penuh mengambil lebar scrollport dan tetap dipin ke tepi inline-start, sehingga labelnya tetap terlihat saat konten menggulir di bawahnya.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};