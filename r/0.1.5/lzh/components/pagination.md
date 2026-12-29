# 分页

## 基本用法

页导航之控，附可选之页大小择器焉。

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

| Prop | 类型 | 默认 | 说明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **必填。** 响应式模型；内部归一之副本驭渲染，其变书归之（或经 `write`） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | `HxPaginationData` 之模型字段路径 |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | 可用之页大小项。当前 `pageSize` 并入，而列亦排序 |
| `showPageSize` | `boolean` | `false` | 唯单一大小时有义：以大小渲为只读之文。大小不止一则择器恒渲 |
| `gapX` | `HxGap` | `'xs'` | 诸控间之横隙 |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | 以非常之模型形映射为分页数据 |
| `write` | `($model, data, context) => void` | — | 自定义书归（代默认之模型书写） |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | 页号后之文或 i18n 键，如 `1／5` 中之 `/` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | 页大小数后之文或 i18n 键，如 `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | 总项数前之文或 i18n 键，如 `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | 总项数后之文或 i18n 键，如 `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | 总数与页大小间之文或 i18n 键，如 `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | 变回调在途时于控上显旋标（`start`／`end` 之位） |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | 页变之异步回调；若 reject 则其变回滚 |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | 页大小变之异步回调；若 reject 则其变回滚 |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | 页号／大小之变既施而书归后发一次；其误唯记，终不滚其变 |

## 渲染之注

首页则前页之钮禁用；末页则后页之钮不渲。总项数以 `nf0` 之千分格式渲之。

## 变更之回调

`onPageNumberChange`／`onPageSizeChange` 受内部分页数据之**朴素快照**为 `data`。于回调中改快照之 `totalPages`／`totalItems`，乃映服务端之果所许之法——所改之字段自书归于 `$model`，而控重绘。页大小之回调亦可重置 `pageNumber`（如改大小后跳归第一页）；改其触发此变之字段则无效。所返之 promise 若 reject，则触发之字段于内部模型与 `$model` 皆滚归前值。

回调在途时，控以一全尺寸之覆阻其后之交互（含鼠标之点）。`loading` 之 prop 唯驭此窗中旋标之显隐——交互之阻则诸式皆然。既开之弹窗上之键盘输入，则不为覆所及。

`onPageChanged` 于 `onPageNumberChange`／`onPageSizeChange` resolve、且（或已改之）快照书归于 `$model` 之后发，每成之交互一次。异于他二回调，其 reject 不滚任何——其变仍施，而误记于控制台。宜以之行不应否决其变的后续之功，如刷一系于同一分页模型之表体（`HxTable` 之表体刷新即经此回调）。

## 条件之渲

- 前／后之钮与页号之下拉，唯 `totalPages > 1` 时乃渲。
- 页大小之择器于并后之列不止一项时渲。恰一项时，`showPageSize` 则以只读之大小文示之。
- 总数逗号之标，唯页大小之元在时乃渲。

## 内部模型（`HxPaginationData`）

| 字段 | 类型 | 说明 |
|-------|------|-------------|
| `pageSize` | `number` | 每页之项数 |
| `pageNumber` | `number` | 当前页（自 1 起） |
| `totalPages` | `number` | 总页数 |
| `totalItems` | `number` | 总项数 |

> **切勿于分页数据之字段附 `ERO.on` 之听者。** 组件每变皆以数步同其内部页态与模型，故字段之听者将于一交互受数事，而见中间之值。宜由 `onPageNumberChange`／`onPageSizeChange` 应分页之变——每交互发一次，在模型既书之后，而其 reject 则触发滚归前值。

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

## 页大小之择器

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
