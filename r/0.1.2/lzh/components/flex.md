# 弹性布陈

## 初用

弹性盒之容器也，可制其向、对齐、间隙与内距。渲染为 `<div>`。

```tsx
// Horizontal row, centered items
<HxFlex direction="dir-x" justifyContent="center" alignItems="center" gapX="md">
  <HxButton text="Cancel" />
  <HxButton text="Save" />
</HxFlex>

// Vertical stack with gap
<HxFlex direction="dir-y" gapY="sm" paddingX="lg">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxFlex>

// No-wrap, space-between
<HxFlex wrap={false} justifyContent="space-between" paddingX="md">
  <HxLabel text="Title" />
  <HxButton text="Edit" variant="ghost" />
</HxFlex>

// Alignment examples
<HxFlex alignItems="start">Top-aligned items</HxFlex>
<HxFlex alignItems="stretch">Full-height items</HxFlex>
<HxFlex alignItems="baseline">Baseline-aligned text</HxFlex>
```

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 弹性方向（行 / 列） |
| `wrap` | `boolean` | `true` | 启用 `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | 主轴对齐 |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | 交叉轴对齐 |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | 多行交叉轴对齐 |
| `border` | `boolean` | `false` | 显示边框 |
| `borderRadius` | `HxBorderRadius` | — | 圆角 |
| `gapX` | `HxGap` | — | 水平间隙（`column-gap`） |
| `gapY` | `HxGap` | — | 垂直间隙（`row-gap`） |
| `paddingX` | `HxPadding` | — | 水平内距 |
| `paddingY` | `HxPadding` | — | 垂直内距 |
| `paddingT` | `HxPadding` | — | 上内距 |
| `paddingB` | `HxPadding` | — | 下内距 |

| `$model` | `HxObject<T>` | — | 响应式模型（自动传于子） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |

亦受一切 `HxCommonProps`：宽高之限、外边距、边框、弹性/网格单元格之 props（`fGrow`、`fAlignSelf`、`gRow`、`gRows`、`gCol`、`gCols`、`gJustifySelf`、`gAlignSelf`）、`color`，及 `data-hx-*` 之透传。

## 原生 DOM 事件

凡 `<div>` 之标准事件皆得转发。然为布局容器，实践中鲜需 DOM 事件监听。

## 全局配置

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## 纵向之陈

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxInput} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" style={{width: 240}}>
		<HxInput $model={model} $field="name" placeholder="Name"/>
		<HxInput $model={model} $field="email" placeholder="Email"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm" alignItems="center">
		<HxButton text="Cancel" variant="outline"/>
		<HxButton text="Save"/>
	</HxFlex>
);
```
