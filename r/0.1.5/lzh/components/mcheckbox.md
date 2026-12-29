# 多选复选框

## 基本用法

多选复选框组。自选项之源渲复选框之列。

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

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径（存所选值之数组） |
| `options` | `HxSelectOptions<T>` | — | 选项之源——静态数组，或返数组 / promise 之函数（[见 Common](/components/common#select-options)） |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | 所给路径变时，重载选项 |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | 选项变时，于当前值之处置 |
| `toModel` | `(value, context) => any` | — | 转所选显示之数组为模型之值 |
| `fromModel` | `(value, context) => Array<any>` | — | 转模型之值为所选显示之数组 |
| `maxChecked` | `number` | — | 并选之至多。至限，则未选之项见禁；已选者仍启 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | 布局之向 |
| `lanes` | `number` | — | 网格列数，一至十（用于 `dir-x` 布局，纵向时置之不理） |
| `gapX` | size token | — | 选项间之横距 |
| `gapY` | size token | — | 选项间之纵距 |
| `enterToSwitchValue` | `boolean` | `false` | 回车键切换其值 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格键切换其值 |
| `$disabled` | `DisabledPropValue<T>` | — | 禁全组 |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | 载入时之文 |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | 无选项之文 |

`option.$disabled` 禁单项。空选写为 `(void 0)`，选之相等用宽松 `==`。

## 键盘导航

无组级方向键导航。每项各自为 Tab 停点；回车或空格切换所聚之项。

## 渲染

每项渲为 ARIA `<span role="checkbox">`，非原生输入。单项事件监听罕有所需——选由 `$model`/`$field` 之系属理之。

## 全局配置

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` 逐项自复选框之默认定之——当由 `configHxCheckbox` 配，非 `configHxMCheckbox`。另有预裹之 `HxWithCheckMCheckbox`（见 [WithCheck](/components/with-check)）。

## 参见

- [HxMRadio](/components/mradio) — 单选之变体
- [HxSelectOptions](/components/common#select-options) — 选项类型之参照

## 横列

## 附校验

校验随变而运。尽去诸项之选。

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
