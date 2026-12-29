# Table

## 基本的な使い方

複数行ヘッダー、セル結合、ネスト行、グループ行、オプションの行インデックス列をサポートするデータテーブル。CSS グリッドレイアウトで `<div>` をレンダリングします。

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

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | ヘッダーセル; 完全なマトリックスを形成する必要があります（下記参照） |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | 列セル、またはデータ行ごとにそれらを返す関数 |
| `fixedStartColumns` | `number` | — | 水平スクロール時にインライン開始端で固定（スティッキー）される先頭列の数; `0` はオフ扱い |
| `fixedEndColumns` | `number` | — | 水平スクロール時にインライン終了端で固定（スティッキー）される末尾列の数; `0` はオフ扱い |
| `rowIndex` | `boolean` | `false` | 行インデックス列を表示 |
| `rowIndexMinWidth` | `number` | `40` | 行インデックス列の最小幅（px） |
| `rowIndexMaxWidth` | `number` | `48` | 行インデックス列の最大幅（px）; `rowIndexMinWidth` より小さい場合は無視 |
| `border` | `boolean` | `true` | ボーダーを表示 |
| `borderRadius` | `HxBorderRadius` | `'md'` | 角の丸み |
| `columnGridLines` | `boolean` | `false` | 列間の列グリッド線を表示 |
| `rowGridLines` | `boolean` | `false` | データ行間の行グリッド線を表示（[グリッド線](#grid-lines) を参照） |
| `stripeRow` | `boolean` | `true` | 行の背景を交互に表示 |
| `scrollHeight` | `number` | — | ヘッダーとボディの最大高さ（px）; コンテンツが超えると垂直スクロールバーが表示され、スクロール中はヘッダーが上部にスティッキーで留まります |
| `renderAsForm` | `boolean` | `false` | 単一の行としてオブジェクトを受け付けてフォームレンダリングをシミュレート; しばしば `ignoreHeaders` と併用。オブジェクトは 1 行としてレンダリングされ、配列は標準の行と同様にレンダリングされますが行ホバーは無効になり、null/undefined は配列として扱われます（空の場合は no-data 行が表示されます） |
| `nestedRow` | `boolean` | `false` | テーブルがネストセルを含む可能性があるか; `columns` 関数がネストセルを含むセルを返す場合は `true` に設定する必要があります（静的な `columns` 配列は自動検出されます） |
| `nestedRowOperatorWidth` | `number` | `32` | 行インデックス列を共有しない場合の展開/折りたたみオペレーター列の幅（px） |
| `nestedRowHover` | `boolean` | `false` | ネスト行が独自のホバーハイライトを持つか。`true`（`nestedRowIndependentHover` あり）の場合: ネストセルをホバーするとオペレーターセルとともにハイライトされます; `true`（独立なし）の場合: ネストセルは標準行のハイライトに参加します; `false` の場合: ネストセルをホバーすると代わりに標準セルがハイライトされます |
| `nestedRowIndependentHover` | `boolean` | `true` | ネスト行のホバーが標準セルとは独立して（双方向に）機能するか; グループセルは常に独立してホバーします |
| `ignoreHeaders` | `boolean` | `false` | ヘッダーのレンダリングをスキップ（最初のグリッド行がボディ行になる） |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | no-data 行のテキストまたは i18n キー |
| `pagination` | `HxTablePaginationProps<PT>` | — | フッターのページネーションバーをレンダリング（[下記参照](#pagination-sort-and-filter)） |
| `buttons` | `HxTableButtonsProps` | — | フッターのアクションボタンとカスタムコンテンツ（[下記参照](#footer-bar)） |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | フッターレイアウト: `'page-end'` はページネーションを末尾に、ボタンを先頭に置き、`'page-start'` は入れ替えます |
| `acrossPagesRemoveQueue` | `boolean` | `true` | 削除キューが他のページで選択された行を保持するか; `false` は現在のページの行のみをキューに保持 |
| `sortColumns` | `HxTableSortColumns` | — | ソート可能な列とその初期方向（[下記参照](#pagination-sort-and-filter)） |
| `filterColumns` | `HxTableFilterColumns` | — | フィルター列とその初期値（[下記参照](#pagination-sort-and-filter)） |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | ファジーフィルターのトリガーモード: `'none'` / `'enter'` / `'enter+blur'` / `'change'`（[下記参照](#pagination-sort-and-filter)） |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | ファジー入力のプレースホルダーのテキストまたは i18n キー（[下記参照](#pagination-sort-and-filter)） |
| `sortPopupZIndex` | `number` | — | ソートポップアップの z-index |
| `sortPopupGapToEdge` | `number` | — | ソートポップアップとビューポートの端との最小間隔 |
| `filterPopupZIndex` | `number` | — | フィルターポップアップの z-index |
| `filterPopupGapToEdge` | `number` | — | フィルターポップアップとビューポートの端との最小間隔 |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | ページネーション/ソート/フィルター条件の変更ハンドラー — fetch フック、オプション — resolve で変更を受け入れ、reject でロールバック（[下記参照](#pagination-sort-and-filter)） |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | モデルと現在の条件からレンダリングする行を導出（[下記参照](#pagination-sort-and-filter)） |
| `$model` | `HxObject<T>` | — | **必須。** リアクティブモデル（子に自動的に伝播） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **必須。** モデルフィールドパス |

## HxTableHeaderCell

| フィールド | 型 | 説明 |
|-------|------|-------------|
| `title` | `ReactNode` | ヘッダータイトル |
| `width` | `string \| number` | 列トラックの幅。数値は `minmax(<n>px, auto)` を生成します（最小値なので列は拡張可能）; CSS 関数呼び出し（`minmax()`、`fit-content()`、`calc()`、…）を含む文字列、`fr` で終わる文字列、`auto` を含む文字列はそのままトラックとして使用されます; それ以外の文字列は `minmax(<width>, auto)` トラックの最小値になります |
| `indent` | `HxPadding` | セルのインライン padding |
| `row` | `number` | 行番号（1 始まり）; 最初の行にないセルでは必須 |
| `col` | `number` | 列番号（1 始まり）; デフォルトは宣言順 |
| `rows` | `number` | セルがスパンする行数; 2 以上の場合のみ必須 |
| `cols` | `number` | セルがスパンする列数; 2 以上の場合のみ必須 |

`tipTitle` / `tipContent` フィールドはありません; 必要なら `title` ノードにツールチップを埋め込んでください。`minWidth` と `maxWidth` は型に宣言されていますがレイアウトでは**適用されません** — サイズを制御するのは `width` のみです。

ヘッダーはマトリックスを形成する必要があります。隙間は空の補助セルで自動的に埋められます; 重複するセルは無視され、コンソールにエラーがログされます。

## HxTableColumnCell

`columns` の各項目（または `columns` 関数が返すもの）は、データ行ごとに 1 つのボディセルを記述します: `content`（行モデルを介在させてレンダリング）、インライン padding 用の `indent`、およびヘッダーセルと同じ結合フィールド（`row`、`col`、`rows`、`cols`）。列数は `headerColumnCount` と一致する必要があり、結合セルはヘッダーマトリックス内に収まる必要があります。

## ネスト行とグループ行

`columns` が関数のとき、返されるセルは特定のデータ行の下に追加の行を追加できます。これは静的な `columns` 配列には見えません — グループセルは通常すべての行ではなく一部の行にのみ適用されるためです。

### ネストセル

返される配列の末尾に `nested: true`（型 `HxTableNestedCell`）の要素を 1 つ追加すると、すべてのデータ行の下に展開可能なネスト行が追加されます。ネストセルは最初の列（展開/折りたたみオペレーターセル）を除くすべての列にスパンします:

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

- 展開/折りたたみオペレーター（+/−）は `rowIndex` がオンのとき行インデックス列を共有します; そうでない場合は `nestedRowOperatorWidth` px のオペレーター列が最初の列として挿入されます。
- オペレーターが行インデックス列を共有する場合、ホバーすると行番号がオペレーターアイコンに切り替わります; そうでない場合は行番号が表示されます。
- ネスト行は高さ 0 に折りたたまれます; 展開すると行が伸びます。ネストセルを持つテーブルに `rowIndex` 列がない場合、`nestedRow` を `true` に設定する必要があります（`rowIndex` がオンの場合、または静的な `columns` 配列の場合は自動検出されます）。

### グループセル

返されるセルの末尾にさらに 1 つの配列を追加すると、標準行の下にグループ行が追加されます。配列には標準グループセル（通常の `HxTableColumnCell` で、行インデックス/オペレーター列を含むテーブル列グリッドに従う）と、オプションでフルライングループセルが含まれます:

- **標準グループセル** — 通常の `HxTableColumnCell`; 通常の行と同じように列グリッドに配置され、`cols` / `rows` の結合と `content` をサポートします。
- **フルライングループセル** — `fullLine: true`（型 `HxTableGroupFullLineCell`）で宣言; すべての列を自動的に取得し、`col` / `cols` を無視し、常にインライン開始端にスティッキーです（幅がテーブル全体の幅に設定されるため、水平スクロール中も崩れません）。
- グループセルが複数行にスパンする場合（`rows >= 2` または複数のフルラインセルが積み重なる場合）、最初の行以外で始まるセルは `row` を設定する必要があります（1 始まり、**グループセル内で 1 から再開始**、標準セルが占める行数に関係なく）。
- 標準セルとフルラインセルは混在できます: 標準セルが最初のグループ行を形作り、各フルラインセルが後続の行全体を取得します。
- グループセルは（両方存在する場合は）ネストセルの後に追加され、グループ行はそれを生成したデータ行にのみ適用されます。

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

## 垂直スクロール

`scrollHeight` を設定すると、テーブルコンテンツ（ヘッダーとボディ）の高さが px で上限されます; コンテンツが超えると垂直スクロールバーが表示されます。ヘッダーはスクロール中も表示されたままです: ヘッダーセルはスクロールコンテナの上部にスティッキーで留まります（各ヘッダー行のセルが独自のスティッキーオフセットを保持し、複数行ヘッダーをサポートします）。合計幅がテーブル幅を超えると列が水平方向にもオーバーフローする場合があります; ヘッダーは水平方向に追従してスクロールします。`rowIndex` がオンのとき、行インデックス列は水平スクロール中にインライン開始端にスティッキーで留まります（そのヘッダーセルは他のスティッキートップのヘッダーセルと重なり、それらは通常のボディセルの上に積まれます）。`fixedStartColumns` / `fixedEndColumns` は最初/最後の N 列を同様にインライン開始 / インライン終了端に固定します（グリッド列ごとに測定されるため、複数行ヘッダーと結合セルでも機能します）; 最後の固定列の境界は、通常のグリッド線と区別するために強い `--hx-border-color-fix` ボーダー色で描かれます。no-data 行はすべての列にスパンし、同様にインライン開始端にスティッキーで留まるため、スクロール中もホバー領域が保たれます。

### 固定列

`fixedStartColumns` と `fixedEndColumns` は行インデックス列を含むグリッド列を数えます。この例は行インデックスと ID 列を先頭に、Score を末尾に固定します; テーブルを横にスクロールして固定されたままになることを確認してください。

## グリッド線

`columnGridLines` と `rowGridLines` はグリッドの内部エッジに細いボーダーを描きます:

- **列グリッド線**は列間に走ります; 最後の列の外側エッジには線が残りません。
- **行グリッド線**（`rowGridLines`）はデータ行間に走ります。最後のデータ行の下端には線が描かれません — その境界はすでにテーブル自身の下端であり、そこに行グリッド線を描くと二重になるためです。
- 行テンプレートのブロック終端に届かないセル（垂直結合セルが隣のセルより多くのグリッド行にスパンする場合）は、独自の下ボーダーを常にレンダリングします。これはグリッド線ではなくセル自身の境界なので、設定で切り替えられません; その下端は垂直スパンの内側でありテーブルの下端ではないため、最後のデータ行の内部でも表示されたままです。

## ページネーション、ソート、フィルター

ページネーション、ソート、フィルターは単一の**条件パイプライン**を形成します: props がそれらを宣言し、2 つの関数が駆動します。

- `pagination` / `sortColumns` / `filterColumns` — フッターバー、ソート可能な列、フィルター列を、初期条件とともに宣言します（ページネーション値はページネーションモデルから読み取り、ソート方向は各列の `defaultMethod` から、フィルター値は各列の `defaultValue` から）。
- `fuzzyFilter` — ファジーフィルターのトリガーモード: `'none'` はファジー入力をレンダリングしません; `'enter'` は Enter のみで確定します; `'enter+blur'` はテキストが変化した場合にブラーでも確定します（フィールドを離れた後、表示テキストが適用済み条件と常に一致するように）; `'change'` は入力中にデバウンスして確定します（クライアント側向き、サーバー側では無駄）。Enter 押下は IME セーフ（コンポジションを確定する Enter は確定しない）かつデバウンスされるため、素早い押下は 1 つの change にまとまります。`'change'` と Enter のデバウンスは 200 ms で実行されます; `'enter+blur'` のブラー確定は即座に実行され、テキストが最後に確定した値と異なる場合のみです。
- `fuzzyPlaceholderKey` — ファジー入力に表示されるテキストまたは i18n キー; `configHxTable` でも設定可能。デフォルト（`~HxCommon.TableFuzzyPlaceholder`）は「enter to search」で終わります — `fuzzyFilter` モードが Enter で確定しない（`'change'`）場合は、`configHxTable` またはこの prop で文言を調整してください; テーブルごとの上書きよりグローバルな 1 つの文言を保つ方が好ましいです。
- `onCriteriaChanged` — 変更ハンドラーで、すべての条件変更時に発火します。オプション: ページネーションバーは `pagination` 宣言から、ツールバーは `sortColumns` / `filterColumns` / `fuzzyFilter` 宣言から、このハンドラーに関係なくレンダリングされます。これがなければ何もフェッチされません — 条件変更はローカルに留まります（クライアント側スライシングと `renderPrepare`）; サーバー側テーブルにはこれを提供してください。
- `renderPrepare` — モデルと現在の条件からレンダリングする行を導出します。

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` は初回レンダリング時にパイプラインを初期化します; 後のレンダリングでの変更もサポートされます。テーブルは適用済み条件を調整します: 定義が残っているエントリは保持され、定義がなくなった（またはフィルタータイプが変わった）エントリは削除され、fuzzy/ページネーションは宣言が消えると削除され、ページネーションは現れると初期化されます。適用済み条件が実際に変化した場合、`onCriteriaChanged` を通じて `'props-change'` 条件変更が発火し、ツールバーとボディが再描画されます。可能な限り宣言は静的に保ってください — 変更のたびに、ハンドラーが提供されている場合はデータフェッチのコストがかかり、インラインで再作成されるオブジェクトはホストの再レンダリングごとに（安価な）調整をトリガーします。

### 条件パイプライン

各変更（ページサイズ、ページ番号、ソート、フィルター、ファジー、または宣言 props の変更）は条件スナップショット `HxTableDataCriteria` を生成します — 変更された部分とこれまでに蓄積されたすべて:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

スナップショットは `onCriteriaChanged($model, data, context)` に渡されます:

- **スナップショットは可変です** — ハンドラーで行った調整（例: フェッチ後に `totalPages` を再計算）は適用済み条件に保持されます。
- **resolve** で受け入れ: 条件が更新され、テーブルボディがそれらで再レンダリングされます。
- **reject** で中止: 操作がロールバックされ、以前の条件が維持されます。

レンダリング時、ボディは現在の条件で `renderPrepare($model, data, context)` を実行し、返された行をページネーションモデル値でスライスします — 範囲外のページ番号は最後のページにフォールバックします（25 項目、ページ 5、サイズ 10 → 最後の 5 項目）。

ページを変更すると — ページ番号またはページサイズにより — コンテンツのスクロール位置も先頭とインライン開始に戻ります。フィルター、ソート、ファジーの変更は現在の位置を維持します: 結果セットは通常その場で変わり、ブラウザは新しいコンテンツが同じだけスパンしなくなった場合にのみ位置をクランプします。

### onCriteriaChanged

変更ハンドラーは**すべての**条件変更 — ページサイズ、ページ番号、ソート、フィルター、ファジー、宣言 props の変更（`type: 'props-change'`）— で発火します。resolve は変更を受け入れ; reject は中止してロールバックします（フェッチ失敗は前のページを維持）。スナップショットは可変で、次のボディレンダリング後、テーブルは条件のページネーションをページネーションモデルと比較し、差異を静かに書き戻します — そのため `data.pagination` で行った修正（合計、修正されたページ番号）は追加作業なしでフッターバーに反映されます。

データがどこにあるかによって書き方は異なります:

- **サーバー側**（モデルが 1 ページを保持）: 新しい行をモデルにフェッチし、その後スナップショットの合計を修正します — 要求したページが合計を超える場合はページ番号も。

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

- **クライアント側**（モデルがすべてを保持）: 通常は resolve するだけです — ソート、フィルター、ファジー、ページ番号の変更はデータセットを変えず、ページサイズの変更は `totalItems` がデータセット全体の長さと等しい間は自動的に修正されます（`renderPrepare` の注意点を参照）。実際の処理は `renderPrepare`（下記）にあります。
- **ハイブリッド**（行はサーバーからフェッチし、ファジー/フィルター/ソートは現在のページにローカル適用）: resolve し、ローカル処理は `renderPrepare` に任せます。

注: モデルは 1 ページのみを保持するため、サーバー側スライシングは `pageNumber` を `1` にクランプし、行インデックス列は毎ページ `1` から再開します — ページ間で継続するのはクライアント側モードのみです。合計を修正しないハンドラーは、ページネーションバーを以前の値のままにします。

### 並行性

同時に 1 つの条件変更要求のみが処理中です。条件スナップショットは変更開始時に適用済み条件から読み取られ、`onCriteriaChanged` が解決した後で書き戻されます。リモート応答は送信順と異なる順序で返る可能性があります。したがって、最初の変更がまだ実行中に到着した 2 番目の変更は**即座に拒否**されます: そのコールバックはエラー付きで `false` を受け取り、適用済み条件は変更されず、ボディも再描画されません。

キューに入れるのではなく拒否する理由: キューにしても「最初の要求は成功し、2 番目は失敗する」で終わるだけで、フォールバックすべき妥当な最終状態がありません — 2 番目の要求のターゲットは一度も適用されておらず、それを開始したコントロールはすでにそれを表示しています。

各ソースが拒否されたときの動作:

- **ページネーション** — `HxPagination` はページ番号 / ページサイズを操作前の値に戻すため、表示値は常に適用済み条件と一致します。自身の変更が進行中の間はバーを読み込みオーバーレイ（`pointer-events: auto`）で覆い、ページ番号とページサイズのセレクトに `data-hx-temporary-paralysis` を設定するため、UI から 2 番目の変更を開始することもできません。
- **ソート / フィルター** — ポップアップは開いたままで何も適用されません; ローカルの編集状態が残るため、ユーザーは後で再度確認できます。ソート/フィルターのクリアも同じ動作です。
- **ファジー** — [ファジーの分岐](#the-fuzzy-divergence) を参照。

宣言 props の変更（`type: 'props-change'`）は意図的にこのガードでブロックされません: 大きな変更であり、ブロックするとテーブルが古い条件のままになります。同じウィンドウで開始されたユーザー要求と重なる場合がありますが、それは許容されます。

### 拒否オーバーレイ

拒否されたすべての変更は、`@hxbl/components` からエクスポートされるオーバーレイ `HxTableCriteriaChangeRequestRejected` を表示します。テンプレートを持たない id のオーバーレイを表示しても静かな no-op なので、アプリケーションがオプトインするまでコストはかかりません:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- 拒否された操作ごとに 1 つのオーバーレイが表示されます — ポップアップの確認を 1 回クリック、または 200 ms ウィンドウごとに 1 回のデバウンスされたファジーコミット。
- オーバーレイの `$model` は `{type}`（`'page-number-change'`、`'sort-change'`、`'fuzzy-change'`、…）を持つため、テンプレートはソースごとにメッセージを変えられます。
- dismiss 遅延を設定してください: なしだと拒否された操作がトーストを積み上げ、ユーザーが手動で閉じる必要があります。

### ファジーの分岐

ファジーは意図をロールバックできない唯一のソースです。意図が入力フィールドにあり、ユーザーのタイピングに属するためです。フィールドは 2 つの値を持ちます: テキストと、コミットが試みられたテキストである `lastCommittedValue`。コミットは `fuzzyChange` を呼び出す**前に** `lastCommittedValue` を進めるため、変更が適用されなくても進みます。

その結果、同じ画面上の状態に至る 2 つの経路が残ります — フィールドはテキスト X を表示するが、適用済みファジー条件は古い値を保持している状態です:

- **ガードによって拒否** — 要求は `onCriteriaChanged` に到達しません。
- **送信されて失敗** — 要求は送信されて失敗しました; ボディは前のファジーテキストのデータを保持します。

どちらも次の成功的なファジーコミットで自己修正されます: テキストを編集する（`'change'` モードは次のデバウンスでコミット）か、Enter をもう一度押す。拒否または失敗したコミットの後、`'enter+blur'` はブラーで再試行**しない**ことに注意してください: ブラーハンドラーはテキストが `lastCommittedValue` と等しい場合にスキップしますが、それはすでに進んでいるためです。テキストの編集または Enter が必要です。

分岐は並行性とは独立しています — 失敗した任意のファジー要求が同じ状態を残すため、これは進行中ガードではなくファジートリガーの性質です。

### renderPrepare

フィルター、ソート、ページネーションを適用して、ボディがレンダリングする行を導出します。**すべてのボディレンダリング**で実行され、**ライブの**条件オブジェクト（コピーではない）を受け取ります。これが下記のページネーション契約を機能させます。単語とファジー条件は**パースされた**状態で届きます — 入力テキストではなく用語の `and` / `or` 配列 — そのため `renderPrepare` がマッチングセマンティクス自体を実装します（フィルターポップアップは表示用にのみテキストへ再シリアライズします）。テーブルはさらに返された行をページネーションモデル値でスライスします; 範囲外のページ番号は最後のページにフォールバックします（25 項目、ページ 5、サイズ 10 → 最後の 5 項目）。

- **サーバー側**: 通常は未設定 — モデルがすでに表示する行を保持しています; フェッチした行に対するレンダリングごとの追加処理にのみ設定します。
- **クライアント側**: メモリ内のデータセット全体にフィルターとソートを適用し、一致する行を返し、フィルター後のページネーションを修正します（下記の契約）。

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

- **ハイブリッド**: ファジー/フィルター/ソートは現在のページにのみ適用; 処理した行を返し、`criteria.pagination` には触れません。

ページネーション修正の契約: フィルター後の合計と範囲内のページ番号を、**`criteria.pagination` をその場で変更**して書き込みます — オブジェクトを置き換えないでください。`renderPrepare` が返った後、テーブルは条件のページネーションをページネーションモデルと比較し、差異を静かに書き戻してからフッターバーを再描画します — 条件の `pageSize` は先にページネーションモデルの現在値に揃えられるため、書き戻しがそれを変えることはありません; フィルターが行セットを置き換えた後、バーは修正されたページと合計を追加作業なしで表示します。修正は冪等に保ってください（`renderPrepare` は毎レンダリング実行されます）: クランプし、リセットしない — 無条件の `pageNumber = 1` はページ移動を飲み込んでしまいます。フィルター後の合計がページネーションモデルに入ると、自動ページサイズ修正は一致しなくなります（`totalItems` がデータセット全体の長さと等しくなくなる）— 上記のクランプがその経路をすでにカバーしています。

### ソートとフィルターの宣言

- `sortColumns`: `HxTableSortColumns`（`HxTableSortColumn[]`）— `{ key, text, defaultMethod?: 'asc' | 'desc' }`。`key` はソート条件で列を識別します; `defaultMethod` は初期方向を決めます。
- `filterColumns`: `HxTableFilterColumns`（`HxTableFilterColumn[]`）— `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`。`type` はポップアップエディターと値の形を選択します: `words` — 空白が選択肢を区切り、カンマがそれらを and で結合するフリーテキスト、デフォルトはトリムされて小文字化され、空白は値なしを意味します; `select` / `m-select` — `options` から選択（`options` がない場合は列が `words` に降格）、単一または複数のオプション値; `range` — 区間を定義する 2 つの値（`between` = 内側、`not-between` = 外側）; 境界はトリムされ空白は値なしを意味し、両方の境界が空白の range 行はフィルターポップアップの確認時に破棄されます。`defaultMethod` はデフォルトで `match`（`range` では `between`）; `defaultValue` は初期条件を決めます。
- `fuzzyFilter`: `HxTableFuzzyFilterMode`、デフォルト `'none'` — ファジーフィルターのトリガーモード（`'none'` / `'enter'` / `'enter+blur'` / `'change'`、セマンティクスは上の props 行を参照）。`configHxTable` でグローバルにも設定できます。モードに関係なく、確定されたテキストは単語構文（空白 = 選択肢、カンマ = and）で `HxTableFuzzyCriteria` にパースされ、他の操作と同様に条件パイプラインを駆動します。

### ツールバー

ツールバーは `sortColumns` / `filterColumns`（空でない配列）または `fuzzyFilter !== 'none'` の少なくとも 1 つが宣言されているとき、コンテンツの上にレンダリングされます; それ以外の場合はツールバー自体がレンダリングされません。2 つの行を持ちます:

- **条件行** — ファジー入力（有効な場合）、ソートボタン、フィルターボタン。
- **適用済み条件行** — ソートまたはフィルター条件がアクティブなときにレンダリング: 適用済みソート列ごとのバッジ（昇順/降順アイコン付き）と適用済みフィルターごとのバッジ（メソッドラベル + 値）、さらに条件クリアボタン。クリアはソートとフィルター条件を除去しますがファジーテキストは保持します; 発行される条件タイプは存在していたもの（`'clear-sort-and-filter'`、`'sort-change'`、`'filter-change'`）によって決まります。

ソートポップアップは順序付き列リストを編集します: 列ごとの昇順/降順トグル、上/下移動、行ごとのクリア、列追加セレクト、確認 / キャンセル / クリアボタン。確認は `'sort-change'` を適用し、ハンドラーが解決したときにのみポップアップを閉じます — 拒否された `onCriteriaChanged` は段階的な編集を残したままポップアップを開いておきます。フィルターポップアップもこれを反映します: 列追加セレクト、列タイプで制限されるメソッドドロップダウン（`match` / `not-match` 対 `between` / `not-between`）、タイプごとの値エディター（テキスト入力、`HxSelect` / `HxMSelect`、または 2 つの境界入力）、確認時に破棄される全空白の range 行、同じ解決時に閉じる動作の確認 / キャンセル / クリア。

### ツールバーとポップアップの i18n キー

| Prop | デフォルト | 目的 |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | ソートポップアップの列追加セレクト、残りの列なし |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | ソートポップアップの列追加ラベル |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | ソートポップアップのセレクト、オプションが空 |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | `Apply` / `Discard` / `Clear` キー | ソートポップアップのフッターボタン |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | 単語/select/m-select のメソッドラベル |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | range のメソッドラベル |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | フィルターポップアップの列追加セレクト、残りの列なし |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | 単語値入力のプレースホルダー |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | フィルターポップアップの列追加ラベル |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | フィルターポップアップのセレクト、オプションが空 |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | `Apply` / `Discard` / `Clear` キー | フィルターポップアップのフッターボタン |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | 適用済み条件行のクリアボタン |

### フッターバー

`footerLayout` はページネーションバーとアクションボタンをフッターの反対側に配置します: `'page-end'`（デフォルト）はページネーションを末尾、ボタンを先頭に置き、`'page-start'` は入れ替えます。フッターはテーブルレイアウトが初期化された後にヘッダーとボディとともにレンダリングされます; ページネーションもフッターボタンもない場合はフッターは非表示です。

ページネーションの props は `HxPagination` に転送されます（[HxPagination](/components/pagination) を参照）。ただし `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` はここでは受け付けられず、代わりに `onCriteriaChanged` を通じてルーティングされます。`keepPageNumberWhenSizeChange`（デフォルト `true`）はクライアント側のページサイズ変更時の自動ページ番号調整を制御します — `true` は現在のページを維持し（範囲外になったら最後のページにクランプ）、`false` は常にページ 1 に戻ります; この調整は `totalItems` がまだデータセット全体の長さと等しい間適用されます（`renderPrepare` の注意点を参照）。クライアント側モードでは行インデックス列がページ間で継続します; サーバー側モードでは毎ページ `1` から再開します。クライアント側モードでは、レンダリング前にページネーションモデルに `totalPages` / `totalItems` が存在する必要があります。

`buttons` は組み込みアクションをオプトインします; 各アクションは有効な場合にのみレンダリングされます（2 つ以上はボタンバーにグループ化されます）:

| フィールド | 型 | 説明 |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | モデルに 1 行を追加 — 空のオブジェクト、またはファクトリーが返すオブジェクト — し、その場でレンダリングします |
| `removeSelectedRows` | `boolean` | 削除キュー内の行を削除 |
| `removeRenderedRows` | `boolean` | 現在レンダリングされている行（現在のページ）を削除 |
| `removeAllRows` | `boolean` | モデルをクリア |
| `custom` | `ReactNode` | 組み込みボタンの隣にレンダリングされる追加コンテンツ |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | 各ボタンラベルの i18n キーまたはノード; グローバルデフォルトは `HxTableDefaults` と `configHxTable` にあります |

削除用に選択された行は、`HxTableContext` を通じて公開されるテーブルレベルの削除キューにあります: `selectToRemoveQueue(rows, selected)`、`askSelectedOfRemoveQueue(callback)`、`askIfRowIsSelectedOfRemoveQueue(row, callback)`、`askRenderedRows(callback)`。`HxTableBodyRowContext` は行内にレンダリングされるコンテンツ用に `selectToRemoveQueue(selected)`、`isSelectedOfRemoveQueue(callback)`、`rowData()`、`remove()` を公開します。キューは問い合わせのたびに現在のデータセットに削除されます; `acrossPagesRemoveQueue` はさらに、他のページで選択された行がキューに残るか、現在のページの行のみが残るかを決定します。

行とヘッダーの選択コントロールは、`columns` / `headers` で直接使用することを想定した定義済みコンポーネントとして提供されます:

- `HxTableRowSelectToRemoveQueue` — 行セル用のチェックボックスで、その行の削除キューメンバーシップをトグルします; `HxTableRowSelectToCategory({name})` は名前付きカテゴリーに対して同じことを行います。
- `HxTableHeaderSelectToRemoveQueue` — 選択列ヘッダー用の全選択チェックボックスで、現在のページの行をカバーします; 行が選択、追加、削除されたときやページが変わったときに状態を再導出します。`HxTableHeaderSelectToCategory({name})` はカテゴリーに対してそれをミラーリングします。

選択は 2 つの視点から駆動でき、それぞれがもう一方のイベントを購読します:

- **行の視点** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` は具体的な行（通常は 1 行）を変更します。このように動作するコントロール（行チェックボックス）は、レンダリング済みイベント `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory` を購読します。
- **レンダリング済み行の視点** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` は現在レンダリングされているすべての行を変更します。このように動作するコントロール（ヘッダー全選択チェックボックス）は、行イベント `onSelectToRemoveQueue` / `onSelectToCategory` を購読します。

したがって変更がそれを開始した側に戻ることはありません: 一括選択は行イベントを発行せず、単一行選択はレンダリング済みイベントを発行しません。

名前付きカテゴリーは `HxTableContext` を通じて `selectToCategory(rows, name, selected)`、`askIfRowIsSelectedOfCategory(row, name, callback)`、`askSelectedRowsOfCategory(name, callback)`、`clearRowsOfCategory(name?)` として公開されます; `HxTableBodyRowContext` は現在の行にスコープされた同じセットを公開します。

## 行ホバー

ボディセルをホバーすると、それが属するデータ行全体がハイライトされます（行は垂直結合セルをまたいでもホバー背景を維持します）。ポインター下の行は、その行のセル間を移動する間もハイライトされたままです。

ネストセルまたはグループセルがある場合、行は 3 つのホバーゾーンに分かれ、それぞれ独立してハイライトできます:

- **標準セル**（行インデックス / オペレーターセルを含む）は常に 1 つの行としてまとめてハイライトされます。
- **グループセル**は常に独立してホバーします: グループセルをホバーするとその行のグループセルのみがハイライトされ、上の標準セルや下のネストセルはハイライトされません。
- **ネストセル**: 2 つのホバー props で制御されます。

  | `nestedRowIndependentHover` | `nestedRowHover` | 標準行のホバー | ネストセルのホバー |
  |---|---|---|---|
  | `true`（デフォルト） | `true` | 標準セルのみ | ネストセル + オペレーターセル |
  | `true`（デフォルト） | `false` | 標準セルのみ | 標準セル（標準行のホバーと同じ） |
  | `false` | `true` | 標準セル + ネストセル | 標準セル + ネストセル（1 つのゾーン全体） |
  | `false` | `false` | 標準セルのみ | 標準セル（標準行のホバーと同じ） |

## テーブルコンテキスト

テーブルは階層コンテキストチェーンに参加します（[Hooks](/components/hooks) を参照）: `HxTableProvider`、`HxTableBodyProvider`、および行/セルごとの `HxTableBodyRowProvider` / `HxTableBodyCellProvider` が `HxTableContext`、`HxTableBodyContext`、`HxTableBodyRowContext`、`HxTableBodyCellContext` を登録します。テーブルルート、ボディ開始マーカー、すべてのボディセルが DOM 要素をバインドするため、セル内からの DOM 側ルックアップはセルとテーブルのコンテキストを解決します; 行とボディのレベルは React チェーンを通じてのみ到達可能です（行もボディも自身の DOM ノードを持ちません）。

`HxTableBodyContext` はネスト行の展開状態を所有し、`ERO.revoke` された生の行オブジェクトでキー付けされます — 同じ行のプロキシと生の行データは 1 つのエントリを共有します。`useHxTableBody` は `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState` を公開します; 行とセルのコンテキストは、セル内にレンダリングされるコンテンツがその行を照会・トグルするために `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` を公開します — 行インデックス列の展開/折りたたみオペレーターは同じメソッドに委譲します。`findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` は `HxContext` からコンテキストを解決します。

## 追加の動作

- `fixedStartColumns` は行インデックス列をグリッド列 1 として数えます。
- `renderAsForm` は行ホバーを無効にします。
- `pagination` は 3 つの変更コールバックを除くすべての `HxPaginationProps` を転送します: `$model`（デフォルトはテーブルモデル）、`$field`、`read`、`write`、`allowedPageSizes`（デフォルト `[20]`）、`showPageSize`、`loading`、および i18n キー。
- `configHxTable` は `headerCellIndent` / `bodyCellIndent`（デフォルト `'sm'`）も受け付けます。
- barrel は `HxTable`、`HxTableType`、`configHxTable`、`HxTableSettings`、`table/types.ts` のすべての型、およびコンテキストチェーン — `HxTableProvider` / `useHxTable`、`HxTableBodyProvider` / `useHxTableBody`、`HxTableBodyRowProvider` / `useHxTableBodyRow`、`HxTableBodyCellProvider` / `useHxTableBodyCell`、およびそれらが定義するコンテキストと条件の型 — をエクスポートします。`HxTableBody`、`HxTableToolbar`、`HxTableFooter`、その他の内部コンポーネントはエクスポートされません。

## ネイティブ DOM イベント

すべての標準 `<div>` イベントが `HxHtmlElementProps` を介して転送されます。

## グローバル設定

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## 列幅

すべての列が `width` を宣言し、テーブルは何も宣言しません: テーブルは正確に列幅の合計（48 + 90 + 140 + 160 + 80 = 518）で、コンテナに伸びません。

## 固定テーブル幅

同じ列ですが、テーブル自体が `width: 700px` を宣言します。宣言された幅は最小値になります: 残りの 180px は 4 つのデータ列に均等に分割され（各 +45）、行インデックス列は 48 に上限が保たれます。

## 複数行ヘッダー

ヘッダーは `rows` / `cols` をまたいで結合されます; 後続のヘッダー行のセルは開始 `row` を宣言します。グリッドはそれらをグループ化された列タイトルに結合します。

## ネスト行

`{nested: true}` セルを追加すると、各データ行が展開可能な行になります。`rowIndex` がオンの場合、+/− オペレーターは行インデックス列を共有します。

## グループ行

`columns` 関数は特定の行の下にグループセルを追加できます: 標準セルは列グリッドに従い、`fullLine` セルは全幅を取得します。

## ページネーション

`pagination` はフッターページャーをテーブルに接続します。スライシングはテーブルボディで行われます; `renderPrepare` は完全な（フィルター後の）行を返し、条件オブジェクトの合計をその場で修正します。

## 組み込みフッターボタン

`buttons` は定義済みのフッターアクションをオプトインします — ボタンバーとしてレンダリングされ、バインドされたモデルに直接作用します: `addInlineRow`（行を追加、オプションでファクトリーから）、`removeSelectedRows`（行チェックボックスで埋められた削除キュー）、`removeRenderedRows`（現在のページ）、`removeAllRows`。`custom` はそれらの隣に追加コンテンツをスロットします。

## 水平スクロール

先頭列が固定されている場合、グリッドは水平にスクロールし、最初の列は固定されたままです。フルライングループセルはスクロールポートの幅を取得しインライン開始端に固定されるため、コンテンツがその下をスクロールする間もラベルが見えたままになります。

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
