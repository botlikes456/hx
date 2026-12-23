# 레이아웃

레이아웃 노드는 HX 레이아웃 컴포넌트를 반영합니다. [개념](/page/concepts)에 설명된 공유 크기, 간격, 테두리, 셀 배치 prop과 아래의 컨테이너별 옵션을 받습니다. flex, grid, box, panel, basic 컨테이너는 (설정된 경우 자체 `$field`를 먼저 해석한) 모델을 자식에게 전파합니다.

## 페이지 루트

페이지 루트는 가장 바깥의 `$hx-flex` 또는 `$hx-grid` 노드입니다. 루트에 `data-hx-page` 마커가 붙도록 `page` 네임스페이스로 만드세요.

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

생성자: `flex`, `flex.horizontal`, `flex.vertical`. `flex(options?, children?)` 또는 `flex(children)`로 호출합니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | `flex.horizontal`(`dir-x`)과 `flex.vertical`(`dir-y`)이 설정; 직접 쓰지 마세요. |
| `wrap` | `boolean` | `true` | 자식이 여러 줄로 줄바꿈되도록 허용. |
| `justifyContent` | flex justify 값 | `'normal'` | 주축 분배 (`start`, `end`, `center`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | flex align 값 | `'normal'` | 교차축 정렬 (`start`, `end`, `center`, `baseline`, `stretch`, `normal`). |
| `alignContent` | flex align-content 값 | `'normal'` | 줄바꿈된 줄의 교차축 분배 (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | 가로/세로 간격 토큰 (`xs`, `sm`, `md`, `lg`, `xl`, `none`). |

순수 `flex` 생성자는 `direction`을 `HxFlex`에 맡깁니다. 레이아웃 옵션은 렌더링된 요소에 `data-hx-*` 속성으로도 나타납니다. 자식은 셀별 배치를 위해 `flexGrow`와 `flexAlignSelf`를 사용할 수 있습니다.

## `grid`

생성자: `grid`, `grid.c12`, `grid.c15`, `grid.c16`. `grid(options?, children?)` 또는 `grid(children)`로 호출합니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | `grid.c12`/`c15`/`c16`이 설정; 순수 생성자는 `HxGrid`에 맡깁니다. |
| `justifyItems` | grid justify-items 값 | `'normal'` | 항목의 인라인축 정렬 (`start`, `end`, `center`, `stretch`, `normal`). |
| `justifyContent` | grid justify-content 값 | `'normal'` | 컬럼 분배 (`start`, `end`, `center`, `stretch`, `normal`, `space-between`, `space-around`, `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | 항목의 블록축 정렬. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | 행 분배. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | 컬럼과 행 간격. |

자식은 `gridColumn`, `gridColumnSpan`, `gridRow`, `gridRowSpan`, `gridJustifySelf`, `gridAlignSelf`로 배치합니다.

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

생성자: `box(options?, children?)` 또는 `box(children)`.

공유 크기, 간격, 테두리, 셀 prop이 있는 `HxBox` 그룹 컨테이너입니다. 해석된 모델을 직계 자식에게 전파하므로 중첩 입력은 `$model`을 생략할 수 있습니다.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

생성자: `panel(options?, children?)`, `panel(options)`, `panel(children)`.

헤더 행과 grid 본문을 가진 접을 수 있는 패널입니다. 자식은 본문 `HxGrid` 안에 렌더링되며 패널 모델을 상속합니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `title` | 페이지 콘텐츠 | — | 패널 제목; 중첩 페이지 노드를 받습니다. |
| `collapsible` | `boolean` | `false` | 패널을 접을 수 있는지 여부. |
| `defaultCollapsed` | `boolean` | `false` | 초기 접힘 상태. |
| `restoreScroll` | `boolean` | `true` | 토글 시 스크롤 위치 복원. |
| `headerJustifyContent` | flex justify 값 | `'space-between'` | 헤더 주축 정렬. |
| `headerAlignItems`, `headerAlignContent` | flex align 값 | `'start'` | 헤더 교차축 정렬. |
| `headerGapX`, `headerGapY` | `HxGap` | — | 헤더 간격. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | 헤더 패딩 토큰. |
| `$header` | DOM 그룹 객체 | — | 헤더 div의 `$attrs`, `$style`, `$events`. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | 본문의 grid 컬럼 수. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | grid 정렬 값 | `'normal'` | 본문 grid 정렬. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | 본문 간격. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | 본문 패딩 토큰. |
| `$body` | DOM 그룹 객체 | — | 본문 grid의 `$attrs`, `$style`, `$events`. |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

생성자: `separator(options?)`. 자식이 없는 리프 노드입니다.

| 옵션 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 가로 또는 세로 구분선. |
| `color` | `HxColor` | — | 구분선 색상 토큰. |
| `size` | `HxSize` | — | 선 길이(가로) 또는 세로 높이. |

간격은 `marginX` / `marginY`를 사용합니다.

## `basic`

생성자: `basic(tag, options?, children?)`.

시맨틱 HX 기본 요소를 렌더링합니다. `tag`는 `main`, `header`, `footer`, `nav`, `aside`, `section`, `article`, `blockquote`, `div`, `span`, `h1`-`h6`, `p`, `pre`, `code`, `ul`, `ol`, `li`, `dl`, `dd`, `dt`, `fragment` 중 하나입니다.

기본 요소는 HxCommonProps 크기/간격 토큰, `$visible`, `$disabled`를 지원하지 않으며 `$model`과 `$attrs` / `$style` / `$events` 그룹만 받습니다. `$events` 핸들러는 여전히 `(event, model, context)` 시그니처를 사용합니다. `fragment` 태그는 `HxFragment`를 렌더링하며 모델(자체 또는 상속)이 필요합니다.

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

생성자: `icon(name, options?)`. `name`은 62개의 내장 아이콘 프리셋 중 하나입니다(`@hxbl/page`가 export하는 `ICON_NAMES`). 아이콘은 콘텐츠이며 버튼, 레이블, 콜아웃 안에서 쓰는 것이 가장 좋습니다.

아이콘은 `marginT`/`marginR`/`marginB`/`marginL`, `$style`, `data-hx-*` `$attrs`(객체 또는 `data-hx-*` 이름 배열)만 받습니다. 다른 공통 prop, 툴팁, 이벤트 핸들러는 지원하지 않습니다. 전체 프리셋 목록은 [아이콘](/components/icons) 페이지를 참고하세요.

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```
