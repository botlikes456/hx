# 较论

HX 非受控组件库之即插即替。其别最易见于三层：较于通组件库，较于专指 React 之库，较于其框架已具响应式之 Vue/Angular 库。

## 与通组件库之别

多数组件库，乃小器之集：每组件受 props 而发事件，状态居于何处、如何在组件间流转，皆由应用自定。HX 于此有定见——其与组件并出数据层，且以系属为组件 API 之一部。

| 所关 | 通组件库 | HX |
|---------|-------------------------------|----|
| 状态之属 | 应用所关；组件多无状态 | `@hxbl/data` 与组件同属一包族 |
| 数据之系 | props 与事件；双向系属委于应用或表单库 | 组件自身之 `$model` + `$field` |
| 跨组件之同步 | 应用下传数据，或引入共享 store | 模型发路径级变更事件；凡订阅该路径之组件皆自更新 |
| 样式 | 不一：CSS/SCSS、类名、CSS-in-JS | 级联层中之 `data-hx-*` 属性与 CSS 自定义属性 |
| 额外运行时 | 常有样式运行时及/或表单库 | 无 CSS-in-JS 运行时，无表单库 |
| 定见 | 常任择状态管理 | 规定模型与系属之式 |

跨组件之同步，非系属于其上另加之一功能；乃自模型之事件系统而出。经代理之写，发一变更事件，携路径、旧值、新值。凡订阅该路径——或相合通配路径——之组件，皆受其事件而自更新，无论在 React 树中之何处：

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

不涉共享 context、事件总线或父重渲。此正通组件库委于应用之一节：彼定值之所存，而不定余 UI 何以闻其变。

其果为一较狭、较有定见之库。控件、标签、表、选择器自然相齐，然应用须纳此模型之制，而非以 HX 接入任意状态容器。

## 与 React 组件库之别

React 组件库多循受控组件之常：组件受 `value`，呼 `onChange`，应用储其值于 React state 或 store。HX 以此可变更之代理模型易其约。

| 所关 | 典型 React 组件库 | HX |
|---------|-----------------------------------|----|
| 字段之值 | 每字段 `value` + `onChange` | `$model` + `$field`；组件读写模型 |
| 状态之属 | 提入 React state，常又复制于表单库与服务器缓存 | 一响应式对象；凡所系组件共之 |
| 更新 | 一状态之写，重渲所属组件之子树 | 路径级订阅；惟系于所变路径之组件更新 |
| 相关字段 | 处理器读取并更新他处状态 | 任何组件可于任何时读任何路径 |
| 表单 | 常加 Formik、React Hook Form 或手书处理器 | 内建 `HxWithCheck` 与表单上下文之 API |
| 样式 | 常用 CSS-in-JS 或生成类名 | `data-hx-*` 属性与 CSS 自定义属性 |
| 耦合 | UI 包独立于任何状态库 | 组件围绕 `@hxbl/data` 而设 |

React 之渲染模型不改：模型非 React state，React 不自动跟踪之。组件以 `ERO.on` 订阅所用之路径，于其变时自更新。最相近之 React 心智模型，乃表单库之可变 store——然此同一模型亦为表、选择器、面板与寻常标签之基，非独为表单提交也。

## 与 Vue 及 Angular 库之别

Vue 与 Angular 已于框架之层供响应式，其组件库即建于其上。HX 以相类之念引入 React，然为显式、以路径指址之模型，而非渲染系统之隐部。

| 所关 | Vue / Angular 组件库 | HX |
|---------|-----------------------------------|----|
| 响应式之源 | Vue：`reactive()` / `ref()`；Angular：RxJS 可观察、表单控件、signals | 出 `@hxbl/data` 之代理模型，具路径级变更事件 |
| 系属之语法 | Vue：`v-model`；Angular：`[(ngModel)]` 或 `formControlName` | `$model` + `$field`，以字符串路径 |
| 更新之跟踪 | Vue 于渲染时跟踪依赖；Angular 用变更检测、可观察或 signals | 组件以 `ERO.on` 显式订阅路径；不涉 React state |
| 校验 | 框架表单模块或第三方校验器 | `HxWithCheck` 与表单上下文 API，别于模型 |
| 框架之耦 | 系于框架运行时（模板编译器、DI、变更检测） | 数据层不系于框架；组件独为 React |

Vue 开发者必识此基于代理之模型，然 HX 不于渲染时自动跟踪依赖：组件须订阅其所显示之路径。出自 Reactive Forms 之 Angular 开发者，必识此显式路径与模型校验之分离，然无须习 `FormGroup` 对象、可观察管线或依赖注入。

其通绪：Vue 与 Angular 以响应式为框架之基元；HX 则裹为显式数据层，React 组件逐一径而纳之。
