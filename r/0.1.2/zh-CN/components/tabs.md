# Tabs

## 基本用法

带表头导航与内容切换的标签页内容。每个标签页在 `content` 数组中定义为一个对象。

活动标签页指示器与表头滚动使用逻辑偏移。在 RTL 方向下，标签页从右到左排列，指示器从行内起始（右侧）边缘定位，溢出“更多”标签页下拉菜单吸附在行内结束（左侧）边缘。

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型，传递给所有标签页内容区 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 嵌套模型字段路径 |
| `content` | `HxTab[]` | **必填** | 标签页定义数组 |
| `border` | `boolean` | `false` | 在表头条与内容区域周围显示边框；开启后，滑动活动指示器会被隐藏 |
| `borderRadius` | `HxTabsBorderRadius` | — | 圆角 |
| `contentPaddingX` | `HxTabsPaddingX` | — | 内容区水平内边距。仅当 `padding-x` 与 `padding-y` 均未设置时才应用 12px 回退值 |
| `contentPaddingT` | `HxTabsPaddingT` | — | 内容区顶部内边距 |
| `contentPaddingB` | `HxTabsPaddingB` | — | 内容区底部内边距 |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | 标签页内容区内容的 CSS display |
| `restoreScroll` | `boolean` | `true` | 返回此前浏览过的标签页时恢复滚动位置 |

## HxTab 定义

`content` 中的每个元素：

| Prop | 类型 | 必填 | 描述 |
|------|------|----------|-------------|
| `mark` | `string` | 否 | 用于程序化导航的唯一标识符，同时作为 `data-hx-tab-mark` 的值 |
| `header` | `ReactNode` | 否 | 在标签页表头中渲染的内容 |
| `body` | `ReactNode` | 否 | 该标签页处于活动状态时渲染的内容 |
| `defaultActive` | `boolean` | 否 | 初始活动标签页；否则第一个标签页处于活动状态 |
| `$visible` | `VisiblePropValue<T>` | 否 | 布尔值、在挂载 / 父级重新渲染时求值的函数，或 `{on, handle}` 监听器。隐藏的标签页仍会渲染，并带有 `data-hx-visible="no"`；其内容保持挂载（非活动内容为 `display: none`），因此标签页状态得以保留。隐藏的标签页永远不会进入溢出“更多”下拉菜单，也无法被激活，包括通过 `active()`。当活动标签页变为隐藏时，激活状态会自动前进到最近可用的标签页 |
| `$disabled` | `DisabledPropValue<T>` | 否 | 布尔值、在挂载 / 父级重新渲染时求值的函数，或 `{on, handle}` 监听器——无法被选中；活动标签页变为禁用时会以相同方式自动前进 |

## 子组件

内部的 `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` **不会**从包的 barrel 导出。

- **`HxTabsHeader`**——标签页表头行，包含滑动活动指示器和溢出“更多”选择器
- **`HxTabsBody`**——所有标签页内容区的容器
- **`HxTabHeader`**——单个标签页表头（点击或键盘切换）
- **`HxTabBody`**——单个标签页内容区；非活动内容保持挂载并通过 `display: none` 隐藏

## 键盘导航

- **Enter / Space**——激活获得焦点的标签页表头
- **Tab**——按浏览器正常顺序将焦点移入表头行 / 活动标签页内容区

没有组级别的左右方向键导航。每个表头都是独立的 Tab 停靠点。

## Hooks

- `useHxTabs()`——事件驱动的容器上下文：`getActiveMarkAndIndex`、`checkActive`、`checkActiveable`、`active`、`doActive`、`activeChanged`，每一项都带有 `on…` / `off…` 监听器
- `useHxTabHeader()`——事件驱动的标签页表头上下文：`checkActive`、`active`，仅用于注册监听器
- `useHxTabBody()`——事件驱动的标签页内容区上下文：`checkActive`、`checkActiveable`、`active({markOrIndex, activeCheck?, activeableCheck?})`——允许标签页内部的组件自行激活标签页

这些 hook 从包的 barrel 导出。在标签页子树之外，可通过层级查找访问它们：`findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())`（参见 [Hooks](/components/hooks#usehxhierarchy)）。

## 原生 DOM 事件

所有事件都会被转发。实践中，标签页切换由表头点击与键盘导航在内部处理。标签页表头上的 `onClick` 可用，但通常没有必要——请改为通过 `$model` 绑定或共享上下文来响应。

## 全局配置

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## 禁用的标签页

## 无边框

`border` 默认关闭：显示滑动活动指示器，表头或内容区周围不绘制边框。

## 溢出“更多”标签页

当表头空间不足时，剩余的标签页会折叠到一个吸附在行内结束边缘的“更多”下拉菜单中（RTL 下为左边缘）。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```
