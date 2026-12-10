import{t as e}from"./index-MLz3nA2i.js";var t=e(),n=void 0,r=`## Adornments

<Demo id="advanced"/>

## With Validation

Validation runs on change. Remove the \`@\` from the address to see the message.

<Demo id="with-check"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`adornments`,children:`Adornments`}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`with-validation`,children:`With Validation`}),`
`,(0,t.jsxs)(n.p,{children:[`Validation runs on change. Remove the `,(0,t.jsx)(n.code,{children:`@`}),` from the address to see the message.`]}),`
`,(0,t.jsx)(r,{id:`with-check`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};