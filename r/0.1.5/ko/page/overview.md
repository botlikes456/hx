# @hxbl/page

`@hxbl/page`는 HX 디자인 시스템을 위한 작고 읽기 쉬운 페이지 DSL입니다. 페이지는 평범한 트리로 작성되므로, 화면의 코드가 화면의 페이지와 같은 모양을 갖습니다. 생성자는 일반 객체를 반환하며 스스로 아무것도 렌더링하지 않습니다. `renderRoot`가 트리를 검증하고 [`@hxbl/components`](/components/overview)에 문서화된 것과 같은 HX React 컴포넌트로 렌더링합니다.

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## 설치

```bash
pnpm add @hxbl/page
```

`@hxbl/components`와 `@hxbl/data`는 런타임 의존성으로 자동 포함됩니다. 앱 엔트리에서 컴포넌트 스타일시트를 한 번 import하세요(예: `import '@hxbl/components/hx-components.css';`). 페이지 DSL은 HX 컴포넌트를 렌더링하지만 그 CSS를 번들하지는 않습니다.

## 빠른 시작

이 예제는 작업 행이 있는 flex 컬럼 루트를 만들고 `renderRoot`로 렌더링합니다. `renderRoot`는 트리를 검증하고 렌더링하며 결과를 `HxRoot`로 감싸므로 반환된 요소를 바로 마운트할 수 있습니다. 애플리케이션이 이미 `HxRoot`를 제공한다면 `renderPage`를 사용하세요.

## 페이지 레이아웃 선택하기

페이지 루트는 먼저 레이아웃 모드를 선택해야 합니다.

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

모든 생성자는 부모 옵션을 먼저, 자식을 마지막에 받습니다. 둘 중 어느 쪽이든 생략할 수 있으므로 `page.flex.vertical([...])`, `page.flex.vertical({gapY: 'md'})`, `page.flex.vertical({gapY: 'md'}, [...])` 모두 유효합니다.

`page.flex`와 `page.grid`는 중첩된 `flex`와 `grid` 생성자와 같은 `$hx-flex` 및 `$hx-grid` 노드를 만듭니다. 차이는 루트 노드에 추가하는 `data-hx-page` 마커뿐입니다. 페이지 루트는 그냥 가장 바깥의 flex 또는 grid 노드입니다. 별도의 페이지 노드 타입은 없습니다.

## 옵션, Prop, 그룹

옵션 객체는 컴포넌트 prop을 최상위로 평탄화합니다(`gapX`, `alignItems`, `$visible`, `$model`, ...). DOM 속성, CSS, 이벤트 핸들러, 툴팁은 별도 그룹입니다.

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — 반응형 `data-*` 값을 포함한 통과 DOM 속성.
- `$style` — 인라인 CSS.
- `$events` — `(event, model, context)` 시그니처의 `onXxx` 핸들러.
- `$tooltip` — 텍스트, 페이지 노드 또는 `{content, position, showDelay, hideDelay}`.

모든 노드는 렌더링된 요소가 지원하는 그룹을 받습니다. 전체 규칙과 공유 `$` 접두 prop은 [개념](/page/concepts)을 참고하세요.

## 노드 카탈로그

| 노드 | 의미 |
| --- | --- |
| `page.flex.vertical(children)` 또는 `(options, children)` | 위에서 아래로 배치되는 flex 페이지. |
| `page.flex.horizontal(children)` 또는 `(options, children)` | 왼쪽에서 오른쪽으로 배치되는 flex 페이지. |
| `page.grid(children)` 또는 `(options, children)` | grid 페이지; `page.grid.c12/c15/c16`은 컬럼 수를 고정합니다. |
| `flex` / `flex.horizontal` / `flex.vertical` | 중첩 flex 컨테이너. |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | 중첩 grid 컨테이너. |
| `box` | 모델 전파를 가진 스타일 지정 그룹 컨테이너. |
| `panel` | 헤더와 grid 본문을 가진 접을 수 있는 패널. |
| `separator` | 가로/세로 구분선. |
| `basic(tag, options?, children?)` | 시맨틱 기본 요소(`div`, `section`, `h1`-`h6`, 리스트, ...) 또는 `fragment`. |
| `icon(name, options?)` | 내장 SVG 아이콘 프리셋. |
| `label(text?, options?)` / `badge(text?, options?)` | 텍스트 레이블과 배지 (모델 바인딩, i18n/포맷 지원). |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | 아이콘 + 메시지 콜아웃 배너; `callout.info/success/question/warn/error`가 프리셋 종류를 제공합니다. |
| `optionsLabel({options, $field, ...})` | 선택된 옵션의 표시 텍스트. |
| `button(text, options?)` | 버튼; `text`는 문자열, React 노드 또는 페이지 노드입니다. |
| `actions({tailing, ...})` | 네이티브 팝업/키보드 지원을 가진 드롭다운 작업 메뉴. |
| `buttonBar` / `buttonBar.compact` | 선행/후행 그룹이 있는 버튼 바. |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | `$model`/`$field`에 바인딩된 텍스트/비밀번호 입력. |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | 숫자, 정수 또는 날짜시간 형식 입력; 날짜시간 패턴은 `valueFormat`, `defaultValue`, `charPlaceholderOnEmpty`를 소유합니다. |
| `textarea(options)` | 여러 줄 텍스트 입력. |
| `checkbox(text?, options?)` / `radio(text?, options?)` | 단일 체크박스/라디오 컨트롤. |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | 옵션 기반 다중 컨트롤 및 정적/동기/비동기 옵션을 가진 드롭다운. |
| `datetime({...})` / `date({...})` / `time({...})` | 캘린더/시간 팝업이 있는 날짜시간, 날짜, 시간 피커; 표시 기본값은 `@d/ymd :hns`, `@d/ymd`, `@d:hns`입니다. |
| `upload({upload, download, ...})` | 버튼, 드래그 앤 드롭 또는 갤러리 업로드. |
| `tabs({content, ...})` | 페이지 콘텐츠 헤더/본문이 있는 탭. |
| `table({headers, columns, ...})` | 정렬, 필터링, 퍼지 검색, 페이지네이션, 푸터 작업이 있는 데이터 테이블. |
| `pagination(options)` | 모델 바인딩과 콜백이 있는 페이지네이션 컨트롤. |
| `overlay`, `dialog`, `drawer`, `alert`, `toast` | 고유 id를 가진 오버레이 템플릿; 명명된 핸들 단축형은 id를 메서드 이름으로 고정하고, 프리셋은 중첩 핸들 또는 직접 호출 시 명시적 `id`를 사용합니다. |
| `hxc(component, options?, children?)` | 페이지 공유 prop을 가진 HX React 컴포넌트용 탈출구. |
| `rc(type, props?, children?)` | 표준 React 컴포넌트/태그용 고급 탈출구. |

## 문서 맵

| 영역 | 페이지 | 내용 |
| --- | --- | --- |
| 가이드 | [개요](/page/overview) | 설치, 빠른 시작, 레이아웃 루트, 노드 카탈로그. |
| 가이드 | [개념](/page/concepts) | 평범한 데이터 트리, 공유 prop, 모델 바인딩, 검증, 렌더링. |
| 레이아웃 | [레이아웃](/page/layout) | `flex`, `grid`, `box`, `panel`, `separator`, `basic`, `icon`, 레이아웃 토큰. |
| 표시 | [표시](/page/display) | `label`, `badge`, `callout`, `optionsLabel`. |
| 폼 | [폼 입력](/page/form-inputs) | `input`, 형식 입력, `textarea`, `checkbox`, `radio`. |
| 폼 | [폼 옵션과 피커](/page/form-options) | `mCheckbox`, `mRadio`, `select`, `mSelect`, `datetime`/`date`/`time`, `upload`. |
| 구조 | [액션과 구조](/page/actions-structure) | `button`, `actions`, `buttonBar`, `tabs`, `table`, `pagination`. |
| 오버레이 | [오버레이](/page/overlays) | `overlay`, `dialog`, `drawer`, `alert`, `toast`, 명명된 핸들, `context.overlay`. |
| 개발 | [탈출구](/page/escape-hatch) | `hxc`와 `rc`. |
| 개발 | [런타임과 검증](/page/runtime) | `renderRoot`, `renderPage`, `validatePage`, 오류 결과. |
| 개발 | [AI 어휘](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`, 스키마, 가이드, 패턴. |

## 평범한 데이터와 AI 저작

트리가 평범한 데이터이므로 검사하고, 테스트하고, 저장하고, AI가 생성할 수 있습니다.

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

기계가 읽을 수 있는 어휘는 `@hxbl/page/ai/vocabulary.json`에 포함된 정적 JSON 자산입니다. 라이브러리를 실행하지 않아도, 런타임 export에 의존하지 않아도 사용할 수 있습니다. [AI 어휘](/page/ai-vocabulary)를 참고하세요.

## 라이선스

비상업적 사용은 MIT 조건으로 라이선스됩니다. 상업적 사용은 무료 등록과 인증이 필요합니다. 각 상업 프로젝트는 별도로 등록해야 합니다. [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE)를 참고하세요.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```
