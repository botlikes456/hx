import{t as e}from"./index-BhXv3sSq.js";var t=e(),n=void 0,r=`# 较论

HX 非受控组件库之即插即替。其别最易见于三层：较于通组件库，较于专指 React 之库，较于其框架已具响应式之 Vue/Angular 库。

## 与通组件库之别

多数组件库，乃小器之集：每组件受 props 而发事件，状态居于何处、如何在组件间流转，皆由应用自定。HX 于此有定见——其与组件并出数据层，且以系属为组件 API 之一部。

| 所关 | 通组件库 | HX |
|---------|-------------------------------|----|
| 状态之属 | 应用所关；组件多无状态 | \`@hxbl/data\` 与组件同属一包族 |
| 数据之系 | props 与事件；双向系属委于应用或表单库 | 组件自身之 \`$model\` + \`$field\` |
| 跨组件之同步 | 应用下传数据，或引入共享 store | 模型发路径级变更事件；凡订阅该路径之组件皆自更新 |
| 样式 | 不一：CSS/SCSS、类名、CSS-in-JS | 级联层中之 \`data-hx-*\` 属性与 CSS 自定义属性 |
| 额外运行时 | 常有样式运行时及/或表单库 | 无 CSS-in-JS 运行时，无表单库 |
| 定见 | 常任择状态管理 | 规定模型与系属之式 |

跨组件之同步，非系属于其上另加之一功能；乃自模型之事件系统而出。经代理之写，发一变更事件，携路径、旧值、新值。凡订阅该路径——或相合通配路径——之组件，皆受其事件而自更新，无论在 React 树中之何处：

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

不涉共享 context、事件总线或父重渲。此正通组件库委于应用之一节：彼定值之所存，而不定余 UI 何以闻其变。

其果为一较狭、较有定见之库。控件、标签、表、选择器自然相齐，然应用须纳此模型之制，而非以 HX 接入任意状态容器。

## 与 React 组件库之别

React 组件库多循受控组件之常：组件受 \`value\`，呼 \`onChange\`，应用储其值于 React state 或 store。HX 以此可变更之代理模型易其约。

| 所关 | 典型 React 组件库 | HX |
|---------|-----------------------------------|----|
| 字段之值 | 每字段 \`value\` + \`onChange\` | \`$model\` + \`$field\`；组件读写模型 |
| 状态之属 | 提入 React state，常又复制于表单库与服务器缓存 | 一响应式对象；凡所系组件共之 |
| 更新 | 一状态之写，重渲所属组件之子树 | 路径级订阅；惟系于所变路径之组件更新 |
| 相关字段 | 处理器读取并更新他处状态 | 任何组件可于任何时读任何路径 |
| 表单 | 常加 Formik、React Hook Form 或手书处理器 | 内建 \`HxWithCheck\` 与表单上下文之 API |
| 样式 | 常用 CSS-in-JS 或生成类名 | \`data-hx-*\` 属性与 CSS 自定义属性 |
| 耦合 | UI 包独立于任何状态库 | 组件围绕 \`@hxbl/data\` 而设 |

React 之渲染模型不改：模型非 React state，React 不自动跟踪之。组件以 \`ERO.on\` 订阅所用之路径，于其变时自更新。最相近之 React 心智模型，乃表单库之可变 store——然此同一模型亦为表、选择器、面板与寻常标签之基，非独为表单提交也。

## 与 Vue 及 Angular 库之别

Vue 与 Angular 已于框架之层供响应式，其组件库即建于其上。HX 以相类之念引入 React，然为显式、以路径指址之模型，而非渲染系统之隐部。

| 所关 | Vue / Angular 组件库 | HX |
|---------|-----------------------------------|----|
| 响应式之源 | Vue：\`reactive()\` / \`ref()\`；Angular：RxJS 可观察、表单控件、signals | 出 \`@hxbl/data\` 之代理模型，具路径级变更事件 |
| 系属之语法 | Vue：\`v-model\`；Angular：\`[(ngModel)]\` 或 \`formControlName\` | \`$model\` + \`$field\`，以字符串路径 |
| 更新之跟踪 | Vue 于渲染时跟踪依赖；Angular 用变更检测、可观察或 signals | 组件以 \`ERO.on\` 显式订阅路径；不涉 React state |
| 校验 | 框架表单模块或第三方校验器 | \`HxWithCheck\` 与表单上下文 API，别于模型 |
| 框架之耦 | 系于框架运行时（模板编译器、DI、变更检测） | 数据层不系于框架；组件独为 React |

Vue 开发者必识此基于代理之模型，然 HX 不于渲染时自动跟踪依赖：组件须订阅其所显示之路径。出自 Reactive Forms 之 Angular 开发者，必识此显式路径与模型校验之分离，然无须习 \`FormGroup\` 对象、可观察管线或依赖注入。

其通绪：Vue 与 Angular 以响应式为框架之基元；HX 则裹为显式数据层，React 组件逐一径而纳之。
`;function i(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`较论`,children:`较论`}),`
`,(0,t.jsx)(n.p,{children:`HX 非受控组件库之即插即替。其别最易见于三层：较于通组件库，较于专指 React 之库，较于其框架已具响应式之 Vue/Angular 库。`}),`
`,(0,t.jsx)(n.h2,{id:`与通组件库之别`,children:`与通组件库之别`}),`
`,(0,t.jsx)(n.p,{children:`多数组件库，乃小器之集：每组件受 props 而发事件，状态居于何处、如何在组件间流转，皆由应用自定。HX 于此有定见——其与组件并出数据层，且以系属为组件 API 之一部。`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`所关`}),(0,t.jsx)(n.th,{children:`通组件库`}),(0,t.jsx)(n.th,{children:`HX`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`状态之属`}),(0,t.jsx)(n.td,{children:`应用所关；组件多无状态`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` 与组件同属一包族`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`数据之系`}),(0,t.jsx)(n.td,{children:`props 与事件；双向系属委于应用或表单库`}),(0,t.jsxs)(n.td,{children:[`组件自身之 `,(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`跨组件之同步`}),(0,t.jsx)(n.td,{children:`应用下传数据，或引入共享 store`}),(0,t.jsx)(n.td,{children:`模型发路径级变更事件；凡订阅该路径之组件皆自更新`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`样式`}),(0,t.jsx)(n.td,{children:`不一：CSS/SCSS、类名、CSS-in-JS`}),(0,t.jsxs)(n.td,{children:[`级联层中之 `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 属性与 CSS 自定义属性`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`额外运行时`}),(0,t.jsx)(n.td,{children:`常有样式运行时及/或表单库`}),(0,t.jsx)(n.td,{children:`无 CSS-in-JS 运行时，无表单库`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`定见`}),(0,t.jsx)(n.td,{children:`常任择状态管理`}),(0,t.jsx)(n.td,{children:`规定模型与系属之式`})]})]})]}),`
`,(0,t.jsx)(n.p,{children:`跨组件之同步，非系属于其上另加之一功能；乃自模型之事件系统而出。经代理之写，发一变更事件，携路径、旧值、新值。凡订阅该路径——或相合通配路径——之组件，皆受其事件而自更新，无论在 React 树中之何处：`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({user: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{model} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"user.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>   `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// writes through the proxy`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{model} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"user.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>   `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// subscribed with ERO.on`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{model}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Save"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    $disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{{on: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'user.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`handle`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: (`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`_event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`m`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` m.user.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` ''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`default`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`m`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` m.user.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` ''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsx)(n.p,{children:`不涉共享 context、事件总线或父重渲。此正通组件库委于应用之一节：彼定值之所存，而不定余 UI 何以闻其变。`}),`
`,(0,t.jsx)(n.p,{children:`其果为一较狭、较有定见之库。控件、标签、表、选择器自然相齐，然应用须纳此模型之制，而非以 HX 接入任意状态容器。`}),`
`,(0,t.jsx)(n.h2,{id:`与-react-组件库之别`,children:`与 React 组件库之别`}),`
`,(0,t.jsxs)(n.p,{children:[`React 组件库多循受控组件之常：组件受 `,(0,t.jsx)(n.code,{children:`value`}),`，呼 `,(0,t.jsx)(n.code,{children:`onChange`}),`，应用储其值于 React state 或 store。HX 以此可变更之代理模型易其约。`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`所关`}),(0,t.jsx)(n.th,{children:`典型 React 组件库`}),(0,t.jsx)(n.th,{children:`HX`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`字段之值`}),(0,t.jsxs)(n.td,{children:[`每字段 `,(0,t.jsx)(n.code,{children:`value`}),` + `,(0,t.jsx)(n.code,{children:`onChange`})]}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`}),`；组件读写模型`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`状态之属`}),(0,t.jsx)(n.td,{children:`提入 React state，常又复制于表单库与服务器缓存`}),(0,t.jsx)(n.td,{children:`一响应式对象；凡所系组件共之`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`更新`}),(0,t.jsx)(n.td,{children:`一状态之写，重渲所属组件之子树`}),(0,t.jsx)(n.td,{children:`路径级订阅；惟系于所变路径之组件更新`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`相关字段`}),(0,t.jsx)(n.td,{children:`处理器读取并更新他处状态`}),(0,t.jsx)(n.td,{children:`任何组件可于任何时读任何路径`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`表单`}),(0,t.jsx)(n.td,{children:`常加 Formik、React Hook Form 或手书处理器`}),(0,t.jsxs)(n.td,{children:[`内建 `,(0,t.jsx)(n.code,{children:`HxWithCheck`}),` 与表单上下文之 API`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`样式`}),(0,t.jsx)(n.td,{children:`常用 CSS-in-JS 或生成类名`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`data-hx-*`}),` 属性与 CSS 自定义属性`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`耦合`}),(0,t.jsx)(n.td,{children:`UI 包独立于任何状态库`}),(0,t.jsxs)(n.td,{children:[`组件围绕 `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` 而设`]})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`React 之渲染模型不改：模型非 React state，React 不自动跟踪之。组件以 `,(0,t.jsx)(n.code,{children:`ERO.on`}),` 订阅所用之路径，于其变时自更新。最相近之 React 心智模型，乃表单库之可变 store——然此同一模型亦为表、选择器、面板与寻常标签之基，非独为表单提交也。`]}),`
`,(0,t.jsx)(n.h2,{id:`与-vue-及-angular-库之别`,children:`与 Vue 及 Angular 库之别`}),`
`,(0,t.jsx)(n.p,{children:`Vue 与 Angular 已于框架之层供响应式，其组件库即建于其上。HX 以相类之念引入 React，然为显式、以路径指址之模型，而非渲染系统之隐部。`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`所关`}),(0,t.jsx)(n.th,{children:`Vue / Angular 组件库`}),(0,t.jsx)(n.th,{children:`HX`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`响应式之源`}),(0,t.jsxs)(n.td,{children:[`Vue：`,(0,t.jsx)(n.code,{children:`reactive()`}),` / `,(0,t.jsx)(n.code,{children:`ref()`}),`；Angular：RxJS 可观察、表单控件、signals`]}),(0,t.jsxs)(n.td,{children:[`出 `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` 之代理模型，具路径级变更事件`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`系属之语法`}),(0,t.jsxs)(n.td,{children:[`Vue：`,(0,t.jsx)(n.code,{children:`v-model`}),`；Angular：`,(0,t.jsx)(n.code,{children:`[(ngModel)]`}),` 或 `,(0,t.jsx)(n.code,{children:`formControlName`})]}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`}),`，以字符串路径`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`更新之跟踪`}),(0,t.jsx)(n.td,{children:`Vue 于渲染时跟踪依赖；Angular 用变更检测、可观察或 signals`}),(0,t.jsxs)(n.td,{children:[`组件以 `,(0,t.jsx)(n.code,{children:`ERO.on`}),` 显式订阅路径；不涉 React state`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`校验`}),(0,t.jsx)(n.td,{children:`框架表单模块或第三方校验器`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxWithCheck`}),` 与表单上下文 API，别于模型`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`框架之耦`}),(0,t.jsx)(n.td,{children:`系于框架运行时（模板编译器、DI、变更检测）`}),(0,t.jsx)(n.td,{children:`数据层不系于框架；组件独为 React`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`Vue 开发者必识此基于代理之模型，然 HX 不于渲染时自动跟踪依赖：组件须订阅其所显示之路径。出自 Reactive Forms 之 Angular 开发者，必识此显式路径与模型校验之分离，然无须习 `,(0,t.jsx)(n.code,{children:`FormGroup`}),` 对象、可观察管线或依赖注入。`]}),`
`,(0,t.jsx)(n.p,{children:`其通绪：Vue 与 Angular 以响应式为框架之基元；HX 则裹为显式数据层，React 组件逐一径而纳之。`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};