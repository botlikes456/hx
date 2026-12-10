import{t as e}from"./index-DO75kV5m.js";var t=e(),n=void 0,r=`## 装饰元素

<Demo id="advanced"/>

## 配合校验

校验在变化时运行。从地址中移除 \`@\` 即可看到提示信息。

<Demo id="with-check"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`装饰元素`,children:`装饰元素`}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`配合校验`,children:`配合校验`}),`
`,(0,t.jsxs)(n.p,{children:[`校验在变化时运行。从地址中移除 `,(0,t.jsx)(n.code,{children:`@`}),` 即可看到提示信息。`]}),`
`,(0,t.jsx)(r,{id:`with-check`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};