# 액션과 구조

이 페이지는 데이터를 구성하는 액션 컨트롤과 구조 노드를 다룹니다. 버튼, 드롭다운 메뉴, 버튼 바, 탭, 테이블, 페이지네이션입니다.

## `button`

생성자: `button(text, options?)`. `text`는 필수이며 문자열, 페이지 노드 또는 React 노드일 수 있습니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | 색상 체계. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | 시각 스타일. |
| `uppercase` | `boolean` | `true` | 대문자 텍스트 변환. `valueUseI18N`이 설정되지 않는 한 `$field`가 지정되면 무시됩니다. |
| `valueUseI18N` | `boolean` | `false` | `$field`가 설정된 모델 바인딩 텍스트를 번역. |
| `$model`, `$field` | 모델 바인딩 | — | `$field`가 설정되면 모델 필드에서 버튼 텍스트를 읽고 `text`는 무시됩니다. |

버튼은 `$visible`, `$disabled`, `$change`, 공통 크기/간격/테두리/셀 prop, DOM 그룹, `$tooltip`을 지원합니다. 클릭은 `$events.onClick`에 넣으며, 핸들러는 `(event, model, context)`를 받고 컴포넌트의 반복 이벤트(AEMT) 가드로 보호됩니다.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

[Button](/components/button)을 참고하세요.

## `actions`

생성자: `actions({tailing, leading?, ...options})`. `tailing`은 필수입니다.

구성 가능한 트리거와 팝업 안의 그룹화된 액션 버튼이 있는 드롭다운 액션 메뉴입니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `tailing` | 페이지 콘텐츠 / 액션 그룹 | required | 팝업 액션: 버튼, 그룹 또는 중첩 그룹; 중첩 배열은 구분선으로 나뉜 그룹을 만듭니다. |
| `leading` | 페이지 콘텐츠 / 액션 그룹 | 아이콘 전용 메뉴 트리거 | 트리거 콘텐츠: 문자열, 페이지 노드/React 노드(`HxLabel`/`HxButton`), 또는 액션 그룹. |
| `color` | `HxColor` | `'primary'` | 트리거 색상 체계. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | 트리거 변형; `link`는 지원하지 않습니다. |
| `popupPosition` | `'top' \| 'bottom'` | — | 팝업 위치. |
| `popupAlignTo` | `'left' \| 'right'` | — | 트리거 기준 팝업 정렬. |
| `zIndex`, `gapToEdge` | `number` | — | 팝업 레이어와 뷰포트 가장자리 간격. |
| `justifyContent`, `alignItems`, `alignContent` | flex 정렬 값 | — | actions flex 컨테이너의 정렬. |
| `gapX`, `gapY` | `HxGap` | — | actions flex 컨테이너의 간격. |

`actions`는 `$visible`, `$change`, `$disabled`, `$model` 전파, 공통 크기/간격/테두리/셀 prop, DOM 그룹, `$tooltip`을 지원합니다. `$field`는 없습니다.

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

[Actions](/components/actions)를 참고하세요.

## `buttonBar`

생성자: `buttonBar(options?)`와 `buttonBar.compact(options?)`.

선행 및 후행 그룹과 자동 정렬이 있는 유연한 버튼 바. `leading`과 `tailing`은 페이지 콘텐츠 또는 페이지 콘텐츠 배열을 받습니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `leading`, `tailing` | 페이지 콘텐츠 또는 배열 | — | 선행 및 후행 버튼 그룹. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 바의 레이아웃 방향. |
| `wrap` | `boolean` | `true` | 버튼 그룹을 여러 줄로 줄바꿈. |
| `alignItems`, `alignContent` | flex 정렬 값 | — | 바 콘텐츠의 교차축 정렬. |
| `gapX`, `gapY` | `HxGap` | `'xs'` | 버튼 간 간격. |
| `compact` | `boolean` | — | `buttonBar.compact`가 설정; 내부 패딩이 0인 `HxCompactButtonBar`를 렌더링합니다. |

정렬은 자동입니다. 두 그룹이 있으면 `space-between`, 선행만 있으면 `start`, 후행만 있으면 `end`입니다. 바는 `$visible`, `$change`, 공통 레이아웃 prop, DOM 그룹, `$tooltip`을 받으며 `$disabled`나 `$field`는 없습니다.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

[ButtonBar](/components/button-bar)를 참고하세요.

## `tabs`

생성자: `tabs({content, ...options})`. `content`는 탭 설명자의 비어 있지 않은 배열입니다.

각 탭 설명자는 `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`입니다. `header`와 `body`는 페이지 콘텐츠를 받으므로 탭 안에 페이지 노드를 중첩할 수 있습니다. 탭별 `$visible`/`$disabled`는 boolean, 함수, 모니터 형식을 받습니다. tabs 노드는 모델을 탭 콘텐츠에 전파합니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | required | `{mark, header, body, defaultActive, $visible, $disabled}`의 비어 있지 않은 배열. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | 탭 본문에 사용되는 컨테이너. |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | 탭 패딩 토큰 | — | 탭 콘텐츠 영역 내부 패딩. |
| `restoreScroll` | `boolean` | `true` | 탭 전환 시 스크롤 위치 복원. |

`tabs`는 공통 테두리, 크기/간격, 셀 배치 prop, `$visible`, `$change`, `$model`, DOM 그룹, `$tooltip`도 받습니다. `$disabled`나 `$field`는 없습니다.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

기본 `contentContainerType: 'grid'`는 각 탭 본문을 12컬럼 grid로 감싸므로 전폭 본문 grid에는 `gridColumnSpan: 12`가 필요합니다(또는 `contentContainerType: 'block'` 설정).

[Tabs](/components/tabs)를 참고하세요.

## `table`

생성자: `table({headers, columns, $field, ...options})`. `headers`, `columns`, `$field`는 필수이며 `$model`은 상속될 수 있습니다.

`$field`의 모델 값은 행 배열입니다. 셀 콘텐츠의 페이지 노드는 각 행을 `$model`로 받으므로 셀은 행 기준 상대 `$field`로 행 필드를 바인딩합니다. 헤더, 셀, 옵션, i18n 키는 페이지 콘텐츠를 받습니다.

- `headers` — 헤더 셀 배열; `title`은 페이지 콘텐츠와 HxTable 헤더 옵션(`width`, ...)을 받습니다.
- `columns` — 컬럼 항목 `{content}`의 배열 또는 함수 `(tableModel, rows, row, rowIndex) => column entries`. 컬럼은 일반 셀, 중첩 셀, 전체 행 그룹 셀일 수 있습니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `headers` | 헤더 셀 | required | 헤더 행 정의. |
| `columns` | 컬럼 항목 또는 함수 | required | 셀 렌더러; 페이지 콘텐츠는 각 행을 `$model`로 받습니다. |
| `$field` | string | required | 행 배열의 모델 경로. |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | grid 선 표시. |
| `stripeRow` | `boolean` | `true` | 교대 행 배경. |
| `scrollHeight` | `number` | — | 스크롤 컨테이너 높이. |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | 선행/후행 컬럼 고정. |
| `rowIndex` | `boolean` | `false` | 행 인덱스 컬럼 표시. |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | 행 인덱스 컬럼 크기. |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | 중첩 행 옵션 | `32`, `false`, `true` | 중첩 행 레이아웃과 호버 동작. |
| `pagination` | 테이블 페이지네이션 구성 | — | 페이지 콘텐츠 키와 자체 `$field`/`$model`을 가진 중첩 `HxPagination` 구성. |
| `buttons` | 테이블 버튼 구성 | — | 푸터 버튼(`addInlineRow`, `removeSelectedRows`, `removeRenderedRows`, `removeAllRows`, `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | 페이지 간 제거 대기열 유지. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | 푸터 버튼 레이아웃. |
| `sortColumns` | 정렬 컬럼 항목 | — | 정렬 활성화; 항목은 `key`, 페이지 콘텐츠 `text`, `defaultMethod`(`asc`/`desc`)를 가짐. |
| `filterColumns` | 필터 컬럼 항목 | — | 필터링 활성화; 항목은 `key`, 페이지 콘텐츠 `text`, `type`(`words`, `select`, `m-select`, `range`), `defaultMethod`(`match`, `not-match`, `between`, `not-between`), 페이지 `options`를 가짐. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | 퍼지 검색 트리거 모드. |
| `onCriteriaChanged` | function | — | 정렬/필터/퍼지/페이지네이션 기준이 바뀔 때 서버 측 fetch. |
| `renderPrepare` | function | — | 정렬, 필터링, 퍼지 검색, 페이지네이션을 위한 클라이언트 측 행 준비. |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | 폼 렌더링 / 헤더 생략 모드. |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | 정렬/필터 패널의 팝업 레이어 설정. |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | 페이지 콘텐츠 | i18n 기본값 | 모든 테이블 텍스트 키는 페이지 콘텐츠를 받음; 기본값은 `~HxCommon.Table*` / `~HxCommon.*Button` 키. |
| `$check` 필드 | with-check 필드 | — | 검증 래퍼; 미리 만들어진 테이블 래퍼가 없으므로 `HxWithCheckWithSupplyOn`을 통해 구성. |
| `$label` 필드 | with-label 필드 | — | 레이블 행. |

클라이언트 측 렌더링은 `renderPrepare`를 중첩 `pagination` 객체와 결합합니다. 서버 측 렌더링은 `onCriteriaChanged`를 통해 행을 교체합니다. 테이블에는 `$disabled`가 없습니다. 전체 기준 형태와 준비 계약은 [Table](/components/table)을 참고하세요.

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

생성자: `pagination({$model?, $field?, ...options})`. 상속되지 않는 한 `$model`은 필수이며 `$field`는 선택입니다.

모델(또는 `$field`의 하위 객체)은 `HxPaginationData` 필드를 가집니다: `pageNumber`, `pageSize`, `totalPages`, `totalItems`.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | 페이지 크기 선택에서 제공되는 값. |
| `showPageSize` | `boolean` | `false` | 페이지 크기 선택기 표시. |
| `read` / `write` | function | — | 페이지네이션 저장 사용자 정의. |
| `onPageNumberChange` | async callback | — | 페이지 번호 변경 콜백; 롤백하려면 reject 가능. |
| `onPageSizeChange` | async callback | — | 페이지 크기 변경 콜백; 롤백하려면 reject 가능. |
| `onPageChanged` | async callback | — | 결합된 페이지 변경 콜백. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | 로딩 표시 위치. |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | 페이지 콘텐츠 | i18n 기본값 | 전체/페이지 텍스트 키. |
| `alignContent` | flex align-content 값 | — | 페이지네이션 콘텐츠 레이아웃. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | 페이지네이션 컨트롤 간 간격. |

페이지네이션 노드는 `$visible`, `$change`, `$model`/`$field`, 공통 flex/레이아웃 prop, DOM 그룹, `$tooltip`을 지원합니다. `$disabled`는 지원하지 않습니다. [Pagination](/components/pagination)을 참고하세요.

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```
