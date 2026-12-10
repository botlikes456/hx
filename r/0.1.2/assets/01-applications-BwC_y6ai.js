import{t as e}from"./index-BhXv3sSq.js";var t=e(),n=void 0,r=`# 推荐场景

## 适用场景

HX 面向以表单和数据为核心的应用：

- **企业内部的工具与管理控制台** — CRUD 页面、审批流、后台配置。
- **表单密集型应用** — 长表单、动态字段集、多步骤向导，其中大量控件读写同一个模型。
- **数据密集型工作区** — 表格、筛选器、详情面板和编辑器围绕同一批对象；绑定避免了在组件之间复制行数据。
- **跨组件协同** — 一个面板中的选择器更新另一个面板中的摘要，或表格从表单模型刷新，同时无需把状态提升到公共父级。
- **对依赖敏感的包体** — 无法承受在 React 之上再引入 CSS-in-JS 运行时或表单库的应用。

## 适用性较弱的场景

- **极小的静态页面**，几个受控输入框比引入一个数据层更简单。
- **坚持把 React state 作为唯一事实来源的架构**（例如带时间旅行需求的不变 Redux store）。HX 仍可渲染此类数据，但把响应式模型作为第二事实来源会违背初衷。
`;function i(e){let n={h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`推荐场景`,children:`推荐场景`}),`
`,(0,t.jsx)(n.h2,{id:`适用场景`,children:`适用场景`}),`
`,(0,t.jsx)(n.p,{children:`HX 面向以表单和数据为核心的应用：`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`企业内部的工具与管理控制台`}),` — CRUD 页面、审批流、后台配置。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`表单密集型应用`}),` — 长表单、动态字段集、多步骤向导，其中大量控件读写同一个模型。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`数据密集型工作区`}),` — 表格、筛选器、详情面板和编辑器围绕同一批对象；绑定避免了在组件之间复制行数据。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`跨组件协同`}),` — 一个面板中的选择器更新另一个面板中的摘要，或表格从表单模型刷新，同时无需把状态提升到公共父级。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`对依赖敏感的包体`}),` — 无法承受在 React 之上再引入 CSS-in-JS 运行时或表单库的应用。`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`适用性较弱的场景`,children:`适用性较弱的场景`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`极小的静态页面`}),`，几个受控输入框比引入一个数据层更简单。`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`坚持把 React state 作为唯一事实来源的架构`}),`（例如带时间旅行需求的不变 Redux store）。HX 仍可渲染此类数据，但把响应式模型作为第二事实来源会违背初衷。`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};