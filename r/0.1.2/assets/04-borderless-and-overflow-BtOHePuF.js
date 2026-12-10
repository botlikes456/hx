import{t as e}from"./index-MLz3nA2i.js";var t=e(),n=void 0,r=`## Borderless

\`border\` is off by default: the sliding active indicator shows, and no frame is drawn around the header or body.

<Demo id="borderless"/>

## Overflow More Tabs

When the header runs out of room, the remaining tabs collapse into a "more" dropdown pinned to the inline end (the left edge in RTL).

<Demo id="overflow"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`borderless`,children:`Borderless`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`border`}),` is off by default: the sliding active indicator shows, and no frame is drawn around the header or body.`]}),`
`,(0,t.jsx)(r,{id:`borderless`}),`
`,(0,t.jsx)(n.h2,{id:`overflow-more-tabs`,children:`Overflow More Tabs`}),`
`,(0,t.jsx)(n.p,{children:`When the header runs out of room, the remaining tabs collapse into a "more" dropdown pinned to the inline end (the left edge in RTL).`}),`
`,(0,t.jsx)(r,{id:`overflow`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};