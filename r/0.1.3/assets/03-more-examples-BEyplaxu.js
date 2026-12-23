import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## 装飾

<Demo id="advanced"/>

## バリデーション付き

バリデーションは変更時に実行されます。アドレスから \`@\` を削除するとメッセージが表示されます。

<Demo id="with-check"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`装飾`,children:`装飾`}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`バリデーション付き`,children:`バリデーション付き`}),`
`,(0,t.jsxs)(n.p,{children:[`バリデーションは変更時に実行されます。アドレスから `,(0,t.jsx)(n.code,{children:`@`}),` を削除するとメッセージが表示されます。`]}),`
`,(0,t.jsx)(r,{id:`with-check`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};