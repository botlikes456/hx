import{t as e}from"./index-DO75kV5m.js";var t=e(),n=void 0,r=`## 列宽

每一列都声明了 \`width\`，而表格本身没有声明：表格宽度恰好是列宽之和（48 + 90 + 140 + 160 + 80 = 518），不会拉伸以填满容器。

<Demo id="advanced"/>

## 固定表格宽度

相同的列，但表格自身声明了 \`width: 700px\`。声明的宽度变为最小值：剩余的 180px 平均分配给四个数据列（每列 +45），而行号列保持上限 48。

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`列宽`,children:`列宽`}),`
`,(0,t.jsxs)(n.p,{children:[`每一列都声明了 `,(0,t.jsx)(n.code,{children:`width`}),`，而表格本身没有声明：表格宽度恰好是列宽之和（48 + 90 + 140 + 160 + 80 = 518），不会拉伸以填满容器。`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`固定表格宽度`,children:`固定表格宽度`}),`
`,(0,t.jsxs)(n.p,{children:[`相同的列，但表格自身声明了 `,(0,t.jsx)(n.code,{children:`width: 700px`}),`。声明的宽度变为最小值：剩余的 180px 平均分配给四个数据列（每列 +45），而行号列保持上限 48。`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};