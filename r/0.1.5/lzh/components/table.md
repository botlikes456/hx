# 表

## 基本用法

数据表，能容多行表头、单元格之并、嵌套之行、群行，及可选之行序数列。其状为 `<div>`，以 CSS 网格布局。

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

| Prop | 类型 | 默认 | 说明 |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | 表头单元格；须成完璧之矩阵（见下） |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | 列单元格，或按数据行返其单元格之函数 |
| `fixedStartColumns` | `number` | — | 行内起缘横向滚动时固定（粘滞）之首列数；`0` 视为关 |
| `fixedEndColumns` | `number` | — | 行内末缘横向滚动时固定（粘滞）之尾列数；`0` 视为关 |
| `rowIndex` | `boolean` | `false` | 显示行序数列 |
| `rowIndexMinWidth` | `number` | `40` | 行序数列之最小宽（px） |
| `rowIndexMaxWidth` | `number` | `48` | 行序数列之最大宽（px）；小于 `rowIndexMinWidth` 时见略 |
| `border` | `boolean` | `true` | 显示边框 |
| `borderRadius` | `HxBorderRadius` | `'md'` | 圆角 |
| `columnGridLines` | `boolean` | `false` | 列间显示列网格线 |
| `rowGridLines` | `boolean` | `false` | 数据行间显示行网格线（见 [网格线](#grid-lines)） |
| `stripeRow` | `boolean` | `true` | 显示隔行背景 |
| `scrollHeight` | `number` | — | 表头与表体之最大高（px）；内容越之则现竖滚动条，滚动时表头粘于顶 |
| `renderAsForm` | `boolean` | `false` | 受一对象为单行，以拟表单之渲染；常与 `ignoreHeaders` 并用。对象则渲为一行，数组则如常行而禁行悬停，null／undefined 视为数组（空则显无数据之行） |
| `nestedRow` | `boolean` | `false` | 表可否含嵌套单元格；`columns` 函数返含嵌套单元格之格时须设 `true`（静态 `columns` 数组自检） |
| `nestedRowOperatorWidth` | `number` | `32` | 展开／收起之操作列宽（px），其不共行序数列时用之 |
| `nestedRowHover` | `boolean` | `false` | 嵌套行是否自有悬停之高亮。`true`（且 `nestedRowIndependentHover`）：悬停嵌套格则与之并操作格俱亮；`true`（不独立）：嵌套格入常行之高亮；`false`：悬停嵌套格则亮常格 |
| `nestedRowIndependentHover` | `boolean` | `true` | 嵌套行之悬停是否独立于常格（双向）；群格恒独立悬停 |
| `ignoreHeaders` | `boolean` | `false` | 略表头之渲（首网格行为表体行） |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | 无数据行之文或 i18n 键 |
| `pagination` | `HxTablePaginationProps<PT>` | — | 渲页脚之分页栏（[见下](#pagination-sort-and-filter)） |
| `buttons` | `HxTableButtonsProps` | — | 页脚之操作钮与自定义内容（[见下](#footer-bar)） |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | 页脚之布局：`'page-end'` 置分页于末而钮于首，`'page-start'` 反之 |
| `acrossPagesRemoveQueue` | `boolean` | `true` | 移除之队是否留他页所选之行；`false` 则队中唯留当前页之行 |
| `sortColumns` | `HxTableSortColumns` | — | 可排序之列及其初向（[见下](#pagination-sort-and-filter)） |
| `filterColumns` | `HxTableFilterColumns` | — | 可筛之列及其初值（[见下](#pagination-sort-and-filter)） |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | 模糊筛之触发式：`'none'`／`'enter'`／`'enter+blur'`／`'change'`（[见下](#pagination-sort-and-filter)） |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | 模糊输入占位之文或 i18n 键（[见下](#pagination-sort-and-filter)） |
| `sortPopupZIndex` | `number` | — | 排序弹窗之 z-index |
| `sortPopupGapToEdge` | `number` | — | 排序弹窗与视口边缘之最小隙 |
| `filterPopupZIndex` | `number` | — | 筛弹窗之 z-index |
| `filterPopupGapToEdge` | `number` | — | 筛弹窗与视口边缘之最小隙 |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | 分页／排序／筛条件之变更处理器——即取数之钩子，可略——resolve 则受其变，reject 则回滚（[见下](#pagination-sort-and-filter)） |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | 由模型与当前条件导出所渲之行（[见下](#pagination-sort-and-filter)） |
| `$model` | `HxObject<T>` | — | **必填。** 响应式模型（自传于子） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **必填。** 模型字段路径 |

## HxTableHeaderCell

| 字段 | 类型 | 说明 |
|-------|------|-------------|
| `title` | `ReactNode` | 表头之题 |
| `width` | `string \| number` | 列轨之宽。数为 `minmax(<n>px, auto)`（为最小，故列可长）；含 CSS 函数调用（`minmax()`、`fit-content()`、`calc()` 等）、以 `fr` 终、或含 `auto` 之字符串，径用为轨；他字符串则成 `minmax(<width>, auto)` 轨之最小 |
| `indent` | `HxPadding` | 单元格之行内内距 |
| `row` | `number` | 行号（自 1 起）；非首行之格必填 |
| `col` | `number` | 列号（自 1 起）；默认依声明之序 |
| `rows` | `number` | 格所跨之行数；唯 ≥ 2 时须之 |
| `cols` | `number` | 格所跨之列数；唯 ≥ 2 时须之 |

无 `tipTitle`／`tipContent` 之字段；若需提示，则嵌 tooltip 于 `title` 之节点。`minWidth` 与 `maxWidth` 虽见于类型，然布局**不用**之——定尺寸者唯 `width` 耳。

表头须成矩阵。空缺自以空之辅格填之；重叠之格见略，并以错记于控制台。

## HxTableColumnCell

`columns` 之每项（或 `columns` 函数所返者），述每数据行之一表体格：`content`（以行模型介其间而渲）、`indent` 为行内内距，及与表头格同之并合字段：`row`、`col`、`rows`、`cols`。列数须合 `headerColumnCount`；并合之格须在表头矩阵之内。

## 嵌套之行与群行

`columns` 为函数时，所返之格可于某数据行之下附益他行。此于静态 `columns` 数组不可见——群格通常唯施于若干行，非尽行之也。

### 嵌套之格

于所返数组之末附一 `nested: true` 之元（类型 `HxTableNestedCell`），则每数据行之下皆增一可展之嵌套行。嵌套之格跨诸列，唯除首列（展开／收起之操作格）：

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

- 展开／收起之操作符（+/−）于 `rowIndex` 开时共行序数列；不然则插一宽 `nestedRowOperatorWidth` px 之操作列为首列。
- 操作符共行序数列时，悬停之则行号易为操作之图标；否则显行号。
- 嵌套行收则高为零；展则行长。表有嵌套之格而无 `rowIndex` 列时，`nestedRow` 须设 `true`（`rowIndex` 开，或有静态 `columns` 数组，则自检之）。

### 群格

于所返之格末再附一数组，则常行之下增一群行。其数组含常群格（朴素之 `HxTableColumnCell`，循表之列网格，含行序列／操作列）及可选之满行群格：

- **常群格**——朴素之 `HxTableColumnCell`；如常行置于列网格，支 `cols`／`rows` 之并与 `content`。
- **满行群格**——以 `fullLine: true` 声明（类型 `HxTableGroupFullLineCell`）；自取诸列，略 `col`／`cols`，而恒粘于行内起缘（其宽设为全表之宽，故横向滚动时仍完然）。
- 群格跨多行（`rows >= 2`，或数满行格相叠）时，其始于非首行之格须设 `row`（自 1 起，**于群格之内自 1 复始**，不问常格占几行）。
- 常格与满行格可相杂：常格成群之首线，每满行格则各占其后一整线。
- 群格附于嵌套格之后（二者俱在时），而群行唯施于所生之数据行。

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

## 竖向滚动

设 `scrollHeight` 则限表之内容（表头与表体）之高（px）；内容越之则现竖滚动条。滚动时表头仍见：表头之格粘于滚动容器之顶（每表头行之格各持其粘滞之偏，故支多行表头）。列之总宽越表宽时，列亦可横向溢出；表头随之横滚。`rowIndex` 开时，行序数列于横向滚动之际粘于行内起缘（其表头格覆于他粘顶之表头格，诸格叠于常表体格之上）。`fixedStartColumns`／`fixedEndColumns` 以前后 N 列钉于行内起缘／末缘，其法亦然（按网格列而计，故通于多行表头与并合之格）；末固定列之界以较强之 `--hx-border-color-fix` 边色绘之，以别于常网格线。无数据之行跨诸列，亦粘于行内起缘，滚动而其悬停之域仍完。

### 固定之列

`fixedStartColumns` 与 `fixedEndColumns` 计网格之列，含行序数列。其例钉行序列与 ID 列于起，钉 Score 于末；横滚其表，可见其守位不移。

## 网格线

`columnGridLines` 与 `rowGridLines` 于网格之内缘绘细线：

- **列网格线**行于列间；末列之外缘不绘。
- **行网格线**（`rowGridLines`）行于数据行间。末数据行之下缘不绘——其界已为表之本底缘，若更绘行网格线则重矣。
- 格之未及其行模板之块末者（纵并之格所跨网格行多于其邻），恒自绘其底边。此乃格自有之界，非网格线，故无设可易；虽在末数据行之内亦见，盖其底乃纵跨之内，非表之底缘也。

## 分页、排序与筛选

分页、排序与筛选合为一**条件之管**：props 声明之，二函数驭之。

- `pagination`／`sortColumns`／`filterColumns`——声明页脚之栏、可排之列与可筛之列，及其初条件（分页之值读自分页模型，排序之向取各列之 `defaultMethod`，筛之值取各列之 `defaultValue`）。
- `fuzzyFilter`——模糊筛之触发式：`'none'` 不渲模糊输入；`'enter'` 唯按 Enter 而提交；`'enter+blur'` 于文变后失焦亦提交（故离字段后，所见之文恒合所施之条件）；`'change'` 于键入时防抖而提交（宜于客户端，费于服务端）。按 Enter 者，IME 安全（确认组合之 Enter 不提交）且防抖，故连按合为一变。`'change'` 与 Enter 之防抖为 200 ms；`'enter+blur'` 之失焦提交即发，且唯文异于末次所提交之值时。
- `fuzzyPlaceholderKey`——模糊输入中所显之文或 i18n 键；亦可由 `configHxTable` 设之。默认（`~HxCommon.TableFuzzyPlaceholder`）以「enter to search」终——若 `fuzzyFilter` 之式不于 Enter 时提交（`'change'`），则假 `configHxTable` 或此 prop 调其辞；存一全局之辞，胜于逐表之覆。
- `onCriteriaChanged`——变更之处理器，每条件之变皆发。可略：分页栏依 `pagination` 之声明而渲，工具栏依 `sortColumns`／`filterColumns`／`fuzzyFilter` 之声明而渲，不问此处理器。无之则不取数——条件之变皆留于本地（客户端之截与 `renderPrepare`）；服务端之表则供之。
- `renderPrepare`——由模型与当前条件导出所渲之行。

`pagination`／`sortColumns`／`filterColumns`／`fuzzyFilter` 于初渲时种其管；后渲改之亦所支持。表调停所施之条件：其定义尚存者留之，定义已亡者（或其筛型已易者）削之，模糊与分页之声明已亡者去之，分页之声明忽现者种之。所施之条件果变，则经 `onCriteriaChanged` 发一 `'props-change'` 之条件变，而工具栏与表体重绘。然宜尽量守其声明为静态——每变则须取数（若供处理器），且行内重构之对象将于每宿主重渲时触发（微末之）调停。

### 条件之管

每一变（页大小、页号、排序、筛选、模糊，或声明 props 之变）皆生一条件之快照 `HxTableDataCriteria`——所变之部加以迄今所积：

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

其快照传于 `onCriteriaChanged($model, data, context)`：

- **快照可改**——处理器中所调（如取数后重算 `totalPages`）者，存于所施之条件。
- **Resolve** 则受之：条件更新，而表体依之重渲。
- **Reject** 则罢之：交互回滚，而前条件仍留。

渲染之时，表体以当前条件行 `renderPrepare($model, data, context)`，然后依分页模型之值截其所返之行——页号越界则退归末页（二十五项，第五页，大小十 → 末五项）。

易页——以页号或以页大小——亦复内容之滚动于顶与行内起缘。筛、排、模糊之变则守其当前之位：其结集通常就地而变，而浏览器唯于新内容不复及远时截其位。

### onCriteriaChanged

变更之处理器，**每**条件之变皆发——页大小、页号、排序、筛选、模糊及声明 props 之变（`type: 'props-change'`）。Resolve 则受其变；reject 则罢而滚之（取数败则守前页）。快照可改，且于下次表体渲后，表较条件之分页与分页模型，默然书其异而归——故于 `data.pagination` 所正（总数、正后之页号），不劳而见于页脚之栏。

其书之法，视数据所在：

- **服务端**（模型持一页）：取新行入于模型，然后正快照之总数——若所请之页越之，并正其页号。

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

- **客户端**（模型持其全）：通常唯 resolve 而已——排序、筛选、模糊与页号之变皆不易其数据集，页大小之变则于 `totalItems` 仍等全数据集之长时自正之（见 `renderPrepare` 下之戒）。其实功在 `renderPrepare`（见下）。
- **混合**（行取自服务端，模糊／筛／排施于当前页于本地）：resolve 而令 `renderPrepare` 行其本地之功。

注：模型唯持一页，故服务端之截将 `pageNumber` 截为 `1`，行序数列逐页皆自 `1` 复始——唯客户端之式越页而续。处理器若终不正其总数，则分页栏仍守其前值。

### 并发

一时唯有一条件变之请在于途。条件之快照于变始时读于所施之条件，而于 `onCriteriaChanged` resolve 后书归；远端之响应或后先失序。故首请未竟而次变至者，**即见拒**：其回调受 `false` 与一错，所施之条件不触，而表体不复绘。

拒而不队者：队亦终为「首请成，次请败」，且无可守之终极态可退——次请之的未施，而起之之控已示之矣。

诸源见拒时之所行：

- **分页**——`HxPagination` 以页号／页大小复归交互前之值，故所显之值恒合所施之条件。其变在途时，复以载入之覆（`pointer-events: auto`）蒙其栏，并于页号与页大小之择设 `data-hx-temporary-paralysis`，故次变终不能自界面而起。
- **排序／筛选**——弹窗仍开，而无所施；本地编辑之态仍存，故用户可后复确认。清排序／筛亦同。
- **模糊**——见[模糊之歧](#the-fuzzy-divergence)。

声明 props 之变（`type: 'props-change'`）故不为所守所阻：此乃大变，阻之则表滞于陈条件。其或与同窗所起之用户请相叠；此所容也。

### 见拒之覆

每见拒之变，皆示覆 `HxTableCriteriaChangeRequestRejected`，出诸 `@hxbl/components`。示一 id 无模板之覆，默然无效，故应用未择入之前，此无所费：

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- 每一见拒之操作示一覆——弹窗确认之一击，或每 200 ms 窗内之一防抖模糊提交。
- 覆之 `$model` 持 `{type}`（`'page-number-change'`、`'sort-change'`、`'fuzzy-change'` 等），故模板可依源而异其辞。
- 宜设散去之迟：无之，则见拒之操作积为轻示，须用户手散。

### 模糊之歧

模糊者，唯其意不可滚之源也，盖其意存于输入之字段，属用户之键入。字段持二值：其文，及 `lastCommittedValue`，即尝图提交之文。提交于呼 `fuzzyChange` 之**前**进 `lastCommittedValue`，故虽变未施亦进。

于是有二途以至同一屏上之态——字段显文 X，而所施之模糊条件仍持旧值：

- **为守所拒**——其请终不及 `onCriteriaChanged`。
- **已发而败**——其请已出而败；表体仍持前模糊文之数据。

二者皆于下次成之模糊提交自正：改其文（`'change'` 式于下次防抖而提交）或复按 Enter。然 `'enter+blur'` 于见拒或败后失焦时**不**复试：失焦之处理器于文等 `lastCommittedValue` 时跳过，而其值已进矣。须改其文或按 Enter。

此歧独立于并发——任何败之模糊请皆留同态——故乃模糊触发器之性，非在途之守之性也。

### renderPrepare

施筛、排与分页而导出表体所渲之行。其行于**每一表体渲**，而受**活**之条件对象——非其副本——此下分页之约所由成也。词与模糊之条件皆**已解析**而至——为 `and`／`or` 之词数组，非所键之文——故 `renderPrepare` 自施匹配之义（筛弹窗唯为显示而重序列之为文）。表复依分页模型之值截其所返之行；页号越界则退归末页（二十五项，第五页，大小十 → 末五项）。

- **服务端**：通常不设——模型已持所显之行；唯为对所取之行逐渲加工而设。
- **客户端**：于全内存数据集施筛与排，返其合者，而正筛后之分页（其约见下）。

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

- **混合**：模糊／筛／排唯施于当前页；返其已理之行，而 `criteria.pagination` 不触。

正分页之约：以**就地改 `criteria.pagination`** 书筛后之总数与合域之页号——切勿易其对象。`renderPrepare` 返后，表较条件之分页与分页模型，默然书归其异，然后重绘页脚之栏——条件之 `pageSize` 先齐于分页模型之当前值，故书归终不易之；筛既易其行集，栏即显正后之页与总数，不劳而然。其正宜幂等（`renderPrepare` 每渲皆行）：唯截，勿重置——无条件之 `pageNumber = 1` 将吞页之导航。且筛后之总数既入分页模型，则页大小之自正不复合（`totalItems` 不复等全数据集之长）——上之截已覆其途。

### 排序与筛选之声明

- `sortColumns`：`HxTableSortColumns`（`HxTableSortColumn[]`）—— `{ key, text, defaultMethod?: 'asc' | 'desc' }`。`key` 于排序条件中识其列；`defaultMethod` 种其初向。
- `filterColumns`：`HxTableFilterColumns`（`HxTableFilterColumn[]`）—— `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`。`type` 择弹窗之编辑器与值之形：`words`——自由之文，空格分其可选，逗号以 and 合之；默认去首尾而小写，空则无值；`select`／`m-select`——择于 `options`（缺 `options` 则降列为 `words`），单选或多选之值；`range`——二值定一区间（`between` 为在内，`not-between` 为在外）；界去首尾，空则无值，二界俱空之区间行于筛弹窗确认时见弃。`defaultMethod` 默为 `match`（`range` 则为 `between`）；`defaultValue` 种其初条件。
- `fuzzyFilter`：`HxTableFuzzyFilterMode`，默 `'none'`——模糊筛之触发式（`'none'`／`'enter'`／`'enter+blur'`／`'change'`，其义见上 props 行）。亦可由 `configHxTable` 全局设之。无论其式，所提交之文皆以词法解析（空格为可选，逗号为 and）为 `HxTableFuzzyCriteria`，而如他交互然驱条件之管。

### 工具栏

工具栏于 `sortColumns`／`filterColumns`（非空之数组）之一，或 `fuzzyFilter !== 'none'` 见声明时，渲于内容之上；不然则工具栏全不渲。其有二行：

- **条件行**——模糊输入（启用时）、排序之钮与筛选之钮。
- **所施条件行**——排序或筛之条件在行时渲之：每所施之排序列一徽（附 asc／desc 之图标），每所施之筛一徽（法之标加其值），另附清条件之钮。清则去排序与筛之条件而留模糊之文；所发条件之型视所存者（`'clear-sort-and-filter'`、`'sort-change'` 或 `'filter-change'`）。

排序之弹窗理一有序之列：每列 asc／desc 之切换、上移／下移与逐行清除、加列之择，及确认／取消／清除之钮。确认施 `'sort-change'`，而唯于处理器 resolve 后闭弹窗——`onCriteriaChanged` 见拒则弹窗仍开，所置之改仍在。筛弹窗亦然：加列之择、依列型而限之法下拉（`match`／`not-match` 对 `between`／`not-between`）、依型之值编辑器（文输入、`HxSelect`／`HxMSelect`，或二界之区间输入）、确认时弃全空之区间行，及确认／取消／清除，其闭于 resolve 之性亦同。

### 工具栏与弹窗之 i18n 键

| Prop | 默认 | 用途 |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | 排序弹窗加列之择，无可加之列 |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | 排序弹窗加列之标 |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | 排序弹窗之择，选项已空 |
| `sortPopupConfirmKey`／`sortPopupCancelKey`／`sortPopupClearKey` | `Apply`／`Discard`／`Clear` 诸键 | 排序弹窗之页脚钮 |
| `filterMatchKey`／`filterNotMatchKey` | `'~HxCommon.TableFilterMatch'`／`TableFilterNotMatch` | 词／择／多择之法标 |
| `filterBetweenKey`／`filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'`／`TableFilterNotBetween` | 区间之法标 |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | 筛弹窗加列之择，无可加之列 |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | 词值输入之占位 |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | 筛弹窗加列之标 |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | 筛弹窗之择，选项已空 |
| `filterPopupConfirmKey`／`filterPopupCancelKey`／`filterPopupClearKey` | `Apply`／`Discard`／`Clear` 诸键 | 筛弹窗之页脚钮 |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | 所施条件行之清钮 |

### 页脚之栏

`footerLayout` 置分页之栏与操作之钮于页脚之两端：`'page-end'`（默认）置分页于末、钮于首，`'page-start'` 反之。页脚唯于表之布局既立之后，与表头、表体俱渲；若既无分页亦无页脚之钮，则页脚隐。

分页之 props 转致 `HxPagination`（[见 HxPagination](/components/pagination)），唯除 `onPageNumberChange`／`onPageSizeChange`／`onPageChanged`——此三不见受于此，而转由 `onCriteriaChanged` 行之。`keepPageNumberWhenSizeChange`（默认 `true`）驭客户端改页大小时页号之自调——`true` 则守当前之页（越界则截于末页），`false` 则恒归第一页；其调行于 `totalItems` 仍等全数据集之长时（见 `renderPrepare` 下之戒）。客户端之式，行序数列越页而续；服务端之式，逐页自 `1` 复始。客户端之式，`totalPages`／`totalItems` 须于渲染前在于分页模型。

`buttons` 择入内置之操作；各唯启用时乃渲（二者以上则聚为按钮栏）：

| 字段 | 类型 | 说明 |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | 增一行于模型——空对象，或工厂所返之对象——而就地渲之 |
| `removeSelectedRows` | `boolean` | 去移除队中之行 |
| `removeRenderedRows` | `boolean` | 去当前所渲之行（当前页） |
| `removeAllRows` | `boolean` | 清其模型 |
| `custom` | `ReactNode` | 渲于内置钮旁之他内容 |
| `addInlineRowKey`／`removeSelectedRowsKey`／`removeRenderedRowsKey`／`removeAllRowsKey` | `ReactNode` | 各钮标之 i18n 键或节点；全局之默认在 `HxTableDefaults` 与 `configHxTable` |

所选待去之行，存于表级之移除队，由 `HxTableContext` 而出：`selectToRemoveQueue(rows, selected)`、`askSelectedOfRemoveQueue(callback)`、`askIfRowIsSelectedOfRemoveQueue(row, callback)` 与 `askRenderedRows(callback)`。`HxTableBodyRowContext` 则出 `selectToRemoveQueue(selected)`、`isSelectedOfRemoveQueue(callback)`、`rowData()` 与 `remove()`，以供行内所渲之内容。队于每被问时削至当前数据集；`acrossPagesRemoveQueue` 复定他页所选之行留于其中，抑或唯留当前页之行。

行与表头之择控件，皆以预定义组件供之，宜直用于 `columns`／`headers`：

- `HxTableRowSelectToRemoveQueue`——行格之复选框，切换其行于移除队之属；`HxTableRowSelectToCategory({name})` 于具名之类别亦然。
- `HxTableHeaderSelectToRemoveQueue`——择列之表头的全选框，覆当前页之行；行见择、增、去或易页时，其态重导。`HxTableHeaderSelectToCategory({name})` 于类别亦如之。

择可由二视角驱之，而各听对方之事件：

- **行之视角**——`selectToRemoveQueue(rows, selected)`／`selectToCategory(rows, name, selected)` 变具体之行，通常一行。如此而行之控件（行复选框）听所渲之事件，`onSelectRenderedToRemoveQueue`／`onSelectRenderedToCategory`。
- **所渲行之视角**——`selectRenderedToRemoveQueue(selected)`／`selectRenderedToCategory(name, selected)` 变当前所渲之每一行。如此而行之控件（表头全选框）听行之事，`onSelectToRemoveQueue`／`onSelectToCategory`。

故其变终不复返于发之之一方焉：群择不发行之事，单行择不发所渲之事。

具名之类别由 `HxTableContext` 而出，为 `selectToCategory(rows, name, selected)`、`askIfRowIsSelectedOfCategory(row, name, callback)`、`askSelectedRowsOfCategory(name, callback)` 与 `clearRowsOfCategory(name?)`；`HxTableBodyRowContext` 则出同一组，而限于当前行。

## 行之悬停

悬停任何表体之格，则高亮其所隶之全数据行（行虽越纵并之格，仍持其悬停之底）。指针下之行，移于其诸格之间亦仍高亮。

有嵌套或群格时，行分为三悬停之域，各可自亮：

- **常格**（含行序列／操作格）恒合而亮为一行。
- **群格**恒独立悬停：悬停群格，唯亮其行诸群格，绝不及其上之常格或下之嵌套格。
- **嵌套格**：由二悬停之 prop 驭之。

  | `nestedRowIndependentHover` | `nestedRowHover` | 悬停常行 | 悬停嵌套格 |
  |---|---|---|---|
  | `true`（默认） | `true` | 唯常格 | 嵌套格加操作格 |
  | `true`（默认） | `false` | 唯常格 | 常格（与悬停常行同） |
  | `false` | `true` | 常格加嵌套格 | 常格加嵌套格（一全之域） |
  | `false` | `false` | 唯常格 | 常格（与悬停常行同） |

## 表之上下文

表参与层阶上下文之链（见 [Hooks](/components/hooks)）：`HxTableProvider`、`HxTableBodyProvider`，及逐行／逐格之 `HxTableBodyRowProvider`／`HxTableBodyCellProvider`，注册 `HxTableContext`、`HxTableBodyContext`、`HxTableBodyRowContext` 与 `HxTableBodyCellContext`。表之根、表体之始标，及每一表体之格皆系其 DOM 元，故自格内之 DOM 侧查，得解其格与表之上下文；行与表体之级唯由 React 之链可达（行与表体皆无自有之 DOM 节点）。

`HxTableBodyContext` 主嵌套行展开之态，以 `ERO.revoke` 之原行对象为键——同行之代理与原行数据共一录入。`useHxTableBody` 出 `isNestedRowExpanded`／`setNestedRowExpansionState`／`clearNestedRowExpansionState`；行与格之上下文出 `hasNestedRow`／`isNestedRowExpanded`／`collapseNestedRow`／`expandNestedRow`，以供格内所渲之内容询而切换其行——行序数列之展开／收起操作符委于同法。`findClosestHxTableBodyRow`／`findClosestHxTableBodyCell` 由 `HxContext` 解其上下文。

## 其余之行

- `fixedStartColumns` 以行序数列为网格第一列。
- `renderAsForm` 禁行悬停。
- `pagination` 转致诸 `HxPaginationProps`，唯除三变更之回调：`$model`（默为表之模型）、`$field`、`read`、`write`、`allowedPageSizes`（默认 `[20]`）、`showPageSize`、`loading` 及 i18n 诸键。
- `configHxTable` 亦受 `headerCellIndent`／`bodyCellIndent`（默认 `'sm'`）。
- barrel 出 `HxTable`、`HxTableType`、`configHxTable`、`HxTableSettings`、`table/types.ts` 中之诸型，及上下文之链——`HxTableProvider`／`useHxTable`、`HxTableBodyProvider`／`useHxTableBody`、`HxTableBodyRowProvider`／`useHxTableBodyRow`、`HxTableBodyCellProvider`／`useHxTableBodyCell`，并其定义之上下文与条件诸型。`HxTableBody`、`HxTableToolbar`、`HxTableFooter` 及他内部组件则不出。

## 原生 DOM 事件

尽转 `<div>` 之标准事件，经由 `HxHtmlElementProps`。

## 全局配置

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## 列之宽

每列皆声明 `width`，而表不声明：表之宽恰为诸列之和（48 + 90 + 140 + 160 + 80 = 518），不伸于容器。

## 定表之宽

其列同前，然表自声明 `width: 700px`。所声明之宽乃为最小：余一百八十 px 均分于四数据列（各加 45），而行序数列仍限为 48。

## 多行表头

表头依 `rows`／`cols` 而并；后行表头之格声明其始 `row`。网格并之为群列之题。

## 嵌套之行

附一 `{nested: true}` 之格，则每数据行皆为可展之行。`rowIndex` 开时，+/− 之操作符共行序数列。

## 群行

`columns` 函数可于特定行之下附群格：常格循列网格，`fullLine` 之格取全宽。

## 分页

`pagination` 接页脚之分页器于表。截行之事在表体；`renderPrepare` 返全（筛后）之行，而就地正条件对象之总数。

## 内置之页脚钮

`buttons` 择入预定义之页脚操作——渲为按钮栏，而直作于所系之模型：`addInlineRow`（附一行，或由工厂）、`removeSelectedRows`（行复选框所填之移除队）、`removeRenderedRows`（当前页）与 `removeAllRows`。`custom` 则于其旁置他内容。

## 横向滚动

有固定之首列时，网格横滚而首列钉住。满行群格取滚动口之宽，粘于行内起缘，故内容滚于其下而标仍见。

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
