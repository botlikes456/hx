# Box

## 基本用法

最简单的布局容器——一个带有可配置边框、内边距与圆角的 `<div>`。

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型（自动向子级传播） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `border` | `boolean` | `false` | 是否显示边框 |
| `borderRadius` | `HxBorderRadius` | — | 圆角尺寸 token |
| `paddingX` | `HxPadding` | — | 水平内边距 |
| `paddingY` | `HxPadding` | — | 垂直内边距 |
| `paddingT` | `HxPadding` | — | 顶部内边距 |
| `paddingB` | `HxPadding` | — | 底部内边距 |

Box 声明了自己的顶部/底部内边距默认值，因此 `paddingY` 会被它们覆盖——请改用 `paddingT` 与 `paddingB` 组合。

同样接受所有 `HxCommonProps`：宽度/高度约束、外边距、flex/grid 单元格 props、`color`，以及 `data-hx-*` 透传。

## 原生 DOM 事件

所有标准的 `<div>` 事件都会被转发：`onClick`、`onScroll`、`onMouseDown`、`onMouseUp`、`onMouseEnter`、`onMouseLeave`、`onMouseMove`、`onMouseOver`、`onMouseOut`、`onKeyDown`、`onKeyUp`、`onFocus`、`onBlur`、`onTouchStart`、`onTouchEnd`、`onTouchMove`、`onPointerDown`、`onPointerUp`、`onPointerEnter`、`onPointerLeave`。

实践中，布局容器很少需要 DOM 事件监听器。

## 全局配置

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## 卡片布局

#### Demo: advanced

```tsx
import {HxBox, HxButton, HxFlex, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 260}}>
		<HxFlex direction="dir-y" gapY="sm" alignItems="start">
			<HxLabel text="Project settings"/>
			<HxLabel text="Manage members and permissions."/>
			<HxButton text="Open"/>
		</HxFlex>
	</HxBox>
);
```


#### Demo: basic

```tsx
import {HxBox, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 240}}>
		<HxLabel text="Boxed content"/>
	</HxBox>
);
```
