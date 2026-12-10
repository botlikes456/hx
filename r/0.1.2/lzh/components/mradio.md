# 单选组

## 基本用法

单选按钮组。自选项之源渲单选按钮之列。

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

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `options` | `HxSelectOptions<T>` | — | 选项之源（[见 Common](/components/common#select-options)） |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | 所给路径变时，重载选项 |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | 选项变时，于当前值之处置 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | 布局之向 |
| `lanes` | `number` | — | 网格列数，一至十（用于 `dir-x` 布局，纵向时置之不理） |
| `gapX` | size token | — | 选项间之横距 |
| `gapY` | size token | — | 选项间之纵距 |
| `enterToSwitchValue` | `boolean` | `false` | 回车键切换 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格键切换 |
| `$disabled` | `DisabledPropValue<T>` | — | 禁全组 |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | 载入时之文 |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | 无选项之文 |

`option.$disabled` 禁单项。选之相等用严格 `===`。无 `toModel` / `fromModel`，亦无组级 `allowUnchecked`——击已选之项，终不清之。

## 键盘导航

无组级方向键导航。每项各自为 Tab 停点；回车或空格选所聚之项。

## 渲染

每项渲为 ARIA `<span role="radio">`，非原生输入。单项事件监听罕有所需——选由 `$model`/`$field` 之系属理之。

## 全局配置

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` 逐项自单选框之默认定之——当由 `configHxRadio` 配，非 `configHxMRadio`。另有预裹之 `HxWithCheckMRadio`（见 [WithCheck](/components/with-check)）。

## 参见

- [HxMCheckbox](/components/mcheckbox) — 多选之变体
- [HxRadio](/components/radio) — 单单选按钮

## 纵向布局

## 附校验

校验随变而运。择 Large。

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
