# 多选器

## 基本用法

多选下拉，本于单选之 [Select](/components/select)——弹层、过滤、键盘之行皆同，而有多选之义：模型之值为所选选项值之数组，选于弹层中切换，所选之项于输入中渲为可去之徽记。

`HxWithCheckMSelect` 益以校验（见 [WithCheck](/components/with-check)）。

模型之值可藉 `toModel`/`fromModel` 转换器而任其形；无之，则字段存朴素之选数组。空选写 `(void 0)` 于模型。

紧凑之式，所选之项渲于一行；溢者并为 `+N` 徽记。默认（非紧凑）之式，每所选之项各渲为徽记，具去钮。

于**择器输入**按 Delete（或 Mac 上之 Backspace），则藉 `clearValue()` 清**尽**所选——此途须 `clearable`。于单个**徽记**上，则去其一选——徽记之去钮及徽记级之 Delete / Backspace，惟须组件非 `$disabled`，不问 `clearable`。所选之项于弹层中以勾图标之；紧凑之式，亦排于首（若启排序，各组之内仍行）。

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

## 属性

同于 [Select 之属性](/components/select#props)，另加：

`HxMSelect` 之 `clearable` 默认 `true`（单选者无默认）；可藉 `configHxMSelect({ clearable: false })` 全局配之。

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | 转所选显示之数组为模型之值 |
| `fromModel` | `(value, context) => Array<any>` | — | 转模型之值为所选显示之数组 |
| `compact` | `boolean` | `false` | 单行渲染，溢者并为 `+N` 徽记；所选之项于弹层中排于首 |

亦支持（义同于 `HxSelect`）：`downIcon`、`placeholderKey`、`filterPlaceholderKey`、`optionsOnLoadKey`、`noOptionsKey`、`optionsDependsOn`、`onOptionsChange`（默认 `'clear'`）、`enterToOpenPopup`（默认 `false`）、`spaceToOpenPopup`（默认 `true`）、`sameWidthAtMinimum`（默认 `true`）。

`HxMSelect` 无 `maxChecked` 属性；惟 `HxMCheckbox` 限选数。切换选项时弹层仍开，选项以宽松 `==` 相较。

## 弹层属性（HxMSelectPopup）

同于 [Select 之弹层属性](/components/select#popup-props-hxselectpopup)，i18n 键之默认亦同于单选者。

## 键盘导航

同于 [Select 之键盘导航](/components/select#keyboard-navigation)，惟二异：输入上之 Delete / Backspace 清**尽**所选（徽记级者惟去其徽记）；触发器上之 Tab，惟紧凑之式或未选时移焦于过滤输入——有徽记时，诸徽记入默认 Tab 之序。

## 内部事件系统

效择器之 `EventEmitter`，而用 `EvtHxMSelect_*` 之名：
- `EvtHxMSelect_OptionSelectedChange`——项被击或切换（输入更新模型）
- `EvtHxMSelect_OptionDeselect`——项经徽记去钮而除（弹层清其活标）
- `EvtHxMSelect_OptionDeselectAll`——尽清所选（弹层清诸活标）
- `EvtHxMSelect_HoverPreviousOption`——上方向键
- `EvtHxMSelect_HoverNextOption`——下方向键
- `EvtHxMSelect_SelectHoverOption`——于高亮项回车
- `EvtHxMSelect_ClosePopup`——Escape 或击于外
- `EvtHxMSelect_GetSelect`——触发器求择器 DOM 节点
- `EvtHxMSelect_GetFilterInput`——触发器求过滤输入 DOM 节点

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

亦可经链式设置 API：`HxSettings.mSelect({...})`。

## 异步选项

## 附校验

校验随变而运。以 × 钮清其选。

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
