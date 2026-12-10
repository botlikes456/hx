# Grid

## 基本用法

CSS Grid 容器。渲染为 `<div>`。子级通过 `gCols`（跨列）、`gCol`（起始列）、`gRow`、`gRows`、`gJustifySelf`、`gAlignSelf` 设置其单元格位置；等效的 `data-hx-grid-cell-*` 属性同样可用。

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

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | 网格列数 |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | 单元格内元素沿行内轴的对齐方式 |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | 网格轨道沿行内轴的分布方式 |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | 行内元素沿块轴的对齐方式 |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | 各行沿块轴的分布方式 |
| `border` | `boolean` | `false` | 是否显示边框 |
| `borderRadius` | `HxBorderRadius` | — | 圆角 |
| `gapX` | `HxGap` | `'md'` | 水平间距 |
| `gapY` | `HxGap` | — | 垂直间距 |
| `paddingX` / `paddingY` | `HxPadding` | — | 水平 / 垂直内边距 |
| `paddingT` | `HxPadding` | — | 顶部内边距 |
| `paddingB` | `HxPadding` | — | 底部内边距 |
| `$model` | `HxObject<T>` | — | 响应式模型（自动向子级传播） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |

## 原生 DOM 事件

所有标准的 `<div>` 事件都会被转发。作为布局容器，实践中很少需要 DOM 事件监听器。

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
