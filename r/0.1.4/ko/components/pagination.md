# Pagination

## 기본 사용법

선택적 페이지 크기 선택기가 있는 페이지 탐색 컨트롤입니다.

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

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **필수.** 반응형 모델; 내부 정규화된 복사본이 렌더링을 구동하고 변경 사항이 여기에(또는 `write`를 통해) 다시 기록됨 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | `HxPaginationData`용 모델 필드 경로 |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | 사용 가능한 페이지 크기 옵션. 현재 `pageSize`가 병합되고 목록이 정렬됨 |
| `showPageSize` | `boolean` | `false` | 크기가 하나일 때만 의미 있음: 크기를 읽기 전용 텍스트로 렌더링. 크기가 둘 이상이면 선택기가 항상 렌더링됨 |
| `gapX` | `HxGap` | `'xs'` | 컨트롤 간 가로 간격 |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | 비표준 모델 형태를 페이지네이션 데이터로 매핑 |
| `write` | `($model, data, context) => void` | — | 사용자 지정 다시 쓰기 (기본 모델 쓰기를 대체) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | 페이지 번호 뒤의 텍스트 또는 i18n 키, 예: `1 / 5`의 `/` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | 페이지 크기 숫자 뒤의 텍스트 또는 i18n 키, 예: `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | 전체 항목 수 앞의 텍스트 또는 i18n 키, 예: `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | 전체 항목 수 뒤의 텍스트 또는 i18n 키, 예: `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | 전체 수와 페이지 크기 사이의 텍스트 또는 i18n 키, 예: `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | 변경 콜백이 진행 중일 때 컨트롤 위에 회전 표시기 표시(`start` / `end` 위치) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | 페이지 변경 시 비동기 콜백; 거부되면 변경 롤백 |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | 페이지 크기 변경 시 비동기 콜백; 거부되면 변경 롤백 |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | 페이지 번호/크기 변경이 적용되고 다시 기록된 후 한 번 발생; 오류는 로그에 남고 변경을 롤백하지 않음 |

## 렌더링 참고

이전 페이지 버튼은 1페이지에서 비활성화됩니다. 다음 페이지 버튼은 마지막 페이지에서 렌더링되지 않습니다. 전체 항목은 `nf0` 천 단위 구분자 형식으로 렌더링됩니다.

## 변경 콜백

`onPageNumberChange` / `onPageSizeChange`는 내부 페이지네이션 데이터의 **일반 스냅샷**을 `data`로 받습니다. 콜백 안에서 스냅샷의 `totalPages` / `totalItems`를 변경하는 것이 서버 결과를 반영하는 지원 방식이며, 변경된 필드는 `$model`에 자동으로 다시 기록되고 컨트롤이 다시 그려집니다. 페이지 크기 콜백은 `pageNumber`도 재설정할 수 있습니다(예: 크기 변경 후 1페이지로 점프). 변경을 트리거한 필드 자체를 변경하는 것은 효과가 없습니다. 반환된 promise가 거부되면 트리거 필드는 내부 모델과 `$model` 모두에서 이전 값으로 롤백됩니다.

콜백이 진행 중일 때 컨트롤은 전체 크기 오버레이로 추가 상호작용(마우스 클릭 포함)을 차단합니다. `loading` prop은 그 시간 동안 회전 표시기 표시 여부만 제어하며, 상호작용 차단은 모든 모드에서 적용됩니다. 이미 열린 팝업의 키보드 입력은 오버레이로 보호되지 않습니다.

`onPageChanged`는 `onPageNumberChange` / `onPageSizeChange`가 resolve되고 (변경되었을 수 있는) 스냅샷이 `$model`에 다시 기록된 후 성공한 상호작용마다 한 번 발생합니다. 다른 두 콜백과 달리 거부해도 아무것도 롤백하지 않으며 변경이 유지되고 오류가 콘솔에 로그됩니다. 변경을 거부하지 않아야 하는 후속 작업에 사용하세요. 예: 같은 페이지네이션 모델에 바인딩된 테이블 본문 새로 고침(`HxTable`은 이 콜백을 통해 본문 새로 고침을 연결).

## 조건부 렌더링

- 이전/다음 버튼과 페이지 번호 드롭다운은 `totalPages > 1`일 때만 렌더링됩니다.
- 페이지 크기 선택기는 병합된 크기 목록에 항목이 하나 이상 있을 때 렌더링됩니다. 정확히 하나면 `showPageSize`가 읽기 전용 크기 텍스트를 대신 표시합니다.
- 전체 쉼표 레이블은 페이지 크기 요소가 있을 때만 렌더링됩니다.

## 내부 모델 (`HxPaginationData`)

| 필드 | Type | 설명 |
|-------|------|-------------|
| `pageSize` | `number` | 페이지당 항목 수 |
| `pageNumber` | `number` | 현재 페이지(1 기반) |
| `totalPages` | `number` | 전체 페이지 수 |
| `totalItems` | `number` | 전체 항목 수 |

> **페이지네이션 데이터 필드에 `ERO.on` 리스너를 연결하지 마세요.** 컴포넌트는 각 변경 시 여러 단계로 내부 페이지 상태와 모델을 동기화하므로 필드 리스너는 상호작용당 여러 이벤트를 받고 중간 값을 관찰하게 됩니다. 대신 `onPageNumberChange` / `onPageSizeChange`를 통해 페이지네이션 변경에 반응하세요. 이들은 모델이 기록된 후 상호작용당 한 번 발생하며 거부 시 이전 값으로 롤백을 트리거합니다.

## 유틸리티

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## 전역 설정

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## 페이지 크기 선택기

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
