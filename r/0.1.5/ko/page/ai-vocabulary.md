# AI 어휘

**AI 에이전트는 페이지 코드를 작성, 검토 또는 수정하기 전에 `@hxbl/page/ai/vocabulary.json`(`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`에 설치됨)을 읽고 패키지 `AGENTS.md` 워크플로 체크리스트를 따르세요.** AI 안내가 활성화되면 런타임은 모든 검증 또는 렌더링 시 어휘를 다시 가리키는 안내 메시지를 기록합니다.

페이지 어휘는 평범한 JSON 자산으로 제공됩니다.

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

라이브러리를 실행하지 않아도, 런타임 export에 의존하지 않아도 사용할 수 있습니다. JSON이 유일한 AI 산출물이며, 어휘에 관한 어떤 것도 런타임에 export되지 않습니다.

## 매니페스트 형태

| 필드 | 내용 |
| --- | --- |
| `version` | 매니페스트를 생성한 패키지 버전. |
| `description` | DSL의 한 문단 요약. |
| `guide` | 파일을 읽는 방법: 트리 규칙, 노드 표기, DOM 그룹과 툴팁, 요소 처리, 타입 조회, 공유 prop 적용 여부, 기본값 생략, 오버레이 템플릿, `patterns` 배열. |
| `example` | 완전하고 유효한 페이지 표현식. |
| `nodes` | 등록 순서대로 노드 타입당 한 항목. |
| `wrap_nodes` | 페이지 수준 래퍼(`page.flex`, `page.grid`)와 해당 팩토리. |
| `types` | 허용 값이 있는 공유 타입 이름(`HxGap`, `HxColor`, `HxGridColumns`, ...). |
| `bases` | 렌더링된 요소 타입별 통과 `attrs` 이름과 `events` 핸들러 이름. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | 노드 카탈로그 행(`area`, `node`, `role`). |
| `composition` | 구성 전용 export와 그 역할. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | 네 가지 완전한 `design` JSON -> `dsl` 페이지 예제(목록, 상세/편집, 생성 폼, 대시보드). |
| `skill_materialization` | 패턴/참조를 호스트 프로젝트 스킬로 구체화하기 위한 안내. |

`nodes`의 각 항목은 다음을 가집니다.

- `type` — `$nodeType` 판별자(`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — 노드의 역할을 한 문장으로 설명.
- `element` — 렌더링된 요소의 속성과 이벤트를 이름 붙이는 `bases`의 키; `rc` 같은 임의 컴포넌트를 렌더링하는 노드는 생략하고 자체 필드를 문서화합니다.
- `fields` — 노드의 필드 목록. 모든 필드는 `required: true` 또는 `optional: true` 중 정확히 하나와 함께 `type`, 선택적 `values`(리터럴 허용 값), `default`, `defaultConfig`, `description`을 가집니다.
- `authoring` — 코드에서 노드를 작성하는 방법:
  - `factories` — 생성자/팩토리 이름(`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — 호출 관례와 필수 인자.
  - `notes` — 변형 규칙과 컴포넌트 뉘앙스.
  - `wraps` — 해당되는 경우 이 노드에 적용되는 `wrap_nodes` 항목의 이름.
  - `examples` — 최소 호출부터 완전히 채워진 호출까지 같은 노드를 순서대로.

나열된 `type`이 없는 필드는 `type`이 설명하는 문자열을 사용합니다. `type`이 `types` 아래 키와 일치하면 그 항목이 허용 값을 나열합니다. `default`는 필드를 생략했을 때 사용하는 값이며, `defaultConfig`는 그 기본값을 재정의할 수 있는 `configHx*` / `HxSettings` 항목의 이름을 지정합니다. 유효 값이 기본값과 같은 필드는 생략하세요.

## 읽기 규칙

`guide` 필드의 핵심 규칙:

- 페이지는 하나의 루트 노드입니다: `$hx-flex` 또는 `$hx-grid`. 노드는 `$nodeType`과 `nodes` 아래 나열된 필드를 가진 객체이며, 자식은 항상 마지막에 작성하는 `$children`으로 중첩됩니다. 컨테이너는 `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog`, `drawer`이고, `tabs`와 `table`은 대신 자신의 필드에 중첩 페이지 콘텐츠를 담습니다.
- 생성자는 부모 옵션을 먼저, 자식을 마지막에 받습니다. 유효하면 어느 쪽이든 생략할 수 있습니다. 콘텐츠 우선 팩토리는 필드 순서를 유지합니다(`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). 일반 JSON 노드는 `type`/`children`이 아니라 `$nodeType`과 `$children`을 사용합니다.
- `$children`과 콘텐츠 슬롯의 콘텐츠 값은 비어 있지 않은 문자열, 숫자, React 요소, 페이지 노드, 배열을 받습니다. 빈 문자열, `null`, boolean, 일반 객체는 거부됩니다. React 요소는 변경 없이 통과하며 번역되거나 직렬화되지 않습니다. 테이블 셀 콘텐츠 노드는 행을 `$model`로 받지만, 테이블 헤더/정렬/필터 제목 노드는 테이블 모델을 상속하지 않습니다.
- 스타일링 및 레이아웃 확장: 토큰 prop만 사용(패딩/마진 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, grid 컬럼 12/15/16); `paddingY`는 flex/grid/box에서 가려짐(`paddingT`+`paddingB` 사용); 정확한 값은 `$style` 슬롯(`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) 또는 레이어 없는 CSS를 사용; 숫자 마진 -10..10px은 `$attrs` `data-hx-margin-t/r/b/l`로; grid 배치는 명시적 `gridColumnSpan`이 있는 직접 HxGrid 자식에서 1 기반 1..16.
- 호스트 통합: `api.json` 참조는 HxRoot/provider 스택, HxSettings/configHx*, export된 훅, 유틸리티, 캘린더 provider 플러그인, 테이블 선택 컴포넌트를 다룹니다. 외부 문서나 소스에 의존하지 마세요.
- 엔드 투 엔드 전달: `spec-or-chat-to-page-delivery-workflow`를 따르세요(대상 독자 보정 -> 기본값으로 명확화 -> design JSON -> 구현 -> 검증 -> 시각적 확인 -> 가정과 함께 전달).
- 컴포넌트 prop은 최상위에 있습니다. `$attrs`, `$style`, `$events`, `$tooltip`은 분리됩니다. `$attrs`는 객체(반응형 `data-*` 함수와 `emptyValued` 배열 포함) 또는 빈 문자열 플래그 이름의 문자열 배열을 받습니다. 사용 가능한 속성 및 이벤트 이름은 `bases[element]`에서 가져옵니다. 컴포넌트는 자체 `data-hx-*` 속성을 생성하며, 내부 관리 대상이므로 `$attrs`로 쓰면 안 됩니다.
- `$` 접두 필드는 반응형 모델에 바인딩됩니다. `$model`은 객체, `$field`는 경로이며, `$visible`, `$disabled`, `$readonly`는 boolean, 함수 또는 모니터 형식을 받고, `$change`는 `'repaint'`를 반환하는 규칙을 받으며, `$check`는 `on`, `handle`, 선택적 `scopes`를 가진 검증 규칙입니다. `$label`/`$labelTooltip`/`$labelBox`는 `HxWithLabel`을 통해 렌더링합니다.
- `$model`은 `flex`, `grid`, `box`, `panel`, `tabs`, `basic` 컨테이너를 통해 전파됩니다(컨테이너 자체 `$field`를 먼저 해석). 자손 노드는 `$model`을 생략할 수 있습니다. 명시적 자식 `$model`은 상속을 재정의합니다. 오버레이 콘텐츠는 `context.overlay.show(id, model)`에 전달된 모델을 받습니다.
- 공유 prop은 노드별로 선택적으로 적용됩니다. 노드 자체의 `fields`를 확인하고, 모든 노드에 공통 prop이 있다고 가정하지 마세요.
- 오버레이 노드는 고유 `id`로 등록되는 템플릿입니다. 명명된 핸들 단축형은 메서드 이름을 id로 사용합니다(`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`). 직접 프리셋 호출에는 명시적 `id`가 필요합니다. `context.overlay.show(id, model)`로 트리거하고, `context.overlay.hide(instanceHandle, callback?)` 또는 오버레이 콘텐츠 안에서 `findClosestHxOverlayInstance(context)?.hide(...)`로 숨깁니다.
- 이벤트 핸들러와 `$` prop 함수는 JSON이 아니라 코드입니다. 핸들러는 `(event, model, context)`를 받습니다.
- 시나리오별 스타일은 `$attrs`로 전달하는 선택적 `data-hx-*` 훅입니다(예: `data-hx-label-input-embed`와 `data-hx-label-input-prefix`/`-suffix`, `data-hx-label-svg-icon`). `scenario-specific-style-hooks` 패턴을 참고하세요.
- 런타임: 앱 엔트리에서 `@hxbl/components/hx-components.css`를 한 번 import하세요. `validatePage(tree)`는 수집기를 반환하며, `.result()`를 호출해 `{valid, errors}`를 얻습니다. `renderRoot`는 `HxRoot`로 감싸고 `renderPage`는 감싸지 않으며, 잘못된 트리는 `<pre>` 오류 요소를 반환합니다. 검증과 `[hx-page]` AI 안내 콘솔 메시지는 개발 시 켜지고 프로덕션에서 꺼지며, `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})`로 재정의할 수 있습니다(`enabled: undefined`는 기본값을 복원). `runtime` 참조 주제를 참고하세요.
- 나열되지 않은 필드를 만들어 내지 마세요. 코드에서는 `authoring.call`을 사용해 `authoring.factories` 중 하나로 노드를 만들고, 일반 JSON으로는 `$nodeType`을 가진 노드 객체를 직접 출력합니다.

## 권장 패턴

`patterns`는 구체적인 예제와 함께 네이티브 HX 기능을 나열합니다. 항목은 다음과 같습니다.

| 패턴 | 사용 시점 |
| --- | --- |
| `reactive-model-and-inherited-binding` | 반응형 애플리케이션 데이터를 읽고 쓰는 폼이나 편집 가능한 페이지를 만들 때. |
| `native-check-validation-and-label-wrapper` | 폼 필드에 레이블, 필수 표시/툴팁, 인라인 검증 메시지가 필요할 때. |
| `form-value-conversion-and-commit` | 저장된 모델 값의 형태가 표시되는 컨트롤 값과 다르거나, 컨트롤에 사용자 정의 커밋 시점이 필요할 때. |
| `form-submit-and-check-dispatch` | `$check`로 필드를 바인딩한 뒤 폼을 제출하거나, 오버레이를 저장하거나, 범위가 지정된 검증 패스를 실행할 때. |
| `reactive-visibility-disabled-readonly` | 컴포넌트를 다시 마운트하지 않고 필드, 섹션, 액션이 다른 모델 값에 의존할 때. |
| `native-tooltip-and-label-tooltip` | 호버 시 컨트롤이나 주석을 설명할 때. |
| `overlay-templates-and-context` | 대화상자, 드로어, 확인 창, 경고, 토스트를 표시할 때. |
| `data-table-with-criteria` | 정렬, 필터링, 퍼지 검색, 페이지네이션, 푸터 작업이 있는 목록을 렌더링할 때. |
| `table-nested-and-group-rows` | 데이터 행 아래에 펼칠 수 있는 상세 행, 요약/그룹 행, 고정 컬럼이 필요한 테이블. |
| `table-inline-add-and-bulk-removal` | 인라인 행 생성이나 행 선택 체크박스가 있는 내장 대량 제거가 필요한 테이블. |
| `dynamic-option-controls` | select, 다중 select, 그룹 체크박스/라디오, 읽기 전용 옵션 레이블에 정적, 비동기 또는 종속 옵션이 필요할 때. |
| `layout-containers-and-model-propagation` | 카드, 페이지 섹션, 그리드, 탭 폼을 구성할 때. |
| `native-dom-groups-and-events` | 노드에 HTML 속성, 인라인 CSS, DOM 이벤트 핸들러 또는 반응형 data-* 속성이 필요할 때. |
| `content-slots-and-react-nodes` | children, 레이블, 테이블 셀, 탭, 옵션, 툴팁, 푸터 콘텐츠를 일반 텍스트, 숫자, React 요소, 중첩 페이지 노드로 채울 때. |
| `scenario-specific-style-hooks` | 입력에 내장 접두/접미 레이블이나 아이콘, 또는 다른 시나리오별 data-hx-* 시각 스타일이 필요할 때. |
| `upload-format-and-datetime-fields` | 파일, 형식화된 숫자/정수/날짜시간, 캘린더 값을 수집할 때. |
| `grid-layout-containers` | grid 기반 컨테이너(HxGrid, 패널 본문, 탭 본문, 테이블, 비-grid 컨테이너) 안에서 자식 배치 방식을 선택할 때. |
| `grid-column-span-defaults` | grid, 패널 본문, 탭 본문 또는 페이지 grid 루트 안에 자식을 배치할 때. |
| `layout-spacing-and-extension` | 마진/패딩/간격 값을 선택하거나, 정확한 간격을 재정의하거나, 레이아웃을 깨지 않고 프리셋 토큰/슬롯 시스템을 확장할 때. |
| `grid-rows-columns-and-cell-placement` | 셀을 특정 grid 행/열에 배치하거나, 행을 병합하거나, 붕괴/오버플로하는 레이아웃 행/열을 고정할 때. |
| `plain-text-props-not-label-nodes` | 페이지 콘텐츠를 받는 컴포넌트 prop에 정적 텍스트를 전달하거나, 패널/탭 헤더, 플레이스홀더, 메시지, 테이블/페이지네이션 키를 설정할 때. |
| `table-row-actions-and-row-height` | 테이블 본문 셀 안에 액션이나 버튼을 두거나, 사용자 정의 푸터 콘텐츠를 사용하거나, 더 높은 테이블 행을 원할 때. |
| `tabs-header-plain-text` | 탭 헤더를 정의할 때, 특히 아이콘 또는 사용자 정의 레이블이 있을 때. |
| `reactive-model-reads-and-repaint` | 이벤트 핸들러에서 반응형 모델을 변경하거나, 다른 필드에 영향을 주는 플래그를 토글하거나, 모델 필드에서 파생된 값을 표시할 때. |
| `explicit-vertical-padding` | flex/grid/box/패널/actions 컨테이너 또는 다른 HX 노드에 세로 패딩이나 간격을 추가할 때. |
| `actions-popup-width` | actions 드롭다운을 flex 행 안이 아니라 블록 컨테이너(box, 패널 본문 블록, 페이지 블록 흐름)의 독립 자식으로 사용할 때. |
| `page-visual-composition` | 컴포넌트 테스트 하네스가 아니라 제품 화면처럼 보이도록 현실적인 페이지나 쇼케이스를 구성할 때. |
| `layout-tokens-and-component-metrics` | 실제 페이지를 위해 기본 크기, 간격, 패딩, 행/헤더 높이, 팝업 너비, 정렬을 선택할 때. |
| `ero-model-path-and-array-gotchas` | ERO 반응형 모델을 바인딩/변경하고, 변경을 구독하고, 배열이나 중첩 경로로 작업할 때. |
| `page-initializer-and-states` | 렌더링 전에 권한, 페이지 파라미터 또는 비동기 모델이 필요한 페이지를 부트스트랩하고, 페이지 경계에서 로딩/오류 상태를 처리할 때. |
| `runtime-validation-and-render-config` | 생성된 트리를 검증하거나, 페이지를 앱에 마운트하거나, 개발/프로덕션에서 페이지 검증과 AI 안내를 토글할 때. |
| `host-settings-and-extension-apis` | HX 기본값을 전역으로 구성하거나, HxRoot로 호스트 앱을 감싸거나, export된 훅과 유틸리티로 호스트 React 컴포넌트/사용자 정의 노드를 만들 때. |
| `panel-layout-and-collapse` | HxPanel로 접을 수 있는 섹션이나 카드 같은 컨테이너를 만들 때. |
| `tabs-layout-and-body-container` | 탭 페이지를 구성하고 탭 헤더/본문 크기와 레이아웃을 제어할 때. |
| `table-layout-metrics-and-columns` | 테이블 크기, 컬럼 너비, 스크롤, 헤더, 행 인덱스, 푸터 레이아웃을 조정할 때. |
| `form-control-sizing-and-commit` | 폼을 배치하고 input/select/date-time/checkbox/radio 크기, 플레이스홀더, 커밋 시점을 조정할 때. |
| `overlay-and-popup-sizing` | 대화상자, 드로어, 경고, 토스트, 액션/선택 팝업, 툴팁의 크기를 조정하고 오버레이 포커스를 처리할 때. |
| `keyboard-and-focus-behavior` | 예측 가능한 키보드와 포커스 동작을 갖춘 폼, 메뉴, 탭, 페이지네이션, 오버레이를 설계할 때. |
| `upload-io-and-validation` | 검증, 진행률, 재시도, 미리보기가 있는 파일 업로드 컨트롤을 만들 때. |
| `date-time-formats-and-calendars` | 형식, 로케일 캘린더, 검증이 있는 날짜, 시간, 날짜시간 필드를 만들 때. |
| `styling-tokens-slots-and-rtl` | 컴포넌트 시각을 재정의하거나, 토큰을 사용하거나, RTL/테마 인식 페이지를 만들 때. |
| `enterprise-page-shell-and-breadcrumbs` | 페이지 제목, 브레드크럼 탐색, 콘텐츠 패널, 일관된 페이지 크롬이 필요한 내부 엔터프라이즈 페이지를 설계할 때. |
| `enterprise-layout-columns-and-panels` | 3열 또는 4열 필드와 여러 그룹 패널로 엔터프라이즈 폼, 상세 페이지, 대시보드를 배치할 때. |
| `sticky-bottom-action-bar` | 폼, 상세 또는 편집 페이지에 뷰포트나 스크롤 컨테이너 하단에 고정된 기본/보조 액션이 필요할 때. |
| `spec-or-chat-to-page-delivery-workflow` | 작성된 스펙, 사용자 스토리 또는 비공식 채팅 요청을 완성된 HX 페이지로 바꿀 때 — 다른 워크플로와 DSL 패턴을 조합하는 최상위 플레이북. |
| `audience-and-background-calibration` | 페이지 디자인이나 코딩 지원 대화를 시작할 때, 요구 사항 질문을 하거나 레이아웃을 제안하기 전에. |
| `spec-to-design-json-first` | 제품 스펙, 사용자 스토리, 스크린샷 설명 또는 API 계약에서 새 페이지를 시작할 때. |
| `design-discovery-qa` | 요구 사항이 짧거나 모호해서 페이지 디자인, JSON 구조, UI를 확정하기 전에 질문해야 할 때. |
| `loading-empty-error-no-permission-states` | 해피 패스만이 아니라 로딩, 빈 상태, 오류, 권한 없음 상태를 페이지가 처리하도록 보장할 때. |
| `responsive-narrow-layout-without-breakpoints` | DSL에 브레이크포인트 prop이 없을 때 엔터프라이즈 페이지를 좁은 호스트나 내장 호스트에서 사용할 수 있게 만들 때. |
| `accessibility-labels-focus-keyboard` | 키보드와 보조 기술로 사용할 수 있어야 하는 폼, 툴바, 오버레이, 테이블을 설계할 때. |
| `destructive-confirmation-and-feedback` | 페이지에 확인과 명확한 성공/오류 피드백이 필요한 삭제, 비활성화, 초기화, 제출 등 위험한 액션이 있을 때. |
| `list-page-toolbar-filters-and-bulk-actions` | 필터, 정렬, 검색, 페이지네이션, 행 액션, 안전한 대량 제거가 있는 엔터프라이즈 목록/테이블 페이지를 만들 때. |
| `visual-verification-loop` | 페이지를 생성하거나 편집한 후, 사용자에게 완료라고 말하기 전에. |
| `i18n-setup-and-language-switching` | 여러 언어를 표시하고 사용자가 런타임에 언어를 전환할 수 있어야 하는 페이지를 만들 때. |
| `theme-switching-and-built-in-skins` | 애플리케이션 페이지에서 라이트, 다크, 시스템 추종 또는 사용자 정의 테마 스킨을 지원할 때. |
| `custom-skin-token-overrides` | 브랜드 테마, 사용자 정의 스킨을 만들거나 컴포넌트별 CSS를 작성하지 않고 페이지 영역을 다시 스타일링할 때. |
| `realistic-showcase-story` | 전체 카탈로그를 다루는 통합 데모나 Storybook 시나리오를 만들 때. |
| `escape-hatch-hxc-and-rc` | HX 컴포넌트에 아직 시맨틱 페이지 생성자가 없거나, 페이지 트리 안에 표준 React 컴포넌트나 네이티브 태그가 필요할 때. |
| `custom-page-node-registration` | 호스트 프로젝트에 hxc와 rc를 넘어 자체 검증과 렌더링을 가진 사용자 정의 페이지 노드 타입이 필요할 때. |
| `page-testing-and-verification` | @hxbl/page로 만든 페이지의 단위, 통합 또는 스토리 스모크 테스트를 작성할 때. |
| `debugging-invalid-page-trees` | validatePage가 잘못된 노드를 보고하거나 renderPage/renderRoot가 페이지 대신 `<pre>` 오류 요소를 반환할 때. |
| `static-page-files-and-separated-functions` | 페이지 소스 파일 구성: 레이아웃, 페이지 자체 함수, 원격 호출을 가능한 한 정적으로 유지하고 페이지별로 파일을 분리합니다. |

각 패턴의 `example`은 권장 조합을 보여 주는 간결한 코드 문자열입니다.

## 어휘의 출처

`ai/` 디렉터리는 `@hxbl/page`의 AI 대상 계층입니다. 패키지 런타임이 아니므로 `src` 밖에 있으며, 빌드가 이를 `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`에 씁니다(`dist/ai/` 아래에는 `vocabulary.json`만 게시됨). 패키지 루트에는 `AGENTS.md`와 어휘를 가리키는 README `For AI agents` 섹션도 포함됩니다.

| 경로 | 목적 |
| --- | --- |
| `ai/types.ts` | 매니페스트 계약: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | 선택 및 필수 필드 테이블 항목용 헬퍼. |
| `ai/registry.ts` | 런타임 노드 레지스트리를 미러링하는 스펙 레지스트리(`registerNodeSpec`, `nodeSpecs`). |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | 네 가지 완전한 design JSON -> DSL 페이지 예제. |
| `ai/spec/base.ts` | 요소 기반과 공유 타입 값(`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | 공유 필드 설명(`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, 크기/간격/셀 prop, DOM 그룹, 툴팁, with-check 및 with-label 필드). |
| `ai/spec/groups.ts` | 모든 노드가 해당 컴포넌트가 받는 정확한 공유 블록을 선언하도록 하는 공유 공통 필드 이름 그룹. |
| `ai/builder/std.ts` | `composeFields`와 `markRequired`가 노드의 필드 목록을 조립. |
| `ai/components/<name>/` | 노드당 디렉터리 하나: `fields.ts`는 수동 유지 필드 테이블, `builder.ts`는 `NodeSpec`을 문서화하고 등록, `index.ts`는 둘을 다시 export. |
| `ai/components/index.ts` | 어휘 등록 순서대로 노드당 네임스페이스 하나. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | AI 계층 작성 노트 (`dist/`로 복사되지 않음). |
| `AGENTS.md` | 패키지와 함께 제공되는 패키지 루트 AI 에이전트 진입 가이드. |

각 노드는 세 가지 종류의 필드를 받습니다.

- **컴포넌트 prop** — 코드처럼 검토되고 컴포넌트 prop 타입과 동기화된 수동 유지 필드 테이블. 컴포넌트 prop이 바뀌면 같은 변경에서 해당 `fields.ts`를 갱신하세요.
- **공유 Hx prop 및 DOM 그룹** — `ai/spec/common.ts`에 한 번 설명됩니다. 노드의 필드 테이블은 그룹을 통해 상속하는 공유 이름을 나열합니다.
- **작성 의미론** — 노드별로 `ai/components/<name>/builder.ts`에 작성: 설명, 요소 참조, 팩토리 목록, 호출 시그니처, 노트, 순서 있는 예제.

`test/ai-spec.test.ts`는 모든 노드의 필드 목록이 정확히 해당 필드와 공유 항목을 모두 덮고(빠짐 없음, 추가 없음), required/optional이 상호 배타적으로 유지되며, 모든 요소 기반이 존재하고 모든 사용 패턴이 잘 구성되었음을 단언합니다. `test/acceptance.test.ts`는 모든 노드에 생성자/렌더 픽스처가 있고, 모든 필드가 잘못된 값을 필드 이름이 붙은 오류로 거부하며, 공유 시각/반응형 prop이 해당 data 속성을 렌더링함을 단언합니다.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.
