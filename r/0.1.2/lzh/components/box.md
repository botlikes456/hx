# 匣

## 初用

最简之布局容器也，即一 `<div>`，其边、内距与圆角皆可调。

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型（自动传于子） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `border` | `boolean` | `false` | 显示边框 |
| `borderRadius` | `HxBorderRadius` | — | 圆角尺寸令牌 |
| `paddingX` | `HxPadding` | — | 水平内距 |
| `paddingY` | `HxPadding` | — | 垂直内距 |
| `paddingT` | `HxPadding` | — | 上内距 |
| `paddingB` | `HxPadding` | — | 下内距 |

匣自定上下内距之默认，故 `paddingY` 为其所掩；宜兼用 `paddingT` 与 `paddingB`。

亦受一切 `HxCommonProps`：宽高之限、外边距、弹性/网格单元格之 props、`color`，及 `data-hx-*` 之透传。

## 原生 DOM 事件

凡 `<div>` 之标准事件皆得转发：`onClick`、`onScroll`、`onMouseDown`、`onMouseUp`、`onMouseEnter`、`onMouseLeave`、`onMouseMove`、`onMouseOver`、`onMouseOut`、`onKeyDown`、`onKeyUp`、`onFocus`、`onBlur`、`onTouchStart`、`onTouchEnd`、`onTouchMove`、`onPointerDown`、`onPointerUp`、`onPointerEnter`、`onPointerLeave`。

然布局容器，实践中鲜需 DOM 事件之监听。

## 全局配置

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## 卡片之局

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
