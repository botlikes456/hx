import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Mehrere Kalendersysteme

Das Popup folgt \`calendarLocale\`; der Provider jedes nicht-gregorianischen Kalenders muss zuerst aktiviert werden (\`Date*Utils.enable()\`). Öffne einen beliebigen Picker, um die kalenderspezifische Kopfzeile, Monatsnamen und Epochenbehandlung zu sehen. Das numerische Eingabefeld behält den gregorianischen \`y/m/d\`, sofern \`displayFormat\` keine Funktion ist.

<Demo id="calendars"/>

## Datum und Uhrzeit

Uhrzeitteile werden aus \`displayFormat\` erkannt. Die Popups unten ergänzen Stunden-/Minuten-/Sekundenspalten und die Kurzbefehle Start / Mittag / Ende; der zweite Picker endet bei Minuten.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`mehrere-kalendersysteme`,children:`Mehrere Kalendersysteme`}),`
`,(0,t.jsxs)(n.p,{children:[`Das Popup folgt `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`; der Provider jedes nicht-gregorianischen Kalenders muss zuerst aktiviert werden (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). Öffne einen beliebigen Picker, um die kalenderspezifische Kopfzeile, Monatsnamen und Epochenbehandlung zu sehen. Das numerische Eingabefeld behält den gregorianischen `,(0,t.jsx)(n.code,{children:`y/m/d`}),`, sofern `,(0,t.jsx)(n.code,{children:`displayFormat`}),` keine Funktion ist.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`datum-und-uhrzeit`,children:`Datum und Uhrzeit`}),`
`,(0,t.jsxs)(n.p,{children:[`Uhrzeitteile werden aus `,(0,t.jsx)(n.code,{children:`displayFormat`}),` erkannt. Die Popups unten ergänzen Stunden-/Minuten-/Sekundenspalten und die Kurzbefehle Start / Mittag / Ende; der zweite Picker endet bei Minuten.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};