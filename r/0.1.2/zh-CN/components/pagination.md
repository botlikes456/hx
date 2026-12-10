# Pagination

## 基本用法

页面导航控件，带有可选的页大小选择器。

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **必填。** 响应式模型；内部规范化的副本驱动渲染，变更会写回它（或通过 `write`） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | `HxPaginationData` 的模型字段路径 |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | 可用的页大小选项。当前的 `pageSize` 会合并进来，列表会排序 |
| `showPageSize` | `boolean` | `false` | 仅在只有一个页大小时有意义：将页大小渲染为只读文本。多于一个页大小时选择器始终渲染 |
| `gapX` | `HxGap` | `'xs'` | 控件之间的水平间距 |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | 将非标准模型形态映射为分页数据 |
| `write` | `($model, data, context) => void` | — | 自定义写回（替代默认的模型写入） |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | 页码之后的文本或 i18n key，例如 `1 / 5` 中的 `/` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | 页大小数字之后的文本或 i18n key，例如 `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | 总项数之前的文本或 i18n key，例如 `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | 总项数之后的文本或 i18n key，例如 `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | 总计与页大小之间的文本或 i18n key，例如 `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | 变更回调在途时在控件上显示旋转指示器（`start` / `end` 位置） |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | 页码变更时的异步回调；reject 时变更回滚 |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | 页大小变更时的异步回调；reject 时变更回滚 |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | 页码/页大小变更已应用并写回后触发一次；错误会被记录，且绝不回滚变更 |

## 渲染说明

上一页按钮在第 1 页被禁用；下一页按钮在最后一页不渲染。总项数使用 `nf0` 千位分隔符格式渲染。

## 变更回调

`onPageNumberChange` / `onPageSizeChange` 会收到内部分页数据的**普通快照**作为 `data`。在回调内修改快照上的 `totalPages` / `totalItems` 是反映服务端结果的受支持方式——变更的字段会自动写回 `$model`，控件会重新绘制。页大小回调也可以重置 `pageNumber`（例如更改大小后跳回第 1 页）；修改触发变更的字段本身没有效果。当返回的 promise reject 时，触发字段会在内部模型和 `$model` 中都回滚到之前的值。

当回调在途时，控件会用全尺寸浮层阻止进一步交互（包括鼠标点击）。`loading` prop 仅控制该窗口期间是否显示旋转指示器——交互阻止在所有模式下都适用。已打开弹出层上的键盘输入不受该浮层覆盖。

`onPageChanged` 在 `onPageNumberChange` / `onPageSizeChange` resolve 且（可能已被修改的）快照写回 `$model` 之后触发，每次成功交互触发一次。与其他两个回调不同，它的 rejection 不会回滚任何内容——变更保持已应用，错误会记录到控制台。将它用于不应否决变更的后续工作，例如刷新绑定到同一分页模型的表格主体（`HxTable` 通过此回调接入其主体刷新）。

## 条件渲染

- 上一页/下一页按钮和页码下拉框仅在 `totalPages > 1` 时渲染。
- 当合并后的页大小列表有多于一个条目时，页大小选择器会渲染。恰好只有一个条目时，`showPageSize` 改为显示只读的页大小文本。
- 总计逗号标签仅在存在页大小元素时渲染。

## 内部模型（`HxPaginationData`）

| 字段 | 类型 | 描述 |
|-------|------|-------------|
| `pageSize` | `number` | 每页项数 |
| `pageNumber` | `number` | 当前页（从 1 开始） |
| `totalPages` | `number` | 总页数 |
| `totalItems` | `number` | 总项数 |

> **不要将 `ERO.on` 监听器挂到分页数据字段上。** 组件在每次变更时通过多个步骤同步其内部页面状态和模型，因此字段监听器会在每次交互中收到多个事件并观察到中间值。请改为通过 `onPageNumberChange` / `onPageSizeChange` 响应分页变更——它们在每次交互中触发一次，在模型写入之后，且其 rejection 会触发回滚到之前的值。

## 工具

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## 全局配置

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## 页大小选择器

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```
