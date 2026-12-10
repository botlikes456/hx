# 弹性布局

## 基本用法

带有方向、对齐、间距与内边距控制的 Flexbox 容器。渲染为 `<div>`。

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

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Flex 方向（行 / 列） |
| `wrap` | `boolean` | `true` | 是否启用 `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | 主轴对齐 |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | 交叉轴对齐 |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | 多行交叉轴对齐 |
| `border` | `boolean` | `false` | 是否显示边框 |
| `borderRadius` | `HxBorderRadius` | — | 圆角 |
| `gapX` | `HxGap` | — | 水平间距（`column-gap`） |
| `gapY` | `HxGap` | — | 垂直间距（`row-gap`） |
| `paddingX` | `HxPadding` | — | 水平内边距 |
| `paddingY` | `HxPadding` | — | 垂直内边距 |
| `paddingT` | `HxPadding` | — | 顶部内边距 |
| `paddingB` | `HxPadding` | — | 底部内边距 |

| `$model` | `HxObject<T>` | — | 响应式模型（自动向子级传播） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |

同样接受所有 `HxCommonProps`：宽度/高度约束、外边距、边框、flex/grid 单元格 props（`fGrow`、`fAlignSelf`、`gRow`、`gRows`、`gCol`、`gCols`、`gJustifySelf`、`gAlignSelf`）、`color`，以及 `data-hx-*` 透传。

## 原生 DOM 事件

所有标准的 `<div>` 事件都会被转发。作为布局容器，实践中很少需要 DOM 事件监听器。

## 全局配置

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## 垂直堆叠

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
