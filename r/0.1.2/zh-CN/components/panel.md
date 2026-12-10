# Panel

## 基本用法

可折叠面板，带有表头标题和主体内容区域。

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `title` | `ReactNode` | — | 表头标题内容 |
| `border` | `boolean` | `true` | 显示面板边框 |
| `borderRadius` | `HxBorderRadius` | `'md'` | 边框圆角 |
| `collapsible` | `boolean` | `false` | 启用折叠/展开切换 |
| `defaultCollapsed` | `boolean` | `false` | 初始为折叠状态 |
| `restoreScroll` | `boolean` | `true` | 面板折叠时将主体滚动重置到顶部，以便重新展开时从初始滚动位置开始 |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | 主体内容的 CSS grid 列数 |
| `$domHeader` | HTML attributes | — | 表头元素上的额外属性 |
| `$domBody` | HTML attributes | — | 主体元素上的额外属性 |

表头布局 props：`headerJustifyContent`（默认 `'space-between'`）、`headerAlignItems`（`'start'`）、`headerAlignContent`（`'start'`）、`headerGapX`、`headerGapY`、`headerPaddingX`、`headerPaddingT`、`headerPaddingB`。主体布局 props：`bodyJustifyItems`、`bodyJustifyContent`、`bodyAlignItems`、`bodyAlignContent`（均为 `'normal'`）、`bodyGapX`、`bodyGapY`、`bodyPaddingX`、`bodyPaddingT`、`bodyPaddingB`。所有主体内容都放置在由 `bodyColumns` 列组成的 CSS grid 中。

`$visible` 和 `$change` 继承自 `HxStdProps`。

## 子组件

这些内部组件**不会**从包 barrel 导出。

- **`HxPanelHeader`**——表头行：标题加上一个专用的 ghost 折叠按钮（`data-hx-panel-collapse-button`）。表头/标题本身不可点击，也不会写入 `aria-expanded`。
- **`HxPanelBody`**——主体内容区域。折叠时它保持挂载；根的 `data-hx-panel-collapsed` CSS 会将其隐藏。
- **`HxPanelProvider`**——事件驱动的上下文：`checkCollapsed`、`collapse`、`expand`，每个都有 `on…` / `off…` 监听器。

## 键盘（可折叠模式）

- 折叠**按钮**上的 **Enter / Space**——切换折叠/展开。标题不是按钮，不响应按键。

## 原生 DOM 事件

折叠按钮转发按钮事件；主体转发 `<div>` 事件。除此之外，折叠/展开由专用按钮触发。

## 全局配置

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## 可折叠面板

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```
