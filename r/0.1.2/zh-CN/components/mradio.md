# MRadio

## 基本用法

单选单选框组。从选项源渲染一组单选框。

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
/>
```

## Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `options` | `HxSelectOptions<T>` | — | 选项源（[见 Common](/components/common#select-options)） |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | 当给定路径变化时重新加载选项 |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | 选项变化时如何处理当前值 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | 布局方向 |
| `lanes` | `number` | — | 网格列数，1–10（用于 `dir-x` 布局，方向为垂直时忽略） |
| `gapX` | size token | — | 选项之间的水平间距 |
| `gapY` | size token | — | 选项之间的垂直间距 |
| `enterToSwitchValue` | `boolean` | `false` | 回车键切换 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格键切换 |
| `$disabled` | `DisabledPropValue<T>` | — | 禁用整个组 |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | 加载状态文本 |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | 空选项文本 |

`option.$disabled` 禁用单个选项。选择相等性使用严格 `===`。没有 `toModel` / `fromModel`，也没有组级 `allowUnchecked`——点击已选中的选项永远不会清除它。

## 键盘导航

没有组级方向键导航。每个选项都是独立的 tab 停靠点；回车/空格选择聚焦的选项。

## 渲染

每个选项渲染 ARIA `<span role="radio">`，而非原生输入框。很少需要单独的事件监听器——选择由 `$model`/`$field` 绑定处理。

## 全局配置

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` 按选项从单选框默认值解析——请通过 `configHxRadio` 配置它们，而不是 `configHxMRadio`。存在预包装的 `HxWithCheckMRadio` 变体（见 [WithCheck](/components/with-check)）。

## 另见

- [HxMCheckbox](/components/mcheckbox) — 多选变体
- [HxRadio](/components/radio) — 单个单选框

## 垂直布局

## 配合校验

校验在变化时运行。选择 Large。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
