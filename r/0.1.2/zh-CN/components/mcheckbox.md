# MCheckbox

## 基本用法

多选复选框组。从选项源渲染一组复选框。

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径（保存所选值的数组） |
| `options` | `HxSelectOptions<T>` | — | 选项源——静态数组，或返回数组 / promise 的函数（[见 Common](/components/common#select-options)） |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | 当给定路径变化时重新加载选项 |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | 选项变化时如何处理当前值 |
| `toModel` | `(value, context) => any` | — | 将选中显示数组转换为模型值 |
| `fromModel` | `(value, context) => Array<any>` | — | 将模型值转换为选中显示数组 |
| `maxChecked` | `number` | — | 同时可选的最大数量。达到上限时，未选中的选项变为禁用；已选中的保持启用 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | 布局方向 |
| `lanes` | `number` | — | 网格列数，1–10（用于 `dir-x` 布局，方向为垂直时忽略） |
| `gapX` | size token | — | 选项之间的水平间距 |
| `gapY` | size token | — | 选项之间的垂直间距 |
| `enterToSwitchValue` | `boolean` | `false` | 回车键切换值 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格键切换值 |
| `$disabled` | `DisabledPropValue<T>` | — | 禁用整个组 |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | 加载状态文本 |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | 空选项文本 |

`option.$disabled` 禁用单个选项。空选择写入为 `(void 0)`，选择相等性使用宽松 `==`。

## 键盘导航

没有组级方向键导航。每个选项都是独立的 tab 停靠点；回车/空格切换聚焦的选项。

## 渲染

每个选项渲染 ARIA `<span role="checkbox">`，而非原生输入框。很少需要单独的事件监听器——选择由 `$model`/`$field` 绑定处理。

## 全局配置

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` 按选项从复选框默认值解析——请通过 `configHxCheckbox` 配置它们，而不是 `configHxMCheckbox`。存在预包装的 `HxWithCheckMCheckbox` 变体（见 [WithCheck](/components/with-check)）。

## 另见

- [HxMRadio](/components/mradio) — 单选变体
- [HxSelectOptions](/components/common#select-options) — 选项类型参考

## 水平分栏

## 配合校验

校验在变化时运行。取消勾选每一个选项。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
