# Table

## Cách dùng cơ bản

Bảng dữ liệu hỗ trợ tiêu đề nhiều hàng, gộp ô, hàng lồng nhau, hàng nhóm và cột chỉ số hàng tùy chọn. Render `<div>` với bố cục CSS grid.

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

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | Các ô tiêu đề; phải tạo thành một ma trận hoàn chỉnh (xem bên dưới) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | Các ô cột, hoặc hàm trả về chúng theo từng hàng dữ liệu |
| `fixedStartColumns` | `number` | — | Số cột đầu được cố định (dính) ở mép đầu nội tuyến khi cuộn ngang; `0` được coi là tắt |
| `fixedEndColumns` | `number` | — | Số cột cuối được cố định (dính) ở mép cuối nội tuyến khi cuộn ngang; `0` được coi là tắt |
| `rowIndex` | `boolean` | `false` | Hiển thị cột chỉ số hàng |
| `rowIndexMinWidth` | `number` | `40` | Chiều rộng tối thiểu tính bằng px của cột chỉ số hàng |
| `rowIndexMaxWidth` | `number` | `48` | Chiều rộng tối đa tính bằng px của cột chỉ số hàng; bị bỏ qua khi nhỏ hơn `rowIndexMinWidth` |
| `border` | `boolean` | `true` | Hiển thị border |
| `borderRadius` | `HxBorderRadius` | `'md'` | Bo góc |
| `columnGridLines` | `boolean` | `false` | Hiển thị đường lưới cột giữa các cột |
| `rowGridLines` | `boolean` | `false` | Hiển thị đường lưới hàng giữa các hàng dữ liệu (xem [Đường lưới](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | Hiển thị nền hàng xen kẽ |
| `scrollHeight` | `number` | — | Chiều cao tối đa của đầu trang và thân tính bằng px; thanh cuộn dọc xuất hiện khi nội dung vượt quá nó, và đầu trang vẫn dính ở trên cùng khi cuộn |
| `renderAsForm` | `boolean` | `false` | Chấp nhận một đối tượng làm một hàng duy nhất để mô phỏng render biểu mẫu; thường dùng với `ignoreHeaders`. Đối tượng render thành một hàng, mảng render như hàng chuẩn với hover hàng bị tắt, và null/undefined được xử lý như mảng (hàng không có dữ liệu được hiển thị khi nó rỗng) |
| `nestedRow` | `boolean` | `false` | Bảng có thể chứa ô lồng nhau hay không; phải đặt thành `true` khi hàm `columns` trả về các ô chứa một ô lồng nhau (mảng `columns` tĩnh được tự động phát hiện) |
| `nestedRowOperatorWidth` | `number` | `32` | Chiều rộng tính bằng px của cột toán tử mở rộng/thu gọn khi nó không dùng chung cột chỉ số hàng |
| `nestedRowHover` | `boolean` | `false` | Hàng lồng nhau có tự có điểm nổi bật hover riêng hay không. Khi `true` (với `nestedRowIndependentHover`): di chuột lên ô lồng nhau làm nổi bật nó cùng ô toán tử; khi `true` (không độc lập): ô lồng nhau tham gia điểm nổi bật hàng chuẩn; khi `false`: di chuột lên ô lồng nhau làm nổi bật các ô chuẩn thay thế |
| `nestedRowIndependentHover` | `boolean` | `true` | Hover hàng lồng nhau có hoạt động độc lập với các ô chuẩn hay không (cả hai chiều); ô nhóm luôn hover độc lập |
| `ignoreHeaders` | `boolean` | `false` | Bỏ qua việc render đầu trang (hàng lưới đầu tiên là hàng thân) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | Văn bản hoặc khóa i18n cho hàng không có dữ liệu |
| `pagination` | `HxTablePaginationProps<PT>` | — | Render thanh phân trang ở footer ([xem bên dưới](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | Nút hành động footer và nội dung tùy chỉnh ([xem bên dưới](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | Bố cục footer: `'page-end'` đặt phân trang ở cuối và nút ở đầu, `'page-start'` hoán đổi chúng |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Hàng đợi xóa có giữ các hàng được chọn ở các trang khác hay không; `false` chỉ giữ các hàng của trang hiện tại trong hàng đợi |
| `sortColumns` | `HxTableSortColumns` | — | Các cột có thể sắp xếp và hướng ban đầu của chúng ([xem bên dưới](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | Các cột lọc và giá trị ban đầu của chúng ([xem bên dưới](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | Chế độ kích hoạt lọc mờ: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([xem bên dưới](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | Văn bản hoặc khóa i18n cho placeholder của input mờ ([xem bên dưới](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index của popup sắp xếp |
| `sortPopupGapToEdge` | `number` | — | Khoảng cách tối thiểu giữa popup sắp xếp và mép viewport |
| `filterPopupZIndex` | `number` | — | z-index của popup lọc |
| `filterPopupGapToEdge` | `number` | — | Khoảng cách tối thiểu giữa popup lọc và mép viewport |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | Trình xử lý thay đổi cho tiêu chí phân trang/sắp xếp/lọc — hook tải dữ liệu, tùy chọn — resolve chấp nhận thay đổi, reject hoàn tác nó ([xem bên dưới](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | Suy ra các hàng cần render từ model và tiêu chí hiện tại ([xem bên dưới](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **Bắt buộc.** Model reactive (tự động truyền xuống các con) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **Bắt buộc.** Đường dẫn trường model |

## HxTableHeaderCell

| Field | Type | Description |
|-------|------|-------------|
| `title` | `ReactNode` | Tiêu đề đầu trang |
| `width` | `string \| number` | Độ rộng track của cột. Một số tạo ra `minmax(<n>px, auto)` (giá trị tối thiểu, nên cột có thể giãn); chuỗi chứa lời gọi hàm CSS (`minmax()`, `fit-content()`, `calc()`, …), kết thúc bằng `fr`, hoặc chứa `auto` được dùng làm track nguyên văn; các chuỗi khác trở thành giá trị tối thiểu của track `minmax(<width>, auto)` |
| `indent` | `HxPadding` | Padding nội tuyến cho ô |
| `row` | `number` | Số hàng (bắt đầu từ 1); bắt buộc cho các ô không ở hàng đầu tiên |
| `col` | `number` | Số cột (bắt đầu từ 1); mặc định theo thứ tự khai báo |
| `rows` | `number` | Số hàng ô chiếm; chỉ bắt buộc khi >= 2 |
| `cols` | `number` | Số cột ô chiếm; chỉ bắt buộc khi >= 2 |

Không có trường `tipTitle` / `tipContent`; nhúng tooltip vào nút `title` nếu cần. `minWidth` và `maxWidth` được khai báo trong kiểu nhưng **không được bố cục áp dụng** — chỉ `width` điều khiển kích thước.

Đầu trang phải tạo thành một ma trận. Các khoảng trống được tự động lấp bằng ô hỗ trợ rỗng; các ô chồng lấn bị bỏ qua kèm lỗi ghi ra console.

## HxTableColumnCell

Mỗi mục của `columns` (hoặc được trả về bởi hàm `columns`) mô tả một ô thân cho mỗi hàng dữ liệu: `content` (được render với model hàng được chèn vào giữa), `indent` cho padding nội tuyến, và cùng các trường gộp như ô tiêu đề: `row`, `col`, `rows`, `cols`. Số cột phải khớp `headerColumnCount`; các ô gộp phải nằm trong ma trận đầu trang.

## Hàng lồng nhau và hàng nhóm

Khi `columns` là một hàm, các ô trả về có thể thêm hàng bổ sung dưới một hàng dữ liệu cụ thể. Điều này vô hình với mảng `columns` tĩnh — ô nhóm thường chỉ áp dụng cho một số hàng, không phải tất cả.

### Ô lồng nhau

Thêm một phần tử với `nested: true` (kiểu `HxTableNestedCell`) ở cuối mảng trả về sẽ thêm một hàng lồng nhau có thể mở rộng dưới mỗi hàng dữ liệu. Ô lồng nhau chiếm tất cả các cột trừ cột đầu tiên (cột toán tử mở rộng/thu gọn):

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

- Toán tử mở rộng/thu gọn (+/−) dùng chung cột chỉ số hàng khi bật `rowIndex`; nếu không, một cột toán tử rộng `nestedRowOperatorWidth` px được chèn làm cột đầu tiên.
- Khi toán tử dùng chung cột chỉ số hàng, di chuột lên nó hoán đổi số hàng thành biểu tượng toán tử; nếu không thì số hàng được hiển thị.
- Hàng lồng nhau thu gọn về chiều cao bằng không; mở rộng nó làm hàng giãn ra. Khi một bảng có ô lồng nhau không có cột `rowIndex`, phải đặt `nestedRow` thành `true` (khi bật `rowIndex`, hoặc với mảng `columns` tĩnh, nó được tự động phát hiện).

### Ô nhóm

Thêm một mảng nữa ở cuối các ô trả về sẽ thêm một hàng nhóm dưới hàng chuẩn. Mảng chứa các ô nhóm chuẩn (`HxTableColumnCell` thuần, theo lưới cột của bảng, bao gồm cột chỉ số hàng / toán tử) và tùy chọn các ô nhóm full-line:

- **Ô nhóm chuẩn** — một `HxTableColumnCell` thuần; được đặt trên lưới cột như một hàng bình thường, hỗ trợ gộp `cols` / `rows` và `content`.
- **Ô nhóm full-line** — khai báo với `fullLine: true` (kiểu `HxTableGroupFullLineCell`); tự động chiếm tất cả các cột, bỏ qua `col` / `cols`, và luôn dính ở mép đầu nội tuyến (chiều rộng của nó được đặt bằng toàn bộ chiều rộng bảng để nó giữ nguyên khi cuộn ngang).
- Khi một ô nhóm chiếm nhiều hàng (`rows >= 2` hoặc nhiều ô full-line xếp chồng), các ô bắt đầu ở hàng khác hàng đầu tiên phải đặt `row` (bắt đầu từ 1, **đếm lại từ 1 trong các ô nhóm**, bất kể bao nhiêu hàng các ô chuẩn chiếm).
- Ô chuẩn và ô full-line có thể trộn lẫn: ô chuẩn định hình dòng nhóm đầu tiên, sau đó mỗi ô full-line chiếm trọn một dòng tiếp theo.
- Ô nhóm được thêm sau ô lồng nhau (khi cả hai tồn tại), và một hàng nhóm chỉ áp dụng cho hàng dữ liệu đã tạo ra nó.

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

## Cuộn dọc

Đặt `scrollHeight` giới hạn chiều cao nội dung bảng (đầu trang và thân) tính bằng px; khi nội dung vượt quá nó, thanh cuộn dọc xuất hiện. Đầu trang vẫn hiển thị khi cuộn: các ô tiêu đề dính vào đỉnh container cuộn (các ô mỗi hàng tiêu đề giữ offset dính riêng của chúng, hỗ trợ tiêu đề nhiều hàng). Các cột cũng có thể tràn ngang khi tổng chiều rộng của chúng vượt chiều rộng bảng; đầu trang cuộn theo chiều ngang. Khi bật `rowIndex`, cột chỉ số hàng dính ở mép đầu nội tuyến khi cuộn ngang (ô tiêu đề của nó chồng lên các ô tiêu đề dính-trên khác, vốn xếp trên các ô thân bình thường). `fixedStartColumns` / `fixedEndColumns` giữ N cột đầu/cuối được ghim ở mép đầu / cuối nội tuyến cùng cách (đo theo từng cột lưới, nên chúng hoạt động với tiêu đề nhiều hàng và ô gộp); ranh giới của cột cố định cuối cùng được vẽ bằng màu border mạnh hơn `--hx-border-color-fix` để nổi bật so với đường lưới bình thường. Hàng không có dữ liệu chiếm tất cả các cột và cũng dính ở mép đầu nội tuyến, giữ nguyên vùng hover của nó khi cuộn.

### Cột cố định

`fixedStartColumns` và `fixedEndColumns` đếm các cột lưới, bao gồm cột chỉ số hàng. Ví dụ ghim cột chỉ số hàng và ID về phía đầu cùng Score về phía cuối; cuộn bảng sang ngang để thấy chúng đứng yên.

## Đường lưới

`columnGridLines` và `rowGridLines` vẽ các border mảnh trên các cạnh trong của lưới:

- **Đường lưới cột** chạy giữa các cột; mép ngoài của cột cuối không có đường nào.
- **Đường lưới hàng** (`rowGridLines`) chạy giữa các hàng dữ liệu. Không có đường nào được vẽ ở mép dưới của hàng dữ liệu cuối — ranh giới đó đã là mép dưới của chính bảng, và một đường lưới hàng ở đó sẽ làm nó dày gấp đôi.
- Một ô không chạm tới cuối khối của mẫu hàng của nó (một ô gộp dọc chiếm nhiều hàng lưới hơn các ô láng giềng) luôn tự render border dưới của nó. Đây là ranh giới của chính ô, không phải đường lưới, nên không cài đặt nào tắt nó; nó vẫn hiển thị ngay cả bên trong hàng dữ liệu cuối vì đáy của nó là bên trong một khoảng gộp dọc, không phải mép dưới của bảng.

## Phân trang, sắp xếp và lọc

Phân trang, sắp xếp và lọc tạo thành một **đường ống tiêu chí** duy nhất: các props khai báo chúng và hai hàm điều khiển chúng.

- `pagination` / `sortColumns` / `filterColumns` — khai báo thanh footer, các cột có thể sắp xếp và các cột lọc, cùng tiêu chí ban đầu của chúng (giá trị phân trang đọc từ model phân trang, hướng sắp xếp từ `defaultMethod` của mỗi cột, giá trị lọc từ `defaultValue` của mỗi cột).
- `fuzzyFilter` — chế độ kích hoạt lọc mờ: `'none'` không render input mờ; `'enter'` chỉ chốt khi nhấn Enter; `'enter+blur'` cũng chốt khi blur khi văn bản đã thay đổi (nên văn bản hiển thị luôn khớp tiêu chí đã áp dụng sau khi rời trường); `'change'` chốt có hoãn (debounce) khi đang gõ (thân thiện phía client, tốn kém phía server). Nhấn Enter an toàn với IME (Enter xác nhận thành phần không chốt) và được hoãn, nên các lần nhấn nhanh gộp thành một thay đổi. Các khoảng hoãn của `'change'` và Enter chạy ở 200 ms; lần chốt khi blur của `'enter+blur'` xảy ra ngay lập tức, và chỉ khi văn bản khác giá trị đã chốt cuối cùng.
- `fuzzyPlaceholderKey` — văn bản hoặc khóa i18n hiển thị trong input mờ; cũng đặt được qua `configHxTable`. Mặc định (`~HxCommon.TableFuzzyPlaceholder`) kết thúc bằng "enter to search" — khi chế độ `fuzzyFilter` không chốt khi nhấn Enter (`'change'`), hãy chỉnh cách diễn đạt qua `configHxTable` hoặc prop này; ưu tiên một cách diễn đạt toàn cục hơn là ghi đè theo từng bảng.
- `onCriteriaChanged` — trình xử lý thay đổi, được gọi cho mọi thay đổi tiêu chí. Tùy chọn: thanh phân trang render từ khai báo `pagination` và thanh công cụ từ các khai báo `sortColumns` / `filterColumns` / `fuzzyFilter`, bất kể trình xử lý này. Không có nó, không gì được tải — thay đổi tiêu chí vẫn cục bộ (cắt lát phía client và `renderPrepare`); cung cấp nó cho bảng phía server.
- `renderPrepare` — suy ra các hàng cần render từ model và tiêu chí hiện tại.

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` khởi tạo đường ống ở lần render đầu tiên; thay đổi chúng ở lần render sau được hỗ trợ. Bảng đối chiếu các tiêu chí đã áp dụng: các mục có định nghĩa còn lại được giữ, các mục có định nghĩa đã mất (hoặc loại lọc đã thay đổi) bị loại bỏ, fuzzy/pagination bị bỏ khi khai báo của chúng biến mất, và pagination được khởi tạo khi nó xuất hiện. Khi tiêu chí đã áp dụng thực sự thay đổi, một thay đổi tiêu chí `'props-change'` được phát qua `onCriteriaChanged` và thanh công cụ cùng thân vẽ lại. Tuy nhiên hãy giữ các khai báo tĩnh khi có thể — mỗi thay đổi tốn một lần tải dữ liệu khi có trình xử lý, và các đối tượng inline tạo lại sẽ kích hoạt việc đối chiếu (rẻ) ở mỗi lần host render lại.

### Đường ống tiêu chí

Mỗi thay đổi (kích thước trang, số trang, sắp xếp, lọc, fuzzy, hoặc thay đổi prop khai báo) tạo ra một bản chụp tiêu chí `HxTableDataCriteria` — phần đã thay đổi cộng mọi thứ đã tích lũy cho tới nay:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

Bản chụp được truyền cho `onCriteriaChanged($model, data, context)`:

- **Bản chụp có thể thay đổi** — các điều chỉnh thực hiện trong trình xử lý (ví dụ tính lại `totalPages` sau khi tải dữ liệu) được giữ trong tiêu chí đã áp dụng.
- **Resolve** để chấp nhận: tiêu chí cập nhật và thân bảng render lại với chúng.
- **Reject** để hủy: tương tác được hoàn tác và tiêu chí trước đó được giữ.

Khi render, thân chạy `renderPrepare($model, data, context)` với tiêu chí hiện tại rồi cắt các hàng trả về theo giá trị model phân trang — số trang ngoài phạm vi quay về trang cuối (25 mục, trang 5, kích thước 10 → 5 mục cuối).

Thay đổi trang — bằng số trang hoặc kích thước trang — cũng đặt lại vị trí cuộn nội dung về đầu và đầu nội tuyến. Thay đổi lọc, sắp xếp và fuzzy giữ vị trí hiện tại: tập kết quả của chúng thường thay đổi tại chỗ, và trình duyệt chỉ giới hạn vị trí khi nội dung mới không còn trải xa như trước.

### onCriteriaChanged

Trình xử lý thay đổi, được gọi cho **mọi** thay đổi tiêu chí — kích thước trang, số trang, sắp xếp, lọc, fuzzy và thay đổi prop khai báo (`type: 'props-change'`). Resolve chấp nhận thay đổi; reject hủy và hoàn tác nó (một lần tải dữ liệu thất bại giữ trang trước). Bản chụp có thể thay đổi, và sau lần render thân tiếp theo bảng so sánh tiêu chí phân trang với model phân trang và âm thầm ghi lại các khác biệt — nên các sửa chữa bạn thực hiện trên `data.pagination` (tổng số, số trang đã sửa) cuối cùng nằm trên thanh footer mà không cần thêm việc gì.

Cách bạn viết nó phụ thuộc vào nơi dữ liệu sinh sống:

- **Phía server** (model chứa một trang): tải các hàng mới vào model, rồi sửa tổng số trên bản chụp — và số trang khi trang yêu cầu vượt quá chúng.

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

- **Phía client** (model chứa mọi thứ): thường chỉ cần resolve — thay đổi sắp xếp, lọc, fuzzy và số trang không bao giờ thay đổi tập dữ liệu, và thay đổi kích thước trang được tự động sửa trong khi `totalItems` vẫn bằng độ dài toàn bộ tập dữ liệu (xem lưu ý dưới `renderPrepare`). Công việc thật nằm trong `renderPrepare` (bên dưới).
- **Kết hợp** (hàng tải từ server, fuzzy/lọc/sắp xếp áp dụng cục bộ cho trang hiện tại): resolve và để `renderPrepare` làm công việc cục bộ.

Lưu ý: vì model chỉ chứa một trang, việc cắt lát phía server giới hạn `pageNumber` về `1`, nên cột chỉ số hàng bắt đầu lại từ `1` ở mỗi trang — chỉ chế độ phía client mới tiếp tục nó qua các trang. Trình xử lý không bao giờ sửa tổng số sẽ để thanh phân trang ở giá trị trước đó.

### Đồng thời

Chỉ một yêu cầu thay đổi tiêu chí đang chạy tại một thời điểm. Bản chụp tiêu chí được đọc từ tiêu chí đã áp dụng khi thay đổi bắt đầu và ghi lại sau khi `onCriteriaChanged` resolve, và các phản hồi từ xa có thể trả về theo thứ tự khác với lúc gửi. Một thay đổi thứ hai đến khi thay đổi đầu vẫn đang chạy do đó **bị từ chối ngay lập tức**: callback của nó nhận `false` kèm lỗi, tiêu chí đã áp dụng không bị đụng tới và thân không vẽ lại.

Từ chối thay vì xếp hàng: một hàng đợi vẫn sẽ kết thúc bằng "yêu cầu đầu thành công, yêu cầu thứ hai thất bại", và không có trạng thái cuối nào có thể biện minh để quay về — mục tiêu của yêu cầu thứ hai chưa bao giờ được áp dụng, trong khi điều khiển đã khởi tạo nó đã hiển thị nó.

Mỗi nguồn làm gì khi bị từ chối:

- **Phân trang** — `HxPagination` hoàn tác số trang / kích thước trang về giá trị trước tương tác, nên giá trị hiển thị luôn khớp tiêu chí đã áp dụng. Trong khi thay đổi của chính nó đang chạy, nó còn phủ thanh bằng một lớp phủ đang tải (`pointer-events: auto`) và đặt `data-hx-temporary-paralysis` trên các select số trang và kích thước trang, nên dù sao cũng không thể bắt đầu thay đổi thứ hai từ UI.
- **Sắp xếp / lọc** — popup vẫn mở và không gì được áp dụng; trạng thái chỉnh sửa cục bộ còn lại, nên người dùng có thể xác nhận lại sau. Xóa sắp xếp/lọc hoạt động tương tự.
- **Fuzzy** — xem [phân kỳ fuzzy](#the-fuzzy-divergence).

Thay đổi prop khai báo (`type: 'props-change'`) cố ý không bị chặn bởi cơ chế bảo vệ này: nó là thay đổi lớn, và chặn nó sẽ để bảng ở tiêu chí cũ. Nó có thể chồng lấn với một yêu cầu người dùng bắt đầu trong cùng cửa sổ; điều đó được chấp nhận.

### Lớp phủ khi từ chối

Mọi thay đổi bị từ chối đều hiển thị lớp phủ `HxTableCriteriaChangeRequestRejected`, được xuất khẩu từ `@hxbl/components`. Hiển thị một lớp phủ có id không có mẫu là một no-op âm thầm, nên việc này không tốn gì cho tới khi ứng dụng chọn tham gia:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- Một lớp phủ được hiển thị cho mỗi thao tác bị từ chối — một lần nhấn xác nhận trên popup, hoặc một lần chốt fuzzy được hoãn trong cửa sổ 200 ms.
- `$model` của lớp phủ mang `{type}` (`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …), nên mẫu có thể thay đổi thông điệp theo nguồn.
- Đặt độ trễ ẩn: không có nó, các thao tác bị từ chối chất đống toast mà người dùng phải tự ẩn.

### Phân kỳ fuzzy

Fuzzy là nguồn duy nhất có ý định không thể hoàn tác, vì ý định nằm trong trường input và thuộc về việc gõ của người dùng. Trường giữ hai giá trị: văn bản, và `lastCommittedValue`, văn bản có lần chốt đã được thử. Việc chốt nâng `lastCommittedValue` **trước** khi gọi `fuzzyChange`, nên nó nâng ngay cả khi thay đổi không được áp dụng.

Điều đó để lại hai cách để đạt cùng một trạng thái trên màn hình — trường hiển thị văn bản X trong khi tiêu chí fuzzy đã áp dụng vẫn giữ giá trị cũ hơn:

- **Bị cơ chế bảo vệ từ chối** — yêu cầu không bao giờ chạm tới `onCriteriaChanged`.
- **Đã gửi và thất bại** — yêu cầu đã gửi đi và thất bại; thân giữ dữ liệu cho văn bản fuzzy trước đó.

Cả hai tự sửa ở lần chốt fuzzy thành công tiếp theo: chỉnh sửa văn bản (chế độ `'change'` chốt ở lần hoãn tiếp theo) hoặc nhấn Enter lần nữa. Lưu ý `'enter+blur'` **không** thử lại khi blur sau lần chốt bị từ chối hoặc thất bại: trình xử lý blur bỏ qua khi văn bản bằng `lastCommittedValue`, vốn đã được nâng. Cần chỉnh sửa văn bản hoặc nhấn Enter.

Sự phân kỳ độc lập với đồng thời — bất kỳ yêu cầu fuzzy thất bại nào cũng để lại cùng trạng thái — nên nó là thuộc tính của trigger fuzzy, không phải của cơ chế bảo vệ đang chạy.

### renderPrepare

Suy ra các hàng mà thân render bằng cách áp dụng lọc, sắp xếp và phân trang. Nó chạy ở **mọi lần render thân** và nhận đối tượng tiêu chí **sống** — không phải bản sao — điều làm cho hợp đồng phân trang bên dưới hoạt động. Từ và tiêu chí fuzzy đến **đã được phân tích** — mảng `and` / `or` của các hạng, không phải văn bản đã gõ — nên `renderPrepare` tự cài đặt ngữ nghĩa đối chiếu (popup lọc chỉ tuần tự hóa lại chúng thành văn bản để hiển thị). Bảng còn cắt các hàng trả về theo giá trị model phân trang; số trang ngoài phạm vi quay về trang cuối (25 mục, trang 5, kích thước 10 → 5 mục cuối).

- **Phía server**: thường không đặt — model đã chứa các hàng cần hiển thị; chỉ đặt nó cho xử lý bổ sung theo từng lần render trên các hàng đã tải.
- **Phía client**: áp dụng lọc và sắp xếp trên toàn bộ tập dữ liệu trong bộ nhớ, trả về các hàng khớp, và sửa phân trang đã lọc (hợp đồng bên dưới).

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

- **Kết hợp**: fuzzy/lọc/sắp xếp chỉ áp dụng cho trang hiện tại; trả về các hàng đã xử lý và để nguyên `criteria.pagination`.

Hợp đồng sửa phân trang: ghi tổng số đã lọc và số trang hợp lệ theo phạm vi bằng cách **thay đổi `criteria.pagination` tại chỗ** — không bao giờ thay thế đối tượng. Sau khi `renderPrepare` trả về, bảng so sánh phân trang tiêu chí với model phân trang và âm thầm ghi lại mọi khác biệt, rồi vẽ lại thanh footer — `pageSize` của tiêu chí được căn chỉnh trước với giá trị hiện tại của model phân trang, nên việc ghi lại không bao giờ thay đổi nó; sau khi bộ lọc thay thế tập hàng, thanh hiển thị trang và tổng số đã sửa mà không cần thêm việc gì. Giữ việc sửa idempotent (`renderPrepare` chạy ở mọi lần render): giới hạn, không bao giờ đặt lại — một `pageNumber = 1` vô điều kiện sẽ nuốt chửng điều hướng trang. Và khi tổng số đã lọc nằm trong model phân trang, việc tự động sửa kích thước trang không còn khớp (`totalItems` không còn bằng độ dài toàn bộ tập dữ liệu) — việc giới hạn ở trên đã bao phủ đường đó.

### Khai báo sắp xếp và lọc

- `sortColumns`: `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. `key` xác định cột trong tiêu chí sắp xếp; `defaultMethod` khởi tạo hướng ban đầu.
- `filterColumns`: `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. `type` chọn trình biên tập popup và hình dạng giá trị: `words` — văn bản tự do nơi dấu cách phân tách các lựa chọn thay thế và dấu phẩy kết hợp chúng bằng and, mặc định được cắt khoảng trắng và chuyển chữ thường với rỗng nghĩa là không có giá trị; `select` / `m-select` — chọn từ `options` (thiếu `options` hạ cấp cột thành `words`), giá trị tùy chọn đơn hoặc nhiều; `range` — hai giá trị định nghĩa một khoảng (`between` = trong, `not-between` = ngoài); các biên được cắt khoảng trắng với rỗng nghĩa là không có giá trị, và một hàng khoảng với cả hai biên trống bị bỏ khi popup lọc xác nhận. `defaultMethod` mặc định là `match` (`between` cho `range`); `defaultValue` khởi tạo tiêu chí ban đầu.
- `fuzzyFilter`: `HxTableFuzzyFilterMode`, mặc định `'none'` — chế độ kích hoạt lọc mờ (`'none'` / `'enter'` / `'enter+blur'` / `'change'`, xem hàng props ở trên để biết ngữ nghĩa). Nó cũng có thể được đặt toàn cục qua `configHxTable`. Bất kể chế độ, văn bản đã chốt được phân tích bằng cú pháp words (dấu cách = lựa chọn thay thế, dấu phẩy = and) thành `HxTableFuzzyCriteria` và điều khiển đường ống tiêu chí như bất kỳ tương tác nào khác.

### Thanh công cụ

Thanh công cụ render phía trên nội dung khi ít nhất một trong `sortColumns` / `filterColumns` (mảng không rỗng) hoặc `fuzzyFilter !== 'none'` được khai báo; nếu không thì không có thanh công cụ nào render. Nó có hai hàng:

- **Hàng tiêu chí** — input mờ (khi bật), nút sắp xếp và nút lọc.
- **Hàng tiêu chí đã áp dụng** — render khi tiêu chí sắp xếp hoặc lọc đang hoạt động: một badge cho mỗi cột sắp xếp đã áp dụng (với biểu tượng asc/desc) và cho mỗi bộ lọc đã áp dụng (nhãn phương thức + giá trị), cộng một nút xóa tiêu chí. Xóa sẽ gỡ tiêu chí sắp xếp và lọc nhưng giữ văn bản fuzzy; loại tiêu chí được phát phụ thuộc vào những gì đã có (`'clear-sort-and-filter'`, `'sort-change'` hoặc `'filter-change'`).

Popup sắp xếp biên tập một danh sách cột có thứ tự: bật/tắt asc/desc theo từng cột, di chuyển lên/xuống và xóa theo từng hàng, một select thêm cột, và các nút xác nhận / hủy / xóa. Xác nhận áp dụng `'sort-change'` và chỉ đóng popup khi trình xử lý resolve — một `onCriteriaChanged` bị từ chối để popup mở với các chỉnh sửa đang chờ. Popup lọc phản chiếu điều này: một select thêm cột, một menu thả xuống phương thức bị giới hạn bởi loại cột (`match` / `not-match` so với `between` / `not-between`), một trình biên tập giá trị theo từng loại (input văn bản, `HxSelect` / `HxMSelect`, hoặc hai input biên khoảng), các hàng khoảng trống hoàn toàn bị bỏ khi xác nhận, và xác nhận / hủy / xóa với cùng hành vi đóng-khi-resolve.

### Khóa i18n của thanh công cụ và popup

| Prop | Default | Purpose |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | Select thêm cột của popup sắp xếp, không còn cột |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | Nhãn thêm cột của popup sắp xếp |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | Select của popup sắp xếp, tùy chọn rỗng |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | Khóa `Apply` / `Discard` / `Clear` | Nút footer của popup sắp xếp |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | Nhãn phương thức words/select/m-select |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | Nhãn phương thức khoảng |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | Select thêm cột của popup lọc, không còn cột |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | Placeholder input giá trị words |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | Nhãn thêm cột của popup lọc |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | Select của popup lọc, tùy chọn rỗng |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | Khóa `Apply` / `Discard` / `Clear` | Nút footer của popup lọc |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | Nút xóa ở hàng tiêu chí đã áp dụng |

### Thanh footer

`footerLayout` đặt thanh phân trang và các nút hành động ở hai phía đối diện của footer: `'page-end'` (mặc định) đặt phân trang ở cuối và nút ở đầu, `'page-start'` hoán đổi chúng. Footer chỉ render sau khi bố cục bảng được khởi tạo, cùng với đầu trang và thân; khi không có cả phân trang lẫn bất kỳ nút footer nào, footer bị ẩn.

Các prop phân trang được chuyển tiếp tới `HxPagination` ([xem HxPagination](/components/pagination)), trừ `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` — chúng không được chấp nhận ở đây và được định tuyến qua `onCriteriaChanged` thay thế. `keepPageNumberWhenSizeChange` (mặc định `true`) điều khiển việc tự động điều chỉnh số trang khi thay đổi kích thước trang phía client — `true` giữ trang hiện tại (giới hạn về trang cuối khi vượt phạm vi), `false` luôn quay về trang 1; điều chỉnh áp dụng trong khi `totalItems` vẫn bằng độ dài toàn bộ tập dữ liệu (xem lưu ý dưới `renderPrepare`). Ở chế độ phía client, cột chỉ số hàng tiếp tục qua các trang; ở chế độ phía server nó bắt đầu lại từ `1` mỗi trang. Ở chế độ phía client, `totalPages` / `totalItems` phải có trong model phân trang trước khi render.

`buttons` chọn vào các hành động dựng sẵn; mỗi cái chỉ render khi được bật (và bất kỳ hai hoặc nhiều cái được nhóm vào một thanh nút):

| Field | Type | Description |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | Thêm một hàng vào model — đối tượng rỗng, hoặc đối tượng do factory trả về — và render nó tại chỗ |
| `removeSelectedRows` | `boolean` | Xóa các hàng trong hàng đợi xóa |
| `removeRenderedRows` | `boolean` | Xóa các hàng hiện được render (trang hiện tại) |
| `removeAllRows` | `boolean` | Xóa sạch model |
| `custom` | `ReactNode` | Nội dung bổ sung render bên cạnh các nút dựng sẵn |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | Khóa hoặc nút i18n cho nhãn mỗi nút; mặc định toàn cục nằm trong `HxTableDefaults` và `configHxTable` |

Các hàng được chọn để xóa nằm trong một hàng đợi xóa cấp bảng được phơi ra qua `HxTableContext`: `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)` và `askRenderedRows(callback)`. `HxTableBodyRowContext` phơi ra `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()` và `remove()` cho nội dung render bên trong một hàng. Hàng đợi được tỉa theo tập dữ liệu hiện tại mỗi khi nó được hỏi; `acrossPagesRemoveQueue` quyết định thêm việc các hàng được chọn ở trang khác có ở lại trong đó hay chỉ các hàng của trang hiện tại.

Các điều khiển chọn hàng và đầu trang được cung cấp dưới dạng thành phần dựng sẵn, dự định dùng trực tiếp trong `columns` / `headers`:

- `HxTableRowSelectToRemoveQueue` — checkbox cho ô hàng bật/tắt tư cách thành viên hàng đợi xóa của hàng đó; `HxTableRowSelectToCategory({name})` làm điều tương tự cho một danh mục có tên.
- `HxTableHeaderSelectToRemoveQueue` — checkbox chọn tất cả cho đầu trang cột chọn, bao phủ các hàng của trang hiện tại; nó suy ra lại trạng thái khi hàng được chọn, thêm, bớt hoặc trang thay đổi. `HxTableHeaderSelectToCategory({name})` phản chiếu nó cho một danh mục.

Việc chọn có thể được điều khiển từ hai góc nhìn, và mỗi cái lắng nghe sự kiện của cái kia:

- **Góc nhìn hàng** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` thay đổi các hàng cụ thể, thường là một hàng. Một điều khiển hoạt động theo cách này (checkbox hàng) lắng nghe các sự kiện đã render, `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`.
- **Góc nhìn hàng đã render** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` thay đổi mọi hàng hiện được render. Một điều khiển hoạt động theo cách này (checkbox chọn tất cả đầu trang) lắng nghe các sự kiện hàng, `onSelectToRemoveQueue` / `onSelectToCategory`.

Do đó một thay đổi không bao giờ quay lại phía đã khởi tạo nó: chọn hàng loạt không phát sự kiện hàng, và chọn một hàng không phát sự kiện đã render.

Các danh mục có tên được phơi ra qua `HxTableContext` dưới dạng `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)` và `clearRowsOfCategory(name?)`; `HxTableBodyRowContext` phơi ra cùng tập đó giới hạn trong hàng hiện tại.

## Hover hàng

Di chuột lên bất kỳ ô thân nào làm nổi bật toàn bộ hàng dữ liệu mà nó thuộc về (một hàng giữ nền hover ngay cả qua các ô gộp dọc). Hàng dưới con trỏ cũng vẫn được nổi bật khi di chuyển giữa các ô của chính nó.

Khi có ô lồng nhau hoặc ô nhóm, hàng chia thành ba vùng hover, mỗi vùng có thể được nổi bật riêng:

- **Ô chuẩn** (bao gồm ô chỉ số hàng / toán tử) luôn nổi bật cùng nhau như một hàng.
- **Ô nhóm** luôn hover độc lập: di chuột lên một ô nhóm chỉ làm nổi bật các ô nhóm của hàng đó, không bao giờ các ô chuẩn phía trên hay ô lồng nhau phía dưới.
- **Ô lồng nhau**: được điều khiển bởi hai prop hover.

  | `nestedRowIndependentHover` | `nestedRowHover` | Hover hàng chuẩn | Hover ô lồng nhau |
  |---|---|---|---|
  | `true` (mặc định) | `true` | Chỉ ô chuẩn | Ô lồng nhau + ô toán tử |
  | `true` (mặc định) | `false` | Chỉ ô chuẩn | Ô chuẩn (giống hover hàng chuẩn) |
  | `false` | `true` | Ô chuẩn + ô lồng nhau | Ô chuẩn + ô lồng nhau (một vùng nguyên vẹn) |
  | `false` | `false` | Chỉ ô chuẩn | Ô chuẩn (giống hover hàng chuẩn) |

## Ngữ cảnh bảng

Bảng tham gia chuỗi ngữ cảnh hierarchy (xem [Hooks](/components/hooks)): `HxTableProvider`, `HxTableBodyProvider`, và `HxTableBodyRowProvider` / `HxTableBodyCellProvider` theo từng hàng / từng ô đăng ký `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext` và `HxTableBodyCellContext`. Phần tử gốc của bảng, điểm đánh dấu bắt đầu thân và mọi ô thân liên kết các phần tử DOM của chúng, nên tra cứu phía DOM từ bên trong một ô phân giải ngữ cảnh ô và bảng; các cấp hàng và thân chỉ truy cập được qua chuỗi React (cả hàng lẫn thân đều không có nút DOM riêng).

`HxTableBodyContext` sở hữu trạng thái mở rộng hàng lồng nhau, được khóa bởi đối tượng hàng thô đã `ERO.revoke` — dữ liệu hàng được proxy và thô của cùng một hàng chia sẻ một mục. `useHxTableBody` phơi ra `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`; ngữ cảnh hàng và ô phơi ra `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` cho nội dung render bên trong một ô để truy vấn và bật/tắt hàng của nó — các toán tử mở rộng/thu gọn trong cột chỉ số hàng ủy quyền cho cùng các phương thức đó. `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` phân giải các ngữ cảnh từ một `HxContext`.

## Hành vi bổ sung

- `fixedStartColumns` đếm cột chỉ số hàng là cột lưới 1.
- `renderAsForm` tắt hover hàng.
- `pagination` chuyển tiếp mọi `HxPaginationProps` trừ ba callback thay đổi: `$model` (mặc định là model của bảng), `$field`, `read`, `write`, `allowedPageSizes` (mặc định `[20]`), `showPageSize`, `loading` và các khóa i18n.
- `configHxTable` cũng chấp nhận `headerCellIndent` / `bodyCellIndent` (mặc định `'sm'`).
- Barrel xuất khẩu `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, mọi kiểu trong `table/types.ts` và chuỗi ngữ cảnh — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell`, cộng các kiểu ngữ cảnh và tiêu chí mà chúng định nghĩa. `HxTableBody`, `HxTableToolbar`, `HxTableFooter` và các thành phần nội bộ khác không được xuất khẩu.

## Sự kiện DOM gốc

Mọi sự kiện `<div>` chuẩn đều được chuyển tiếp qua `HxHtmlElementProps`.

## Cấu hình toàn cục

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## Độ rộng cột

Mỗi cột khai báo một `width` và bảng không khai báo gì: bảng có kích thước đúng bằng tổng độ rộng các cột (48 + 90 + 140 + 160 + 80 = 518) và không giãn ra theo container.

## Độ rộng bảng cố định

Cùng các cột đó, nhưng bản thân bảng khai báo `width: 700px`. Các độ rộng đã khai báo trở thành giá trị tối thiểu: 180px còn lại được chia đều cho bốn cột dữ liệu (mỗi cột +45), trong khi cột chỉ số hàng vẫn bị giới hạn tối đa 48.

## Tiêu đề nhiều hàng

Tiêu đề gộp qua `rows` / `cols`; các ô ở hàng tiêu đề sau khai báo `row` bắt đầu của chúng. Lưới gộp chúng thành tiêu đề cột nhóm.

## Hàng lồng nhau

Thêm một ô `{nested: true}` biến mỗi hàng dữ liệu thành hàng có thể mở rộng. Khi bật `rowIndex`, toán tử +/− dùng chung cột chỉ số hàng.

## Hàng nhóm

Hàm `columns` có thể thêm ô nhóm dưới các hàng cụ thể: ô chuẩn theo lưới cột, ô `fullLine` chiếm toàn bộ chiều rộng.

## Phân trang

`pagination` nối một thanh phân trang vào footer của bảng. Việc cắt lát diễn ra trong thân bảng; `renderPrepare` trả về toàn bộ các hàng (đã lọc) và sửa tổng số trên đối tượng criteria tại chỗ.

## Nút footer dựng sẵn

`buttons` chọn vào các hành động footer dựng sẵn — chúng render dưới dạng thanh nút và tác động trực tiếp lên model đã liên kết: `addInlineRow` (thêm một hàng, tùy chọn từ một factory), `removeSelectedRows` (hàng đợi xóa được lấp đầy bởi các checkbox hàng), `removeRenderedRows` (trang hiện tại) và `removeAllRows`. `custom` chèn nội dung bổ sung bên cạnh chúng.

## Cuộn ngang

Với các cột đầu cố định, lưới cuộn ngang trong khi các cột đầu vẫn được ghim. Một ô nhóm full-line chiếm chiều rộng vùng cuộn và vẫn được ghim ở mép đầu nội tuyến, nên nhãn vẫn hiển thị trong khi nội dung cuộn bên dưới nó.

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
