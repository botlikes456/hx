import{t as e}from"./index-BhXv3sSq.js";var t=e(),n=void 0,r=`## 多行表头

表头跨 \`rows\` / \`cols\` 合并；后续表头行中的单元格声明其起始 \`row\`。网格会将它们合并为分组的列标题。

<Demo id="multiheader"/>

## 嵌套行

追加一个 \`{nested: true}\` 单元格可将每个数据行变为可展开行。启用 \`rowIndex\` 时，+/− 操作符与行号列共用。

<Demo id="nested"/>

## 分组行

\`columns\` 函数可以在特定行下方追加分组单元格：标准单元格遵循列网格，\`fullLine\` 单元格占据整行宽度。

<Demo id="groups"/>

## 分页

\`pagination\` 将底栏分页器接入表格。切片发生在表格主体中；\`renderPrepare\` 返回完整的（已过滤）行，并就地修正 criteria 对象上的总计。

<Demo id="pagination"/>

## 内置底栏按钮

\`buttons\` 启用预定义的底栏操作——它们渲染为按钮栏并直接作用于绑定的模型：\`addInlineRow\`（追加一行，可选地来自工厂函数）、\`removeSelectedRows\`（由行复选框填充的删除队列）、\`removeRenderedRows\`（当前页）以及 \`removeAllRows\`。\`custom\` 可在它们旁边插入额外内容。

<Demo id="add-remove"/>

## 水平滚动

使用固定的前导列时，网格水平滚动，而前几列保持固定。整行分组单元格占据滚动视口宽度并固定在内联起始边缘，因此内容在其下方滚动时标签仍然可见。

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`多行表头`,children:`多行表头`}),`
`,(0,t.jsxs)(n.p,{children:[`表头跨 `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),` 合并；后续表头行中的单元格声明其起始 `,(0,t.jsx)(n.code,{children:`row`}),`。网格会将它们合并为分组的列标题。`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`嵌套行`,children:`嵌套行`}),`
`,(0,t.jsxs)(n.p,{children:[`追加一个 `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` 单元格可将每个数据行变为可展开行。启用 `,(0,t.jsx)(n.code,{children:`rowIndex`}),` 时，+/− 操作符与行号列共用。`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`分组行`,children:`分组行`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`columns`}),` 函数可以在特定行下方追加分组单元格：标准单元格遵循列网格，`,(0,t.jsx)(n.code,{children:`fullLine`}),` 单元格占据整行宽度。`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`分页`,children:`分页`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` 将底栏分页器接入表格。切片发生在表格主体中；`,(0,t.jsx)(n.code,{children:`renderPrepare`}),` 返回完整的（已过滤）行，并就地修正 criteria 对象上的总计。`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`内置底栏按钮`,children:`内置底栏按钮`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` 启用预定义的底栏操作——它们渲染为按钮栏并直接作用于绑定的模型：`,(0,t.jsx)(n.code,{children:`addInlineRow`}),`（追加一行，可选地来自工厂函数）、`,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),`（由行复选框填充的删除队列）、`,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),`（当前页）以及 `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`。`,(0,t.jsx)(n.code,{children:`custom`}),` 可在它们旁边插入额外内容。`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`水平滚动`,children:`水平滚动`}),`
`,(0,t.jsx)(n.p,{children:`使用固定的前导列时，网格水平滚动，而前几列保持固定。整行分组单元格占据滚动视口宽度并固定在内联起始边缘，因此内容在其下方滚动时标签仍然可见。`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};