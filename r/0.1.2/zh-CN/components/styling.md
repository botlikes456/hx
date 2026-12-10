# 样式系统

hx 样式是普通 CSS 自定义属性，组织为 token、逐元素插槽和由 data 属性驱动的状态。没有 CSS-in-JS，没有运行时样式生成，也没有类名 API：组件的公共样式面是其 **data 属性**加上**它们所读取的自定义属性**。

本页解释这套机制。颜色值与主题文件参见 [主题](/components/theming)。

---

## 级联与作用域

库中的每个样式表都导入在一个级联层内：

```css
@layer hx;
```

在该层内，`src/styles/` 分为四个部分：

| 部分 | 作用 |
|------|------|
| `variables/` | 在 `div[data-hx-root], div[data-hx-portal-root]` 上声明的设计 token |
| `common/` | 由每个组件共享的逐元素插槽规则（颜色、背景、边框、内边距、外边距、间距、宽度、高度、过渡、可见性） |
| `components/<name>/` | 逐组件模块（`base`、`hover`、`active`、`focus`、`disabled`、`readonly` 等） |
| `reset/` | 针对两个根的作用域重置，以及由 `data-hx-reset-styles` 启用的可选页面重置 |

由于该库位于 `@layer hx` 中，任何**未分层**的应用规则都会胜过任何 hx 规则，无需特异性技巧或 `!important`。如果你的应用也使用级联层，请将它们声明在 `hx` 之后以获得相同结果。

`div[data-hx-root]` 与 `div[data-hx-portal-root]` 之外的任何内容都不会被该库样式化，并且 portal 与根一起接受主题化。

---

## Token

所有设计决策都是 token。它们是在两个根上声明的普通自定义属性，因此会在各处继承，并可从任意祖先读取或覆盖。

| 分组 | 示例 |
|-------|----------|
| 主题色 ×6（`primary` `success` `danger` `warn` `info` `waive`） | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| 表面 | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| 文本 | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| 边框与圆角 | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| 间距 | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| 尺寸 | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| 排版 | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| 动效 | `--hx-transition-*`, `--hx-animation-*` |
| 浮层 | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

派生 token 会自动跟随其输入：`--hx-border-color-hover` 定义为 `var(--hx-border-color-hover-primary)`，而禁用/只读边框颜色会在运行时从 `--hx-border-color` 与 `--hx-text-color-disabled` 混合得到。

---

## 插槽：`--hx-*-this` 与 `--hx-*-this-default`

每个参与样式插槽的元素都从三个层级派生该插槽，按以下顺序检查：

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this`——**使用方覆盖**。在元素上设置它（内联或通过类），即可覆盖单个元素而不触碰组件 CSS。
2. `--hx-color-this-default`——**组件默认值**。由组件自身的规则设置；正是它让 `primary` 按钮呈现蓝色。
3. 回退值——颜色为 `revert`（继承），背景为 `transparent`，间距为 `0`，依此类推。

相同的模式也存在于背景（`--hx-bg-color-this`）、边框颜色（`--hx-border-color-this`）、内边距、外边距、间距、宽度、高度、圆角、边框宽度、过渡与 display 中。图标类内部使用尺寸插槽。

有两个值得记住的结果：

- 组件变体只是一条分配 `-this-default` 的规则；在元素上覆盖 `-this` 会无视变体而获胜。
- 禁用状态使用自己的一对变量 `--hx-color-disabled-this` / `-default`，因此禁用一个元素永远不会丢失启用状态的颜色。

---

## 状态来自 Data 属性

Props 由逐组件的 `HxDataPropToAttrValueComputer` 编译为 `data-hx-*` 属性。CSS 从不读取类名，而是以属性为键：

| 属性 | 写入者 | 用途 |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | `color` / `variant` props | 将 `--hx-color-polychrome-this` 映射到匹配的角色 token |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | 间距 props | 为该元素分配插槽值 |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | 换入禁用/只读插槽值 |
| `data-hx-visible` | `$visible` | 隐藏但不卸载 |
| `data-hx-focus` | 焦点管理 | 焦点环规则 |
| `data-hx-theme` | 主题上下文 | 选择主题文件的 token 块 |

属性约定是单向的：库设置它们，应用 CSS 可以匹配它们。不要在应用代码中重命名它们。

交互状态由属性或伪类驱动：`:hover`、`:focus`、`:active`、`[data-hx-disabled]`、`[data-hx-readonly]`、`[data-hx-focus]`。逐组件的状态模块位于 `base.css` 旁边（`hover.css`、`active.css`、`focus.css`、`disabled.css`、`readonly.css`）。

---

## 覆盖：三个层级

选择能完成工作的最窄层级。

**1. Token 层级（全局或子树）。** 自定义属性会继承，因此一个包装器就能为其中的所有内容重新着色：

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. 插槽层级（单个元素）。** 当只有一个元素应改变时，直接覆盖 `-this` 插槽：

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. 规则层级（结构）。** 对于 token 未覆盖的内容，编写匹配 data 属性的未分层 CSS：

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

优先选择前两个层级：token 与插槽能在内部标记变化后继续存活，规则级选择器则不一定。

---

## 通过 `configHx*` 设置全局默认值

组件默认值也可以在不使用 CSS 的情况下配置。每个组件导出一个 `configHx<Name>` 函数；布局/样式默认值会应用到属性计算机：

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

将其用于项目范围的约定，而视觉值则使用 token/插槽。

---

## RTL 与逻辑属性

所有间距与定位规则都使用逻辑属性（`margin-inline-start`、`padding-block-end`、`inset-inline-end` 等）。同一份样式表同时驱动 LTR 与 RTL；书写方向来自文档（`dir`），portal 会继承它。主题文件与组件规则从不硬编码左/右。

---

## 主题接入

主题是一块由 `data-hx-theme` 控制启用的 token 覆盖。由于插槽会惰性读取 token，切换该属性会为每个组件重新着色，而不会重新渲染 React。内置主题、自定义主题骨架与 `HxThemeContext` 参见 [主题](/components/theming)。

---

## 注意事项

- 不要使用 `!important`；级联层已经让你的未分层规则获得优先权。
- 不要依赖内部 DOM 结构（类名、嵌套深度）；改为针对 data 属性。
- `paddingY` / `marginY` 快捷 props 在组件声明了自己的顶部/底部默认值的地方会被覆盖——对于 `HxBox`，请使用 `paddingT` 加 `paddingB`。
- 主题 token 文件只覆盖值；如果某个组件在 `variables/` 之外硬编码了字面量，主题就无法触及它。报告这类泄漏，而不是按主题逐个修补。


#### Demo: token-override

```tsx
import type {CSSProperties} from 'react';
import {HxButton, HxFlex, HxLabel} from '@hxbl/components';

const brand = {'--hx-color-primary': '#7c3aed'} as CSSProperties;

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start">
		<HxLabel text="Default primary"/>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Solid"/>
			<HxButton text="Outline" variant="outline"/>
		</HxFlex>
		<HxLabel text="Same buttons inside a wrapper with --hx-color-primary overridden"/>
		<div style={brand}>
			<HxFlex direction="dir-x" gapX="sm">
				<HxButton text="Solid"/>
				<HxButton text="Outline" variant="outline"/>
			</HxFlex>
		</div>
	</HxFlex>
);
```
