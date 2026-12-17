# 图标

SVG 图标之组件，六十有二。皆渲染为 `15×15`，其 `viewBox="0 0 15 15"`、`fill="none"`，而路径之上 `fill="currentColor"`——承父元素之文字色。唯 `SortAsc`、`SortDesc` 与 `Asterisk` 为异，绘于 `viewBox="0 0 24 24"`，而守 `15×15` 之元素之盒。

## 引入

```tsx
// Named import
import { Calendar, Check, MagnifyingGlass, Trash } from '@hxbl/components';

// Namespace import (there is no exported `Icons` object)
import * as Icons from '@hxbl/components';
// <Icons.Calendar />  <Icons.Check />
```

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `marginT` | `number` | — | 上外边距，以像素计 |
| `marginR` | `number` | — | 右外边距，以像素计 |
| `marginB` | `number` | — | 下外边距，以像素计 |
| `marginL` | `number` | — | 左外边距，以像素计 |
| `style` | `CSSProperties` | — | 施于 SVG 元素之行内样式 |
| `data-hx-*` | `string \| bigint \| number \| boolean` | — | 为设计令牌文饰之自定义数据属性 |

## 用法

```tsx
// As a button label icon (inherits button color)
<HxButton text={<><Plus marginR={4} />Add Item</>} />

// Standalone with styling
<Check style={{ color: 'green' }} marginR={8} />

// Inside input prefix (search icon) — prefix/suffix are arrays
<HxInput prefix={[<MagnifyingGlass />]} />
```

## 图标之目

| 名 | 类 | 名 | 类 |
|------|----------|------|----------|
| `Archive` | 动作 | `Calendar` | 数据 |
| `Asterisk` | 状态 | | |
| `ArrowBottomLeft` | 导航 | `ArrowBottomRight` | 导航 |
| `ArrowDown` | 导航 | `ArrowLeft` | 导航 |
| `ArrowRight` | 导航 | `ArrowTopLeft` | 导航 |
| `ArrowTopRight` | 导航 | `ArrowUp` | 导航 |
| `CaretDown` | 导航 | `CaretLeft` | 导航 |
| `CaretRight` | 导航 | `CaretUp` | 导航 |
| `Check` | 状态 | `ChevronDown` | 导航 |
| `ChevronLeft` | 导航 | `ChevronRight` | 导航 |
| `ChevronUp` | 导航 | `Clear` | 动作 |
| `Clock` | 数据 | `Close` | 动作 |
| `DoubleArrowDown` | 导航 | `DoubleArrowLeft` | 导航 |
| `DoubleArrowRight` | 导航 | `DoubleArrowUp` | 导航 |
| `Collapse` | 动作 | `Cross1` | 动作 |
| `DotsX` | 动作（横） | `DotsY` | 动作（纵） |
| `Download` | 动作 | `Error` | 状态 |
| `Exclamation` | 状态 | `Expand` | 动作 |
| `EyeClosed` | 切换 | `EyeNone` | 切换 |
| `EyeOpen` | 切换 | `FileText` | 文件 |
| `Filter` | 动作 | `Sort` | 动作 |
| `SortAsc` | 动作 | `SortDesc` | 动作 |
| `House` | 导航 | `Info` | 状态 |
| `LinkBreak` | 动作 | `Link2` | 动作 |
| `MagnifyingGlass` | 动作 | `Margin` | 布局 |
| `Minus` | 数算 | `Plus` | 数算 |
| `Question` | 状态 | `Success` | 状态 |
| `Trash` | 动作 | `TriangleDown` | 导航 |
| `TriangleLeft` | 导航 | `TriangleRight` | 导航 |
| `TriangleUp` | 导航 | `Update` | 动作 |
| `Upload` | 动作 | `ZoomIn` | 动作 |
| `ZoomOut` | 动作 | | |

## 原生 DOM 事件

凡 `<svg>` 之标准事件皆得转发。图标通常唯显；其最有用之事，为用为交互元素时之 `onClick`。
