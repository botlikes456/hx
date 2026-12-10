import{t as e}from"./index-BhXv3sSq.js";var t=e(),n=void 0,r=`## 列之宽

每列皆声明 \`width\`，而表不声明：表之宽恰为诸列之和（48 + 90 + 140 + 160 + 80 = 518），不伸于容器。

<Demo id="advanced"/>

## 定表之宽

其列同前，然表自声明 \`width: 700px\`。所声明之宽乃为最小：余一百八十 px 均分于四数据列（各加 45），而行序数列仍限为 48。

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`列之宽`,children:`列之宽`}),`
`,(0,t.jsxs)(n.p,{children:[`每列皆声明 `,(0,t.jsx)(n.code,{children:`width`}),`，而表不声明：表之宽恰为诸列之和（48 + 90 + 140 + 160 + 80 = 518），不伸于容器。`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`定表之宽`,children:`定表之宽`}),`
`,(0,t.jsxs)(n.p,{children:[`其列同前，然表自声明 `,(0,t.jsx)(n.code,{children:`width: 700px`}),`。所声明之宽乃为最小：余一百八十 px 均分于四数据列（各加 45），而行序数列仍限为 48。`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};