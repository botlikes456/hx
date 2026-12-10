import{t as e}from"./index-DO75kV5m.js";var t=e(),n=void 0,r=`## 多行表头

表头依 \`rows\`／\`cols\` 而并；后行表头之格声明其始 \`row\`。网格并之为群列之题。

<Demo id="multiheader"/>

## 嵌套之行

附一 \`{nested: true}\` 之格，则每数据行皆为可展之行。\`rowIndex\` 开时，+/− 之操作符共行序数列。

<Demo id="nested"/>

## 群行

\`columns\` 函数可于特定行之下附群格：常格循列网格，\`fullLine\` 之格取全宽。

<Demo id="groups"/>

## 分页

\`pagination\` 接页脚之分页器于表。截行之事在表体；\`renderPrepare\` 返全（筛后）之行，而就地正条件对象之总数。

<Demo id="pagination"/>

## 内置之页脚钮

\`buttons\` 择入预定义之页脚操作——渲为按钮栏，而直作于所系之模型：\`addInlineRow\`（附一行，或由工厂）、\`removeSelectedRows\`（行复选框所填之移除队）、\`removeRenderedRows\`（当前页）与 \`removeAllRows\`。\`custom\` 则于其旁置他内容。

<Demo id="add-remove"/>

## 横向滚动

有固定之首列时，网格横滚而首列钉住。满行群格取滚动口之宽，粘于行内起缘，故内容滚于其下而标仍见。

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`多行表头`,children:`多行表头`}),`
`,(0,t.jsxs)(n.p,{children:[`表头依 `,(0,t.jsx)(n.code,{children:`rows`}),`／`,(0,t.jsx)(n.code,{children:`cols`}),` 而并；后行表头之格声明其始 `,(0,t.jsx)(n.code,{children:`row`}),`。网格并之为群列之题。`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`嵌套之行`,children:`嵌套之行`}),`
`,(0,t.jsxs)(n.p,{children:[`附一 `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` 之格，则每数据行皆为可展之行。`,(0,t.jsx)(n.code,{children:`rowIndex`}),` 开时，+/− 之操作符共行序数列。`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`群行`,children:`群行`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`columns`}),` 函数可于特定行之下附群格：常格循列网格，`,(0,t.jsx)(n.code,{children:`fullLine`}),` 之格取全宽。`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`分页`,children:`分页`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` 接页脚之分页器于表。截行之事在表体；`,(0,t.jsx)(n.code,{children:`renderPrepare`}),` 返全（筛后）之行，而就地正条件对象之总数。`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`内置之页脚钮`,children:`内置之页脚钮`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` 择入预定义之页脚操作——渲为按钮栏，而直作于所系之模型：`,(0,t.jsx)(n.code,{children:`addInlineRow`}),`（附一行，或由工厂）、`,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),`（行复选框所填之移除队）、`,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),`（当前页）与 `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`。`,(0,t.jsx)(n.code,{children:`custom`}),` 则于其旁置他内容。`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`横向滚动`,children:`横向滚动`}),`
`,(0,t.jsx)(n.p,{children:`有固定之首列时，网格横滚而首列钉住。满行群格取滚动口之宽，粘于行内起缘，故内容滚于其下而标仍见。`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};