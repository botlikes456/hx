# 网格布陈

## 初用

CSS 网格之容器也，渲染为 `<div>`。诸子以 `gCols`（跨列）、`gCol`（起始）、`gRow`、`gRows`、`gJustifySelf`、`gAlignSelf` 定其单元格之位；相应之 `data-hx-grid-cell-*` 属性亦可用。

```tsx
// Standard 12-column layout
<HxGrid columns={12} gapX="md" gapY="md">
  <HxDiv gCols={4}>Sidebar</HxDiv>
  <HxDiv gCols={8}>Main Content</HxDiv>
</HxGrid>

// 15-column with center alignment
<HxGrid columns={15} gapX="sm" justifyContent="center">
  <HxDiv gCols={5}>Column A</HxDiv>
  <HxDiv gCols={10}>Column B</HxDiv>
</HxGrid>

// With border, centered items
<HxGrid columns={12} border borderRadius="md" gapX="md" gapY="md">
  <HxDiv gCols={6}>Left</HxDiv>
  <HxDiv gCols={6}>Right</HxDiv>
</HxGrid>
```

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | 网格列数 |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | 项于本单元格内之行轴对齐 |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | 网格轨道之行轴分布 |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | 项于其行内之块轴对齐 |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | 各行之块轴分布 |
| `border` | `boolean` | `false` | 显示边框 |
| `borderRadius` | `HxBorderRadius` | — | 圆角 |
| `gapX` | `HxGap` | `'md'` | 水平间隙 |
| `gapY` | `HxGap` | — | 垂直间隙 |
| `paddingX` / `paddingY` | `HxPadding` | — | 水平 / 垂直内距 |
| `paddingT` | `HxPadding` | — | 上内距 |
| `paddingB` | `HxPadding` | — | 下内距 |
| `$model` | `HxObject<T>` | — | 响应式模型（自动传于子） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |

## 原生 DOM 事件

凡 `<div>` 之标准事件皆得转发。然为布局容器，实践中鲜需 DOM 事件监听。

## 全局配置

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## 居中列

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {background: 'var(--hx-bg-color-hover)', padding: '8px 12px', borderRadius: 4};

export default () => (
	<HxGrid $model={model} columns={15} gapX="sm" justifyContent="center" style={{width: 420}}>
		<div data-hx-grid-cell-cols="5" style={cell}>5 / 15</div>
		<div data-hx-grid-cell-cols="10" style={cell}>10 / 15</div>
	</HxGrid>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {
	background: 'var(--hx-bg-color-hover)',
	padding: '8px 12px',
	borderRadius: 4
};

export default () => (
	<HxGrid $model={model} columns={12} gapX="sm" gapY="sm" style={{width: 420}}>
		<div data-hx-grid-cell-cols="4" style={cell}>4 / 12</div>
		<div data-hx-grid-cell-cols="8" style={cell}>8 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
	</HxGrid>
);
```
