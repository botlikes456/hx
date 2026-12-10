import{t as e}from"./index-DRm5a2n4.js";var t=e(),n=void 0,r=`# 对比

HX 不是可直接替换的受控组件库。差异最容易从三个层面看出：相对于通用组件库、相对于 React 库，以及相对于其框架本身已内置响应式的 Vue/Angular 库。

## 与通用组件库的差异

大多数组件库是控件的集合：每个组件接收 props 并发出事件，由应用决定状态存放在哪里以及如何在组件之间传递。HX 对这一问题有自己的立场——它在提供组件的同时附带数据层，并把绑定作为组件 API 的一部分。

| 关注点 | 通用组件库 | HX |
|---------|-------------------------------|----|
| 状态归属 | 属于应用关注点；组件大多无状态 | \`@hxbl/data\` 与组件属于同一包系列 |
| 数据绑定 | props 和事件；双向绑定留给应用或表单库 | 组件自身的 \`$model\` + \`$field\` |
| 跨组件同步 | 应用向下传递数据，或引入共享 store | 模型发出路径级变更事件；订阅该路径的每个组件都会更新 |
| 样式 | 各异：CSS/SCSS、类名、CSS-in-JS | 级联层中的 \`data-hx-*\` 属性和 CSS 自定义属性 |
| 额外运行时 | 通常需要样式运行时和／或表单库 | 无 CSS-in-JS 运行时，无表单库 |
| 观点倾向 | 通常让你自行选择状态管理 | 规定模型和绑定方式 |

跨组件同步并非叠加在绑定之上的独立特性，而是模型事件系统的自然结果。通过代理写入会发出一个变更事件，携带路径、旧值和新值。订阅该路径（或匹配的通配符路径）的每个组件都会收到事件并更新自身，无论它位于 React 树的哪个位置：

\`\`\`tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
\`\`\`

不涉及共享 context、事件总线或父级重渲染。这正是通用组件库留给应用处理的部分：它定义了值存放在哪里，却没有定义 UI 的其余部分如何得知变化。

结果是库更窄、更有主张。控件、标签、表格和选择器天然保持一致，但应用需要采纳这套模型体系，而不是把 HX 插入任意的状态容器。

## 与 React 组件库的差异

React 组件库通常遵循受控组件约定：组件接收 \`value\` 并调用 \`onChange\`，由应用把值存入 React state 或某个 store。HX 用可变代理模型取代了这一约定。

| 关注点 | 典型 React 组件库 | HX |
|---------|-----------------------------------|----|
| 字段值 | 每个字段用 \`value\` + \`onChange\` | \`$model\` + \`$field\`；组件直接读写模型 |
| 状态归属 | 提升到 React state，通常又复制到表单库和服务器缓存 | 一个响应式对象；所有绑定组件共享它 |
| 更新 | 状态写入会重渲染所属组件的子树 | 路径级订阅；只有绑定到变化路径的组件会更新 |
| 关联字段 | 处理器读取并更新其他状态切片 | 任何组件都可以随时读取任意路径 |
| 表单 | 通常会引入 Formik、React Hook Form 或手写处理器 | 内置 \`HxWithCheck\` 和表单 context API |
| 样式 | 常见 CSS-in-JS 或生成的类名 | \`data-hx-*\` 属性和 CSS 自定义属性 |
| 耦合 | UI 包独立于任何状态库 | 组件围绕 \`@hxbl/data\` 设计 |

React 的渲染模型没有改变：模型不是 React state，React 也不会自动追踪它。组件通过 \`ERO.on\` 订阅自己使用的路径，并在这些路径变化时更新自身。最接近的 React 心智模型是表单库的可变 store——但同一个模型还支撑表格、选择器、面板和普通标签，而不仅是表单提交。

## 与 Vue 和 Angular 库的差异

Vue 和 Angular 已在框架层面提供响应式，其组件库也建立在响应式之上。HX 把类似的思想带到 React，但采用的是显式、以路径寻址的模型，而不是渲染系统的隐式组成部分。

| 关注点 | Vue / Angular 组件库 | HX |
|---------|-----------------------------------|----|
| 响应式来源 | Vue：\`reactive()\` / \`ref()\`；Angular：RxJS observable、表单控件和 signal | 来自 \`@hxbl/data\` 的代理模型，带基于路径的变更事件 |
| 绑定语法 | Vue：\`v-model\`；Angular：\`[(ngModel)]\` 或 \`formControlName\` | \`$model\` + \`$field\`，配合字符串路径 |
| 更新追踪 | Vue 在渲染期间追踪依赖；Angular 使用变更检测、observable 或 signal | 组件通过 \`ERO.on\` 显式订阅路径；不涉及 React state |
| 校验 | 框架表单模块或第三方校验器 | \`HxWithCheck\` 和表单 context API，与模型分离 |
| 框架耦合 | 绑定到框架运行时（模板编译器、DI、变更检测） | 数据层与框架无关；组件仅限 React |

Vue 开发者会认出基于代理的模型，但 HX 不会在渲染期间自动追踪依赖：组件必须订阅它要展示的路径。来自 Reactive Forms 的 Angular 开发者会认出显式路径以及模型与校验分离的做法，但没有 \`FormGroup\` 对象、observable 管道或依赖注入需要学习。

共同点在于：Vue 和 Angular 把响应式作为框架原语；HX 将其打包为显式的数据层，由 React 组件逐条路径选择是否采用。
`;function i(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`对比`,children:`对比`}),`
`,(0,t.jsx)(n.p,{children:`HX 不是可直接替换的受控组件库。差异最容易从三个层面看出：相对于通用组件库、相对于 React 库，以及相对于其框架本身已内置响应式的 Vue/Angular 库。`}),`
`,(0,t.jsx)(n.h2,{id:`与通用组件库的差异`,children:`与通用组件库的差异`}),`
`,(0,t.jsx)(n.p,{children:`大多数组件库是控件的集合：每个组件接收 props 并发出事件，由应用决定状态存放在哪里以及如何在组件之间传递。HX 对这一问题有自己的立场——它在提供组件的同时附带数据层，并把绑定作为组件 API 的一部分。`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`关注点`}),(0,t.jsx)(n.th,{children:`通用组件库`}),(0,t.jsx)(n.th,{children:`HX`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`状态归属`}),(0,t.jsx)(n.td,{children:`属于应用关注点；组件大多无状态`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` 与组件属于同一包系列`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`数据绑定`}),(0,t.jsx)(n.td,{children:`props 和事件；双向绑定留给应用或表单库`}),(0,t.jsxs)(n.td,{children:[`组件自身的 `,(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`跨组件同步`}),(0,t.jsx)(n.td,{children:`应用向下传递数据，或引入共享 store`}),(0,t.jsx)(n.td,{children:`模型发出路径级变更事件；订阅该路径的每个组件都会更新`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`样式`}),(0,t.jsx)(n.td,{children:`各异：CSS/SCSS、类名、CSS-in-JS`}),(0,t.jsxs)(n.td,{children:[`级联层中的 `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 属性和 CSS 自定义属性`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`额外运行时`}),(0,t.jsx)(n.td,{children:`通常需要样式运行时和／或表单库`}),(0,t.jsx)(n.td,{children:`无 CSS-in-JS 运行时，无表单库`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`观点倾向`}),(0,t.jsx)(n.td,{children:`通常让你自行选择状态管理`}),(0,t.jsx)(n.td,{children:`规定模型和绑定方式`})]})]})]}),`
`,(0,t.jsx)(n.p,{children:`跨组件同步并非叠加在绑定之上的独立特性，而是模型事件系统的自然结果。通过代理写入会发出一个变更事件，携带路径、旧值和新值。订阅该路径（或匹配的通配符路径）的每个组件都会收到事件并更新自身，无论它位于 React 树的哪个位置：`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({user: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{model} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"user.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>   `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// writes through the proxy`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{model} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"user.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>   `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// subscribed with ERO.on`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{model}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Save"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    $disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{{on: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'user.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`handle`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: (`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`_event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`m`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` m.user.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` ''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`default`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`m`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` m.user.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` ''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsx)(n.p,{children:`不涉及共享 context、事件总线或父级重渲染。这正是通用组件库留给应用处理的部分：它定义了值存放在哪里，却没有定义 UI 的其余部分如何得知变化。`}),`
`,(0,t.jsx)(n.p,{children:`结果是库更窄、更有主张。控件、标签、表格和选择器天然保持一致，但应用需要采纳这套模型体系，而不是把 HX 插入任意的状态容器。`}),`
`,(0,t.jsx)(n.h2,{id:`与-react-组件库的差异`,children:`与 React 组件库的差异`}),`
`,(0,t.jsxs)(n.p,{children:[`React 组件库通常遵循受控组件约定：组件接收 `,(0,t.jsx)(n.code,{children:`value`}),` 并调用 `,(0,t.jsx)(n.code,{children:`onChange`}),`，由应用把值存入 React state 或某个 store。HX 用可变代理模型取代了这一约定。`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`关注点`}),(0,t.jsx)(n.th,{children:`典型 React 组件库`}),(0,t.jsx)(n.th,{children:`HX`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`字段值`}),(0,t.jsxs)(n.td,{children:[`每个字段用 `,(0,t.jsx)(n.code,{children:`value`}),` + `,(0,t.jsx)(n.code,{children:`onChange`})]}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`}),`；组件直接读写模型`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`状态归属`}),(0,t.jsx)(n.td,{children:`提升到 React state，通常又复制到表单库和服务器缓存`}),(0,t.jsx)(n.td,{children:`一个响应式对象；所有绑定组件共享它`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`更新`}),(0,t.jsx)(n.td,{children:`状态写入会重渲染所属组件的子树`}),(0,t.jsx)(n.td,{children:`路径级订阅；只有绑定到变化路径的组件会更新`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`关联字段`}),(0,t.jsx)(n.td,{children:`处理器读取并更新其他状态切片`}),(0,t.jsx)(n.td,{children:`任何组件都可以随时读取任意路径`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`表单`}),(0,t.jsx)(n.td,{children:`通常会引入 Formik、React Hook Form 或手写处理器`}),(0,t.jsxs)(n.td,{children:[`内置 `,(0,t.jsx)(n.code,{children:`HxWithCheck`}),` 和表单 context API`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`样式`}),(0,t.jsx)(n.td,{children:`常见 CSS-in-JS 或生成的类名`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`data-hx-*`}),` 属性和 CSS 自定义属性`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`耦合`}),(0,t.jsx)(n.td,{children:`UI 包独立于任何状态库`}),(0,t.jsxs)(n.td,{children:[`组件围绕 `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` 设计`]})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`React 的渲染模型没有改变：模型不是 React state，React 也不会自动追踪它。组件通过 `,(0,t.jsx)(n.code,{children:`ERO.on`}),` 订阅自己使用的路径，并在这些路径变化时更新自身。最接近的 React 心智模型是表单库的可变 store——但同一个模型还支撑表格、选择器、面板和普通标签，而不仅是表单提交。`]}),`
`,(0,t.jsx)(n.h2,{id:`与-vue-和-angular-库的差异`,children:`与 Vue 和 Angular 库的差异`}),`
`,(0,t.jsx)(n.p,{children:`Vue 和 Angular 已在框架层面提供响应式，其组件库也建立在响应式之上。HX 把类似的思想带到 React，但采用的是显式、以路径寻址的模型，而不是渲染系统的隐式组成部分。`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`关注点`}),(0,t.jsx)(n.th,{children:`Vue / Angular 组件库`}),(0,t.jsx)(n.th,{children:`HX`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`响应式来源`}),(0,t.jsxs)(n.td,{children:[`Vue：`,(0,t.jsx)(n.code,{children:`reactive()`}),` / `,(0,t.jsx)(n.code,{children:`ref()`}),`；Angular：RxJS observable、表单控件和 signal`]}),(0,t.jsxs)(n.td,{children:[`来自 `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` 的代理模型，带基于路径的变更事件`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`绑定语法`}),(0,t.jsxs)(n.td,{children:[`Vue：`,(0,t.jsx)(n.code,{children:`v-model`}),`；Angular：`,(0,t.jsx)(n.code,{children:`[(ngModel)]`}),` 或 `,(0,t.jsx)(n.code,{children:`formControlName`})]}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`}),`，配合字符串路径`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`更新追踪`}),(0,t.jsx)(n.td,{children:`Vue 在渲染期间追踪依赖；Angular 使用变更检测、observable 或 signal`}),(0,t.jsxs)(n.td,{children:[`组件通过 `,(0,t.jsx)(n.code,{children:`ERO.on`}),` 显式订阅路径；不涉及 React state`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`校验`}),(0,t.jsx)(n.td,{children:`框架表单模块或第三方校验器`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxWithCheck`}),` 和表单 context API，与模型分离`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`框架耦合`}),(0,t.jsx)(n.td,{children:`绑定到框架运行时（模板编译器、DI、变更检测）`}),(0,t.jsx)(n.td,{children:`数据层与框架无关；组件仅限 React`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`Vue 开发者会认出基于代理的模型，但 HX 不会在渲染期间自动追踪依赖：组件必须订阅它要展示的路径。来自 Reactive Forms 的 Angular 开发者会认出显式路径以及模型与校验分离的做法，但没有 `,(0,t.jsx)(n.code,{children:`FormGroup`}),` 对象、observable 管道或依赖注入需要学习。`]}),`
`,(0,t.jsx)(n.p,{children:`共同点在于：Vue 和 Angular 把响应式作为框架原语；HX 将其打包为显式的数据层，由 React 组件逐条路径选择是否采用。`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};