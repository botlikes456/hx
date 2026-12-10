# MSelect

## 基本用法

基于单选 [Select](/components/select) 的多选下拉框——相同的弹出层、过滤和键盘行为，但具有多选语义：模型值是所选选项值的数组，选项在弹出层中切换，已选选项在输入框中渲染为可移除的标记（badge）。

`HxWithCheckMSelect` 增加校验（见 [WithCheck](/components/with-check)）。

通过 `toModel`/`fromModel` 转换器，模型值可以是任意形状；没有它们时，字段保存普通的选择数组。空选择会向模型写入 `(void 0)`。

在紧凑模式下，已选选项渲染在单行上；溢出的选项折叠为 `+N` 标记。在默认（非紧凑）模式下，每个已选选项渲染为一个带移除按钮的标记。

在**选择输入框**上按 Delete（或 Mac 上的 Backspace）会通过 `clearValue()` 清除**所有**选择——此路径需要 `clearable`。在单个**标记**上，它只移除该选择——每个标记的移除按钮以及标记级的 Delete / Backspace 只要求组件不是 `$disabled`，与 `clearable` 无关。已选选项在弹出层中会标记一个对勾图标，在紧凑模式下它们还会排到最前（启用选项排序时，排序仍在每个分组内生效）。

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## Props

与 [Select props](/components/select#props) 相同，另加：

对于 `HxMSelect`，`clearable` 默认为 `true`（单选没有默认值）；通过 `configHxMSelect({ clearable: false })` 全局配置。

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | 将选中显示数组转换为模型值 |
| `fromModel` | `(value, context) => Array<any>` | — | 将模型值转换为选中显示数组 |
| `compact` | `boolean` | `false` | 单行渲染，溢出折叠为 `+N` 标记；已选选项在弹出层中排到最前 |

同样支持（含义与 `HxSelect` 上相同）：`downIcon`、`placeholderKey`、`filterPlaceholderKey`、`optionsOnLoadKey`、`noOptionsKey`、`optionsDependsOn`、`onOptionsChange`（默认 `'clear'`）、`enterToOpenPopup`（默认 `false`）、`spaceToOpenPopup`（默认 `true`）、`sameWidthAtMinimum`（默认 `true`）。

`HxMSelect` 上没有 `maxChecked` 属性；只有 `HxMCheckbox` 限制选择数量。切换选项时弹出层保持打开，选项使用宽松 `==` 比较。

## 弹出层 Props (HxMSelectPopup)

与 [Select 弹出层 props](/components/select#popup-props-hxselectpopup) 相同，i18n 键默认值与单选相同。

## 键盘导航

与 [Select 键盘导航](/components/select#keyboard-navigation) 相同，但有两点不同：输入框上的 Delete / Backspace 清除**所有**选择（标记级的 Delete / Backspace 仅移除该标记），并且触发器上的 Tab 仅在紧凑模式或未选择任何项时聚焦过滤输入框——渲染标记时，标记会参与默认 Tab 顺序。

## 内部事件系统

以 `EvtHxMSelect_*` 名称镜像选择器的 `EventEmitter`：
- `EvtHxMSelect_OptionSelectedChange`——选项被点击/切换（输入框更新模型）
- `EvtHxMSelect_OptionDeselect`——通过标记移除按钮移除选项（弹出层清除其激活标记）
- `EvtHxMSelect_OptionDeselectAll`——清除所有选择（弹出层清除所有激活标记）
- `EvtHxMSelect_HoverPreviousOption`——上方向键
- `EvtHxMSelect_HoverNextOption`——下方向键
- `EvtHxMSelect_SelectHoverOption`——在高亮项上回车
- `EvtHxMSelect_ClosePopup`——Escape 或点击外部
- `EvtHxMSelect_GetSelect`——触发器请求选择器的 DOM 节点
- `EvtHxMSelect_GetFilterInput`——触发器请求过滤输入框的 DOM 节点

## 全局配置

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

也可通过链式设置 API 使用：`HxSettings.mSelect({...})`。

## 异步选项

## 配合校验

校验在变化时运行。用 × 按钮清除选择。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
