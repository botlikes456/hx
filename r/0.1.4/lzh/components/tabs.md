# 标签页

## 初用

此乃标签页之内容，以表头为导航，而切换其体。每标签页于 `content` 数组中定义为一对象。

活动标签页之指示与表头之滚动，皆用逻辑偏移。RTL 方向之下，标签页自右向左而列，指示器自行内起始（右）缘定位，溢出之「更多」标签页下拉，则附于行内结束（左）缘。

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

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型，传于诸标签页之体 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 嵌套模型字段路径 |
| `content` | `HxTab[]` | **必填** | 标签页定义之数组 |
| `border` | `boolean` | `false` | 于表头条与内容区之外示边框；既启，则滑动之活动指示器隐 |
| `borderRadius` | `HxTabsBorderRadius` | — | 圆角 |
| `contentPaddingX` | `HxTabsPaddingX` | — | 体之水平内距。唯 `padding-x` 与 `padding-y` 皆未设时，方用 12px 之回退 |
| `contentPaddingT` | `HxTabsPaddingT` | — | 体之上内距 |
| `contentPaddingB` | `HxTabsPaddingB` | — | 体之下内距 |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | 标签页体内容之 CSS display |
| `restoreScroll` | `boolean` | `true` | 返于前所览之标签页时，复其滚动之位 |

## HxTab 之定义

`content` 中之每一元素：

| 属性 | 类型 | 必填 | 释义 |
|------|------|----------|-------------|
| `mark` | `string` | 否 | 唯一标识，用于程序化导航，亦为 `data-hx-tab-mark` 之值 |
| `header` | `ReactNode` | 否 | 标签页表头所渲染之内容 |
| `body` | `ReactNode` | 否 | 此标签页活动时所渲染之内容 |
| `defaultActive` | `boolean` | 否 | 初为活动之标签页；否则首者为活动 |
| `$visible` | `VisiblePropValue<T>` | 否 | 布尔、于挂载/父重渲染时求值之函数，或 `{on, handle}` 之监视。隐之标签页仍以 `data-hx-visible="no"` 渲染，其体仍挂载（非活动之体为 `display: none`），故标签页之状态得存。隐之标签页不入溢出之「更多」下拉，亦不可活动，虽以 `active()` 亦不可。活动之标签页转隐时，激活自进于最近可用者 |
| `$disabled` | `DisabledPropValue<T>` | 否 | 布尔、于挂载/父重渲染时求值之函数，或 `{on, handle}` 之监视——不可选；活动者转禁用时，亦同法自进 |

## 子组件

内部之 `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody`，**不**自包之 barrel 导出。

- **`HxTabsHeader`**——标签页表头之行列，含滑动之活动指示器与溢出之「更多」选择器
- **`HxTabsBody`**——众标签页体之容器
- **`HxTabHeader`**——单个标签页之表头（点击或键盘以切换）
- **`HxTabBody`**——单个标签页之体；非活动之体仍挂载，而以 `display: none` 隐之

## 键盘导航

- **Enter / Space**——激活所聚焦之标签页表头
- **Tab**——依浏览器常序，移焦于表头行 / 活动标签页之内容

无组级之左右方向导航。每表头各自为 tab 停留之处。

## 钩子

- `useHxTabs()`——事件驱动之容器上下文：`getActiveMarkAndIndex`、`checkActive`、`checkActiveable`、`active`、`doActive`、`activeChanged`，各具 `on…` / `off…` 监听
- `useHxTabHeader()`——事件驱动之标签页表头上下文：`checkActive`、`active`，唯注册监听
- `useHxTabBody()`——事件驱动之标签页体上下文：`checkActive`、`checkActiveable`、`active({markOrIndex, activeCheck?, activeableCheck?})`——使标签页内之组件得自激活一标签页

此诸钩子皆自包之 barrel 导出。自标签页子树之外，可循层级而及：`findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())`（参见 [钩子](/components/hooks#usehxhierarchy)）。

## 原生 DOM 事件

凡事件皆得转发。然实践中，标签页之切换由内部以表头点击与键盘导航理之。表头之 `onClick` 虽可用，然通常不必——宜藉 `$model` 之系属或共享上下文以应。

## 全局配置

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## 禁用之标签页

## 无边框

`border` 默认关：滑动之活动指示器显，而表头与体之外不绘边框。

## 溢出之「更多」标签页

表头无余地时，余下之标签页收为「更多」下拉，附于行内结束（RTL 时为左缘）。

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
