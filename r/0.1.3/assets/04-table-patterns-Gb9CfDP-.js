import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Pengepala Berbilang Baris

Pengepala bercantum merentasi \`rows\` / \`cols\`; sel dalam baris pengepala kemudian mengisytiharkan \`row\` permulaannya. Grid mencantumkannya menjadi tajuk lajur berkumpulan.

<Demo id="multiheader"/>

## Baris Bersarang

Menambah sel \`{nested: true}\` menjadikan setiap baris data sebagai baris boleh dikembangkan. Dengan \`rowIndex\` dihidupkan, operator +/− berkongsi lajur indeks baris.

<Demo id="nested"/>

## Baris Kumpulan

Fungsi \`columns\` boleh menambah sel kumpulan di bawah baris tertentu: sel standard mengikut grid lajur, sel \`fullLine\` merangkul seluruh lebar.

<Demo id="groups"/>

## Penomboran

\`pagination\` menyambungkan penombor pengaki ke dalam jadual. Pemotongan berlaku dalam badan jadual; \`renderPrepare\` mengembalikan baris penuh (ditapis) dan membetulkan jumlah pada objek kriteria di tempatnya.

<Demo id="pagination"/>

## Butang Pengaki Terbina Dalam

\`buttons\` menyertakan tindakan pengaki pratakrif — ia dirender sebagai bar butang dan bertindak terus ke atas model terikat: \`addInlineRow\` (menambah baris, secara pilihan daripada kilang), \`removeSelectedRows\` (baris gilir buang yang diisi oleh kotak semak baris), \`removeRenderedRows\` (halaman semasa) dan \`removeAllRows\`. \`custom\` menyisipkan kandungan tambahan di sebelahnya.

<Demo id="add-remove"/>

## Tatal Mendatar

Dengan lajur awal tetap, grid menatal secara mendatar manakala lajur pertama kekal disemat. Sel kumpulan baris penuh mengambil lebar scrollport dan kekal disemat ke tepi inline-start, jadi label kekal kelihatan semasa kandungan menatal di bawahnya.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`pengepala-berbilang-baris`,children:`Pengepala Berbilang Baris`}),`
`,(0,t.jsxs)(n.p,{children:[`Pengepala bercantum merentasi `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`; sel dalam baris pengepala kemudian mengisytiharkan `,(0,t.jsx)(n.code,{children:`row`}),` permulaannya. Grid mencantumkannya menjadi tajuk lajur berkumpulan.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`baris-bersarang`,children:`Baris Bersarang`}),`
`,(0,t.jsxs)(n.p,{children:[`Menambah sel `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` menjadikan setiap baris data sebagai baris boleh dikembangkan. Dengan `,(0,t.jsx)(n.code,{children:`rowIndex`}),` dihidupkan, operator +/− berkongsi lajur indeks baris.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`baris-kumpulan`,children:`Baris Kumpulan`}),`
`,(0,t.jsxs)(n.p,{children:[`Fungsi `,(0,t.jsx)(n.code,{children:`columns`}),` boleh menambah sel kumpulan di bawah baris tertentu: sel standard mengikut grid lajur, sel `,(0,t.jsx)(n.code,{children:`fullLine`}),` merangkul seluruh lebar.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`penomboran`,children:`Penomboran`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` menyambungkan penombor pengaki ke dalam jadual. Pemotongan berlaku dalam badan jadual; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` mengembalikan baris penuh (ditapis) dan membetulkan jumlah pada objek kriteria di tempatnya.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`butang-pengaki-terbina-dalam`,children:`Butang Pengaki Terbina Dalam`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` menyertakan tindakan pengaki pratakrif — ia dirender sebagai bar butang dan bertindak terus ke atas model terikat: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (menambah baris, secara pilihan daripada kilang), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (baris gilir buang yang diisi oleh kotak semak baris), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (halaman semasa) dan `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),` menyisipkan kandungan tambahan di sebelahnya.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`tatal-mendatar`,children:`Tatal Mendatar`}),`
`,(0,t.jsx)(n.p,{children:`Dengan lajur awal tetap, grid menatal secara mendatar manakala lajur pertama kekal disemat. Sel kumpulan baris penuh mengambil lebar scrollport dan kekal disemat ke tepi inline-start, jadi label kekal kelihatan semasa kandungan menatal di bawahnya.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};