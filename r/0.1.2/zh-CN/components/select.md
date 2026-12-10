# Select

## 基本用法

下拉选择器，支持可选的过滤、排序和清除。内部使用 `HxPopup` 进行定位。

`HxWithCheckSelect` 增加校验（见 [WithCheck](/components/with-check)）。

较长的已选标签会以省略号截断（单行）。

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

## Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `options` | `HxSelectOptions<T>` | — | 选项源（[见 Common](/components/common#select-options)） |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | 当给定路径变化时重新加载选项 |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | 选项变化时如何处理当前值 |
| `clearable` | `boolean` | — | 显示清除/X 按钮以重置值；同时启用 Delete（以及 Mac 上的 Backspace） |
| `filter` | `boolean \| undefined` | — | 显示过滤输入框。省略时，一旦选项数量达到 `filterWhenOptionExceed` 就会出现；`false` 禁用它 |
| `sort` | `boolean` | — | 按标签对选项进行字母排序 |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | 从选中选项渲染收起状态下控件的标签（选项自身的 `selectedLabel` 字段仍优先） |
| `placeholder` | `boolean` | `true` | 未选择任何项时是否显示占位文本 |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | 占位文本或 i18n 键 |
| `downIcon` | `ReactNode` | — | 自定义下拉图标 |
| `showSelectedOnPopupOpen` | `boolean` | `true` | 打开时滚动到 / 高亮当前选中项 |
| `filterWhenOptionExceed` | `number` | `8` | 当选项数量 **>=** 该值时自动启用过滤（配置会钳制为至少 8） |
| `minPopupWidth` | `number` | — | 弹出层最小宽度（px） |
| `maxPopupHeight` | `number` | `258` | 弹出层最大高度（px）；配置会钳制为至少 200 |
| `sameWidthAtMinimum` | `boolean` | `true` | 弹出层至少与触发器同宽 |
| `enterToOpenPopup` | `boolean` | `false` | 弹出层关闭时回车将其打开 |
| `spaceToOpenPopup` | `boolean` | `true` | 弹出层关闭时空格将其打开 |
| `popupPosition` | `'top' \| 'bottom'` | — | 强制弹出层位于触发器下方 / 上方，而非自动检测 |
| `popupAlignTo` | `'left' \| 'right'` | — | 强制与触发器水平对齐；逻辑对齐，因此在 RTL 中会镜像 |
| `zIndex` | `number` | — | 弹出层 z-index |
| `gapToEdge` | `number` | — | 弹出层与**视口**边缘之间的最小间距（px） |

## 弹出层 Props (HxSelectPopup)

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | 异步选项加载时的标签 |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | 没有匹配选项时的标签 |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | 过滤输入框占位文本 |

过滤是不区分大小写的标签子串匹配，在客户端对已加载选项执行；在过滤框中键入不会重新查询选项源。过滤文本在选项变化后仍保留：新选项到达时文本保留并重新应用到它们。当后续选项加载后数量低于 `filterWhenOptionExceed` 时，过滤输入框隐藏且文本被清空，恢复任何被隐藏的选项。

## 键盘导航

- **上 / 下方向键**——弹出层关闭时打开它；打开时移动高亮（DOM 属性操作可避免大列表上的重新渲染）。跳过禁用的选项
- **回车**——选择高亮的选项；弹出层关闭时，仅在设置了 `enterToOpenPopup` 时打开
- **空格**——弹出层关闭时，在设置了 `spaceToOpenPopup` 时打开；打开时选择
- **Escape**——关闭弹出层
- **Delete** / **Backspace (Mac)**——当 `clearable` 时清除值
- **Tab**——没有焦点陷阱：在触发器上，Tab 将焦点移入过滤输入框；在过滤框中，Shift+Tab 返回触发器，Tab 移动到下一个可 tab 的节点

## 内部事件系统

选择器使用 `EventEmitter` 进行触发器与弹出层之间的通信：
- `EvtHxSelect_OptionSelect`——选项被点击/选中
- `EvtHxSelect_HoverPreviousOption`——上方向键
- `EvtHxSelect_HoverNextOption`——下方向键
- `EvtHxSelect_SelectHoverOption`——在高亮项上回车
- `EvtHxSelect_ClosePopup`——Escape 或点击外部
- `EvtHxSelect_GetSelect`——触发器请求选择器的 DOM 节点
- `EvtHxSelect_GetFilterInput`——触发器请求过滤输入框的 DOM 节点

## 原生 DOM 事件

触发器输入框和弹出层转发所有标准 DOM 事件，但实践中很少需要——选择由 `$model`/`$field` 绑定管理，键盘导航在内部处理。如果需要跟踪焦点状态，请使用 `onFocus`/`onBlur`。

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

## 配合校验

校验在变化时运行。选择一个国家，然后用 × 按钮清除它。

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
