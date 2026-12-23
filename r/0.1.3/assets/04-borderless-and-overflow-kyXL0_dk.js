import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Rahmenlos

\`border\` ist standardmäßig aus: Der gleitende Aktiv-Indikator wird angezeigt und weder Kopfzeile noch Rumpf erhalten einen Rahmen.

<Demo id="borderless"/>

## Überlauf-„Mehr“-Tabs

Wenn in der Kopfzeile der Platz ausgeht, klappen die übrigen Tabs in ein „Mehr“-Dropdown, das am Inline-Ende fixiert ist (in RTL am linken Rand).

<Demo id="overflow"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`rahmenlos`,children:`Rahmenlos`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`border`}),` ist standardmäßig aus: Der gleitende Aktiv-Indikator wird angezeigt und weder Kopfzeile noch Rumpf erhalten einen Rahmen.`]}),`
`,(0,t.jsx)(r,{id:`borderless`}),`
`,(0,t.jsx)(n.h2,{id:`überlauf-mehr-tabs`,children:`Überlauf-„Mehr“-Tabs`}),`
`,(0,t.jsx)(n.p,{children:`Wenn in der Kopfzeile der Platz ausgeht, klappen die übrigen Tabs in ein „Mehr“-Dropdown, das am Inline-Ende fixiert ist (in RTL am linken Rand).`}),`
`,(0,t.jsx)(r,{id:`overflow`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};