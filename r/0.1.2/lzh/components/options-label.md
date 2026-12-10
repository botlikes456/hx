# 选项标签

## 初用

唯显之组件，解所系之值（单或数组）为选项之标签。所用选项之管道与 `HxSelect` 同（静态数组，或同步/异步之函数选项）。渲染为 `<span>`。

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

既合之选项，渲染 `option.selectedLabel ?? option.label`。值之匹配从宽（`==`），故数值之模型值与数值之选项值相合。所合之值亦映于 `data-hx-options-label-value` 属性。

## 状态（`data-hx-options-label-state`）

| 状态 | 其状 | 内容 |
|-------|-----------|---------|
| `loading` | 选项尚未解 | `optionsOnLoadKey` |
| `no-options` | 选项解为空数组 | `noOptionsKey` |
| `no-value` | 所系之值为 null/undefined | 空 |
| `option-found` | 单值相合，或数组之每一值皆合 | 所合之标签，数组以 `,` 连之 |
| `some-option-not-found` | 数组中有部分相合 | 唯所合之标签，缺者略 |
| `option-not-found` | 单值不合，或数组全不相合 | `optionNotFoundKey`（单）/ 空（数组） |

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型（必填） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 所欲显之值的路径 |
| `options` | `HxSelectOptions<T>` | — | 选项之源：静态数组、同步或异步之函数 |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | 触选项重载之模型路径 |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | 选项经 `optionsDependsOn` 重载时之值调；用 `'clear'` 时，凡重载而值非 null，则置为 `null`（非唯其自新选项中消失时） |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | 加载态之文字 |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | 空选项态之文字 |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | 未得态之文字 |

## 全局配置

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## 数组之值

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
