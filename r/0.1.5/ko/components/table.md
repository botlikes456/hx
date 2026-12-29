# Table

## 기본 사용법

다중 행 헤더 지원, 셀 병합, 중첩 행, 그룹 행, 선택적 행 인덱스 컬럼이 있는 데이터 테이블입니다. CSS 그리드 레이아웃으로 `<div>`를 렌더링합니다.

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

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | 헤더 셀; 완전한 행렬을 구성해야 함(아래 참고) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | 컬럼 셀, 또는 데이터 행마다 반환하는 함수 |
| `fixedStartColumns` | `number` | — | 가로 스크롤 시 인라인 시작 가장자리에 고정(스티키)되는 선행 컬럼 수; `0`은 꺼짐으로 취급 |
| `fixedEndColumns` | `number` | — | 가로 스크롤 시 인라인 끝 가장자리에 고정되는 후행 컬럼 수; `0`은 꺼짐으로 취급 |
| `rowIndex` | `boolean` | `false` | 행 인덱스 컬럼 표시 |
| `rowIndexMinWidth` | `number` | `40` | 행 인덱스 컬럼의 최소 너비(px) |
| `rowIndexMaxWidth` | `number` | `48` | 행 인덱스 컬럼의 최대 너비(px); `rowIndexMinWidth`보다 작으면 무시됨 |
| `border` | `boolean` | `true` | 테두리 표시 |
| `borderRadius` | `HxBorderRadius` | `'md'` | 테두리 반경 |
| `columnGridLines` | `boolean` | `false` | 컬럼 사이에 컬럼 그리드 선 표시 |
| `rowGridLines` | `boolean` | `false` | 데이터 행 사이에 행 그리드 선 표시 ([그리드 선](#grid-lines) 참고) |
| `stripeRow` | `boolean` | `true` | 교대 행 배경 표시 |
| `scrollHeight` | `number` | — | 헤더와 본문의 최대 높이(px); 콘텐츠가 이를 초과하면 세로 스크롤 바가 나타나고 스크롤 중 헤더는 상단에 고정됨 |
| `renderAsForm` | `boolean` | `false` | 단일 행으로 객체를 받아 폼 렌더링을 시뮬레이션; 보통 `ignoreHeaders`와 함께 사용. 객체는 한 행으로 렌더링되고, 배열은 행 호버가 비활성화된 표준 행처럼 렌더링되며, null/undefined는 배열로 취급됨(비어 있으면 no-data 행 표시) |
| `nestedRow` | `boolean` | `false` | 테이블에 중첩 셀이 포함될 수 있는지 여부; `columns` 함수가 중첩 셀을 포함한 셀을 반환하면 `true`로 설정해야 함(정적 `columns` 배열은 자동 감지) |
| `nestedRowOperatorWidth` | `number` | `32` | 행 인덱스 컬럼을 공유하지 않을 때 확장/축소 연산자 컬럼의 너비(px) |
| `nestedRowHover` | `boolean` | `false` | 중첩 행이 자체 호버 하이라이트를 받는지 여부. `true`(그리고 `nestedRowIndependentHover`와 함께)이면 중첩 셀 호버 시 연산자 셀과 함께 하이라이트; `true`(독립성 없이)이면 중첩 셀이 표준 행 하이라이트에 합류; `false`이면 중첩 셀 호버 시 표준 셀이 대신 하이라이트 |
| `nestedRowIndependentHover` | `boolean` | `true` | 중첩 행 호버가 표준 셀과 독립적으로(양방향) 작동하는지 여부; 그룹 셀은 항상 독립적으로 호버됨 |
| `ignoreHeaders` | `boolean` | `false` | 헤더 렌더링 건너뜀(첫 그리드 행이 본문 행) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | no-data 행의 텍스트 또는 i18n 키 |
| `pagination` | `HxTablePaginationProps<PT>` | — | 푸터 페이지네이션 바 렌더링 ([아래 참고](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | 푸터 액션 버튼 및 사용자 지정 콘텐츠 ([아래 참고](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | 푸터 레이아웃: `'page-end'`는 페이지네이션을 끝에, 버튼을 시작에 배치하고 `'page-start'`는 반대로 |
| `acrossPagesRemoveQueue` | `boolean` | `true` | 제거 큐가 다른 페이지에서 선택된 행을 유지하는지 여부; `false`는 현재 페이지의 행만 큐에 유지 |
| `sortColumns` | `HxTableSortColumns` | — | 정렬 가능한 컬럼과 초기 방향 ([아래 참고](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | 필터 컬럼과 초기 값 ([아래 참고](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | 퍼지 필터 트리거 모드: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([아래 참고](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | 퍼지 입력 자리 표시자의 텍스트 또는 i18n 키 ([아래 참고](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | 정렬 팝업의 z-index |
| `sortPopupGapToEdge` | `number` | — | 정렬 팝업과 뷰포트 가장자리 사이의 최소 간격 |
| `filterPopupZIndex` | `number` | — | 필터 팝업의 z-index |
| `filterPopupGapToEdge` | `number` | — | 필터 팝업과 뷰포트 가장자리 사이의 최소 간격 |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | 페이지네이션/정렬/필터 기준의 변경 핸들러 — 가져오기 훅, 선택 사항 — resolve는 변경을 수락하고 reject는 롤백 ([아래 참고](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | 모델과 현재 기준에서 렌더링할 행을 파생 ([아래 참고](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **필수.** 반응형 모델 (자식에게 자동 전파) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **필수.** 모델 필드 경로 |

## HxTableHeaderCell

| 필드 | Type | 설명 |
|-------|------|-------------|
| `title` | `ReactNode` | 헤더 제목 |
| `width` | `string \| number` | 컬럼 트랙 너비. 숫자는 `minmax(<n>px, auto)` 생성(최소값이므로 컬럼이 커질 수 있음); CSS 함수 호출(`minmax()`, `fit-content()`, `calc()`, …)을 포함하거나 `fr`로 끝나거나 `auto`를 포함하는 문자열은 트랙으로 그대로 사용; 다른 문자열은 `minmax(<width>, auto)` 트랙의 최소값이 됨 |
| `indent` | `HxPadding` | 셀의 인라인 패딩 |
| `row` | `number` | 행 번호(1 기반); 첫 행이 아닌 셀에는 필수 |
| `col` | `number` | 컬럼 번호(1 기반); 기본값은 선언 순서 |
| `rows` | `number` | 셀이 걸치는 행 수; >= 2일 때만 필수 |
| `cols` | `number` | 셀이 걸치는 컬럼 수; >= 2일 때만 필수 |

`tipTitle` / `tipContent` 필드는 없습니다. 필요하면 `title` 노드에 툴팁을 임베드하세요. `minWidth`와 `maxWidth`는 타입에 선언되어 있지만 레이아웃에서 **적용되지 않습니다** — 크기는 `width`만 제어합니다.

헤더는 행렬을 구성해야 합니다. 빈틈은 빈 보조 셀로 자동 채워지고, 겹치는 셀은 무시되며 콘솔에 오류가 로그됩니다.

## HxTableColumnCell

`columns`의 각 항목(또는 `columns` 함수가 반환한 것)은 데이터 행당 하나의 본문 셀을 설명합니다: `content`(행 모델이 삽입되어 렌더링됨), 인라인 패딩용 `indent`, 헤더 셀과 같은 병합 필드 `row`, `col`, `rows`, `cols`. 컬럼 수는 `headerColumnCount`와 일치해야 하며, 병합된 셀은 헤더 행렬 안에 있어야 합니다.

## 중첩 행과 그룹 행

`columns`가 함수일 때 반환된 셀은 특정 데이터 행 아래에 추가 행을 붙일 수 있습니다. 이는 정적 `columns` 배열에서는 보이지 않습니다 — 그룹 셀은 보통 모든 행이 아니라 일부 행에만 적용됩니다.

### 중첩 셀

반환된 배열 끝에 `nested: true`인 요소(`HxTableNestedCell` 유형) 하나를 추가하면 모든 데이터 행 아래에 확장 가능한 중첩 행이 추가됩니다. 중첩 셀은 첫 번째 컬럼(확장/축소 연산자 셀)을 제외한 모든 컬럼을 걸칩니다:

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

- 확장/축소 연산자(+/−)는 `rowIndex`가 켜져 있으면 행 인덱스 컬럼을 공유하고, 그렇지 않으면 `nestedRowOperatorWidth` px의 연산자 컬럼이 첫 번째 컬럼으로 삽입됩니다.
- 연산자가 행 인덱스 컬럼을 공유하면 그 위에 호버 시 행 번호가 연산자 아이콘으로 교체되고, 그 외에는 행 번호가 표시됩니다.
- 중첩 행은 높이 0으로 접히고 확장하면 행이 커집니다. 중첩 셀이 있는 테이블에 `rowIndex` 컬럼이 없으면 `nestedRow`를 `true`로 설정해야 합니다(`rowIndex`가 켜져 있거나 정적 `columns` 배열이면 자동 감지).

### 그룹 셀

반환된 셀 끝에 배열을 하나 더 추가하면 표준 행 아래에 그룹 행이 추가됩니다. 배열에는 표준 그룹 셀(일반 `HxTableColumnCell`, 행 인덱스 / 연산자 컬럼을 포함한 테이블 컬럼 그리드 따름)과 선택적으로 전체 행 그룹 셀이 포함됩니다:

- **표준 그룹 셀** — 일반 `HxTableColumnCell`; 일반 행처럼 컬럼 그리드에 배치되며 `cols` / `rows` 병합과 `content`를 지원합니다.
- **전체 행 그룹 셀** — `fullLine: true`(`HxTableGroupFullLineCell` 유형)로 선언; 모든 컬럼을 자동으로 차지하고 `col` / `cols`를 무시하며 항상 인라인 시작 가장자리에 스티키됨(가로 스크롤 중 온전히 유지되도록 너비가 전체 테이블 너비로 설정됨).
- 그룹 셀이 여러 행을 걸치면(`rows >= 2` 또는 전체 행 셀 여러 개가 쌓인 경우), 첫 행이 아닌 행에서 시작하는 셀은 `row`(1 기반, **그룹 셀 안에서 1부터 재시작**, 표준 셀이 차지하는 행 수와 무관)를 설정해야 합니다.
- 표준 셀과 전체 행 셀을 섞을 수 있습니다: 표준 셀이 첫 그룹 줄을 구성하고, 각 전체 행 셀이 이후 줄 전체를 차지합니다.
- 그룹 셀은 중첩 셀 뒤에 추가되며(둘 다 있을 때), 그룹 행은 이를 생성한 데이터 행에만 적용됩니다.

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

## 세로 스크롤

`scrollHeight`를 설정하면 테이블 콘텐츠(헤더와 본문)의 높이를 px로 제한하며, 콘텐츠가 이를 초과하면 세로 스크롤 바가 나타납니다. 헤더는 스크롤 중에도 보입니다: 헤더 셀이 스크롤 컨테이너 상단에 고정됩니다(각 헤더 행의 셀이 자체 스티키 오프셋을 유지하여 다중 행 헤더 지원). 컬럼의 총 너비가 테이블 너비를 초과하면 컬럼이 가로로 넘칠 수도 있으며 헤더가 가로로 함께 스크롤됩니다. `rowIndex`가 켜져 있으면 행 인덱스 컬럼이 가로 스크롤 중 인라인 시작 가장자리에 고정됩니다(그 헤더 셀은 다른 상단 스티키 헤더 셀과 겹치며, 이들은 일반 본문 셀 위에 쌓입니다). `fixedStartColumns` / `fixedEndColumns`는 첫/마지막 N개 컬럼을 같은 방식으로 인라인 시작 / 인라인 끝 가장자리에 고정합니다(그리드 컬럼 단위로 측정되므로 다중 행 헤더와 병합 셀에서 작동). 마지막 고정 컬럼의 경계는 일반 그리드 선과 구별되도록 더 강한 `--hx-border-color-fix` 테두리 색상으로 그려집니다. no-data 행은 모든 컬럼을 걸치며 인라인 시작 가장자리에 고정되어 스크롤 중에도 호버 영역을 유지합니다.

### 고정 컬럼

`fixedStartColumns`와 `fixedEndColumns`는 행 인덱스 컬럼을 포함한 그리드 컬럼을 셉니다. 예제는 행 인덱스와 ID 컬럼을 시작에, Score를 끝에 고정합니다. 테이블을 옆으로 스크롤하여 제자리에 남는 것을 확인하세요.

## 그리드 선

`columnGridLines`와 `rowGridLines`는 그리드의 내부 경계에 머리카락 두께의 테두리를 그립니다:

- **컬럼 그리드 선**은 컬럼 사이에 그려지며 마지막 컬럼의 바깥 경계에는 선이 없습니다.
- **행 그리드 선**(`rowGridLines`)은 데이터 행 사이에 그려집니다. 마지막 데이터 행의 아래쪽 경계에는 선이 그려지지 않습니다 — 그 경계는 이미 테이블 자체의 아래쪽 경계이며, 그곳에 행 그리드 선이 있으면 이중이 됩니다.
- 행 템플릿의 블록 끝에 도달하지 않는 셀(세로로 병합된 셀이 이웃보다 더 많은 그리드 행을 걸침)은 항상 자체 아래쪽 테두리를 렌더링합니다. 이는 그리드 선이 아닌 셀 자체의 경계이므로 어떤 설정으로도 토글되지 않습니다. 세로 병합 내부의 아래쪽이지 테이블 아래쪽 경계가 아니므로 마지막 데이터 행 안에서도 보입니다.

## 페이지네이션, 정렬, 필터

페이지네이션, 정렬, 필터는 하나의 **기준 파이프라인**을 형성합니다: props가 이를 선언하고 두 함수가 이를 구동합니다.

- `pagination` / `sortColumns` / `filterColumns` — 푸터 바, 정렬 가능한 컬럼, 필터 컬럼과 초기 기준(페이지네이션 값은 페이지네이션 모델에서, 정렬 방향은 각 컬럼의 `defaultMethod`에서, 필터 값은 각 컬럼의 `defaultValue`에서)을 선언합니다.
- `fuzzyFilter` — 퍼지 필터 트리거 모드: `'none'`은 퍼지 입력을 렌더링하지 않음; `'enter'`는 Enter에서만 커밋; `'enter+blur'`는 텍스트가 변경된 경우 blur에서도 커밋(따라서 필드를 떠난 후 표시 텍스트가 적용된 기준과 항상 일치); `'change'`는 입력 중 디바운스로 커밋(클라이언트 측에 유익하고 서버 측에는 낭비). Enter 입력은 IME 안전(구성을 확인하는 Enter는 커밋하지 않음)하며 디바운스되므로 빠른 입력이 하나의 변경으로 합쳐집니다. `'change'`와 Enter 디바운스는 200ms로 실행되며 `'enter+blur'`의 blur 커밋은 즉시, 그리고 텍스트가 마지막으로 커밋된 값과 다를 때만 발생합니다.
- `fuzzyPlaceholderKey` — 퍼지 입력에 표시되는 텍스트 또는 i18n 키; `configHxTable`로도 설정 가능. 기본값(`~HxCommon.TableFuzzyPlaceholder`)은 "enter to search"로 끝나므로 `fuzzyFilter` 모드가 Enter에서 커밋하지 않으면(`'change'`) `configHxTable` 또는 이 prop으로 문구를 조정하세요. 테이블별 재정의보다 전역 문구 하나를 유지하는 것이 선호됩니다.
- `onCriteriaChanged` — 모든 기준 변경 시 발생하는 변경 핸들러. 선택 사항: 페이지네이션 바는 `pagination` 선언에서, 툴바는 `sortColumns` / `filterColumns` / `fuzzyFilter` 선언에서 이 핸들러와 관계없이 렌더링됩니다. 없으면 아무것도 가져오지 않으며 기준 변경은 로컬로 유지됩니다(클라이언트 측 슬라이싱과 `renderPrepare`). 서버 측 테이블에는 이를 제공하세요.
- `renderPrepare` — 모델과 현재 기준에서 렌더링할 행을 파생합니다.

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter`는 첫 렌더 시 파이프라인을 시드하며, 이후 렌더에서 변경하는 것도 지원됩니다. 테이블은 적용된 기준을 조정합니다: 정의가 남아 있는 항목은 유지되고, 정의가 사라진 항목(또는 필터 타입이 변경된 항목)은 제거되며, 선언이 사라지면 퍼지/페이지네이션은 제거되고 나타나면 페이지네이션이 시드됩니다. 적용된 기준이 실제로 변경되면 `'props-change'` 기준 변경이 `onCriteriaChanged`를 통해 발생하고 툴바와 본문이 다시 그려집니다. 가능하면 선언을 정적으로 유지하세요 — 핸들러가 제공되면 모든 변경이 데이터 가져오기 비용을 발생시키며, 인라인으로 재생성된 객체는 호스트 렌더링마다 (저렴한) 조정을 트리거합니다.

### 기준 파이프라인

각 변경(페이지 크기, 페이지 번호, 정렬, 필터, 퍼지 또는 선언 props 변경)은 기준 스냅샷 `HxTableDataCriteria`를 생성합니다 — 변경된 부분과 지금까지 누적된 모든 것:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

스냅샷은 `onCriteriaChanged($model, data, context)`로 전달됩니다:

- **스냅샷은 가변입니다** — 핸들러에서 만든 조정(예: 가져오기 후 `totalPages` 재계산)은 적용된 기준에 유지됩니다.
- **Resolve**하면 수락: 기준이 업데이트되고 테이블 본문이 함께 다시 렌더링됩니다.
- **Reject**하면 중단: 상호작용이 롤백되고 이전 기준이 유지됩니다.

렌더링 시 본문은 현재 기준으로 `renderPrepare($model, data, context)`를 실행한 다음 반환된 행을 페이지네이션 모델 값으로 슬라이스합니다 — 범위를 벗어난 페이지 번호는 마지막 페이지로 폴백합니다(항목 25개, 페이지 5, 크기 10 → 마지막 5개 항목).

페이지 번호 또는 페이지 크기로 페이지를 변경하면 콘텐츠 스크롤 위치도 상단과 인라인 시작으로 복원됩니다. 필터, 정렬, 퍼지 변경은 현재 위치를 유지합니다. 결과 집합은 보통 제자리에서 변경되며 브라우저는 새 콘텐츠가 더 이상 그만큼 길지 않을 때만 위치를 제한합니다.

### onCriteriaChanged

변경 핸들러로, **모든** 기준 변경 시 발생합니다 — 페이지 크기, 페이지 번호, 정렬, 필터, 퍼지, 선언 props 변경(`type: 'props-change'`). Resolve는 변경을 수락하고, reject는 중단하고 롤백합니다(가져오기 실패 시 이전 페이지 유지). 스냅샷은 가변이며, 다음 본문 렌더링 후 테이블은 기준 페이지네이션을 페이지네이션 모델과 비교하여 차이를 조용히 다시 기록합니다 — 따라서 `data.pagination`에서 만든 수정(합계, 수정된 페이지 번호)이 추가 작업 없이 푸터 바에 반영됩니다.

데이터가 어디에 있느냐에 따라 작성 방식이 달라집니다:

- **서버 측**(모델이 한 페이지를 보유): 새 행을 모델로 가져온 다음 스냅샷의 합계를 수정하고, 요청한 페이지가 합계를 초과하면 페이지 번호를 수정합니다.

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

- **클라이언트 측**(모델이 전부를 보유): 보통 resolve만 하면 됩니다 — 정렬, 필터, 퍼지, 페이지 번호 변경은 데이터 집합을 변경하지 않으며, `totalItems`가 여전히 전체 데이터 집합 길이와 같으면 페이지 크기 변경이 자동으로 수정됩니다(`renderPrepare` 아래 주의 참고). 실제 작업은 `renderPrepare`(아래)에 있습니다.
- **하이브리드**(행은 서버에서 가져오고 퍼지/필터/정렬은 현재 페이지에 로컬로 적용): resolve하고 `renderPrepare`가 로컬 작업을 수행하게 하세요.

참고: 모델이 한 페이지만 보유하므로 서버 측 슬라이싱은 `pageNumber`를 `1`로 클램프하므로 행 인덱스 컬럼이 페이지마다 `1`부터 재시작합니다 — 클라이언트 측 모드만 페이지를 넘어 연속됩니다. 합계를 절대 수정하지 않는 핸들러는 페이지네이션 바를 이전 값에 남겨 둡니다.

### 동시성

한 번에 하나의 기준 변경 요청만 진행 중입니다. 기준 스냅샷은 변경 시작 시 적용된 기준에서 읽고 `onCriteriaChanged`가 resolve된 후 다시 기록되며, 원격 응답은 보낸 순서와 다르게 돌아올 수 있습니다. 따라서 첫 요청이 아직 실행 중일 때 도착한 두 번째 변경은 **즉시 거부**됩니다: 콜백은 오류와 함께 `false`를 받고, 적용된 기준은 건드려지지 않으며 본문도 다시 그려지지 않습니다.

큐잉 대신 거부: 큐도 결국 "첫 요청 성공, 두 번째 실패"로 끝나며, 폴백할 방어 가능한 최종 상태가 없습니다 — 두 번째 요청의 대상은 적용된 적이 없는데 이를 시작한 컨트롤은 이미 이를 표시합니다.

거부될 때 각 소스의 동작:

- **페이지네이션** — `HxPagination`은 페이지 번호 / 페이지 크기를 상호작용 전 값으로 되돌리므로 표시 값이 적용된 기준과 항상 일치합니다. 자체 변경이 진행 중일 때는 바를 로딩 오버레이(`pointer-events: auto`)로 덮고 페이지 번호 및 페이지 크기 select에 `data-hx-temporary-paralysis`를 설정하므로 UI에서 두 번째 변경을 시작할 수 없습니다.
- **정렬 / 필터** — 팝업은 열린 채로 유지되고 아무것도 적용되지 않으며, 로컬 편집 상태가 남아 사용자가 나중에 다시 확인할 수 있습니다. 정렬/필터 지우기도 같은 방식입니다.
- **퍼지** — [퍼지 발산](#the-fuzzy-divergence) 참고.

선언 props 변경(`type: 'props-change'`)은 이 가드로 의도적으로 차단되지 않습니다: 큰 변경이며 차단하면 테이블이 오래된 기준에 머무릅니다. 같은 창에서 시작된 사용자 요청과 겹칠 수 있으며 이는 허용됩니다.

### 거부 오버레이

모든 거부된 변경은 `@hxbl/components`에서 내보내는 오버레이 `HxTableCriteriaChangeRequestRejected`를 표시합니다. id에 템플릿이 없는 오버레이 표시는 조용한 no-op이므로 애플리케이션이 옵트인할 때까지 비용이 없습니다:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- 거부된 작업마다 하나의 오버레이가 표시됩니다 — 팝업의 확인 클릭 한 번, 또는 200ms 창당 하나의 디바운스 퍼지 커밋.
- 오버레이의 `$model`은 `{type}`(`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …)을 담으므로 템플릿이 소스별로 메시지를 바꿀 수 있습니다.
- 닫기 지연을 설정하세요: 설정하지 않으면 거부된 작업이 사용자가 수동으로 닫아야 하는 토스트로 쌓입니다.

### 퍼지 발산

퍼지는 의도를 롤백할 수 없는 유일한 소스입니다. 의도는 입력 필드에 있고 사용자의 입력에 속하기 때문입니다. 필드는 두 값을 유지합니다: 텍스트와 커밋을 시도한 텍스트인 `lastCommittedValue`. 커밋은 `fuzzyChange`를 호출하기 **전에** `lastCommittedValue`를 진행시키므로 변경이 적용되지 않더라도 진행됩니다.

따라서 같은 화면 상태에 도달하는 두 경로가 남습니다 — 필드는 텍스트 X를 표시하지만 적용된 퍼지 기준은 여전히 더 오래된 값을 보유합니다:

- **가드에 의해 거부됨** — 요청이 `onCriteriaChanged`에 도달하지 않습니다.
- **전송 후 실패** — 요청이 나갔고 실패했으며 본문은 이전 퍼지 텍스트의 데이터를 유지합니다.

둘 다 다음 성공적인 퍼지 커밋에서 자가 교정됩니다: 텍스트 편집(`'change'` 모드는 다음 디바운스에서 커밋) 또는 Enter 다시 누르기. `'enter+blur'`는 거부되거나 실패한 커밋 후 blur에서 **재시도하지 않습니다**: blur 핸들러는 텍스트가 이미 진행된 `lastCommittedValue`와 같으면 건너뜁니다. 텍스트를 편집하거나 Enter를 눌러야 합니다.

발산은 동시성과 무관합니다 — 실패한 모든 퍼지 요청이 같은 상태를 남기므로 진행 중 가드가 아닌 퍼지 트리거의 속성입니다.

### renderPrepare

필터, 정렬, 페이지네이션을 적용하여 본문이 렌더링할 행을 파생합니다. **모든 본문 렌더링**에서 실행되며 복사본이 아닌 **실시간** 기준 객체를 받으므로 아래 페이지네이션 계약이 작동합니다. 단어 및 퍼지 기준은 입력된 텍스트가 아닌 **파싱된** `and` / `or` 용어 배열로 도착하므로 `renderPrepare`가 일치 의미론을 직접 구현합니다(필터 팝업은 표시를 위해 이를 다시 텍스트로 직렬화만 함). 테이블은 추가로 반환된 행을 페이지네이션 모델 값으로 슬라이스합니다. 범위를 벗어난 페이지 번호는 마지막 페이지로 폴백합니다(항목 25개, 페이지 5, 크기 10 → 마지막 5개 항목).

- **서버 측**: 보통 미설정 — 모델이 이미 표시할 행을 보유합니다. 가져온 행 위에 렌더링마다 추가 처리가 필요할 때만 설정하세요.
- **클라이언트 측**: 전체 인메모리 데이터 집합에 필터와 정렬을 적용하고 일치하는 행을 반환하며 필터링된 페이지네이션을 수정합니다(아래 계약).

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

- **하이브리드**: 퍼지/필터/정렬이 현재 페이지에만 적용됩니다. 처리된 행을 반환하고 `criteria.pagination`은 건드리지 않습니다.

페이지네이션 수정 계약: **`criteria.pagination`을 제자리에서 변경**하여 필터링된 합계와 범위 유효한 페이지 번호를 작성하세요 — 객체를 절대 교체하지 마세요. `renderPrepare`가 반환된 후 테이블은 기준 페이지네이션을 페이지네이션 모델과 비교하여 차이를 조용히 다시 기록하고 푸터 바를 다시 그립니다 — 기준 `pageSize`가 먼저 페이지네이션 모델의 현재 값에 정렬되므로 다시 쓰기가 이를 변경하지 않습니다. 필터가 행 집합을 교체한 후 바는 추가 작업 없이 수정된 페이지와 합계를 표시합니다. 수정을 멱등하게 유지하세요(`renderPrepare`는 렌더링마다 실행됨): 제한(clamp)하되 재설정하지 마세요 — 무조건 `pageNumber = 1`은 페이지 탐색을 삼키게 됩니다. 그리고 필터링된 합계가 페이지네이션 모델에 있으면 자동 페이지 크기 수정이 더 이상 일치하지 않습니다(`totalItems`가 전체 데이터 집합 길이와 더 이상 같지 않음) — 위의 clamp가 이미 그 경로를 다룹니다.

### 정렬 및 필터 선언

- `sortColumns`: `HxTableSortColumns`(`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. `key`는 정렬 기준에서 컬럼을 식별하며 `defaultMethod`가 초기 방향을 시드합니다.
- `filterColumns`: `HxTableFilterColumns`(`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. `type`은 팝업 편집기와 값 형태를 선택합니다: `words` — 공백이 대안을 구분하고 쉼표가 and로 결합하는 자유 텍스트이며 기본값은 트리밍/소문자화되고 빈 값은 값 없음을 의미; `select` / `m-select` — `options`에서 선택(`options` 누락 시 컬럼이 `words`로 저하), 단일 또는 다중 옵션 값; `range` — 간격을 정의하는 두 값(`between` = 내부, `not-between` = 외부); 경계는 트리밍되고 빈 값은 값 없음을 의미하며, 두 경계가 모두 빈 범위 행은 필터 팝업 확인 시 삭제됩니다. `defaultMethod` 기본값은 `match`(`range`의 경우 `between`); `defaultValue`가 초기 기준을 시드합니다.
- `fuzzyFilter`: `HxTableFuzzyFilterMode`, 기본값 `'none'` — 퍼지 필터 트리거 모드(`'none'` / `'enter'` / `'enter+blur'` / `'change'`, 의미론은 위 props 행 참고). `configHxTable`로 전역 설정도 가능합니다. 모드와 관계없이 커밋된 텍스트는 words 구문(공백 = 대안, 쉼표 = and)으로 파싱되어 `HxTableFuzzyCriteria`가 되고 다른 상호작용처럼 기준 파이프라인을 구동합니다.

### 툴바

`sortColumns` / `filterColumns`(비어 있지 않은 배열) 또는 `fuzzyFilter !== 'none'` 중 하나 이상이 선언되면 툴바가 콘텐츠 위에 렌더링됩니다. 그렇지 않으면 툴바가 전혀 렌더링되지 않습니다. 두 행이 있습니다:

- **기준 행** — 퍼지 입력(활성화된 경우), 정렬 버튼, 필터 버튼.
- **적용된 기준 행** — 정렬 또는 필터 기준이 활성일 때 렌더링됩니다: 적용된 정렬 컬럼마다 배지(asc/desc 아이콘 포함), 적용된 필터마다(메서드 레이블 + 값), 그리고 기준 지우기 버튼. 지우기는 정렬 및 필터 기준을 제거하지만 퍼지 텍스트는 유지합니다. 발생하는 기준 유형은 무엇이 있었는지에 따라 달라집니다(`'clear-sort-and-filter'`, `'sort-change'` 또는 `'filter-change'`).

정렬 팝업은 순서가 있는 컬럼 목록을 편집합니다: 컬럼별 asc/desc 토글, 위/아래 이동, 행별 지우기, 컬럼 추가 select, 확인 / 취소 / 지우기 버튼. 확인은 `'sort-change'`를 적용하고 핸들러가 resolve될 때만 팝업을 닫습니다 — 거부된 `onCriteriaChanged`는 편집을 스테이징한 채 팝업을 열어 둡니다. 필터 팝업도 이를 따릅니다: 컬럼 추가 select, 컬럼 유형으로 제한된 메서드 드롭다운(`match` / `not-match` 대 `between` / `not-between`), 유형별 값 편집기(텍스트 입력, `HxSelect` / `HxMSelect`, 또는 두 범위 경계 입력), 확인 시 모두 빈 범위 행 삭제, 그리고 동일한 close-on-resolve 동작을 가진 확인 / 취소 / 지우기.

### 툴바 및 팝업 i18n 키

| Prop | 기본값 | 용도 |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | 정렬 팝업 컬럼 추가 select, 남은 컬럼 없음 |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | 정렬 팝업 컬럼 추가 레이블 |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | 정렬 팝업 select, 빈 옵션 |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | `Apply` / `Discard` / `Clear` 키 | 정렬 팝업 푸터 버튼 |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | words/select/m-select 메서드 레이블 |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | range 메서드 레이블 |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | 필터 팝업 컬럼 추가 select, 남은 컬럼 없음 |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | words 값 입력 자리 표시자 |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | 필터 팝업 컬럼 추가 레이블 |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | 필터 팝업 select, 빈 옵션 |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | `Apply` / `Discard` / `Clear` 키 | 필터 팝업 푸터 버튼 |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | 적용된 기준 행 지우기 버튼 |

### 푸터 바

`footerLayout`은 페이지네이션 바와 액션 버튼을 푸터의 반대쪽에 배치합니다: `'page-end'`(기본값)는 페이지네이션을 끝에, 버튼을 시작에 배치하고 `'page-start'`는 반대로 합니다. 푸터는 테이블 레이아웃이 초기화된 후 헤더 및 본문과 함께 렌더링됩니다. 페이지네이션도 푸터 버튼도 없으면 푸터가 숨겨집니다.

페이지네이션 props는 `HxPagination`으로 전달됩니다([HxPagination](/components/pagination) 참고). 단 `onPageNumberChange` / `onPageSizeChange` / `onPageChanged`는 여기서 허용되지 않고 대신 `onCriteriaChanged`를 통해 라우팅됩니다. `keepPageNumberWhenSizeChange`(기본값 `true`)는 클라이언트 측 페이지 크기 변경 시 자동 페이지 번호 조정을 제어합니다 — `true`는 현재 페이지를 유지(범위를 벗어나면 마지막 페이지로 제한), `false`는 항상 1페이지로 돌아갑니다. 조정은 `totalItems`가 여전히 전체 데이터 집합 길이와 같을 때 적용됩니다(`renderPrepare` 아래 주의 참고). 클라이언트 측 모드에서는 행 인덱스 컬럼이 페이지를 넘어 연속됩니다. 서버 측 모드에서는 페이지마다 `1`부터 재시작합니다. 클라이언트 측 모드에서는 렌더링 전에 페이지네이션 모델에 `totalPages` / `totalItems`가 있어야 합니다.

`buttons`는 내장 액션을 옵트인합니다. 각각 활성화된 경우에만 렌더링되며(둘 이상은 버튼 바에 그룹화):

| 필드 | Type | 설명 |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | 모델에 행 하나 추가 — 빈 객체 또는 팩토리가 반환한 객체 — 및 제자리에서 렌더링 |
| `removeSelectedRows` | `boolean` | 제거 큐의 행 제거 |
| `removeRenderedRows` | `boolean` | 현재 렌더링된 행(현재 페이지) 제거 |
| `removeAllRows` | `boolean` | 모델 비우기 |
| `custom` | `ReactNode` | 내장 버튼 옆에 렌더링되는 추가 콘텐츠 |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | 각 버튼 레이블의 i18n 키 또는 노드; 전역 기본값은 `HxTableDefaults`와 `configHxTable`에 있음 |

제거용으로 선택된 행은 `HxTableContext`를 통해 노출되는 테이블 수준 제거 큐에 있습니다: `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)`, `askRenderedRows(callback)`. `HxTableBodyRowContext`는 행 안에 렌더링되는 콘텐츠를 위해 `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()`, `remove()`를 노출합니다. 큐는 요청될 때마다 현재 데이터 집합으로 정리되며, `acrossPagesRemoveQueue`는 다른 페이지에서 선택된 행을 유지할지 현재 페이지의 행만 유지할지 추가로 결정합니다.

행 및 헤더 선택 컨트롤은 `columns` / `headers`에서 직접 사용하도록 사전 정의된 컴포넌트로 제공됩니다:

- `HxTableRowSelectToRemoveQueue` — 행 셀용 체크박스로 해당 행의 제거 큐 멤버십을 토글; `HxTableRowSelectToCategory({name})`는 명명된 카테고리에 대해 같은 역할을 합니다.
- `HxTableHeaderSelectToRemoveQueue` — 선택 컬럼 헤더용 전체 선택 체크박스로 현재 페이지의 행을 다룸; 행이 선택, 추가, 제거되거나 페이지가 바뀌면 상태를 다시 파생합니다. `HxTableHeaderSelectToCategory({name})`가 카테고리에 대해 이를 미러링합니다.

선택은 두 관점에서 구동될 수 있으며, 각각 서로의 이벤트를 듣습니다:

- **행 관점** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)`는 구체적인 행(보통 한 행)을 변경합니다. 이 방식으로 작동하는 컨트롤(행 체크박스)은 렌더링 이벤트 `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`를 듣습니다.
- **렌더링된 행 관점** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)`는 현재 렌더링된 모든 행을 변경합니다. 이 방식으로 작동하는 컨트롤(헤더 전체 선택 체크박스)은 행 이벤트 `onSelectToRemoveQueue` / `onSelectToCategory`를 듣습니다.

따라서 변경은 이를 시작한 측으로 다시 돌아오지 않습니다: 대량 선택은 행 이벤트를 발생시키지 않고 단일 행 선택은 렌더링 이벤트를 발생시키지 않습니다.

명명된 카테고리는 `HxTableContext`를 통해 `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)`, `clearRowsOfCategory(name?)`로 노출되며, `HxTableBodyRowContext`는 현재 행으로 범위가 지정된 같은 세트를 노출합니다.

## 행 호버

본문 셀 위에 호버하면 해당 데이터 행 전체가 하이라이트됩니다(세로로 병합된 셀을 넘어서도 행은 호버 배경을 유지). 포인터 아래의 행은 자체 셀 사이를 이동할 때도 하이라이트를 유지합니다.

중첩 또는 그룹 셀이 있으면 행은 세 개의 호버 영역으로 분할되며 각각 독립적으로 하이라이트됩니다:

- **표준 셀**(행 인덱스 / 연산자 셀 포함)은 항상 하나의 행으로 함께 하이라이트됩니다.
- **그룹 셀**은 항상 독립적으로 호버됩니다: 그룹 셀 위에 호버하면 그 행의 그룹 셀만 하이라이트되고 위의 표준 셀이나 아래의 중첩 셀은 하이라이트되지 않습니다.
- **중첩 셀**: 두 호버 props로 제어됩니다.

  | `nestedRowIndependentHover` | `nestedRowHover` | 표준 행 호버 | 중첩 셀 호버 |
  |---|---|---|---|
  | `true` (기본값) | `true` | 표준 셀만 | 중첩 셀 + 연산자 셀 |
  | `true` (기본값) | `false` | 표준 셀만 | 표준 셀 (표준 행 호버와 동일) |
  | `false` | `true` | 표준 셀 + 중첩 셀 | 표준 셀 + 중첩 셀 (하나의 영역) |
  | `false` | `false` | 표준 셀만 | 표준 셀 (표준 행 호버와 동일) |

## 테이블 컨텍스트

테이블은 계층 컨텍스트 체인에 참여합니다([Hooks](/components/hooks) 참고): `HxTableProvider`, `HxTableBodyProvider`, 그리고 행/셀별 `HxTableBodyRowProvider` / `HxTableBodyCellProvider`가 `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext`, `HxTableBodyCellContext`를 등록합니다. 테이블 루트, 본문 시작 마커, 모든 본문 셀이 DOM 요소를 바인딩하므로 셀 내부의 DOM 측 조회가 셀과 테이블 컨텍스트를 해석합니다. 행과 본문 수준은 React 체인을 통해서만 도달 가능합니다(행이나 본문 모두 자체 DOM 노드가 없음).

`HxTableBodyContext`는 `ERO.revoke`된 원시 행 객체로 키가 지정된 중첩 행 확장 상태를 소유합니다 — 같은 행의 프록시 및 원시 행 데이터는 하나의 항목을 공유합니다. `useHxTableBody`는 `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`를 노출하며, 행과 셀 컨텍스트는 셀 내부에 렌더링되는 콘텐츠가 행을 조회하고 토글할 수 있도록 `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow`를 노출합니다 — 행 인덱스 컬럼의 확장/축소 연산자는 같은 메서드에 위임합니다. `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell`은 `HxContext`에서 컨텍스트를 해석합니다.

## 추가 동작

- `fixedStartColumns`는 행 인덱스 컬럼을 그리드 컬럼 1로 셉니다.
- `renderAsForm`은 행 호버를 비활성화합니다.
- `pagination`은 세 변경 콜백을 제외한 모든 `HxPaginationProps`를 전달합니다: `$model`(테이블 모델이 기본값), `$field`, `read`, `write`, `allowedPageSizes`(기본값 `[20]`), `showPageSize`, `loading`, i18n 키.
- `configHxTable`은 `headerCellIndent` / `bodyCellIndent`(기본값 `'sm'`)도 받습니다.
- 진입점(barrel)은 `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, `table/types.ts`의 모든 타입, 컨텍스트 체인 — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell`, 그리고 그들이 정의하는 컨텍스트 및 기준 타입 — 를 내보냅니다. `HxTableBody`, `HxTableToolbar`, `HxTableFooter` 및 기타 내부 컴포넌트는 내보내지 않습니다.

## 네이티브 DOM 이벤트

모든 표준 `<div>` 이벤트가 `HxHtmlElementProps`를 통해 전달됩니다.

## 전역 설정

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## 컬럼 너비

모든 컬럼이 `width`를 선언하고 테이블은 선언하지 않습니다: 테이블은 컬럼 너비의 합과 정확히 같으며(48 + 90 + 140 + 160 + 80 = 518) 컨테이너로 늘어나지 않습니다.

## 고정 테이블 너비

같은 컬럼이지만 테이블 자체가 `width: 700px`을 선언합니다. 선언된 너비가 최소값이 되어 남은 180px가 네 개 데이터 컬럼에 균등 분할되고(각 +45), 행 인덱스 컬럼은 48로 제한됩니다.

## 다중 행 헤더

헤더는 `rows` / `cols`로 병합되며, 후속 헤더 행의 셀은 시작 `row`를 선언합니다. 그리드가 이를 그룹 컬럼 제목으로 병합합니다.

## 중첩 행

`{nested: true}` 셀을 추가하면 각 데이터 행이 확장 가능한 행으로 바뀝니다. `rowIndex`가 켜져 있으면 +/− 연산자가 행 인덱스 컬럼을 공유합니다.

## 그룹 행

`columns` 함수는 특정 행 아래에 그룹 셀을 추가할 수 있습니다: 표준 셀은 컬럼 그리드를 따르고 `fullLine` 셀은 전체 너비를 차지합니다.

## 페이지네이션

`pagination`은 푸터 페이저를 테이블에 연결합니다. 슬라이싱은 테이블 본문에서 일어나며, `renderPrepare`는 전체(필터링된) 행을 반환하고 기준 객체의 합계를 제자리에서 수정합니다.

## 내장 푸터 버튼

`buttons`는 사전 정의된 푸터 액션을 옵트인합니다 — 버튼 바로 렌더링되며 바인딩된 모델에 직접 작동합니다: `addInlineRow`(행 추가, 선택적으로 팩토리에서), `removeSelectedRows`(행 체크박스가 채우는 제거 큐), `removeRenderedRows`(현재 페이지), `removeAllRows`. `custom`은 옆에 추가 콘텐츠를 배치합니다.

## 가로 스크롤

고정 선행 컬럼이 있으면 첫 컬럼은 고정된 채 그리드가 가로로 스크롤됩니다. 전체 행 그룹 셀은 스크롤포트 너비를 차지하고 인라인 시작 가장자리에 고정되므로 콘텐츠가 아래로 스크롤되는 동안 레이블이 보입니다.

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
