import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Zonder rand

\`border\` staat standaard uit: de schuivende actieve indicator wordt getoond en er wordt geen kader rond de kop of body getekend.

<Demo id="borderless"/>

## Overflow: meer tabbladen

Wanneer de kop geen ruimte meer heeft, klappen de resterende tabbladen samen in een "meer"-dropdown die aan de inline-end is vastgezet (de linkerrand in RTL).

<Demo id="overflow"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`zonder-rand`,children:`Zonder rand`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`border`}),` staat standaard uit: de schuivende actieve indicator wordt getoond en er wordt geen kader rond de kop of body getekend.`]}),`
`,(0,t.jsx)(r,{id:`borderless`}),`
`,(0,t.jsx)(n.h2,{id:`overflow-meer-tabbladen`,children:`Overflow: meer tabbladen`}),`
`,(0,t.jsx)(n.p,{children:`Wanneer de kop geen ruimte meer heeft, klappen de resterende tabbladen samen in een "meer"-dropdown die aan de inline-end is vastgezet (de linkerrand in RTL).`}),`
`,(0,t.jsx)(r,{id:`overflow`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};