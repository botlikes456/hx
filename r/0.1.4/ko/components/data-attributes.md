# data-hx-* 속성

모든 컴포넌트는 CSS 선택자와 내부 상태를 위해 `data-hx-*` 속성을 사용합니다. 모든 속성은 `src/utils/props.ts`의 공유 데이터 속성 계산기가 생성하며, 전용 prop 또는 바로 전달된 `data-*` prop에 의해 구동됩니다.

## HxOmittedDataAttributes

컴포넌트가 **내부적으로** 관리합니다. 공개 prop에서 제외됩니다. 외부에서 설정해도 컴포넌트가 항상 자체 값을 쓰므로 효과가 없습니다. 일부는 타입 마커(항상 존재)이고, 일부는 상태를 담습니다(활성일 때만 존재).

### 컴포넌트 타입 마커

각 컴포넌트는 루트 DOM 요소에 자체 타입 마커를 `<div data-hx-xxx="">`로 기록합니다.

| 속성                   | 컴포넌트                               | 사용                              |
|------------------------|----------------------------------------|-----------------------------------|
| `data-hx-label`        | `HxLabel`                              | `<span data-hx-label="">`         |
| `data-hx-badge`        | `HxBadge`                              | `<span data-hx-badge="">`         |
| `data-hx-svg-icon`     | `computeSvgIconDefaults` (icons/utils) | `<svg data-hx-svg-icon="">`       |
| `data-hx-input`        | `HxInput`                              | `<input data-hx-input="">`        |
| `data-hx-format-input` | `HxFormatInput`                        | `<input data-hx-format-input="">` |
| `data-hx-textarea`     | `HxTextarea`                           | `<textarea data-hx-textarea="">`  |
| `data-hx-checkbox`     | `HxCheckbox`                           | `<div data-hx-checkbox="">`       |
| `data-hx-m-checkbox`   | `HxMCheckbox`                          | `<div data-hx-m-checkbox="">`     |
| `data-hx-radio`        | `HxRadio`                              | `<div data-hx-radio="">`          |
| `data-hx-m-radio`      | `HxMRadio`                             | `<div data-hx-m-radio="">`        |
| `data-hx-m-select`     | `HxMSelect`                            | `<div data-hx-m-select="">`       |
| `data-hx-select`       | `HxSelect`                             | `<div data-hx-select="">`         |
| `data-hx-dtp`          | `HxDateTimePicker`                     | `<div data-hx-dtp="">`            |
| `data-hx-button`       | `HxButton`                             | `<button data-hx-button="">`      |
| `data-hx-actions`      | `HxActions`                            | `<div data-hx-actions="">`        |
| `data-hx-upload`       | `HxUpload`                             | `<div data-hx-upload="">`         |
| `data-hx-separator`    | `HxSeparator`                          | `<div data-hx-separator="">`      |
| `data-hx-options-label` | `HxOptionsLabel`                      | `<span data-hx-options-label="">` |
| `data-hx-callout`      | `HxCallout`                            | `<div data-hx-callout="">`        |
| `data-hx-box`          | `HxBox`                                | `<div data-hx-box="">`            |
| `data-hx-flex`         | `HxFlex`                               | `<div data-hx-flex="">`           |
| `data-hx-grid`         | `HxGrid`                               | `<div data-hx-grid="">`           |
| `data-hx-panel`        | `HxPanel`                              | `<div data-hx-panel="">`          |
| `data-hx-button-bar`   | `HxButtonBar`                          | `<div data-hx-button-bar="">`     |
| `data-hx-tabs`         | `HxTabs`                               | `<div data-hx-tabs="">`           |
| `data-hx-pagination`   | `HxPagination`                         | `<div data-hx-pagination="">`     |
| `data-hx-overlay`      | `HxOverlay`                            | `<div data-hx-overlay="">`        |
| `data-hx-alert`        | `HxAlert`                              | `<div data-hx-alert="">`          |
| `data-hx-toast`        | `HxToast`                              | `<div data-hx-toast="">`          |
| `data-hx-popup`        | `HxPopup`                              | `<div data-hx-popup="">`          |
| `data-hx-with-check`   | `HxWithCheck` (HOC), `HxTextarea`, `HxUpload` | `<div data-hx-with-check="">` — `$check` 규칙(null이 아닌 `handle`)이 선언된 경우에만 기록 |
| `data-hx-with-check-box` | `HxWithCheck` (HOC) | `<div data-hx-with-check-box="">` — HOC의 레이아웃 래퍼, 규칙과 무관하게 항상 기록 |
| `data-hx-with-label-box` | `HxWithLabel` (HOC) | `<div data-hx-with-label-box="">` — HOC의 레이아웃 래퍼 |
| `data-hx-with-label-row` | `HxWithLabel` (HOC) | `<div data-hx-with-label-row="">` — 레이블과 아이콘을 담는 첫 행 |
| `data-hx-with-label-text` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-text="">` — 레이블 텍스트 span |
| `data-hx-with-label-icon` | `HxWithLabel` (HOC) | `<span data-hx-label="" data-hx-with-label-icon="">` — 툴팁 아이콘 span |
| `data-hx-with-label-icon-kind` | `HxWithLabel` (HOC) | 프리셋 아이콘 kind `required` / `info` / `question`; 사용자 정의 아이콘이면 없음 |

### 루트 / 포털 / 테마 / 언어

| 속성                  | 컴포넌트                                            | 사용                                                                                                                                                 |
|-----------------------|-----------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-root`        | `HxRoot`                                            | `<div data-hx-root="">` — 가장 바깥 앱 컨테이너                                                                                                       |
| `data-hx-root-handle` | `HxRoot`                                            | `data-hx-root-handle="<id>"` — 그 루트의 고유 id, check 디스패치를 해당 루트로 범위 지정                                                                |
| `data-hx-portal-root` | `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `<div data-hx-portal-root="">` — `document.body`의 포털 목적지                                                                              |
| `data-hx-overlay-handle` | `HxOverlayPortalRoot`                           | `data-hx-overlay-handle="<id>"` — 오버레이 인스턴스 id, check 디스패치를 해당 오버레이로 범위 지정                                                 |
| `data-hx-theme`       | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `[data-hx-root]`와 `[data-hx-portal-root]`에 `el.setAttribute('data-hx-theme', value)` — 소비자 CSS 선택자에서 사용할 수 있는 현재 테마 코드 |
| `data-hx-language`    | `HxRoot`, `HxPopupProvider`, `HxOverlayPortalRoot`, `HxTooltipProvider`, `UploadItemGalleryPreview` | `[data-hx-root]`와 `[data-hx-portal-root]`에 `el.setAttribute('data-hx-language', value)` — 현재 언어                                     |
| `data-hx-reset-styles` | `HxRoot`                                | `<html>`과 `<body>`에 `el.setAttribute('data-hx-reset-styles', '')` — 전역 리셋 적용                                                                    |
| `data-hx-origin-pointer-events` | `BodyScrollLock`                    | 팝업 레이어가 열린 동안 `<body>`에 설정; `none`으로 설정하기 전에 원래 `pointer-events` 값을 저장                                        |
| `data-hx-hierarchy-context` | `HxHierarchyProvider` (바인딩된 루트: tabs 루트, 탭 헤더, 탭 본문, 패널 루트, 오버레이 포털 루트) | `bind()`가 기록; 값은 등록된 컨텍스트 이름이며 요소는 심볼 키 컨텍스트 핸들도 가짐 — [Hooks](/components/hooks#usehxhierarchy) 참고 |

### 공통

이 속성들은 공유 prop 인터페이스(`CommonBorderProps`, `CommonPaddingProps`, `VisibleProps`, `DisabledProps` 등)에 의해 생성되고
`DOMUtils.exposePropsToDOM`을 통해 모든 컴포넌트의 루트 DOM 요소에 기록되거나, `setAttribute`/`removeAttribute`로 명령적으로 제어됩니다.

`DOMUtils.exposePropsToDOM`은 값이 DOM에 도달하기 전에 정규화하므로 boolean prop과 속성 형태가 서로 바꿔 쓸 수 있습니다.

- `data-hx-visible`: `true` / `''` / `false`가 아닌 모든 값은 `''`로 렌더링; `false`만 `'no'`로 렌더링
- `data-hx-disabled` / `data-hx-readonly`: `true` / `''`는 `''`로 렌더링; 다른 값(`false` 포함)은 속성을 완전히 제거
- 그래서 내부 요소에 `data-hx-disabled={disabled}`로 원시 boolean을 전달할 수 있습니다. 계산기가 변환하는 것이며 React가 `="true"`로 렌더링하는 것이 아닙니다

| 속성                      | 컴포넌트                                                                                                                                                                                                                                                                                                                           | 사용                                                  |
|---------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------|
| `data-hx-model-path`      | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxPagination`<br/>`HxTable`<br/>`HxInputBox` | `ERO.pathOf($model, $field)` — 반응형 데이터 경로     |
| `data-hx-visible`         | `HxLabel`<br/>`HxBadge`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`HxSeparator`<br/>`HxBox`<br/>`HxFlex`<br/>`HxGrid`<br/>`HxPanel`<br/>`HxButtonBar`<br/>`HxTabs`<br/>`HxTable`<br/>`HxInputBox`     | 보이면 `''`, 숨기면 `'no'`                 |
| `data-hx-disabled`        | `HxLabel`<br/>`HxInput`<br/>`HxFormatInput`<br/>`HxTextarea`<br/>`HxCheckbox`<br/>`HxMCheckbox`<br/>`HxRadio`<br/>`HxMRadio`<br/>`HxSelect`<br/>`HxMSelect`<br/>`HxDateTimePicker`<br/>`HxButton`<br/>`HxActions`<br/>`HxUpload`<br/>`UploadButton`<br/>`UploadGallery`<br/>`UploadDnd`<br/>`HxInputBox`                                                      | 활성이면 `(void 0)`, 비활성이면 `''`           |
| `data-hx-readonly`        | `HxInput`, `HxFormatInput`, `HxTextarea`, `HxInputBox`                                                                                                                                                                                                                                                                              | 읽기 전용이 아니면 `(void 0)`, 읽기 전용이면 `''`      |
| `data-hx-focus`           | `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                                                      | 팝업이 열리면 `el.setAttribute('data-hx-focus', '')`  |
| `data-hx-hover`           | `HxActions`, `HxCheckbox`, `HxRadio`, `HxSelect`, `HxDateTimePicker`                                                                                                                                                                                                                                                                 | 마우스 진입 시 `el.setAttribute('data-hx-hover', '')` |
| `data-hx-color`           | `HxLabel`, `HxButton`, `HxCallout`, `HxSeparator`, `HxToast`                                                                                                                                                                                                                                                                        | `{color}` prop 값                                  |
| `data-hx-border`          | `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxTabs`                                                                                                                                                                                                                                                                                    | `border` prop이 true이면 `''`, 아니면 없음     |
| `data-hx-border-color`    | `HxActions`                                                                                                                                                                                                                                                                                                                         | `{color}` — 테두리 색                              |
| `data-hx-border-radius`   | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxPanel`, `HxActions`, `HxTabs`, `HxBadge`                                                                                                                                                                                                                                                            | `"atomic"`, `"round"` (HxBadge 전용, 배지 높이의 절반) 또는 `borderRadius` prop 값          |
| `data-hx-padding-x`       | `HxLabel`, `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                    | `{paddingX}` prop 값                               |
| `data-hx-padding-y`       | `HxLabel`                                                                                                                                                                                                                                                                                                                           | `{paddingY}` prop 값                               |
| `data-hx-padding-t`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | `{paddingT}` prop 값                               |
| `data-hx-padding-b`       | `HxBox`, `HxFlex`, `HxGrid`, `HxTabs`                                                                                                                                                                                                                                                                                               | `{paddingB}` prop 값                               |
| `data-hx-margin-x`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | `{marginX}` prop 값                                |
| `data-hx-margin-y`        | `HxSeparator`                                                                                                                                                                                                                                                                                                                       | `{marginY}` prop 값                                |
| `data-hx-cell-gap-x`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | `{gapX}` prop 값                                   |
| `data-hx-cell-gap-y`      | `HxFlex`, `HxGrid`, `HxMRadio`, `HxMCheckbox`                                                                                                                                                                                                                                                                                       | `{gapY}` prop 값                                   |
| `data-hx-justify-items`   | `HxGrid`                                                                                                                                                                                                                                                                                                                            | `{justifyItems}` prop 값                           |
| `data-hx-justify-content` | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | `{justifyContent}` prop 값                         |
| `data-hx-align-items`     | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | `{alignItems}` prop 값                             |
| `data-hx-align-content`   | `HxFlex`, `HxGrid`                                                                                                                                                                                                                                                                                                                  | `{alignContent}` prop 값                           |
| `data-hx-min-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | `{minWidth}` prop 값                               |
| `data-hx-width`           | `HxWidthConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                              | `{width}` prop 값                                  |
| `data-hx-max-width`       | `HxWidthConstrainedProps`                                                                                                                                                                                                                                                                                                           | `{maxWidth}` prop 값                               |
| `data-hx-min-height`      | `HxHeightConstrainedProps`                                                                                                                                                                                                                                                                                                          | `{minHeight}` prop 값                              |
| `data-hx-height`          | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | `{height}` prop 값                                 |
| `data-hx-max-height`      | `HxHeightConstrainedProps`, `HxOverlay`                                                                                                                                                                                                                                                                                             | `{maxHeight}` prop 값                              |
| `data-hx-checked`         | `HxCheckMessage`                                                                                                                                                                                                                                                 | 메시지가 표시되는 동안 `warn` 또는 `error`, 검사를 통과하면 제거 |

### SVG 아이콘

| 속성                    | 컴포넌트                                             | 사용                                                       |
|-------------------------|------------------------------------------------------|------------------------------------------------------------|
| `data-hx-svg-icon-name` | `src/components/icons/` 아래 62개 아이콘 컴포넌트 전체 | `<svg data-hx-svg-icon-name="calendar">` — 아이콘 식별자 |

### 레이블

| 속성                              | 컴포넌트                 | 사용                                                                              |
|-----------------------------------|--------------------------|-----------------------------------------------------------------------------------|
| `data-hx-label-text`              | `HxLabel`                | `<span data-hx-label-text="...">` — 레이블 텍스트 콘텐츠                            |
| `data-hx-label-opaque`            | `HxLabel`                | `opaque` prop이 true이면 `<span data-hx-label-opaque="">` — 불투명 배경   |
| `data-hx-label-text-indent`       | `HxLabel`                | `indent` prop이 true이면 `<span data-hx-label-text-indent="">` — 들여쓰기된 텍스트  |
| `data-hx-label-clickable`         | `HxLabel`                | `clickable` prop이 설정되면 `<span data-hx-label-clickable="">` — 포인터 커서 |
| `data-hx-label-hoverable`         | `HxLabel`                | `hoverable` prop이 설정되면 `<span data-hx-label-hoverable="">` — 호버 효과   |
| `data-hx-label-active`            | `HxLabel`, `HxSelect`    | `<span data-hx-label-active="">` — 활성/선택 상태                          |
| `data-hx-label-input-placeholder` | `HxInputBox`, `HxSelect` | `<span data-hx-label-input-placeholder="">` — 입력 내부 플레이스홀더 텍스트       |
| `data-hx-label-single-line-ellipsis` | `HxInputBox`, `HxSelect`, `HxMSelect` | `<span data-hx-label-single-line-ellipsis="">` — 레이블/플레이스홀더를 말줄임표로 한 줄에 자름 |

### 배지

| 속성                          | 컴포넌트  | 사용                                                                                  |
|-------------------------------|-----------|---------------------------------------------------------------------------------------|
| `data-hx-badge-variant`       | `HxBadge` | `<span data-hx-badge-variant="solid">` — `variant` prop의 변형                  |
| `data-hx-badge-size`          | `HxBadge` | `<span data-hx-badge-size="sm">` — `size` prop의 크기                              |
| `data-hx-border-radius`       | `HxBadge` | `<span data-hx-border-radius="round">` — `borderRadius` prop의 모서리 반지름, `"round"` = 배지 높이의 절반 |

### 입력

| 속성                  | 컴포넌트     | 사용                                                     |
|-----------------------|--------------|--------------------------------------------------------|
| `data-hx-input-box`   | `HxInputBox` | `<div data-hx-input-box="">` — 입력 래퍼                |
| `data-hx-input-inbox` | `HxInputBox` | `<input data-hx-input-inbox="">` — 내부 입력 요소        |

### Textarea

| 속성                                | 컴포넌트     | 사용                                                                       |
|-------------------------------------|--------------|----------------------------------------------------------------------------|
| `data-hx-textarea-box`              | `HxTextarea` | `<div data-hx-textarea-box="">` — textarea 래퍼                            |
| `data-hx-textarea-rows`             | `HxTextarea` | `<textarea data-hx-textarea-rows="3">` — `rows` prop의 행 수                |
| `data-hx-textarea-max-rows`         | `HxTextarea` | `<textarea data-hx-textarea-max-rows="10">` — `autoRows` prop의 최대 행 수  |
| `data-hx-textarea-resize`           | `HxTextarea` | `<textarea data-hx-textarea-resize="both">` — `resize` prop의 크기 조정     |
| `data-hx-textarea-placeholder`      | `HxTextarea` | `<span data-hx-textarea-placeholder="">` — 플레이스홀더 오버레이             |
| `data-hx-label-textarea-char-limit` | `HxTextarea` | `<span data-hx-label-textarea-char-limit="">` — 문자 제한 카운터             |

### Checkbox / MCheckbox

| 속성                           | 컴포넌트      | 사용                                                                                   |
|--------------------------------|---------------|----------------------------------------------------------------------------------------|
| `data-hx-checkbox-checked`     | `HxCheckbox`  | `<div data-hx-checkbox-checked="">` — 체크 상태                                        |
| `data-hx-checkbox-curtain`     | `HxCheckbox`  | `<span data-hx-checkbox-curtain="">` — 커튼 애니메이션 요소                           |
| `data-hx-checkbox-icon`        | `HxCheckbox`  | `<svg data-hx-checkbox-icon="">` — 체크 아이콘, 체크박스 규칙으로 크기 지정           |
| `data-hx-m-checkbox-direction` | `HxMCheckbox` | `<div data-hx-m-checkbox-direction="dir-x">` — `direction` prop의 레이아웃 방향       |
| `data-hx-m-checkbox-lanes`     | `HxMCheckbox` | `<div data-hx-m-checkbox-lanes="3">` — 레인 수 1–10, `lanes`에서                      |

### Radio / MRadio

| 속성                        | 컴포넌트   | 사용                                                           |
|-----------------------------|------------|----------------------------------------------------------------|
| `data-hx-radio-checked`     | `HxRadio`  | `<div data-hx-radio-checked="">` — 체크 상태                   |
| `data-hx-radio-curtain`     | `HxRadio`  | `<span data-hx-radio-curtain="">` — 커튼 애니메이션 요소       |
| `data-hx-m-radio-direction` | `HxMRadio` | `<div data-hx-m-radio-direction="dir-x">` — 레이아웃 방향      |
| `data-hx-m-radio-lanes`     | `HxMRadio` | `<div data-hx-m-radio-lanes="3">` — 레인 수 1–10               |

### Select

| 속성                           | 컴포넌트   | 사용                                                                                                         |
|--------------------------------|------------|--------------------------------------------------------------------------------------------------------------|
| `data-hx-select-icon`          | `HxSelect` | `<button data-hx-select-icon="caret-down">` / `<button data-hx-select-icon="clear">` — 캐럿 및 지우기 아이콘 |
| `data-hx-select-input-label`   | `HxSelect` | `<span data-hx-select-input-label="">` — 트리거 안의 선택 레이블 span                                        |
| `data-hx-select-options`       | `HxSelect` | `<div data-hx-select-options="">` — 팝업의 옵션 컨테이너                                                     |
| `data-hx-select-option`        | `HxSelect` | `<span data-hx-select-option="">` — 팝업의 개별 옵션 항목                                                    |
| `data-hx-select-option-value`  | `HxSelect` | `<span data-hx-select-option-value="us">` — 옵션의 `value`                                                   |
| `data-hx-select-input`         | `HxSelect` | `<input data-hx-select-input="">` — 팝업 안의 필터 입력                                                      |

### MSelect

| 속성                                | 컴포넌트    | 사용                                                                         |
|-------------------------------------|-------------|------------------------------------------------------------------------------|
| `data-hx-m-select-input-label`      | `HxMSelect` | `<span data-hx-m-select-input-label="">` — 트리거의 선택 레이블 span        |
| `data-hx-m-select-input-label-more` | `HxMSelect` | `<span data-hx-m-select-input-label-more="">` — `+N` 오버플로 배지           |
| `data-hx-m-select-input-options`    | `HxMSelect` | `<span data-hx-m-select-input-options="">` — 트리거의 배지 목록             |
| `data-hx-m-select-input-options-compact` | `HxMSelect` | 트리거가 압축 모드로 렌더링될 때 존재                                  |
| `data-hx-m-select-input`            | `HxMSelect` | `<input data-hx-m-select-input="">` — 팝업 안의 필터 입력                   |
| `data-hx-m-select-icon`             | `HxMSelect` | `<button data-hx-m-select-icon="caret-down">` — 캐럿 버튼                    |
| `data-hx-m-select-options`          | `HxMSelect` | `<div data-hx-m-select-options="">` — 팝업의 옵션 컨테이너                  |
| `data-hx-m-select-option`           | `HxMSelect` | `<span data-hx-m-select-option="">` — 팝업의 개별 옵션 항목                 |
| `data-hx-m-select-option-value`     | `HxMSelect` | `<span data-hx-m-select-option-value="us">` — 옵션의 `value`                 |

### Options-Label

| 속성                             | 컴포넌트          | 사용                                                                       |
|----------------------------------|-------------------|----------------------------------------------------------------------------|
| `data-hx-options-label-state`    | `HxOptionsLabel`  | `loading` / `no-options` / `no-value` / `option-not-found` / `some-option-not-found` / `option-found` |
| `data-hx-options-label-value`    | `HxOptionsLabel`  | 바인딩된 모델 값(배열 값은 `,`로 연결)                                      |
| `data-hx-options-label-separator`| `HxOptionsLabel`  | `<span data-hx-options-label-separator="">` — 해석된 레이블 사이의 `,`     |

### DateTimePicker

| 속성                 | 컴포넌트           | 사용                                                                                                       |
|----------------------|--------------------|-------------------------------------------------------------------------------------------------------------|
| `data-hx-dtp-icon`   | `HxDateTimePicker` | `<button data-hx-dtp-icon="calendar">` / `<button data-hx-dtp-icon="clear">` — 캘린더 및 지우기 아이콘     |
| `data-hx-dtp-panel`  | `HxDateTimePicker` | `<div data-hx-dtp-panel="">` — 팝업 패널 컨테이너                                                         |
| `data-hx-dtp-panel-header` / `-footer` / `-time` | `HxDateTimePicker` | 팝업 헤더 바, 푸터 바(오늘 / 지우기 / 확인), 시간 입력 행                                |
| `data-hx-dtp-panel-days` / `-months` / `-years` | `HxDateTimePicker` | 일 / 월 / 년 패널 컨테이너                                                              |
| `data-hx-dtp-panel-days-header-separator` | `HxDateTimePicker` | 요일 헤더와 일 그리드 사이의 구분선                                                          |
| `data-hx-dtp-panel-weekday-label` | `HxDateTimePicker` | 요일 컬럼 레이블; 값은 요일 키(예: `mon`)                                                   |
| `data-hx-dtp-panel-weekend` | `HxDateTimePicker` | 주말 컬럼과 주말 날짜 셀 표시                                                               |
| `data-hx-dtp-panel-btn` | `HxDateTimePicker` | 헤더 및 푸터 버튼: `prev-year`, `prev-month`, `month`, `year`, `next-month`, `next-year`, `today`, `clear`, `confirm` |
| `data-hx-dtp-panel-day-era` / `-month-era` / `-year-era` | `HxDateTimePicker` | 해당 날짜의 연호 이름을 담은 셀 레이블 내 인라인 span              |
| `data-hx-dtp-panel-month-eras` / `-year-eras` | `HxDateTimePicker` | ` / `로 연결된 대체 연호 이름이 있는 인라인 span(연호 경계)                 |
| `data-hx-dtp-panel-day-gregory` / `-month-gregory` / `-year-gregory` | `HxDateTimePicker` | 모든 그리드 셀에; 값은 셀의 그레고리력 키(월중 일 / 월 / 연도 숫자) |
| `data-hx-dtp-panel-day-bc` / `-month-bc` | `HxDateTimePicker` | 일 / 월 패널에서 BCE 셀 표시                                                         |
| `data-hx-dtp-panel-day-y10k` / `-month-y10k` | `HxDateTimePicker` | 9999년을 넘는 셀 표시                                                                   |
| `data-hx-dtp-panel-days-visible` / `-months-visible` / `-years-visible` | `HxDateTimePicker` | 전환 중 패널 표시 상태: `hide` / `prepare` / `show`                  |
| `data-hx-dtp-panel-state-day` / `-state-month` / `-state-year` | `HxDateTimePicker` | 그리드 하이라이트가 머무는 일 / 월 / 년                                          |
| `data-hx-dtp-panel-model-day` / `-model-month` / `-model-year` | `HxDateTimePicker` | 모델 값의 일 / 월 / 년과 일치하는 셀 표시                                            |
| `data-hx-dtp-panel-this-month` | `HxDateTimePicker` | 표시된 월에 속하는 날짜 셀 표시                                                                 |
| `data-hx-dtp-panel-time-input` | `HxDateTimePicker` | 시간 부분 입력: 값은 `hour` / `minute` / `second`                                            |
| `data-hx-dtp-panel-time-separator` | `HxDateTimePicker` | 시간 행 시작의 장식용 1px 구분선                                                               |
| `data-hx-dtp-panel-time-colon` | `HxDateTimePicker` | 시간 부분 입력 사이의 `:` 레이블                                                                |
| `data-hx-dtp-panel-time-has-minute` / `-time-has-second` | `HxDateTimePicker` | 형식에 분 / 초 부분이 포함되면 존재                                              |
| `data-hx-dtp-panel-footer-separator` | `HxDateTimePicker` | 푸터 바 내부의 구분 요소                                                                     |

### Button

| 속성                            | 컴포넌트                                                    | 사용                                                                         |
|---------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------------|
| `data-hx-button-variant`        | `HxButton`                                                  | `<button data-hx-button-variant="outline">` — `variant` prop의 변형           |
| `data-hx-button-text-uppercase` | `HxButton`                                                  | `<button data-hx-button-text-uppercase="">` — 대문자 텍스트 변환              |
| `data-hx-button-input-embed`    | `HxSelect`, `HxDateTimePicker`                              | `<button data-hx-button-input-embed="">` — 입력 안에 내장된 아이콘 버튼       |
| `data-hx-button-svg-icon`       | `HxActions`, `HxPagination`, `HxSelect`, `HxDateTimePicker` | `<button data-hx-button-svg-icon="">` — SVG 전용 아이콘 버튼                 |

### Actions

| 속성                      | 컴포넌트    | 사용                                                            |
|---------------------------|-------------|-----------------------------------------------------------------|
| `data-hx-actions-options` | `HxActions` | `<div data-hx-actions-options="">` — 팝업의 옵션 컨테이너       |

### Upload

| 속성                               | 컴포넌트                                           | 사용                                                                    |
|------------------------------------|----------------------------------------------------|-------------------------------------------------------------------------|
| `data-hx-upload-trigger`           | `UploadButton`, `UploadGallery`, `UploadDnd` | `<div data-hx-upload-trigger="">` — 트리거 래퍼                     |
| `data-hx-upload-error-msg`         | `HxUploadError`                                    | `<span data-hx-upload-error-msg="">` — 오류 메시지                    |
| `data-hx-upload-dnd-icon`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-icon="">` — 드래그 앤 드롭 아이콘                |
| `data-hx-upload-dnd-label`         | `UploadDnd`                                      | `<span data-hx-upload-dnd-label="">` — 드래그 앤 드롭 업로드 텍스트        |
| `data-hx-upload-dnd-desc`          | `UploadDnd`                                      | `<span data-hx-upload-dnd-desc="">` — 드래그 앤 드롭 설명 텍스트    |
| `data-hx-upload-dnd-bottom-border` | `UploadDnd`                                      | `<div data-hx-upload-dnd-bottom-border="">` — 하단 테두리 장식  |
| `data-hx-upload-files`             | `UploadButton`, `UploadDnd`                    | `<div data-hx-upload-files="">` — 파일 목록 컨테이너                   |
| `data-hx-upload-file`              | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file="">` — 개별 파일 항목                   |
| `data-hx-upload-file-error`        | `UploadItemGallery`, `UploadItemList`          | `<div data-hx-upload-file-error="">` — 오류가 있는 파일 항목             |
| `data-hx-upload-file-details`      | `UploadItemList`                                 | `<div data-hx-upload-file-details="">` — 파일 상세 섹션           |
| `data-hx-upload-file-name`         | `UploadItemList`                                 | `<span data-hx-upload-file-name="">` — 파일 이름                        |
| `data-hx-upload-file-ext-name`     | `UploadItemList`                                 | `<span data-hx-upload-file-ext-name="">` — 파일 확장자               |
| `data-hx-upload-file-size`         | `UploadItemList`                                 | `<span data-hx-upload-file-size="">` — 파일 크기                        |
| `data-hx-upload-file-upload`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-upload="">` — 업로드 재시도 버튼          |
| `data-hx-upload-file-download`     | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-download="">` — 다운로드 버튼            |
| `data-hx-upload-file-preview`      | `UploadItemGallery`                              | `<button data-hx-upload-file-preview="">` — 미리보기 버튼              |
| `data-hx-upload-file-delete`       | `UploadItemList`, `UploadItemGallery`          | `<button data-hx-upload-file-delete="">` — 삭제 버튼                |
| `data-hx-upload-file-uploading`    | `UploadItemList`                                 | `<span data-hx-upload-file-uploading="">` — 업로드 중 상태 아이콘        |
| `data-hx-upload-file-action`       | `UploadItemList`                                 | `<span data-hx-upload-file-action="">` — 액션 버튼을 감싸는 행 |
| `data-hx-upload-file-percentage`   | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-percentage="">` — 업로드 진행률    |
| `data-hx-upload-file-error-msg`    | `UploadItemGallery`, `UploadItemList`          | `<span data-hx-upload-file-error-msg="">` — 파일별 오류 메시지      |
| `data-hx-upload-file-thumbnail`    | `UploadItemGallery`                              | `<div data-hx-upload-file-thumbnail="">` — 썸네일 컨테이너          |
| `data-hx-upload-file-icon`         | `UploadItemGallery`                              | `<span data-hx-upload-file-icon="">` — 비이미지 파일 플레이스홀더 아이콘  |
| `data-hx-upload-file-image`        | `UploadItemGallery`                              | `<img data-hx-upload-file-image="">` — 썸네일 이미지                  |
| `data-hx-upload-gallery-icon`      | `UploadGallery`                                  | `<span data-hx-upload-gallery-icon="">` — 갤러리 트리거 아이콘          |
| `data-hx-upload-gallery-label`     | `UploadGallery`                                  | `<span data-hx-upload-gallery-label="">` — 갤러리 트리거 텍스트         |
| `data-hx-upload-preview-backdrop`  | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-backdrop="">` — 모달 배경             |
| `data-hx-upload-preview-state`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-state="active">` — 미리보기 모달 상태     |
| `data-hx-upload-preview-content`   | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-content="">` — 미리보기 콘텐츠 컨테이너   |
| `data-hx-upload-preview-ratio`     | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-ratio="1">` — 미리보기 확대 비율    |
| `data-hx-upload-preview-rect`      | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect="">` — 미리보기 사각형 범위            |
| `data-hx-upload-preview-rect-image`| `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-rect-image="">` — 확대된 이미지 요소 |
| `data-hx-upload-preview-action`    | `UploadItemGalleryPreview`                       | `<div data-hx-upload-preview-action="">` — 미리보기의 푸터 액션 행 |

`data-hx-upload-color`는 없어졌습니다. 업로드는 이제 (컴포넌트의 계산기를 통해 `color` prop으로) 공유 `data-hx-color`를 기록합니다. `data-hx-upload-variant`는 여전히 `variant` prop에서 기록됩니다.

### Separator

| 속성                          | 컴포넌트      | 사용                                                              |
|-------------------------------|---------------|-------------------------------------------------------------------|
| `data-hx-separator-direction` | `HxSeparator` | `<div data-hx-separator-direction="dir-x">` — 가로/세로 |
| `data-hx-separator-size`      | `HxSeparator` | `<div data-hx-separator-size="sm">` — 선 길이 또는 높이       |

### Callout

| 속성                         | 컴포넌트    | 사용                                                           |
|------------------------------|-------------|----------------------------------------------------------------|
| `data-hx-callout-background` | `HxCallout` | `<div data-hx-callout-background="">` — 배경 영역        |
| `data-hx-callout-content`    | `HxCallout` | `<div data-hx-callout-content="">` — 콘텐츠 영역              |
| `data-hx-callout-icon`       | `HxCallout` | `<div data-hx-callout-icon="">` — 아이콘 영역                    |

콜아웃 색상은 자체 속성이 없습니다. `kind`가 팔레트 색상으로 해석되고, 컴포넌트가 이를 `data-hx-callout-background`의
`data-hx-color`로 기록합니다.

### Flex / Grid

| 속성                     | 컴포넌트  | 사용                                                          |
|--------------------------|-----------|---------------------------------------------------------------|
| `data-hx-flex-direction` | `HxFlex`  | `<div data-hx-flex-direction="dir-x">` — 행/열 방향 |
| `data-hx-flex-wrap`      | `HxFlex`  | `<div data-hx-flex-wrap="">` — 줄바꿈 활성화               |
| `data-hx-grid-columns`   | `HxGrid`  | `<div data-hx-grid-columns="12">` — 컬럼 수              |

### Panel

| 속성                            | 컴포넌트                 | 사용                                                                    |
|---------------------------------|--------------------------|-------------------------------------------------------------------------|
| `data-hx-panel-collapsible`     | `HxPanel`                | `<div data-hx-panel-collapsible="">` — 접을 수 있는 패널                |
| `data-hx-panel-collapsed`       | `HxPanel`                | `<div data-hx-panel-collapsed="">` — 접힌 상태(setAttribute로) |
| `data-hx-panel-header`          | `HxPanelHeader`          | `<div data-hx-panel-header="">` — 헤더 컨테이너                      |
| `data-hx-panel-title`           | `HxPanelHeader`          | `<span data-hx-panel-title="">` — 제목 텍스트                            |
| `data-hx-panel-collapse-button` | `HxPanelHeader`          | `<button data-hx-panel-collapse-button="">` — 접기 토글           |
| `data-hx-panel-body`            | `HxPanelBody`, `HxPanel` | `<div data-hx-panel-body="">` — 본문 컨테이너                          |

### Tabs

| 속성                                   | 컴포넌트                   | 사용                                                                                    |
|----------------------------------------|----------------------------|-----------------------------------------------------------------------------------------|
| `data-hx-tabs-active-mark`             | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-mark', '')` — 활성 탭 표시 위치 표시 |
| `data-hx-tabs-active-index`            | `HxTabs`                   | `el.setAttribute('data-hx-tabs-active-index', '2')` — 활성 탭 인덱스                  |
| `data-hx-tab-active`                   | `HxTabHeader`, `HxTabBody` | `el.setAttribute('data-hx-tab-active', '')` — 활성 탭 마커                         |
| `data-hx-tabs-header`                  | `HxTabsHeader`             | `<div data-hx-tabs-header="">` — 탭 헤더 컨테이너                                  |
| `data-hx-tab-header`                   | `HxTabHeader`              | `<div data-hx-tab-header="">` — 개별 탭 헤더                                   |
| `data-hx-tabs-body`                    | `HxTabsBody`               | `<div data-hx-tabs-body="">` — 탭 본문 컨테이너                                     |
| `data-hx-tab-body`                     | `HxTabBody`                | `<div data-hx-tab-body="">` — 개별 탭 본문                                       |
| `data-hx-tab-mark`                     | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-mark="0">` — 탭 인덱스 마커                                         |
| `data-hx-tab-index`                    | `HxTabHeader`, `HxTabBody` | `<div data-hx-tab-index="0">` — 탭 인덱스                                               |
| `data-hx-tabs-header-active-indicator` | `HxTabsHeader`             | `<div data-hx-tabs-header-active-indicator="">` — 활성 탭 밑줄 표시        |
| `data-hx-tabs-header-more-tab`         | `HxTabsHeader`             | `<div data-hx-tabs-header-more-tab="">` — 오버플로 "more" 탭                           |
| `data-hx-tabs-state-indicator`         | `HxTabs` (internal)        | `<div data-hx-tabs-state-indicator="">` — 콘텐츠 내부의 내부 상태 요소; `data-hx-tabs-active-mark` / `data-hx-tabs-active-index`를 담음 |

### Pagination

| 속성                                   | 컴포넌트       | 사용                                                               |
|----------------------------------------|----------------|--------------------------------------------------------------------|
| `data-hx-pagination-total-pages`       | `HxPagination` | `<span data-hx-pagination-total-pages="10">` — 전체 페이지 수         |
| `data-hx-pagination-total-items`       | `HxPagination` | `<span data-hx-pagination-total-items="">` — 전체 항목 표시   |
| `data-hx-pagination-total-items-key1`  | `HxPagination` | `<span data-hx-pagination-total-items-key1="">` — "Total" i18n 키 |
| `data-hx-pagination-total-items-key2`  | `HxPagination` | `<span data-hx-pagination-total-items-key2="">` — "Items" i18n 키 |
| `data-hx-pagination-page-size`         | `HxPagination` | `<span data-hx-pagination-page-size="">` — 페이지 크기 선택기      |
| `data-hx-pagination-page-number`       | `HxPagination` | `<div data-hx-pagination-page-number="">` — 현재 페이지 번호    |
| `data-hx-pagination-page-number-slash` | `HxPagination` | `<span data-hx-pagination-page-number-slash="">` — "/" i18n 키    |
| `data-hx-pagination-total-comma-key`   | `HxPagination` | `<span data-hx-pagination-total-comma-key="">` — "," i18n 키      |
| `data-hx-pagination-page-size-value`   | `HxPagination` | `<span data-hx-pagination-page-size-value="">` — 페이지 크기 값   |
| `data-hx-pagination-per-page-key`      | `HxPagination` | `<span data-hx-pagination-per-page-key="">` — "/ Page" i18n 키    |
| `data-hx-pagination-total-items-value` | `HxPagination` | `<span data-hx-pagination-total-items-value="">` — 전체 수     |
| `data-hx-pagination-previous-page`     | `HxPagination` | `<button data-hx-pagination-previous-page="">` — 이전 페이지         |
| `data-hx-pagination-next-page`         | `HxPagination` | `<button data-hx-pagination-next-page="">` — 다음 페이지             |
| `data-hx-pagination-loading`           | `HxPagination` | `<div data-hx-pagination-loading="">` — 로딩 오버레이             |
| `data-hx-pagination-loading-position`  | `HxPagination` | `"start"` / `"end"` — 스피너 위치                               |
| `data-hx-pagination-loading-state`     | `HxPagination` | `"on"` — 변경 콜백이 진행 중인 동안 오버레이 활성        |

### Overlay

| 속성                        | 컴포넌트            | 사용                                                                                |
|-----------------------------|---------------------|-------------------------------------------------------------------------------------|
| `data-hx-overlay-backdrop`  | `HxOverlayBackdrop` | `<div data-hx-overlay-backdrop="">` — 배경 요소                              |
| `data-hx-overlay-state`     | `HxOverlayBackdrop` | `<div data-hx-overlay-state="active">` — 오버레이 애니메이션 상태(setAttribute로) |
| `data-hx-toast-container`   | `HxToast`           | `<div data-hx-toast-container="">` — 토스트 콘텐츠 래퍼                          |
| `data-hx-toast-content`     | `HxToast`           | `<div data-hx-toast-content="">` — 아이콘 + 메시지 행                               |
| `data-hx-toast-content-icon` | `HxToast`          | `<span data-hx-toast-content-icon="">` — 타입 아이콘                                  |
| `data-hx-toast-content-message` | `HxToast`       | `<span data-hx-toast-content-message="">` — 메시지 텍스트                            |
| `data-hx-toast-buttons`     | `HxToast`           | `<div data-hx-toast-buttons="">` — 푸터 버튼 행                               |
| `data-hx-toast-dismiss-bar` | `HxToast`           | `<div data-hx-toast-dismiss-bar="">` — 자동 닫기 진행 막대                    |
| `data-hx-toast-dismiss`     | `HxToast`           | `el.setAttribute('data-hx-toast-dismiss', 'dismissing')` — 닫기 애니메이션 상태  |
| `data-hx-alert-container`   | `HxAlert`           | `<div data-hx-alert-container="">` — 경고 콘텐츠 래퍼                          |
| `data-hx-alert-content`     | `HxAlert`           | `<div data-hx-alert-content="">` — 아이콘 + 메시지 행                               |
| `data-hx-alert-content-icon` | `HxAlert`          | `<span data-hx-alert-content-icon="">` — kind 아이콘                                  |
| `data-hx-alert-content-message` | `HxAlert`       | `<span data-hx-alert-content-message="">` — 메시지 텍스트                            |
| `data-hx-alert-buttons`     | `HxAlert`           | `<div data-hx-alert-buttons="">` — 푸터 버튼 행                               |
| `data-hx-dialog`            | `HxDialog`          | `<div data-hx-dialog="">` — 대화상자 마커                                           |
| `data-hx-drawer`            | `HxDrawer`          | `<div data-hx-drawer="">` — 드로어 마커                                           |

### Popup

| 속성                             | 컴포넌트           | 사용                                                                                 |
|----------------------------------|--------------------|--------------------------------------------------------------------------------------|
| `data-hx-popup-state`            | `HxPopup`          | `<div data-hx-popup-state="active">` — 팝업 라이프사이클 상태(setAttribute로)      |
| `data-hx-popup-avoid-transition` | `HxPopup`          | `el.setAttribute('data-hx-popup-avoid-transition', '')` — 열기/닫기 애니메이션 건너뜀 |
| `data-hx-popup-for-select`       | `HxSelect`         | `<div data-hx-popup-for-select="">` — select 팝업으로 범위 지정                         |
| `data-hx-popup-for-m-select`     | `HxMSelect`        | `<div data-hx-popup-for-m-select="">` — m-select 팝업으로 범위 지정                     |
| `data-hx-popup-for-actions`      | `HxActions`        | `<div data-hx-popup-for-actions="">` — actions 팝업으로 범위 지정                       |
| `data-hx-popup-for-dtp`          | `HxDateTimePicker` | `<div data-hx-popup-for-dtp="">` — 날짜시간 피커 팝업으로 범위 지정                   |
| `data-hx-popup-for-table-sort`   | `HxTable`          | `<div data-hx-popup-for-table-sort="">` — 테이블 정렬 팝업으로 범위 지정             |
| `data-hx-popup-for-table-filter` | `HxTable`          | `<div data-hx-popup-for-table-filter="">` — 테이블 필터 팝업으로 범위 지정         |

### Table

| 속성 | 컴포넌트 | 사용 |
|-----------|-----------|-------|
| `data-hx-table` | `HxTable` | `<div data-hx-table="">` — 컴포넌트 마커 |
| `data-hx-table-layout` | `HxTableLayout` | grid-template 컨테이너 |
| `data-hx-table-header` / `data-hx-table-body` | `HxTableHeader` / `HxTableBody` | 헤더 / 본문 컨테이너 |
| `data-hx-table-header-cell` / `data-hx-table-body-cell` | 셀 컴포넌트 | 개별 헤더 / 본문 셀 |
| `data-hx-table-header-start-row` / `-start-column` / `-end-row` / `-end-column` | 헤더 셀 | 셀의 grid 배치 |
| `data-hx-table-body-start-row` / `-start-column` / `-end-row` / `-end-column` | 본문 셀 | 셀의 grid 배치 |
| `data-hx-table-cell-start-row` / `-start-column` / `-end-row` / `-end-column` | 모든 셀 | grid 배치 값(행 / 컬럼 번호); sticky 오프셋 계산이 이를 읽음 |
| `data-hx-table-cell-sticky` / `-sticky-left` / `-sticky-right` / `-sticky-top` | 셀 | sticky 가장자리 표시 |
| `data-hx-table-cell-first-sticky-right` / `-last-sticky-left` | 셀 | sticky 범위의 첫 / 마지막 컬럼; sticky 가장자리 그림자가 그려지는 곳 |
| `data-hx-table-cell-block-end` / `-inline-end` | 본문 셀 | 본문 블록의 마지막 행 / 마지막 컬럼; 가장자리 스타일용 대칭 플레이스홀더 |
| `data-hx-table-cell-last-row` | 본문 셀 | 마지막 본문 행의 셀에 존재 |
| `data-hx-table-cell-z-index` | 본문 셀 | sticky 셀의 스태킹 순서 값 |
| `data-hx-table-cell-row-grid-line` / `-column-grid-line` | 셀 | grid 선 표시 |
| `data-hx-table-cell-odd-row` / `-even-row` / `-stripe-row` | 셀 | 행 스트라이프 |
| `data-hx-table-body-nested-cell` / `-nested-row-expanded` | 본문 셀 | 중첩 행 상태 |
| `data-hx-table-nested-row-collapsed` / `-nested-row-expanded` | 본문 행 | 행 래퍼의 접힘 / 펼침 중첩 행 마커 |
| `data-hx-table-body-group-cell` / `-group-full-line-cell` | 본문 셀 | 그룹 행 |
| `data-hx-table-nested-row-operator` / `-operator-expand` / `-operator-collapse` | 중첩 행 연산자 | 펼치기/접기 버튼 |
| `data-hx-table-row-index` / `-row-index-label` / `-row-number` | 행 인덱스 컬럼 | 행 번호 매기기 |
| `data-hx-table-header-assist-empty-cell` / `data-hx-table-body-assist-empty-cell` | 자동 채움 셀 | 간격용 플레이스홀더 |
| `data-hx-table-body-no-data-cell` | 빈 본문 | "no data" 셀 |
| `data-hx-table-toolbar` | `HxTableToolbar` | 툴바 컨테이너; 정렬/필터/퍼지가 선언될 때만 렌더링 |
| `data-hx-table-toolbar-criteria` / `-criteria-spacer` | `HxTableToolbarCriteria` | 기준 행(퍼지 입력 + 정렬/필터 버튼)과 유연한 스페이서 |
| `data-hx-table-toolbar-criteria-applied` | `HxTableToolbarCriteriaApplied` | 적용된 기준 행(정렬/필터 기준이 활성일 때 렌더링) |
| `data-hx-table-toolbar-fuzzy` | `HxTableToolbarFuzzyInput` | 퍼지 필터 입력 |
| `data-hx-table-toolbar-button` | 툴바 버튼 | 값은 `sort` / `filter` / `clear-criteria` |
| `data-hx-table-toolbar-applied-sort` | 적용 행 | 적용된 정렬 기준 배지(asc/desc 아이콘) |
| `data-hx-table-toolbar-applied-filter` / `-applied-filter-method` | 적용 행 | 적용된 필터 기준 배지와 그 메서드 레이블 |
| `data-hx-table-sort-columns` / `-sort-column` | 정렬 팝업 | 정렬된 컬럼 목록 컨테이너 / 정렬 컬럼당 한 행 |
| `data-hx-table-sort-column-index` / `-sort-column-key` / `-sort-column-button` | 정렬 팝업 | 행 인덱스, 컬럼 키, asc/desc 토글 |
| `data-hx-table-sort-more-column` / `-no-sort-column` | 정렬 팝업 | 컬럼 추가 선택기 / 빈 상태 레이블 |
| `data-hx-table-sort-button` / `-sort-operators` | 정렬 팝업 | 확인/취소/지우기 버튼 행 |
| `data-hx-active` | 정렬 팝업 | 정렬 행의 활성 asc/desc 방향 표시 |
| `data-hx-table-filter-columns` / `-filter-column` | 필터 팝업 | 정렬된 컬럼 목록 컨테이너 / 필터 컬럼당 한 행 |
| `data-hx-table-filter-column-index` / `-filter-column-key` / `-filter-column-method` / `-filter-column-value` | 필터 팝업 | 행 인덱스, 컬럼 키, 메서드 선택기, 값 편집기 |
| `data-hx-table-filter-column-button` | 필터 팝업 | 행별 지우기 버튼 |
| `data-hx-table-filter-more-column` / `-no-filter-column` | 필터 팝업 | 컬럼 추가 선택기 / 빈 상태 레이블 |
| `data-hx-table-filter-button` / `-filter-operators` | 필터 팝업 | 확인/취소/지우기 버튼 행 |
| `data-hx-table-footer` / `-footer-spreader` | `HxTableFooter` | 푸터와 스페이서 |
| `data-hx-table-content` / `-content-layout` / `-content-sticky` / `-content-v-scroll` | 콘텐츠 영역 | 스크롤/sticky 상태 |

### Tooltip

| 속성 | 컴포넌트 | 사용 |
|-----------|-----------|-------|
| `data-hx-tooltip` | `HxTooltip` | 루트 마커 |
| `data-hx-tooltip-content` | `HxTooltip` | 콘텐츠 요소 |
| `data-hx-tooltip-arrow` | `HxTooltip` | 화살표 요소 |
| `data-hx-tooltip-handle` | `HxTooltip` | 인스턴스 핸들 id, 툴팁 `[data-hx-portal-root]`에 기록 |
| `data-hx-tooltip-position` | `HxTooltip` | 해석된 위치 |
| `data-hx-tooltip-status` | `HxTooltip` | `prepare` / `ready` / `located` / `hidden` |
| `data-hx-tooltip-trigger-rtl` | `HxTooltip` | 트리거 방향이 RTL |
| `data-hx-tooltip-podium` | `tooltip` prop이 있는 모든 컴포넌트 | 툴팁이 있는 요소에 `usePropsToDomExpose`가 기록; 내부 툴팁 호버는 가장 가까운 podium에서 전파를 멈춤 |

### 임시

| 속성                                      | 컴포넌트   | 사용                                                                                                                                       |
|-------------------------------------------|------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| `data-hx-select-option-temporary-display` | `HxSelect` | `el.setAttribute('data-hx-select-option-temporary-display', 'block')` — 필터 중 옵션을 숨기기 전에 원래 display 값 저장 |
| `data-hx-m-select-option-temporary-display` | `HxMSelect` | `HxSelect`와 같은 메커니즘, 다중 선택 팝업용                                                                               |
| `data-hx-temporary-paralysis` | `HxPagination` (설정), `HxSelect` (반영) | 시각적 비활성 상태 없이 select의 활성화 지점 잠금 — [공통 개념](/components/common#temporary-paralysis) 참고 |
| `data-hx-aemt-<event>` | `DOMUtils` 반복 이벤트 가드 | 가드된 핸들러가 실행되는 동안 유지되는 임시 속성(`data-hx-aemt-suppress-error-report=""`는 타임아웃 오류 보고에서 제외) — [유틸리티](/components/utilities#repeated-event-guard) 참고 |

---

## 사용자 설정 속성

공유 스타일이나 동작을 선택하기 위해 직접 전달하는 속성. 일부(예: 아래의 내장 레이블 속성)는 컴포넌트가 자체 마크업을 위해 내부적으로 설정하기도 하지만, 공유 데이터 속성 계산기는 사용자 콘텐츠에 추가하지 않습니다. 영향을 줄 요소의 prop으로 전달하면 공유 데이터 속성 계산기가 변경 없이 DOM으로 전달합니다.

| 속성                             | 사용                                     |
|----------------------------------|------------------------------------------|
| `data-hx-svg-icon-animation`     | 아이콘 애니메이션 제어                   |
| `data-hx-button-min-width`       | 사용자 정의 버튼 최소 너비              |
| `data-hx-label-check-msg`        | 검증 검사 메시지 텍스트                  |
| `data-hx-label-svg-icon`         | 레이블 아이콘 표시; 입력 안 아이콘 레이블에는 `data-hx-label-input-embed`와 결합(아이콘 레이블에 접두/접미 마커를 추가하지 마세요) |
| `data-hx-label-input-embed`      | `HxLabel`을 입력 `prefix`/`suffix` 안에 내장; `data-hx-label-svg-icon` 및 아래 방향 마커와 짝을 이룸 |
| `data-hx-label-input-prefix`     | 텍스트 내장 레이블을 입력 `prefix`의 일부로 표시(`data-hx-label-input-embed` 필요); 기본 8px 가로 패딩, 아이콘 레이블 옆면에는 4px, 이후 모든 텍스트 접두 레이블의 중복 왼쪽 패딩 제거 |
| `data-hx-label-input-suffix`     | 텍스트 내장 레이블을 입력 `suffix`의 일부로 표시(`data-hx-label-input-embed` 필요); 기본 8px 가로 패딩, 아이콘 레이블 옆면에는 4px, 이후 모든 텍스트 접미 레이블의 중복 왼쪽 패딩 제거 |
| `data-hx-margin-t`               | 사용자 정의 위쪽 마진                    |
| `data-hx-margin-r`               | 사용자 정의 오른쪽 마진                  |
| `data-hx-margin-b`               | 사용자 정의 아래쪽 마진                  |
| `data-hx-margin-l`               | 사용자 정의 왼쪽 마진                    |
| `data-hx-flex-cell-grow`         | flex 셀 확장 계수                        |
| `data-hx-align-self`             | flex / grid 셀 자체 정렬                 |
| `data-hx-grid-cell-row`          | grid 셀 행 시작                          |
| `data-hx-grid-cell-rows`         | grid 셀 행 병합                          |
| `data-hx-grid-cell-col`          | grid 셀 컬럼 시작                        |
| `data-hx-grid-cell-cols`         | grid 셀 컬럼 병합                        |
| `data-hx-justify-self`           | grid 셀 자체 정렬                        |
| `data-hx-first-element`          | 오버레이의 사용자 설정 포커스 대상       |

---

## 데이터 속성으로 스타일링하기

모든 컴포넌트가 상태를 `data-hx-*` 속성으로 노출하므로 CSS에서 정확한 상태를 직접 대상으로 지정할 수 있습니다.

```css
/* Red solid button */
[data-hx-button][data-hx-color="danger"][data-hx-button-variant="solid"] {
    /* custom styles */
}

/* Checked checkbox */
[data-hx-checkbox][data-hx-checkbox-checked] {
    /* custom styles */
}

/* Active tab header */
[data-hx-tab-header][data-hx-tab-active] {
    /* custom styles */
}

/* Collapsed panel body */
[data-hx-panel-body][data-hx-panel-collapsed] {
    display: none;
}
```

컴포넌트 타입 마커(`data-hx-button`, `data-hx-input`, …)는 항상 컴포넌트의 루트 요소에 기록되므로 신뢰할 수 있는 선택자 기준점입니다.
