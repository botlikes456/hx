# 图标

62 个 SVG 图标组件。全部以 `15×15` 渲染，使用 `viewBox="0 0 15 15"`、`fill="none"`，并在路径上使用 `fill="currentColor"`——从父元素继承文本颜色。例外是 `SortAsc`、`SortDesc` 和 `Asterisk`，它们绘制在 `viewBox="0 0 24 24"` 上，但保持 `15×15` 的元素盒子。

## 导入

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `marginT` | `number` | — | 顶部外边距，单位为像素 |
| `marginR` | `number` | — | 右侧外边距，单位为像素 |
| `marginB` | `number` | — | 底部外边距，单位为像素 |
| `marginL` | `number` | — | 左侧外边距，单位为像素 |
| `style` | `CSSProperties` | — | 应用于 SVG 元素的内联样式 |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | 用于设计 token 样式的自定义 data 属性 |

## 用法

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## 图标目录

| 名称 | 分类 | 名称 | 分类 |
|------|----------|------|----------|
| `Archive` | 操作 | `Calendar` | 数据 |
| `Asterisk` | 状态 | | |
| `ArrowBottomLeft` | 导航 | `ArrowBottomRight` | 导航 |
| `ArrowDown` | 导航 | `ArrowLeft` | 导航 |
| `ArrowRight` | 导航 | `ArrowTopLeft` | 导航 |
| `ArrowTopRight` | 导航 | `ArrowUp` | 导航 |
| `CaretDown` | 导航 | `CaretLeft` | 导航 |
| `CaretRight` | 导航 | `CaretUp` | 导航 |
| `Check` | 状态 | `ChevronDown` | 导航 |
| `ChevronLeft` | 导航 | `ChevronRight` | 导航 |
| `ChevronUp` | 导航 | `Clear` | 操作 |
| `Clock` | 数据 | `Close` | 操作 |
| `DoubleArrowDown` | 导航 | `DoubleArrowLeft` | 导航 |
| `DoubleArrowRight` | 导航 | `DoubleArrowUp` | 导航 |
| `Collapse` | 操作 | `Cross1` | 操作 |
| `DotsX` | 操作（水平） | `DotsY` | 操作（垂直） |
| `Download` | 操作 | `Error` | 状态 |
| `Exclamation` | 状态 | `Expand` | 操作 |
| `EyeClosed` | 切换 | `EyeNone` | 切换 |
| `EyeOpen` | 切换 | `FileText` | 文件 |
| `Filter` | 操作 | `Sort` | 操作 |
| `SortAsc` | 操作 | `SortDesc` | 操作 |
| `House` | 导航 | `Info` | 状态 |
| `LinkBreak` | 操作 | `Link2` | 操作 |
| `MagnifyingGlass` | 操作 | `Margin` | 布局 |
| `Minus` | 数学 | `Plus` | 数学 |
| `Question` | 状态 | `Success` | 状态 |
| `Trash` | 操作 | `TriangleDown` | 导航 |
| `TriangleLeft` | 导航 | `TriangleRight` | 导航 |
| `TriangleUp` | 导航 | `Update` | 操作 |
| `Upload` | 操作 | `ZoomIn` | 操作 |
| `ZoomOut` | 操作 | | |

## 原生 DOM 事件

所有标准的 `<svg>` 事件都会被转发。图标通常仅用于展示；当作为交互元素使用时，最有用的事件是 `onClick`。
