# Table

## 基本用法

数据表格，支持多行表头、单元格合并、嵌套行、分组行以及可选的列号行。渲染为使用 CSS grid 布局的 `<div>`。

```tsx
// Basic table: each cell binds to a field of the row model
const model = ERO.reactive({
    employees: [
        {id: 'A001', name: 'Alice', department: 'Engineering'},
        {id: 'A002', name: 'Bob', department: 'Marketing'}
    ]
});

<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', width: 64},
        {title: 'Name'},
        {title: 'Department'}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="department"/>}
    ]}/>
```

```tsx
// Multi-row header with merged cells
<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', rows: 2, width: 64},
        {title: 'Person', cols: 3},
        {title: 'Score', rows: 2, width: 100},
        {title: 'Name', row: 2},
        {title: 'Age', row: 2},
        {title: 'Department', row: 2}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="age"/>},
        {content: <HxLabel $field="department"/>},
        {content: <HxLabel $field="score"/>}
    ]}/>
```

```tsx
// With row index column
<HxTable $model={model} $field="employees" rowIndex rowIndexMinWidth={48}
         headers={headers} columns={columns}/>
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | 表头单元格；必须构成完整的矩阵（见下文） |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | 列单元格，或按数据行返回它们的函数 |
| `fixedStartColumns` | `number` | — | 水平滚动时固定（粘性）在内联起始边缘的前导列数；`0` 视为关闭 |
| `fixedEndColumns` | `number` | — | 水平滚动时固定（粘性）在内联结束边缘的尾随列数；`0` 视为关闭 |
| `rowIndex` | `boolean` | `false` | 显示行号列 |
| `rowIndexMinWidth` | `number` | `40` | 行号列的最小宽度（px） |
| `rowIndexMaxWidth` | `number` | `48` | 行号列的最大宽度（px）；小于 `rowIndexMinWidth` 时忽略 |
| `border` | `boolean` | `true` | 显示边框 |
| `borderRadius` | `HxBorderRadius` | `'md'` | 边框圆角 |
| `columnGridLines` | `boolean` | `false` | 在列之间显示列网格线 |
| `rowGridLines` | `boolean` | `false` | 在数据行之间显示行网格线（参见 [Grid Lines](#grid-lines)） |
| `stripeRow` | `boolean` | `true` | 显示交替行背景 |
| `scrollHeight` | `number` | — | 表头和主体的最大高度（px）；内容超出时显示垂直滚动条，滚动时表头固定在顶部 |
| `renderAsForm` | `boolean` | `false` | 接受一个对象作为单行以模拟表单渲染；常与 `ignoreHeaders` 配合使用。对象渲染为一行，数组渲染为带标准行（禁用行悬停），null/undefined 按数组处理（为空时显示无数据行） |
| `nestedRow` | `boolean` | `false` | 表格是否可能包含嵌套单元格；当 `columns` 函数返回包含嵌套单元格的单元格时必须设为 `true`（静态 `columns` 数组会自动检测） |
| `nestedRowOperatorWidth` | `number` | `32` | 展开/折叠操作符列的宽度（px），当其不与行号列共用时 |
| `nestedRowHover` | `boolean` | `false` | 嵌套行是否拥有自己的悬停高亮。当为 `true`（且 `nestedRowIndependentHover`）：悬停嵌套单元格会将其与操作符单元格一起高亮；当为 `true`（无独立性）：嵌套单元格加入标准行高亮；当为 `false`：悬停嵌套单元格会改为高亮标准单元格 |
| `nestedRowIndependentHover` | `boolean` | `true` | 嵌套行悬停是否独立于标准单元格（双向）；分组单元格始终独立悬停 |
| `ignoreHeaders` | `boolean` | `false` | 跳过表头渲染（第一行网格为正文行） |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | 无数据行的文本或 i18n key |
| `pagination` | `HxTablePaginationProps<PT>` | — | 渲染底栏分页栏（[见下文](#pagination-sort-and-filter)） |
| `buttons` | `HxTableButtonsProps` | — | 底栏操作按钮和自定义内容（[见下文](#footer-bar)） |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | 底栏布局：`'page-end'` 将分页放在末尾、按钮放在起始，`'page-start'` 交换它们 |
| `acrossPagesRemoveQueue` | `boolean` | `true` | 删除队列是否保留在其他页面上选中的行；`false` 则队列中只保留当前页的行 |
| `sortColumns` | `HxTableSortColumns` | — | 可排序列及其初始方向（[见下文](#pagination-sort-and-filter)） |
| `filterColumns` | `HxTableFilterColumns` | — | 可过滤列及其初始值（[见下文](#pagination-sort-and-filter)） |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | 模糊过滤触发模式：`'none'` / `'enter'` / `'enter+blur'` / `'change'`（[见下文](#pagination-sort-and-filter)） |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | 模糊输入框 placeholder 的文本或 i18n key（[见下文](#pagination-sort-and-filter)） |
| `sortPopupZIndex` | `number` | — | 排序弹出层的 z-index |
| `sortPopupGapToEdge` | `number` | — | 排序弹出层与视口边缘的最小间距 |
| `filterPopupZIndex` | `number` | — | 过滤弹出层的 z-index |
| `filterPopupGapToEdge` | `number` | — | 过滤弹出层与视口边缘的最小间距 |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | 分页/排序/过滤 criteria 的变更处理器——fetch hook，可选——resolve 接受变更，reject 回滚（[见下文](#pagination-sort-and-filter)） |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | 从模型和当前 criteria 派生要渲染的行（[见下文](#pagination-sort-and-filter)） |
| `$model` | `HxObject<T>` | — | **必填。** 响应式模型（自动向子级传播） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **必填。** 模型字段路径 |

## HxTableHeaderCell

| 字段 | 类型 | 描述 |
|-------|------|-------------|
| `title` | `ReactNode` | 表头标题 |
| `width` | `string \| number` | 列轨道宽度。数字会生成 `minmax(<n>px, auto)`（最小值，因此列可以增长）；包含 CSS 函数调用（`minmax()`、`fit-content()`、`calc()` 等）、以 `fr` 结尾或包含 `auto` 的字符串会原样用作轨道；其他字符串成为 `minmax(<width>, auto)` 轨道的最小值 |
| `indent` | `HxPadding` | 单元格的内联内边距 |
| `row` | `number` | 行号（从 1 开始）；非第一行的单元格必填 |
| `col` | `number` | 列号（从 1 开始）；默认为声明顺序 |
| `rows` | `number` | 单元格跨越的行数；仅当 >= 2 时需要 |
| `cols` | `number` | 单元格跨越的列数；仅当 >= 2 时需要 |

没有 `tipTitle` / `tipContent` 字段；如有需要，请在 `title` 节点中嵌入提示。`minWidth` 和 `maxWidth` 在类型中声明，但布局**不会应用**它们——只有 `width` 控制尺寸。

表头必须构成矩阵。空缺会用空的辅助单元格自动填充；重叠的单元格会被忽略，并在控制台记录错误。

## HxTableColumnCell

`columns` 的每一项（或 `columns` 函数返回的项）描述每个数据行的一个正文单元格：`content`（渲染时将行模型置于其间）、用于内联内边距的 `indent`，以及与表头单元格相同的合并字段：`row`、`col`、`rows`、`cols`。列数必须与 `headerColumnCount` 匹配；合并单元格必须保持在表头矩阵范围内。

## 嵌套行与分组行

当 `columns` 是函数时，返回的单元格可以在特定数据行下方追加额外的行。这对静态 `columns` 数组是不可见的——分组单元格通常只适用于部分行，而非所有行。

### 嵌套单元格

在返回数组末尾追加一个带 `nested: true` 的元素（类型 `HxTableNestedCell`），会在每个数据行下方添加一个可展开的嵌套行。嵌套单元格跨越除第一列（展开/折叠操作符单元格）之外的所有列：

```tsx
const columns: HxTableColumnCells = [
    {content: <HxLabel $field="id"/>},
    {content: <HxLabel $field="name"/>},
    {content: <HxLabel $field="department"/>},
    {
        nested: true,
        content: <HxLabel $field="detail"/>
    }
];
```

- 展开/折叠操作符（+/−）在启用 `rowIndex` 时与行号列共用；否则会插入一个宽度为 `nestedRowOperatorWidth` px 的操作符列作为第一列。
- 当操作符与行号列共用时，悬停它会在行号与操作符图标之间切换；否则显示行号。
- 嵌套行折叠时高度为零；展开时行会增长。当带有嵌套单元格的表格没有 `rowIndex` 列时，必须将 `nestedRow` 设为 `true`（启用 `rowIndex` 或使用静态 `columns` 数组时会自动检测）。

### 分组单元格

在返回的单元格末尾再追加一个数组，会在标准行下方添加一个分组行。该数组包含标准分组单元格（普通的 `HxTableColumnCell`，遵循表格列网格，包括行号/操作符列）以及可选的整行分组单元格：

- **标准分组单元格**——普通的 `HxTableColumnCell`；像普通行一样放置在列网格上，支持 `cols` / `rows` 合并和 `content`。
- **整行分组单元格**——用 `fullLine: true` 声明（类型 `HxTableGroupFullLineCell`）；自动占据所有列，忽略 `col` / `cols`，并始终粘性固定在内联起始边缘（其宽度设为完整表格宽度，以便水平滚动时保持完整）。
- 当一个分组单元格跨多行（`rows >= 2` 或多个整行单元格堆叠）时，起始行不是第一行的单元格必须设置 `row`（从 1 开始，**在分组单元格内从 1 重新开始**，无论标准单元格占据多少行）。
- 标准单元格和整行单元格可以混用：标准单元格构成第一分组行，随后每个整行单元格占据完整的一行。
- 分组单元格追加在嵌套单元格之后（两者都存在时），且分组行仅适用于产生它的数据行。

```tsx
// "columns" function appending group rows under low/high-score rows
const columns: HxTableColumnCellsFunc = ($model, array, row, rowIndex) => {
    const score = row.score as number;
    const stdCells: HxTableColumnCells = [
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="score"/>}
    ];
    if (score < 80) {
        // standard group cells following the column grid
        return [...stdCells, [
            {content: 'Remark', cols: 2},
            {content: `Low score (${score}), attention required`, cols: 4}
        ]];
    }
    if (score >= 90) {
        // full-line group cell grabbing all columns
        return [...stdCells, [
            {fullLine: true, content: `Excellent score (${score})`}
        ]];
    }
    return stdCells;
};
```

## 垂直滚动

设置 `scrollHeight` 会以 px 限制表格内容（表头和主体）的高度；内容超出时会显示垂直滚动条。滚动时表头保持可见：表头单元格固定在滚动容器的顶部（每个表头行的单元格保持各自的粘性偏移，从而支持多行表头）。当列的总宽度超过表格宽度时，列也可以水平溢出；表头会随之水平滚动。启用 `rowIndex` 时，行号列在水平滚动时固定在内联起始边缘（其表头单元格与其他粘性顶部表头单元格重叠，后者堆叠在普通正文单元格之上）。`fixedStartColumns` / `fixedEndColumns` 以相同方式将前/后 N 列固定在内联起始 / 内联结束边缘（按每个网格列计数，因此可与多行表头和合并单元格配合使用）；最后一个固定列的边界用更强的 `--hx-border-color-fix` 边框颜色绘制，以区别于普通网格线。无数据行跨越所有列，也固定在内联起始边缘，滚动时保持其悬停区域完整。

### 固定列

`fixedStartColumns` 和 `fixedEndColumns` 按网格列计数，包括行号列。该示例将行号和 ID 列固定在起始位置，将 Score 固定在末尾；横向滚动表格即可看到它们保持原位。

## 网格线

`columnGridLines` 和 `rowGridLines` 在网格的内部边缘绘制细边框：

- **列网格线**沿列之间延伸；最后一列的外边缘不绘制线条。
- **行网格线**（`rowGridLines`）沿数据行之间延伸。最后一个数据行的底边不绘制线条——该边界已经是表格自身的底边，在此处绘制行网格线会重复它。
- 未到达其行模板块末端的单元格（垂直合并的单元格跨越的网格行多于其邻居）始终渲染自己的底边框。这是单元格自身的边界，不是网格线，因此没有设置可以切换它；即使位于最后一个数据行内部它仍然可见，因为它的底部是垂直跨度的内部，而不是表格的底边。

## 分页、排序与过滤

分页、排序和过滤构成单一的 **criteria 管道**：props 声明它们，两个函数驱动它们。

- `pagination` / `sortColumns` / `filterColumns`——声明底栏、可排序列和可过滤列，以及它们的初始 criteria（分页值从分页模型读取，排序方向来自每列的 `defaultMethod`，过滤值来自每列的 `defaultValue`）。
- `fuzzyFilter`——模糊过滤触发模式：`'none'` 不渲染模糊输入框；`'enter'` 仅在按 Enter 时提交；`'enter+blur'` 在文本发生变化时也会在失焦时提交（因此离开字段后可见文本始终与应用到的 criteria 匹配）；`'change'` 在输入时防抖提交（对客户端友好，对服务端有浪费）。按 Enter 是 IME 安全的（确认组合输入的 Enter 不会提交）并经过防抖，因此快速按键会合并为一次变更。`'change'` 和 Enter 的防抖为 200 ms；`'enter+blur'` 的失焦提交会立即触发，且仅在文本与上次提交的值不同时触发。
- `fuzzyPlaceholderKey`——模糊输入框中显示的文本或 i18n key；也可通过 `configHxTable` 设置。默认值（`~HxCommon.TableFuzzyPlaceholder`）以 "enter to search" 结尾——当 `fuzzyFilter` 模式不在 Enter 时提交（`'change'`）时，请通过 `configHxTable` 或此 prop 调整措辞；相比逐表格覆盖，更推荐保持一个全局措辞。
- `onCriteriaChanged`——变更处理器，每次 criteria 变更时触发。可选：分页栏根据 `pagination` 声明渲染，工具栏根据 `sortColumns` / `filterColumns` / `fuzzyFilter` 声明渲染，与此处理器无关。没有它则不会获取任何数据——criteria 变更保持在本地（客户端切片和 `renderPrepare`）；服务端表格请提供它。
- `renderPrepare`——从模型和当前 criteria 派生要渲染的行。

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` 在首次渲染时初始化管道；支持在后续渲染中更改它们。表格会协调已应用的 criteria：定义仍然存在的条目会保留，定义已消失（或过滤类型已改变）的条目会被剪除，模糊/分页在其声明消失时被丢弃，分页在出现时被初始化。当已应用的 criteria 实际发生变化时，会通过 `onCriteriaChanged` 触发一次 `'props-change'` criteria 变更，工具栏和正文会重新绘制。仍应尽可能保持声明静态——提供处理器时每次变更都消耗一次数据获取，而内联重新创建的对象会在每次宿主重新渲染时触发（廉价的）协调。

### Criteria 管道

每次变更（页大小、页码、排序、过滤、模糊或声明 props 变更）都会产生一个 criteria 快照 `HxTableDataCriteria`——变更的部分加上目前累积的所有内容：

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

该快照会传给 `onCriteriaChanged($model, data, context)`：

- **快照是可变的**——在处理器中做出的调整（例如获取数据后重新计算 `totalPages`）会保留在已应用的 criteria 中。
- **Resolve** 表示接受：criteria 会更新，表格正文随之重新渲染。
- **Reject** 表示中止：交互会回滚，保留之前的 criteria。

渲染时，正文会以当前 criteria 运行 `renderPrepare($model, data, context)`，然后按分页模型的值对返回的行进行切片——超出范围的页码会回退到最后一页（25 项，第 5 页，大小 10 → 最后 5 项）。

更改页面——通过页码或页大小——还会将内容的滚动位置恢复到顶部和内联起始位置。过滤、排序和模糊变更保持当前位置：它们的结果集通常就地变化，浏览器只会在新内容不再跨越那么远时钳制位置。

### onCriteriaChanged

该变更处理器对**每次** criteria 变更触发——页大小、页码、排序、过滤、模糊以及声明 props 变更（`type: 'props-change'`）。Resolve 接受变更；reject 中止并回滚（获取失败会保留上一页）。快照是可变的，在下次正文渲染后，表格会将 criteria 分页与分页模型做差异比较，并静默写回差异——因此你对 `data.pagination` 所做的修正（总计、修正后的页码）会无需额外工作就出现在底栏上。

如何编写取决于数据所在的位置：

- **服务端**（模型持有一页数据）：将新行获取到模型中，然后修正快照上的总计——以及当请求页超出时修正页码。

```tsx
const onCriteriaChanged: HxTableOnCriteriaChanged<Model> = async (_, data) => {
    const {pageNumber = 1, pageSize = 10} = data.pagination!;
    const {rows, total} = await fetchApi('/api/employees', {pageNumber, pageSize});
    model.employees = rows;
    data.pagination!.totalItems = total;
    data.pagination!.totalPages = Math.ceil(total / pageSize);
    if (pageNumber > data.pagination!.totalPages) {
        data.pagination!.pageNumber = 1;
    }
};
// renderPrepare omitted — resolving the promise is the whole contract
```

- **客户端**（模型持有全部数据）：通常只需 resolve——排序、过滤、模糊和页码变更从不改变数据集，而页大小变更在 `totalItems` 仍等于整个数据集长度时会自动修正（参见 `renderPrepare` 下的注意事项）。真正的工作位于 `renderPrepare`（见下文）。
- **混合**（行从服务端获取，模糊/过滤/排序在本地应用于当前页）：resolve 并让 `renderPrepare` 执行本地的处理。

注意：由于模型只持有一页数据，服务端切片会将 `pageNumber` 钳制为 `1`，因此行号列在每页都从 `1` 重新开始——只有客户端模式会跨页延续。从不修正总计的处理器会让分页栏保持之前的值。

### 并发

一次只能有一个 criteria 变更请求在途。criteria 快照在变更开始时从已应用的 criteria 读取，并在 `onCriteriaChanged` resolve 后写回，而远程响应可能以与发送不同的顺序返回。因此，在第一个请求仍在运行时到达的第二个变更会被**立即拒绝**：其回调会收到带有错误的 `false`，已应用的 criteria 不受影响，正文也不会重新绘制。

选择拒绝而非排队：排队最终仍会以 "第一个请求成功、第二个失败" 结束，而且没有可辩护的最终状态可供回退——第二个请求的目标从未被应用，而启动它的控件已经显示了它。

每种来源在被拒绝时的行为：

- **分页**——`HxPagination` 会将页码/页大小恢复到交互之前的值，因此显示的值始终与已应用的 criteria 匹配。当其自身的变更在途时，它还会用加载浮层覆盖分页栏（`pointer-events: auto`），并在页码和页大小选择器上设置 `data-hx-temporary-paralysis`，因此无论如何都无法从 UI 启动第二个变更。
- **排序 / 过滤**——弹出层保持打开，不应用任何内容；本地编辑状态保留，因此用户可以稍后再次确认。清除排序/过滤的行为相同。
- **模糊**——参见 [模糊分歧](#the-fuzzy-divergence)。

声明 props 变更（`type: 'props-change'`）有意不被此防护阻止：它是重大变更，阻止它会使表格停留在过期的 criteria 上。它可能与同一窗口内启动的用户请求重叠；这是被接受的。

### 拒绝浮层

每个被拒绝的变更都会显示浮层 `HxTableCriteriaChangeRequestRejected`，它从 `@hxbl/components` 导出。显示没有对应模板的浮层是静默无操作，因此在应用选择启用之前不会产生任何开销：

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- 每个被拒绝的操作显示一个浮层——一次点击弹出层的确认，或每 200 ms 窗口一次防抖的模糊提交。
- 浮层的 `$model` 携带 `{type}`（`'page-number-change'`、`'sort-change'`、`'fuzzy-change'` 等），因此模板可以按来源变化消息。
- 设置关闭延迟：没有延迟时，被拒绝的操作会堆积 toast，用户必须手动关闭。

### 模糊分歧

模糊是唯一其意图无法回滚的来源，因为意图存在于输入框中并属于用户的输入。该字段保留两个值：文本，以及 `lastCommittedValue`，即曾尝试提交的文本。提交会在调用 `fuzzyChange` **之前**推进 `lastCommittedValue`，因此即使变更未应用它也会推进。

这留下两种达到相同屏幕状态的方式——字段显示文本 X，而已应用的模糊 criteria 仍持有较旧的值：

- **被防护拒绝**——请求从未到达 `onCriteriaChanged`。
- **已发送但失败**——请求已发出并失败；正文保留先前模糊文本的数据。

两者都会在下一次成功的模糊提交时自我修正：编辑文本（`'change'` 模式在下次防抖时提交）或再次按 Enter。注意，`'enter+blur'` 在被拒绝或提交失败后**不会**在失焦时重试：当文本等于已经推进的 `lastCommittedValue` 时，失焦处理器会跳过。必须编辑文本或按 Enter。

该分歧与并发无关——任何失败的模糊请求都会留下相同的状态——因此它是模糊触发器的属性，而不是在途防护的属性。

### renderPrepare

通过应用过滤、排序和分页来派生正文渲染的行。它在**每次正文渲染**时运行，并接收**实时的** criteria 对象——而不是副本——这正是下面分页契约得以工作的原因。词语和模糊 criteria 以**解析后**的形式到达——即由词项组成的 `and` / `or` 数组，而不是输入的文本——因此 `renderPrepare` 自身实现匹配语义（过滤弹出层仅在显示时将它们重新序列化为文本）。表格还会按分页模型的值对返回的行进行切片；超出范围的页码会回退到最后一页（25 项，第 5 页，大小 10 → 最后 5 项）。

- **服务端**：通常不设置——模型已持有要显示的行；仅在需要对获取的行进行额外逐渲染处理时设置。
- **客户端**：对整个内存数据集应用过滤和排序，返回匹配的行，并修正过滤后的分页（见下面的契约）。

```tsx
const model = ERO.reactive({
    employees: [...],
    pagination: {pageNumber: 1, pageSize: 5, totalPages: 2, totalItems: 8}
});

<HxTable
    $model={model}
    $field="employees"
    headers={headers}
    columns={columns}
    rowIndex
    pagination={{ $model: model, $field: 'pagination', allowedPageSizes: [5, 10] }}
    onCriteriaChanged={async () => {
        // resolving is enough — the filtered totals are fixed in renderPrepare
    }}
    renderPrepare={(_, criteria) => {
        let rows = applyFilterAndSort(model.employees, criteria);
        if (criteria.pagination != null) {
            // fix the filtered pagination by MUTATING criteria.pagination in place
            criteria.pagination.totalItems = rows.length;
            criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / (criteria.pagination.pageSize ?? 5)));
            criteria.pagination.pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
        }
        return rows;
    }}/>
```

- **混合**：模糊/过滤/排序仅应用于当前页；返回处理后的行并保持 `criteria.pagination` 不变。

分页修正契约：通过**就地修改 `criteria.pagination`** 写入过滤后的总计和范围有效的页码——绝不要替换对象。`renderPrepare` 返回后，表格会将 criteria 分页与分页模型比较并静默写回任何差异，然后重新绘制底栏——criteria 的 `pageSize` 会先与分页模型的当前值对齐，因此写回从不改变它；在过滤器替换行集后，分页栏会无需额外工作就显示修正后的页码和总计。保持修正幂等（`renderPrepare` 在每次渲染时运行）：钳制，绝不重置——无条件的 `pageNumber = 1` 会吞掉页面导航。而且一旦过滤后的总计存在于分页模型中，自动的页大小修正就不再匹配（`totalItems` 不再等于整个数据集长度）——上面的钳制已经覆盖了该路径。

### 排序与过滤声明

- `sortColumns`：`HxTableSortColumns`（`HxTableSortColumn[]`）——`{ key, text, defaultMethod?: 'asc' | 'desc' }`。`key` 在排序 criteria 中标识该列；`defaultMethod` 初始化初始方向。
- `filterColumns`：`HxTableFilterColumns`（`HxTableFilterColumn[]`）——`{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`。`type` 选择弹出层编辑器和值的形态：`words`——自由文本，空格分隔备选项，逗号将它们以 and 组合，默认值会去除首尾空白并转为小写，空白表示无值；`select` / `m-select`——从 `options` 中选择（缺少 `options` 会将列降级为 `words`），单个或多个选项值；`range`——定义区间的两个值（`between` = 区间内，`not-between` = 区间外）；边界会去除首尾空白，空白表示无值，当过滤弹出层确认时，两个边界都为空的区间行会被丢弃。`defaultMethod` 默认为 `match`（`range` 时为 `between`）；`defaultValue` 初始化初始 criteria。
- `fuzzyFilter`：`HxTableFuzzyFilterMode`，默认 `'none'`——模糊过滤触发模式（`'none'` / `'enter'` / `'enter+blur'` / `'change'`，语义见上面的 props 行）。也可通过 `configHxTable` 全局设置。无论何种模式，提交的文本都会按 words 语法（空格 = 备选项，逗号 = and）解析为 `HxTableFuzzyCriteria`，并像任何其他交互一样驱动 criteria 管道。

### 工具栏

当至少声明了 `sortColumns` / `filterColumns`（非空数组）之一，或 `fuzzyFilter !== 'none'` 时，工具栏会渲染在内容上方；否则完全不渲染工具栏。它有两行：

- **Criteria 行**——模糊输入框（启用时）、排序按钮和过滤按钮。
- **已应用 criteria 行**——当排序或过滤 criteria 处于活动状态时渲染：每个已应用的排序列一个徽标（带升序/降序图标），每个已应用的过滤器一个徽标（方法标签 + 值），外加一个清除 criteria 的按钮。清除会移除排序和过滤 criteria，但保留模糊文本；发出的 criteria 类型取决于存在的内容（`'clear-sort-and-filter'`、`'sort-change'` 或 `'filter-change'`）。

排序弹出层编辑一个有序的列列表：每列的升序/降序切换、上移/下移、逐行清除、添加列选择器，以及确认 / 取消 / 清除按钮。确认会应用 `'sort-change'`，并且仅当处理器 resolve 时才关闭弹出层——被拒绝的 `onCriteriaChanged` 会让弹出层保持打开并保留暂存的编辑。过滤弹出层与此类似：添加列选择器、受列类型限制的方法下拉框（`match` / `not-match` 与 `between` / `not-between`）、按类型的值编辑器（文本输入框、`HxSelect` / `HxMSelect`，或两个区间边界输入框）、确认时丢弃全空的区间行，以及具有相同"resolve 时关闭"行为的确认 / 取消 / 清除。

### 工具栏与弹出层 i18n Key

| Prop | 默认值 | 用途 |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | 排序弹出层添加列选择器，没有剩余列 |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | 排序弹出层添加列标签 |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | 排序弹出层选择器，选项为空 |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | `Apply` / `Discard` / `Clear` keys | 排序弹出层底栏按钮 |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | Words/select/m-select 方法标签 |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | Range 方法标签 |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | 过滤弹出层添加列选择器，没有剩余列 |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | Words 值输入框 placeholder |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | 过滤弹出层添加列标签 |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | 过滤弹出层选择器，选项为空 |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | `Apply` / `Discard` / `Clear` keys | 过滤弹出层底栏按钮 |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | 已应用 criteria 行的清除按钮 |

### 底栏

`footerLayout` 将分页栏和操作按钮放在底栏的两侧：`'page-end'`（默认）将分页放在末尾、按钮放在起始，`'page-start'` 交换它们。底栏仅在表格布局初始化后渲染，与表头和主体一起；当既没有分页也没有任何底栏按钮时，底栏隐藏。

分页 props 会转发给 `HxPagination`（[参见 HxPagination](/components/pagination)），但 `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` 除外——它们在此不被接受，而是通过 `onCriteriaChanged` 路由。`keepPageNumberWhenSizeChange`（默认 `true`）控制客户端页大小变更时页码的自动调整——`true` 保留当前页（超出范围时钳制到最后一页），`false` 总是返回第 1 页；只要 `totalItems` 仍等于整个数据集长度，该调整就适用（参见 `renderPrepare` 下的注意事项）。客户端模式下，行号列跨页延续；服务端模式下，每页从 `1` 重新开始。客户端模式下，渲染前分页模型中必须存在 `totalPages` / `totalItems`。

`buttons` 启用内置操作；每个操作仅在启用时渲染（任意两个或更多会组合到按钮栏中）：

| 字段 | 类型 | 描述 |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | 向模型添加一行——空对象，或工厂函数返回的对象——并将其就地渲染 |
| `removeSelectedRows` | `boolean` | 删除删除队列中的行 |
| `removeRenderedRows` | `boolean` | 删除当前渲染的行（当前页） |
| `removeAllRows` | `boolean` | 清空模型 |
| `custom` | `ReactNode` | 渲染在内置按钮旁边的额外内容 |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | 每个按钮标签的 i18n key 或节点；全局默认值位于 `HxTableDefaults` 和 `configHxTable` 中 |

选择用于删除的行存在于通过 `HxTableContext` 暴露的表格级删除队列中：`selectToRemoveQueue(rows, selected)`、`askSelectedOfRemoveQueue(callback)`、`askIfRowIsSelectedOfRemoveQueue(row, callback)` 和 `askRenderedRows(callback)`。`HxTableBodyRowContext` 为渲染在行内部的内容暴露 `selectToRemoveQueue(selected)`、`isSelectedOfRemoveQueue(callback)`、`rowData()` 和 `remove()`。每次请求队列时都会将其剪除到当前数据集；`acrossPagesRemoveQueue` 还决定在其他页面上选中的行是保留在队列中，还是只保留当前页的行。

行和表头的选择控件以预定义组件的形式提供，可直接在 `columns` / `headers` 中使用：

- `HxTableRowSelectToRemoveQueue`——用于行单元格的复选框，切换该行的删除队列成员资格；`HxTableRowSelectToCategory({name})` 对命名类别执行相同操作。
- `HxTableHeaderSelectToRemoveQueue`——用于选择列表头的全选复选框，覆盖当前页的行；当行被选中、添加、删除或页面变化时，它会重新派生其状态。`HxTableHeaderSelectToCategory({name})` 为类别提供对应的版本。

选择可以从两个视角驱动，且每个都监听另一个的事件：

- **行视角**——`selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` 改变具体的行，通常是一行。以这种方式行动的控件（行复选框）监听渲染事件 `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`。
- **渲染行视角**——`selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` 改变每个当前渲染的行。以这种方式行动的控件（表头全选复选框）监听行事件 `onSelectToRemoveQueue` / `onSelectToCategory`。

因此变更永远不会回到发起它的一方：批量选择不会发出行事件，单行选择不会发出渲染事件。

命名类别通过 `HxTableContext` 以 `selectToCategory(rows, name, selected)`、`askIfRowIsSelectedOfCategory(row, name, callback)`、`askSelectedRowsOfCategory(name, callback)` 和 `clearRowsOfCategory(name?)` 暴露；`HxTableBodyRowContext` 暴露限定于当前行的同一组方法。

## 行悬停

悬停任意正文单元格会高亮它所属的整个数据行（即使跨越垂直合并的单元格，行也保持其悬停背景）。在其自身单元格之间移动时，指针下的行也保持高亮。

当存在嵌套单元格或分组单元格时，行会拆分为三个悬停区域，每个区域可独立高亮：

- **标准单元格**（包括行号/操作符单元格）始终作为一行一起高亮。
- **分组单元格**始终独立悬停：悬停分组单元格只高亮该行的分组单元格，绝不高于它的标准单元格或低于它的嵌套单元格。
- **嵌套单元格**：由两个悬停 props 控制。

  | `nestedRowIndependentHover` | `nestedRowHover` | 悬停标准行 | 悬停嵌套单元格 |
  |---|---|---|---|
  | `true`（默认） | `true` | 仅标准单元格 | 嵌套单元格 + 操作符单元格 |
  | `true`（默认） | `false` | 仅标准单元格 | 标准单元格（与悬停标准行相同） |
  | `false` | `true` | 标准单元格 + 嵌套单元格 | 标准单元格 + 嵌套单元格（一个完整区域） |
  | `false` | `false` | 仅标准单元格 | 标准单元格（与悬停标准行相同） |

## 表格上下文

表格参与层级上下文链（参见 [Hooks](/components/hooks)）：`HxTableProvider`、`HxTableBodyProvider`，以及逐行 / 逐单元格的 `HxTableBodyRowProvider` / `HxTableBodyCellProvider` 分别注册 `HxTableContext`、`HxTableBodyContext`、`HxTableBodyRowContext` 和 `HxTableBodyCellContext`。表格根、主体起始标记和每个正文单元格都绑定各自的 DOM 元素，因此从单元格内部进行 DOM 侧查找可以解析单元格和表格上下文；行和主体层级只能通过 React 链到达（行和主体都没有自己的 DOM 节点）。

`HxTableBodyContext` 拥有嵌套行展开状态，以 `ERO.revoke` 后的原始行对象为键——同一行的代理数据与原始数据共享一个条目。`useHxTableBody` 暴露 `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`；行和单元格上下文暴露 `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow`，供渲染在单元格内部的内容查询和切换其行——行号列中的展开/折叠操作符委托给相同的方法。`findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` 从 `HxContext` 解析上下文。

## 附加行为

- `fixedStartColumns` 将行号列计为网格第 1 列。
- `renderAsForm` 禁用行悬停。
- `pagination` 转发除三个变更回调之外的每个 `HxPaginationProps`：`$model`（默认为表格模型）、`$field`、`read`、`write`、`allowedPageSizes`（默认 `[20]`）、`showPageSize`、`loading` 以及 i18n key。
- `configHxTable` 还接受 `headerCellIndent` / `bodyCellIndent`（默认 `'sm'`）。
- barrel 导出 `HxTable`、`HxTableType`、`configHxTable`、`HxTableSettings`、`table/types.ts` 中的每个类型，以及上下文链——`HxTableProvider` / `useHxTable`、`HxTableBodyProvider` / `useHxTableBody`、`HxTableBodyRowProvider` / `useHxTableBodyRow`、`HxTableBodyCellProvider` / `useHxTableBodyCell`，外加它们定义的上下文和 criteria 类型。`HxTableBody`、`HxTableToolbar`、`HxTableFooter` 以及其他内部组件不会被导出。

## 原生 DOM 事件

通过 `HxHtmlElementProps` 转发的所有标准 `<div>` 事件。

## 全局配置

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## 列宽

每一列都声明了 `width`，而表格本身没有声明：表格宽度恰好是列宽之和（48 + 90 + 140 + 160 + 80 = 518），不会拉伸以填满容器。

## 固定表格宽度

相同的列，但表格自身声明了 `width: 700px`。声明的宽度变为最小值：剩余的 180px 平均分配给四个数据列（每列 +45），而行号列保持上限 48。

## 多行表头

表头跨 `rows` / `cols` 合并；后续表头行中的单元格声明其起始 `row`。网格会将它们合并为分组的列标题。

## 嵌套行

追加一个 `{nested: true}` 单元格可将每个数据行变为可展开行。启用 `rowIndex` 时，+/− 操作符与行号列共用。

## 分组行

`columns` 函数可以在特定行下方追加分组单元格：标准单元格遵循列网格，`fullLine` 单元格占据整行宽度。

## 分页

`pagination` 将底栏分页器接入表格。切片发生在表格主体中；`renderPrepare` 返回完整的（已过滤）行，并就地修正 criteria 对象上的总计。

## 内置底栏按钮

`buttons` 启用预定义的底栏操作——它们渲染为按钮栏并直接作用于绑定的模型：`addInlineRow`（追加一行，可选地来自工厂函数）、`removeSelectedRows`（由行复选框填充的删除队列）、`removeRenderedRows`（当前页）以及 `removeAllRows`。`custom` 可在它们旁边插入额外内容。

## 水平滚动

使用固定的前导列时，网格水平滚动，而前几列保持固定。整行分组单元格占据滚动视口宽度并固定在内联起始边缘，因此内容在其下方滚动时标签仍然可见。

#### Demo: add-remove

```tsx
import {ERO} from '@hxbl/data';
import {
	HxButton,
	HxLabel,
	HxTable,
	HxTableHeaderSelectToRemoveQueue,
	HxTableRowSelectToRemoveQueue
} from '@hxbl/components';

let sequence = 3;

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		buttons={{
			addInlineRow: () => {
				const current = sequence++;
				return {id: `A${String(current).padStart(3, '0')}`, name: `Employee ${current}`, department: 'Engineering'};
			},
			removeSelectedRows: true,
			removeRenderedRows: true,
			removeAllRows: true,
			custom: <HxButton text="Export" variant="ghost"/>
		}}
	/>
);
```


#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: fixed-columns

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', location: 'Shanghai', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', location: 'Beijing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', location: 'Shenzhen', score: 85}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			fixedEndColumns={1}
			headers={[
				{title: 'ID', width: 120},
				{title: 'Name', width: 160},
				{title: 'Department', width: 200},
				{title: 'Location', width: 180},
				{title: 'Score', width: 90}
			]}
			columns={[
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="department"/>},
				{content: <HxLabel $field="location"/>},
				{content: <HxLabel $field="score"/>}
			]}
		/>
	</div>
);
```


#### Demo: fixed-table-width

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		style={{width: 700}}
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: grid-lines

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85},
		{id: 'A004', name: 'David', department: 'Engineering', score: 64}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		style={{width: 640}}
		columnGridLines
		rowGridLines
		stripeRow={false}
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: groups

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Score', width: 100}
		]}
		columns={(_model, _rows, row) => {
			const std = [
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="score"/>},
				{nested: true, content: <HxLabel $field="detail"/>}
			];
			const score = (row as {score?: number}).score ?? 0;
			if (score < 80) {
				return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
			}
			if (score >= 90) {
				return [...std, [{fullLine: true, content: `Excellent score (${score})`}]] as unknown as HxTableRtColumnCells;
			}
			return std as unknown as HxTableRtColumnCells;
		}}
	/>
);
```


#### Demo: horizontal-scroll

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			headers={[
				{title: 'ID', width: 180},
				{title: 'Name', width: 260},
				{title: 'Department', width: 260},
				{title: 'Score', width: 140}
			]}
			columns={(_model, _rows, row) => {
				const std = [
					{content: <HxLabel $field="id"/>},
					{content: <HxLabel $field="name"/>},
					{content: <HxLabel $field="department"/>},
					{content: <HxLabel $field="score"/>},
					{nested: true, content: <HxLabel $field="detail"/>}
				];
				const score = (row as {score?: number}).score ?? 0;
				if (score < 80) {
					return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
				}
				return std as unknown as HxTableRtColumnCells;
			}}
		/>
	</div>
);
```


#### Demo: multiheader

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', age: 32, department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', age: 41, department: 'Marketing', score: 78}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', rows: 2, width: 64},
			{title: 'Person', cols: 3},
			{title: 'Score', rows: 2, width: 100},
			{title: 'Name', row: 2},
			{title: 'Age', row: 2},
			{title: 'Department', row: 2}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="age"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: nested

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', detail: 'Joined 2019 · Team lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', detail: 'Joined 2021 · Remote · Part-time'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{nested: true, content: <HxLabel $field="detail"/>}
		]}
	/>
);
```


#### Demo: pagination

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const employees = Array.from({length: 23}, (_, index) => ({
	id: `A${String(index + 1).padStart(3, '0')}`,
	name: `Employee ${index + 1}`,
	department: index % 2 === 0 ? 'Engineering' : 'Marketing'
}));

const model = ERO.reactive({
	employees,
	pagination: {pageNumber: 1, pageSize: 5, totalPages: 5, totalItems: employees.length}
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		rowIndex
		pagination={{$model: model, $field: 'pagination', allowedPageSizes: [5, 10]}}
		onCriteriaChanged={async () => void 0}
	/>
);
```


#### Demo: select-category

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToCategory, HxTableRowSelectToCategory} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToCategory name="approve"/>, width: 40},
			{title: <HxTableHeaderSelectToCategory name="archive"/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToCategory name="approve"/>},
			{content: <HxTableRowSelectToCategory name="archive"/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: select-remove

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToRemoveQueue, HxTableRowSelectToRemoveQueue} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: sort-filter

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

interface Person {
	id: string;
	name: string;
	department: string;
	score: number;
}

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Engineering', score: 85},
		{id: 'A004', name: 'David', department: 'Finance', score: 64},
		{id: 'A005', name: 'Eve', department: 'Marketing', score: 96}
	]
});

const cellText = (row: Person, key: string) => String((row as unknown as Record<string, unknown>)[key] ?? '').toLowerCase();
const matchesFuzzy = (row: Person, fuzzy: unknown) => {
	const contains = (term: unknown) => cellText(row, 'name').includes(String(term).toLowerCase())
		|| cellText(row, 'department').includes(String(term).toLowerCase())
		|| cellText(row, 'id').includes(String(term).toLowerCase());
	const groups = Array.isArray(fuzzy) ? fuzzy : [fuzzy];
	return groups.some(group => Array.isArray(group) ? group.every(contains) : contains(group));
};
const matchesFilter = (row: Person, filter: {key: string; method?: string; value?: unknown}) => {
	const method = filter.method ?? 'match';
	const value = filter.value;
	if (method === 'between' || method === 'not-between') {
		const [low, high] = (Array.isArray(value) ? value : []) as Array<string | undefined>;
		const number = Number((row as unknown as Record<string, unknown>)[filter.key]);
		const inRange = (low == null || low === '' || number >= Number(low)) && (high == null || high === '' || number <= Number(high));
		return method === 'between' ? inRange : !inRange;
	}
	const terms = (Array.isArray(value) ? value.flat() : [value]).filter(term => term != null && String(term).trim() !== '');
	if (terms.length === 0) {
		return true;
	}
	const hit = terms.some(term => cellText(row, filter.key).includes(String(term).toLowerCase()));
	return method === 'match' ? hit : !hit;
};

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
		sortColumns={[
			{key: 'name', text: 'Name'},
			{key: 'score', text: 'Score', defaultMethod: 'desc'}
		]}
		filterColumns={[
			{
				key: 'department', text: 'Department', type: 'select',
				options: [
					{value: 'Engineering', label: 'Engineering'},
					{value: 'Marketing', label: 'Marketing'},
					{value: 'Finance', label: 'Finance'}
				]
			},
			{key: 'score', text: 'Score', type: 'range'}
		]}
		fuzzyFilter="enter+blur"
		onCriteriaChanged={async () => void 0}
		renderPrepare={(tableModel, criteria) => {
			let rows = [...tableModel.employees] as unknown as Array<Person>;
			const sort = criteria.sort?.[0];
			if (sort != null) {
				const direction = sort.method === 'desc' ? -1 : 1;
				rows.sort((left, right) => {
					const a = (left as unknown as Record<string, unknown>)[sort.key];
					const b = (right as unknown as Record<string, unknown>)[sort.key];
					if (typeof a === 'number' && typeof b === 'number') {
						return (a - b) * direction;
					}
					return String(a).localeCompare(String(b)) * direction;
				});
			}
			if (criteria.fuzzy != null) {
				rows = rows.filter(row => matchesFuzzy(row, criteria.fuzzy));
			}
			for (const filter of criteria.filter ?? []) {
				rows = rows.filter(row => matchesFilter(row, filter));
			}
			// the preparer's row type is generic; the demo rows are structurally compatible
			return rows as never[];
		}}
	/>
);
```
