# 组件设计

本页讲述 `@hxbl/components` 是**如何作为代码来工程化**的——每个组件背后反复出现的模式——以及这些模式带来的优势。它不涉及视觉设计（样式 token 参见 [通用概念](/components/common)，另见 [Data 属性](/components/data-attributes) 参考）。当你看到下面这九个理念后，约 35 个组件会像一套系统，而不是一堆零散的部件。

---

## 1. 可组合的 Prop 类型——一套 API，处处适用

组件从不重复定义同一个概念。一小组共享接口组合在 `src/types/` 中：

- `HxStdProps` = `$visible` + 变更 props；`HxEditProps` 增加 `$disabled`；`HxEditSingleFieldProps` 增加 `$model`/`$field`。
- 仅*可能*携带模型的组件使用 `HxComponentMightHaveDataProps`（可选 `$model`）或 `HxComponentMightHaveDataSingleFieldProps`（可选 `$model` + `$field`），而非内联声明这些 props；布局容器（box/flex/grid/panel/tabs）、label、button、separator、actions 以及 tooltip/toast 透传 props 都组合了这些接口。
- `HxCommonProps<ExDAT, T>` 打包了宽度/高度、内边距/外边距、边框、flex 单元格与 grid 单元格 props，**外加**一个带类型的 `data-hx-*` 透传索引签名。每个组件通过 `Excluded…DataAttrNames` 联合类型声明它拥有哪些 `data-hx-*` 属性，并将其作为 `ExDAT` 传入，因此它自身写入的属性不会出现在其公共 props 中。
- 尺寸使用严格的 token 联合类型（`HxColor`、`HxSize`、`HxPadding`、`HxBorderRadius` 等），它们与设计 token 一一对应。原始 CSS 长度通过 `style` 传入，而不是通过这些 props。

**优势——学一次，处处适用。** `color`、`variant`、`paddingX`、`border`、`$visible`、`$disabled` 在每个组件上含义相同。团队不再反复查阅 prop 表格，而是开始预测 API。覆盖与新增内容落在带类型的 `data-hx-*` 索引签名中，因此组件保持可扩展，而无需扩大自身的 prop 面。

## 2. 通过 Data 属性实现样式——无需 CSS-in-JS

组件渲染普通 DOM，并写入 `data-hx-*` 属性作为其样式/状态面：

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- 组件的**类型标记**（`data-hx-button`、`data-hx-label` 等）始终位于根元素上——这是 CSS 每条规则所依赖的稳定选择器。
- 状态（hover、active、focus、disabled、checked 等）同样是指属性，因此 **CSS 可以原生地响应状态**——无需 JavaScript 类名切换或内联样式 diff。
- 从 props 到属性的映射集中在一个逐组件的 `HxDataPropToAttrValueComputer` 中（参见 [工具函数](/components/utilities)）；`DOMUtils.exposePropsToDOM()` 运行该计算机，**裁掉它已消费的 props**（`trimOffKeys`），使它们不会泄漏到 DOM 上，然后展开其余部分。属性值可以是关于 `($model, context)` 的函数，并会被规范化（`true` → `''`，`false`/`null` → 属性不存在）。

**优势——无需 JS 的样式化。** bundle 中没有 CSS-in-JS 运行时，没有每次状态变化时的 style 标签 diff，应用代码中也无需猜测特异性：使用方直接针对 `[data-hx-button][data-hx-color="danger"]`。由于状态存在于属性中，同一条 CSS 规则同时覆盖鼠标与键盘焦点。

## 3. 插槽变量 + 级联层——无需争抢即可覆盖

hx 树中的每个元素都从**插槽自定义属性**（`--hx-*-this` / `--hx-*-this-default`）派生其样式：

- `src/styles/common/` 中的共享规则消费插槽；`src/styles/components/<name>/` 中的逐组件模块提供插槽默认值。
- 要覆盖组件的某个方面，只需设置**一个插槽**（`--hx-button-font-family`、`--hx-bg-color-this-default` 等），而无需重新样式化其内部。

所有 hx 样式表都被导入 `hx` 级联层（`@layer hx`）。因此，未分层的应用 CSS **总是胜过 hx 规则，无论特异性如何**——无需 `!important`，无需 `:where()` 技巧（参见 [通用概念](/components/common#cascade-layer)）。

**优势——使用方默认获胜。** 一条未分层规则就能翻转整个组件的外观。它还让该库不与宿主争抢：你的标记、你的主题、你说了算。

## 4. 设计 Token 作为唯一标尺

所有间距、尺寸、颜色与排版都来自 `src/styles/variables/` 中的逐类别 token 模块（参见 [通用概念](/components/common#styling-convention)）。由于 prop 联合类型直接映射到 token，`paddingX="md"` 与 `--hx-padding-x-…` 是同一种语言。

**优势——一致的节奏，且可一键换主题。** 换肤是替换 token，而不是逐个组件地改造，组件也永远不会漂移成随意的像素值。

## 5. 响应式绑定——`$model` / `$field`

支持表单的组件通过 `ERO` 响应式系统绑定读写，并且 `$model` **会自动向子级传播**（`DOMUtils.interposeToChildren()`），因此你只需在顶层容器上设置一次。`$visible` / `$disabled` / `$readonly` 接受布尔值、在挂载 / 父级重新渲染时求值的函数，或一个在被监听路径变化时重新运行的 `{on, handle}` 监听器；转发的事件处理器接收 `(event, model, context)`。

如果容器的 `$field` 解析为 `null`/`undefined`，`resolveChildModel` 会在渲染期间将 `{}` 写入该插槽，以便子级收到一个可写的模型。该写入是静默的（`mute-all`），因为它发生在渲染期间。

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

首次渲染会将 `form.profile` 变为 `{}`；输入会写入 `form.profile.name`。该物化过程不会发出变更事件。清空插槽（`ERO.setValue(form, 'profile', null)`）会在下一次渲染时重新物化它。

只有对象会被物化——数值键在运行时是字符串，因此无法推断 `[]`。因此 `resolveChildModel` 仅支持对象：当前 Hx 组件只传播对象类型的 `$model`，而像 `HxMCheckbox` 这样的叶子组件直接绑定数组**值**。容器与第三方组件不得将其用于数组插槽；那会创建 `{}`。`HxObject` 在类型层面同样拒绝数组作为 `$model`。

**优势——无需 prop 逐层传递，无需派生状态管道。** 大型表单只需声明一次 `$model`；子字段各自处理自己的 `$field`。依赖数据的可见性/禁用状态以 `{on, handle}` 监听器表达，而不是临时的 `useEffect` 状态同步。

## 6. 渲染时读取的全局配置

每个组件组都暴露一个 `configHx*()` 函数。默认值位于模块级，并**在渲染时读取**（不会捕获在闭包中），因此配置会全局立即生效；显式 prop 始终优先。

**优势——库级默认值，应用级覆盖，零迁移痛苦。** 你可以向每位使用方提供相同的组件默认值，而使用方仍可在不触碰配置的情况下调整单个实例。

## 7. 由 Provider 限定作用域的事件总线

弹出层、选择器、日期时间选择器、actions 与上传通过限定在某个 provider 作用域内的 `EventEmitter` 实例（`EvtHx*` 通道名）在其内部树中通信，而不是将状态提升到共享根，或迫使 prop 回调穿过每一层。

**优势——内部解耦，选择性重新渲染。** 打开的弹出层可以向其子级推送焦点/悬停/选择事件，而无需重新渲染整个页面树；父级保持安静，因为没有全局状态发生变化。

## 8. 可安全嵌入的重置

该库只重置它自己拥有的内容：`box-sizing` 与 `position: relative` 仅在 `[data-hx-root]` / `[data-hx-portal-root]` 子树内生效，`html`/`body` 的重置需通过 `data-hx-reset-styles` 主动开启（参见 [通用概念](/components/common#global-reset)）。

**优势——即插即用，不破坏宿主页面。** 将 hx 组件嵌入现有应用不会覆盖宿主的盒模型，级联层也会阻止 hx 样式压过应用自身的样式。

## 9. 键盘与指针共享同一状态

可聚焦的弹出层用一个高亮驱动网格：真实焦点位于容器上，单元格是视觉标记，鼠标悬停输入到同一个高亮（hover-follow）。参见 [DateTimePicker](/components/date-time-picker#keyboard-navigation)。

**优势——几乎免费获得无障碍一致性。** 键盘路径与鼠标路径不会分叉，因为它们就是同一个状态。

---

## 权衡

- **CSS 是 API 的一部分。** 主题化与覆盖需要针对属性选择器编写 CSS；没有可回退的 JS 友好 `sx` prop。
- **DOM 中的属性。** `data-hx-*` 面在 devtools 中可见，并为每个元素增加几个字节——这是将样式保持在纯 CSS 中的代价。
- **保持选择器作用域的纪律。** 它之所以有效，是因为组件约定在根上写入其类型标记，并在排除列表中注册其拥有的属性；违反该约定的组件会悄悄泄漏样式怪癖。

综合来看，这些属性会随着库的生命周期不断累积价值：**通过构造获得一致性，通过 token 实现主题化，通过普通 CSS 实现覆盖，通过单一模型实现绑定，以及只重新渲染变化部分的内部实现。**
