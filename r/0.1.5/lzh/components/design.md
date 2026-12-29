# 组件之制

此页言 `@hxbl/components` 如何**以代码而构**——每一组件背后相袭之式——及其所获之利。非言视觉之设计也（文饰令牌见 [通义](/components/common)，[数据属性](/components/data-attributes) 之参亦在其中）。既览下列九义，则约三十五之组件，浑然一系，而非一堆之器。

---

## 一、可合之 props 类型——一 API，遍于诸处

组件未尝重定义同一之概念。少数共享之接口，合于 `src/types/` 中：

- `HxStdProps` 者，`$visible` 加变更之 props 也；`HxEditProps` 增 `$disabled`；`HxEditSingleFieldProps` 增 `$model`/`$field`。
- 组件之唯*或*携模型者，用 `HxComponentMightHaveDataProps`（可略之 `$model`）或 `HxComponentMightHaveDataSingleFieldProps`（可略之 `$model` 与 `$field`），而不直陈其 props；布局之容器（匣/弹性/网格/面板/标签页）、标签、按钮、分隔、动作，及提示/轻提示之透传 props，皆合此诸型。
- `HxCommonProps<ExDAT, T>` 总宽高、内距/外边距、边框、弹性单元格与网格单元格之 props，**又**加有型之 `data-hx-*` 透传索引签名。每组件于 `Excluded…DataAttrNames` 之并中，陈其所主之 `data-hx-*` 属性，而以之传为 `ExDAT`，故其自书之属性，不列于其公开之 props。
- 尺寸之定，用严整之令牌并（`HxColor`、`HxSize`、`HxPadding`、`HxBorderRadius`，……），与设计令牌一一相映。原生 CSS 之长，则经 `style`，而不经此诸 props。

**其利——一学而遍用。** `color`、`variant`、`paddingX`、`border`、`$visible`、`$disabled`，于每组件皆同其义。众不复重读 props 之表，而始能预知 API。覆盖与增益，皆归于有型之 `data-hx-*` 索引签名，故组件常开于扩展，而不广其自有之 prop 面。

## 二、以数据属性为文饰——不用 CSS-in-JS

组件渲染素朴之 DOM，而书 `data-hx-*` 属性为其文饰/状态之面：

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- 组件之**类型之标**（`data-hx-button`、`data-hx-label`，……）常在根元素之上——乃稳定之选择器，CSS 诸规皆系于此。
- 状态（悬停、活动、焦点、禁用、勾选，……）亦为属性，故 **CSS 自应其态**——不必以 JavaScript 弄其类，亦不必较其行内之样式。
- props 至属性之映射，总于逐组件之 `HxDataPropToAttrValueComputer`（见 [工具](/components/utilities)）；`DOMUtils.exposePropsToDOM()` 行此计算机，**裁其所耗之 props**（`trimOffKeys`），使其不泄于 DOM，然后铺其余。属性之值，可为 `($model, context)` 之函数，且皆归一（`true` → `''`，`false`/`null` → 属性不存）。

**其利——文饰而无 JS。** 包中无 CSS-in-JS 之运行时，每状态之变不必较 style 标签，应用之码亦不必猜其特异：用者直指 `[data-hx-button][data-hx-color="danger"]`。状态既居属性，则同一 CSS 之规，兼覆鼠标与键盘之焦点。

## 三、槽变量加层叠之层——改而不争

hx 之树中，每元素之文饰皆本于**槽之自定义属性**（`--hx-*-this` / `--hx-*-this-default`）：

- `src/styles/common/` 中共有之规取诸槽；`src/styles/components/<name>/` 中逐组件之模供槽之默认。
- 欲改组件之一端，惟设**一槽**（`--hx-button-font-family`、`--hx-bg-color-this-default`，……），不必重饰其内。

hx 之样式表，皆引入 `hx` 层叠之层（`@layer hx`）。故未入层之应用 CSS，**常胜 hx 之规，不问特异**——不必 `!important`，亦不必 `:where()` 之巧（见 [通义](/components/common#cascade-layer)）。

**其利——用者常胜。** 未入层之一行，可易一组件之貌。亦使库不与宿主相争：其标记、其主题，终决于君。

## 四、设计令牌为唯一之度

凡间距、尺寸、色与字体，皆出 `src/styles/variables/` 中逐类之令牌模（见 [通义](/components/common#styling-convention)）。props 之并既直映令牌，则 `paddingX="md"` 与 `--hx-padding-x-…` 同其语。

**其利——律有常而主题可易。** 改其貌者，易令牌而已，非逐组件而征也；组件亦终不流于权宜之像素值。

## 五、响应之系——`$model` / `$field`

能为表单之组件，其读与写皆系于 `ERO` 响应之系，而 `$model` **自传于诸子**（`DOMUtils.interposeToChildren()`），故于顶层之容器一设足矣。`$visible` / `$disabled` / `$readonly` 受布尔、于挂载/父重渲染时求值之函数，或 `{on, handle}` 之监视，所观之路径变则复行；所转之事件处理器，受 `(event, model, context)`。

若容器之 `$field` 解为 `null`/`undefined`，则 `resolveChildModel` 于渲染之际书 `{}` 入其槽，使诸子得可写之模型。其书也静（`mute-all`），以其在渲染时故。

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

首渲染时，`form.profile` 化为 `{}`；输入则书 `form.profile.name`。其物化也，不发变更之事。清其槽（`ERO.setValue(form, 'profile', null)`），则于下次渲染复物化之。

唯对象乃得物化——数值之键，运行时为字符串，故 `[]` 不可推。`resolveChildModel` 是以唯取对象：今之 Hx 组件，所传者唯对象之 `$model`，而叶组件如 `HxMCheckbox` 者，直系数组之**值**。容器与第三方之组件，不可用之于数组之槽；用之则生 `{}`。`HxObject` 于类型之层，亦拒数组为 `$model`。

**其利——不穿 props，不设派生之状。** 大表单一陈其 `$model`；诸子字段各为其 `$field`。显隐/禁用之依于数据者，以 `{on, handle}` 之监视达之，非以权宜之 `useEffect` 同步其状。

## 六、全局配置于渲染时读取

每组件之族皆出 `configHx*()` 之函数。默认居于模块之层，而**于渲染时读取**（非拘于闭包），故配置全局而即效；显陈之 prop 常胜。

**其利——库有其默认，应用可覆盖，迁移无苦。** 同一组件之默认，可遗于每用者；而用者仍可调其一实例，不触其配置。

## 七、限于 provider 之事件之驿

弹窗、选择、日期时间之选、动作与上传，于其内部之树相通信，皆由限于 provider 之 `EventEmitter` 实例（`EvtHx*` 之频道名），而不升其状于共享之根，亦不强以 prop 回调穿于每层。

**其利——内解耦，渲染有择。** 既开之弹窗，可推焦点/悬停/选择之事于其子，而不重渲染全页之树；父静然，以无全局之变也。

## 八、可安嵌之重置

库唯重置其所主者：`box-sizing` 与 `position: relative` 唯施于 `[data-hx-root]` / `[data-hx-portal-root]` 之子树，而 `html`/`body` 之重置，由 `data-hx-reset-styles` 择而启之（见 [通义](/components/common#global-reset)）。

**其利——可直入而不毁宿主之页。** 以 hx 组件嵌于既有之应用，不坏宿主之盒模型；层叠之层亦使 hx 之样式不越应用自有者。

## 九、键盘与指针共一状态

可聚焦之弹窗，以单一之高亮驱其网格：真焦居于容器，单元格乃视觉之记，而鼠标之悬停亦入于此同一之高亮（随悬）。见 [日期时间之选](/components/date-time-picker#keyboard-navigation)。

**其利——近乎无偿而得无障碍之齐。** 键盘之途与鼠标之途，不能相离，以其同一状态也。

---

## 取舍

- **CSS 乃 API 之一分。** 主题与覆盖，须以 CSS 对属性之选择器而书；无便于 JS 之 `sx` prop 可退。
- **属性在 DOM。** `data-hx-*` 之面，显于开发者之器，且每元素增数字节——此乃以纯 CSS 守文饰之费。
- **守约以限选择器。** 其所以能行，唯因组件共约：书其类型之标于根，且登记其所主之属性于排除之列；一组件若破此约，则暗泄文饰之僻。

合而观之，此诸性皆随库之生而积者：**以构而致一，以令牌而成主题，以素 CSS 而覆盖，以一模型而系属，其内唯变者重渲染。**
