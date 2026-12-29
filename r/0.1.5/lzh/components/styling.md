# 文饰

hx 之文饰，素朴之 CSS 自定义属性也，编为令牌、逐元素之槽，及由数据属性所驱之状态。不用 CSS-in-JS，无运行时之样式生成，亦无类名之 API：组件公开之文饰面，乃其**数据属性**，加其**所读之自定义属性**。

此页释其机杼。色值与主题文件，见 [主题](/components/theming)。

---

## 层叠与范围

库中每一样式表，皆引入层叠之层中：

```css
@layer hx;
```

层之内，`src/styles/` 分为四：

| 分 | 职 |
|------|------|
| `variables/` | 于 `div[data-hx-root], div[data-hx-portal-root]` 上声明之设计令牌 |
| `common/` | 每组件共有之逐元素槽规（色、底、边框、内距、外边距、间隙、宽、高、过渡、可见） |
| `components/<name>/` | 逐组件之模（`base`、`hover`、`active`、`focus`、`disabled`、`readonly`，……） |
| `reset/` | 两处根之范围重置，及由 `data-hx-reset-styles` 启之可选页面重置 |

库既居于 `@layer hx`，凡**未入层**之应用规，皆胜任何 hx 之规，不需特异之巧，亦不需 `!important`。若应用亦用层，则于 `hx` 之后声明之，亦得其同。

`div[data-hx-root]` 与 `div[data-hx-portal-root]` 之外，库不饰一物；portal 与根同其主题。

---

## 令牌

凡设计之决，皆令牌也。乃素朴之自定义属性，陈于两处之根，故遍处承之，自任何祖先皆可读而覆之。

| 类 | 例 |
|-------|----------|
| 主题之色 ×6（`primary` `success` `danger` `warn` `info` `waive`） | `--hx-color-primary`、`--hx-color-hover-danger`、`--hx-color-contrast-warn`、`--hx-border-color-focus-info` |
| 表面 | `--hx-bg-color`、`-hover`、`-active`、`-disabled`、`-readonly`、`-empty-table-cell`、`-shade` |
| 文字 | `--hx-text-color`、`-strong`、`-placeholder`、`-assistant`、`-disabled`、`-readonly`、`-weekend` |
| 边框与圆角 | `--hx-border-color`、`-light`、`-fix`、`--hx-border-radius-*`、`--hx-border-width-*` |
| 间距 | `--hx-padding-x-*`、`--hx-padding-y-*`、`--hx-margin-*`、`--hx-gap-*` |
| 尺寸 | `--hx-size-*`、`--hx-width-*`、`--hx-height-*` |
| 字体 | `--hx-font-*`、`--hx-line-height-*`、`--hx-text-height-*` |
| 动效 | `--hx-transition-*`、`--hx-animation-*` |
| 浮幕 | `--hx-bg-color-backdrop`、`--hx-color-backdrop-contrast`、`--hx-color-box-shadow` |

派生之令牌，自随其入：`--hx-border-color-hover` 定义为 `var(--hx-border-color-hover-primary)`，而禁用/只读之边框色，于运行时由 `--hx-border-color` 与 `--hx-text-color-disabled` 相和。

---

## 槽：`--hx-*-this` 与 `--hx-*-this-default`

凡与于文饰之槽之元素，皆依三层以取其槽，其次序如下：

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this`——**用者之覆盖**。设于元素之上（行内或经类），以改一元素，而不触组件之 CSS。
2. `--hx-color-this-default`——**组件之默认**。由组件自有之规所设；`primary` 之钮所以为蓝者，此也。
3. 其退——色则 `revert`（承袭），底则 `transparent`，间距则 `0`，余可类推。

底（`--hx-bg-color-this`）、边框色（`--hx-border-color-this`）、内距、外边距、间隙、宽、高、圆角、边框之宽、过渡与 display，皆同此式。类图标之内件，则用尺寸之槽。

二者之效，宜记之：

- 组件之变体，唯赋 `-this-default` 之规耳；于元素覆其 `-this`，则不问何变体而胜。
- 禁用之态，自有其偶，`--hx-color-disabled-this` / `-default`，故禁用一元素，终不失其启用之色。

---

## 状态出于数据属性

props 由逐组件之 `HxDataPropToAttrValueComputer` 编为 `data-hx-*` 属性。CSS 不读类名，唯系于属性：

| 属性 | 所书者 | 所用 |
|-----------|------------|-------------|
| `data-hx-color`、`data-hx-variant` | `color` / `variant` 之 props | 映 `--hx-color-polychrome-this` 于相应之角色令牌 |
| `data-hx-padding-x`、`-padding-y`、`-padding-t`、`-padding-b`、`-margin-*`、`-gap-*` | 间距之 props | 为该元素赋槽之值 |
| `data-hx-disabled`、`data-hx-readonly` | `$disabled` / `$readonly` | 换入禁用/只读之槽值 |
| `data-hx-visible` | `$visible` | 隐之而不卸载 |
| `data-hx-focus` | 焦点之制 | 焦点环之规 |
| `data-hx-theme` | 主题之上下文 | 择主题文件之令牌块 |

属性之约，一往而已：库设之，应用之 CSS 可合之。勿于应用之码易其名。

交互之态，由属性或伪类而驱：`:hover`、`:focus`、`:active`、`[data-hx-disabled]`、`[data-hx-readonly]`、`[data-hx-focus]`。逐组件之状态模，居于 `base.css` 之侧（`hover.css`、`active.css`、`focus.css`、`disabled.css`、`readonly.css`）。

---

## 覆盖：三层

择其最狭而足用者。

**一、令牌之层（全局或子树）。** 自定义属性承袭，故一裹之内，尽染其中：

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**二、槽之层（一元素）。** 唯欲改一元素时，直覆其 `-this` 之槽：

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**三、规之层（结构）。** 令牌所不覆者，则书未入层之 CSS，合其数据属性：

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

宜先二者：令牌与槽，经内之标记变更而存；规层之选择器，则未必。

---

## 经 `configHx*` 之全局默认

组件之默认，亦可不由 CSS 而配。每组件出 `configHx<Name>` 之函数；布局/文饰之默认，施于属性之计算机：

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

此以定项目之通例，令牌/槽则以定视觉之值。

---

## RTL 与逻辑属性

凡间距与定位之规，皆用逻辑属性（`margin-inline-start`、`padding-block-end`、`inset-inline-end`，……）。同一之样式表，兼驱 LTR 与 RTL；书写之向，出于文档（`dir`），而 portal 承之。主题文件与组件之规，终不硬写左右。

---

## 主题之接

主题者，一组令牌之覆盖，由 `data-hx-theme` 所启闭。槽之读令牌也，随需而取，故易其属性，则诸组件尽染，而不重渲染 React。内置之主题、自定主题之骨，及 `HxThemeContext`，见 [主题](/components/theming)。

---

## 诫

- 勿用 `!important`；层叠之层已使未入层之规得先。
- 勿恃内之 DOM 结构（类、嵌套之深）；宜指数据属性。
- `paddingY` / `marginY` 之捷径 props，于组件自陈上下默认之处为其所掩——`HxBox` 则用 `paddingT` 加 `paddingB`。
- 主题之令牌文件，唯覆其值；若组件于 `variables/` 之外硬写一字面，则主题不及。遇此泄漏，宜报之，勿逐主题而补。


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
