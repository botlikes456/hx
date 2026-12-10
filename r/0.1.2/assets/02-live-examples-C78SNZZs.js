import{t as e}from"./index-BhXv3sSq.js";var t=e(),n=void 0,r=`## Live examples

Real hx components running on this page, restyled entirely by the active theme. Switch between the built-in themes and watch every color follow - this is the same \`HxThemeContext.switchTo()\` API described above, driven by the demo itself.

<Demo id="theme-toggle"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`live-examples`,children:`Live examples`}),`
`,(0,t.jsxs)(n.p,{children:[`Real hx components running on this page, restyled entirely by the active theme. Switch between the built-in themes and watch every color follow - this is the same `,(0,t.jsx)(n.code,{children:`HxThemeContext.switchTo()`}),` API described above, driven by the demo itself.`]}),`
`,(0,t.jsx)(r,{id:`theme-toggle`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};