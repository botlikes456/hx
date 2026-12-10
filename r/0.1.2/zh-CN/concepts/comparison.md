# 对比

HX 不是可直接替换的受控组件库。差异最容易从三个层面看出：相对于通用组件库、相对于 React 库，以及相对于其框架本身已内置响应式的 Vue/Angular 库。

## 与通用组件库的差异

大多数组件库是控件的集合：每个组件接收 props 并发出事件，由应用决定状态存放在哪里以及如何在组件之间传递。HX 对这一问题有自己的立场——它在提供组件的同时附带数据层，并把绑定作为组件 API 的一部分。

| 关注点 | 通用组件库 | HX |
|---------|-------------------------------|----|
| 状态归属 | 属于应用关注点；组件大多无状态 | `@hxbl/data` 与组件属于同一包系列 |
| 数据绑定 | props 和事件；双向绑定留给应用或表单库 | 组件自身的 `$model` + `$field` |
| 跨组件同步 | 应用向下传递数据，或引入共享 store | 模型发出路径级变更事件；订阅该路径的每个组件都会更新 |
| 样式 | 各异：CSS/SCSS、类名、CSS-in-JS | 级联层中的 `data-hx-*` 属性和 CSS 自定义属性 |
| 额外运行时 | 通常需要样式运行时和／或表单库 | 无 CSS-in-JS 运行时，无表单库 |
| 观点倾向 | 通常让你自行选择状态管理 | 规定模型和绑定方式 |

跨组件同步并非叠加在绑定之上的独立特性，而是模型事件系统的自然结果。通过代理写入会发出一个变更事件，携带路径、旧值和新值。订阅该路径（或匹配的通配符路径）的每个组件都会收到事件并更新自身，无论它位于 React 树的哪个位置：

```tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
```

不涉及共享 context、事件总线或父级重渲染。这正是通用组件库留给应用处理的部分：它定义了值存放在哪里，却没有定义 UI 的其余部分如何得知变化。

结果是库更窄、更有主张。控件、标签、表格和选择器天然保持一致，但应用需要采纳这套模型体系，而不是把 HX 插入任意的状态容器。

## 与 React 组件库的差异

React 组件库通常遵循受控组件约定：组件接收 `value` 并调用 `onChange`，由应用把值存入 React state 或某个 store。HX 用可变代理模型取代了这一约定。

| 关注点 | 典型 React 组件库 | HX |
|---------|-----------------------------------|----|
| 字段值 | 每个字段用 `value` + `onChange` | `$model` + `$field`；组件直接读写模型 |
| 状态归属 | 提升到 React state，通常又复制到表单库和服务器缓存 | 一个响应式对象；所有绑定组件共享它 |
| 更新 | 状态写入会重渲染所属组件的子树 | 路径级订阅；只有绑定到变化路径的组件会更新 |
| 关联字段 | 处理器读取并更新其他状态切片 | 任何组件都可以随时读取任意路径 |
| 表单 | 通常会引入 Formik、React Hook Form 或手写处理器 | 内置 `HxWithCheck` 和表单 context API |
| 样式 | 常见 CSS-in-JS 或生成的类名 | `data-hx-*` 属性和 CSS 自定义属性 |
| 耦合 | UI 包独立于任何状态库 | 组件围绕 `@hxbl/data` 设计 |

React 的渲染模型没有改变：模型不是 React state，React 也不会自动追踪它。组件通过 `ERO.on` 订阅自己使用的路径，并在这些路径变化时更新自身。最接近的 React 心智模型是表单库的可变 store——但同一个模型还支撑表格、选择器、面板和普通标签，而不仅是表单提交。

## 与 Vue 和 Angular 库的差异

Vue 和 Angular 已在框架层面提供响应式，其组件库也建立在响应式之上。HX 把类似的思想带到 React，但采用的是显式、以路径寻址的模型，而不是渲染系统的隐式组成部分。

| 关注点 | Vue / Angular 组件库 | HX |
|---------|-----------------------------------|----|
| 响应式来源 | Vue：`reactive()` / `ref()`；Angular：RxJS observable、表单控件和 signal | 来自 `@hxbl/data` 的代理模型，带基于路径的变更事件 |
| 绑定语法 | Vue：`v-model`；Angular：`[(ngModel)]` 或 `formControlName` | `$model` + `$field`，配合字符串路径 |
| 更新追踪 | Vue 在渲染期间追踪依赖；Angular 使用变更检测、observable 或 signal | 组件通过 `ERO.on` 显式订阅路径；不涉及 React state |
| 校验 | 框架表单模块或第三方校验器 | `HxWithCheck` 和表单 context API，与模型分离 |
| 框架耦合 | 绑定到框架运行时（模板编译器、DI、变更检测） | 数据层与框架无关；组件仅限 React |

Vue 开发者会认出基于代理的模型，但 HX 不会在渲染期间自动追踪依赖：组件必须订阅它要展示的路径。来自 Reactive Forms 的 Angular 开发者会认出显式路径以及模型与校验分离的做法，但没有 `FormGroup` 对象、observable 管道或依赖注入需要学习。

共同点在于：Vue 和 Angular 把响应式作为框架原语；HX 将其打包为显式的数据层，由 React 组件逐条路径选择是否采用。
