import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Beberapa Sistem Kalender

Popup mengikuti \`calendarLocale\`; penyedia setiap kalender non-Gregorian harus diaktifkan terlebih dahulu (\`Date*Utils.enable()\`). Buka pemilih mana pun untuk melihat header, nama bulan, dan penanganan era khusus kalender. Input numerik mempertahankan \`y/m/d\` Gregorian kecuali \`displayFormat\` berupa fungsi.

<Demo id="calendars"/>

## Tanggal dan Waktu

Bagian waktu dideteksi dari \`displayFormat\`. Popup di bawah menambahkan kolom jam / menit / detik serta pintasan Start / Noon / End; pemilih kedua berhenti sampai menit.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`beberapa-sistem-kalender`,children:`Beberapa Sistem Kalender`}),`
`,(0,t.jsxs)(n.p,{children:[`Popup mengikuti `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`; penyedia setiap kalender non-Gregorian harus diaktifkan terlebih dahulu (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). Buka pemilih mana pun untuk melihat header, nama bulan, dan penanganan era khusus kalender. Input numerik mempertahankan `,(0,t.jsx)(n.code,{children:`y/m/d`}),` Gregorian kecuali `,(0,t.jsx)(n.code,{children:`displayFormat`}),` berupa fungsi.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`tanggal-dan-waktu`,children:`Tanggal dan Waktu`}),`
`,(0,t.jsxs)(n.p,{children:[`Bagian waktu dideteksi dari `,(0,t.jsx)(n.code,{children:`displayFormat`}),`. Popup di bawah menambahkan kolom jam / menit / detik serta pintasan Start / Noon / End; pemilih kedua berhenti sampai menit.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};