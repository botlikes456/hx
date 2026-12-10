# 择器

## 基本用法

下拉择器，可择过滤、排序及清除。定位则内用 `HxPopup`。

`HxWithCheckSelect` 益以校验（见 [WithCheck](/components/with-check)）。

所选之长题，以省略号截之（单行）。

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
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
| `clearable` | `boolean` | — | 示清除/X 之钮以重置其值；亦启 Delete（及 Mac 上之 Backspace） |
| `filter` | `boolean \| undefined` | — | 示过滤输入。省略则选项数至 `filterWhenOptionExceed` 时自现；`false` 则禁 |
| `sort` | `boolean` | — | 依题字之字母序排选项 |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | 自所选之项，渲闭合控件之题（项自有之 `selectedLabel` 字段仍优先） |
| `placeholder` | `boolean` | `true` | 未选时是否示占位之文 |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | 占位之文，或 i18n 键 |
| `downIcon` | `ReactNode` | — | 自定之下拉图标 |
| `showSelectedOnPopupOpen` | `boolean` | `true` | 开时滚至并高亮当前所选 |
| `filterWhenOptionExceed` | `number` | `8` | 选项数 **>=** 此值时自启过滤（配置至少限为 8） |
| `minPopupWidth` | `number` | — | 弹层最小之宽（像素） |
| `maxPopupHeight` | `number` | `258` | 弹层最大之高（像素）；配置至少限为 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | 弹层至少与触发器同宽 |
| `enterToOpenPopup` | `boolean` | `false` | 闭合时，回车开弹层 |
| `spaceToOpenPopup` | `boolean` | `true` | 闭合时，空格开弹层 |
| `popupPosition` | `'top' \| 'bottom'` | — | 强使弹层在触发器之下或上，而不自探 |
| `popupAlignTo` | `'left' \| 'right'` | — | 强与触发器横向对齐；属逻辑向，故 RTL 时镜像 |
| `zIndex` | `number` | — | 弹层之 z-index |
| `gapToEdge` | `number` | — | 弹层与**视口**缘之最小距（像素） |

## 弹层属性（HxSelectPopup）

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | 异步选项载入时之题 |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | 无相符选项时之题 |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | 过滤输入之占位 |

过滤者，乃不辨大小写之题字子串相配，于客户端就已载之选项而行；键入过滤，不重询选项之源。过滤之文历经选项之变：新选项至，其文仍存，复施于之。后载之选项若减至 `filterWhenOptionExceed` 之下，则过滤输入隐而其文清，所隐之选项尽复。

## 键盘导航

- **上下方向键**——弹层闭则开之；开则移其高亮（操纵 DOM 属性，以免巨列重渲）。禁用之项跳过
- **回车**——选所高亮之项；弹层闭时，惟设 `enterToOpenPopup` 乃开
- **空格**——弹层闭时，设 `spaceToOpenPopup` 则开；开则选之
- **Escape**——闭弹层
- **Delete** / **Backspace（Mac）**——`clearable` 时清其值
- **Tab**——无焦点之困：于触发器，Tab 移焦入过滤输入；于过滤输入，Shift+Tab 返触发器，Tab 移至下一可 Tab 之节点

## 内部事件系统

择器用 `EventEmitter` 通触发器与弹层：
- `EvtHxSelect_OptionSelect`——项被击或选中
- `EvtHxSelect_HoverPreviousOption`——上方向键
- `EvtHxSelect_HoverNextOption`——下方向键
- `EvtHxSelect_SelectHoverOption`——于高亮项回车
- `EvtHxSelect_ClosePopup`——Escape 或击于外
- `EvtHxSelect_GetSelect`——触发器求择器 DOM 节点
- `EvtHxSelect_GetFilterInput`——触发器求过滤输入 DOM 节点

## 原生 DOM 事件

触发器输入及弹层转发一切标准 DOM 事件，然实用罕需——选由 `$model`/`$field` 之系属理之，键盘导航亦内理。欲追踪焦点之状，则用 `onFocus`/`onBlur`。

## 全局配置

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## 异步选项

## 附校验

校验随变而运。择一国，次以 × 钮清之。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```
