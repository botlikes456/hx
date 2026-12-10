# 面板

## 基本用法

可折叠之面板，有头部之题与表体内容之区焉。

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

| Prop | 类型 | 默认 | 说明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `title` | `ReactNode` | — | 头部题之内容 |
| `border` | `boolean` | `true` | 显面板之框 |
| `borderRadius` | `HxBorderRadius` | `'md'` | 圆角 |
| `collapsible` | `boolean` | `false` | 启折叠／展开之切换 |
| `defaultCollapsed` | `boolean` | `false` | 初始即折 |
| `restoreScroll` | `boolean` | `true` | 面板折时重置表体之滚动于顶，故复展则始于初之滚位 |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | 表体内容之 CSS 网格列数 |
| `$domHeader` | HTML 属性 | — | 头部元之他属性 |
| `$domBody` | HTML 属性 | — | 表体元之他属性 |

表头布局之 props：`headerJustifyContent`（默认 `'space-between'`）、`headerAlignItems`（`'start'`）、`headerAlignContent`（`'start'`）、`headerGapX`、`headerGapY`、`headerPaddingX`、`headerPaddingT`、`headerPaddingB`。表体布局之 props：`bodyJustifyItems`、`bodyJustifyContent`、`bodyAlignItems`、`bodyAlignContent`（皆 `'normal'`）、`bodyGapX`、`bodyGapY`、`bodyPaddingX`、`bodyPaddingT`、`bodyPaddingB`。表体之内容皆置于 `bodyColumns` 列之 CSS 网格。

`$visible` 与 `$change` 承自 `HxStdProps`。

## 子组件

此诸内部组件**不**出于包之 barrel。

- **`HxPanelHeader`**——头部之行：题加一专设之 ghost 折叠钮（`data-hx-panel-collapse-button`）。头部／题自身不可点，亦不书 `aria-expanded`。
- **`HxPanelBody`**——表体内容之区。既折仍挂；根之 `data-hx-panel-collapsed` CSS 隐之。
- **`HxPanelProvider`**——事件驱动之上下文：`checkCollapsed`、`collapse`、`expand`，各附 `on…`／`off…` 之听者。

## 键盘（可折叠之式）

- 折叠**钮**上之 **Enter／Space**——切换折叠／展开。题非钮，不应键。

## 原生 DOM 事件

折叠之钮转致钮之事；表体转致 `<div>` 之事。折叠／展开他则皆由专设之钮触发。

## 全局配置

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## 可折叠之面板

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
