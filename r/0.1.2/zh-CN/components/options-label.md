# OptionsLabel

## 基本用法

将绑定值（单个或数组）解析为选项标签的展示组件。使用与 `HxSelect` 相同的选项管线（静态数组或同步/异步函数选项）。渲染为 `<span>`。

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

匹配到的选项渲染为 `option.selectedLabel ?? option.label`。值匹配是宽松的（`==`），因此数值型模型值可以匹配数值型选项值。匹配到的值也会镜像到 `data-hx-options-label-value` 属性上。

## 状态（`data-hx-options-label-state`）

| 状态 | 条件 | 内容 |
|-------|-----------|---------|
| `loading` | 选项尚未解析 | `optionsOnLoadKey` |
| `no-options` | 选项解析为空数组 | `noOptionsKey` |
| `no-value` | 绑定值为 null/undefined | 空 |
| `option-found` | 匹配到单个值，或所有数组值均匹配 | 匹配的标签；数组以 `,` 连接 |
| `some-option-not-found` | 数组存在部分匹配 | 仅显示匹配的标签，缺失值跳过 |
| `option-not-found` | 单个值未匹配，或数组中完全没有匹配 | `optionNotFoundKey`（单个）/ 空（数组） |

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型（必填） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 要显示的值的路径 |
| `options` | `HxSelectOptions<T>` | — | 选项来源：静态数组、同步或异步函数 |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | 触发选项重新加载的模型路径 |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | 当选项通过 `optionsDependsOn` 重新加载时的值调整；使用 `'clear'` 时，只要值非 null，重新加载就会将其设为 `null`（而不只是在它从新选项中消失时） |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | 加载状态文本 |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | 空选项状态文本 |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | 未找到状态文本 |

## 全局配置

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## 数组值

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```
