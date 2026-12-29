# 공통 개념

모든 Hx 컴포넌트에 적용되는 공유 패턴: 전역 설정, 컨텍스트, 스타일링 관례, 네이티브 이벤트 전달, 공유 옵션 타입.

---

## 전역 설정

각 컴포넌트 그룹은 `configHx*()` 함수를 노출합니다. 기본값은 렌더 시점에 읽히며(클로저에 캡처되지 않음) 구성이 전역적으로 즉시 적용됩니다.

```ts
import {
  configHxRoot,
  configHxCallout,
  configHxButton,
  configHxInput,
  configHxFormatInput,
  configHxSelect,
  configHxTextarea,
  configHxCheckbox,
  configHxMCheckbox,
  configHxMRadio,
  configHxMSelect,
  configHxRadio,
  configHxOptionsLabel,
  configHxBadge,
  configHxBox,
  configHxFlex,
  configHxGrid,
  configHxLabel,
  configHxSeparator,
  configHxPanel,
  configHxPagination,
  configHxTabs,
  configHxTable,
  configHxDateTimePicker,
  configHxUpload,
  configHxOverlay,
  configHxWithCheck,
  configHxWithCheckContext,
  configHxActions,
  configHxButtonBar,
  configHxTooltip,
  configHxWithPopup,
} from '@hxbl/components';
```

단일 진입점으로 `HxSettings.setup(settings)`은 그룹 이름(`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …)으로 키가 지정된 객체를 받아 일치하는 `configHx*` 함수를 호출합니다.

### 모델 형식

`configHxRoot()`는 모델 값 표시를 위한 전역 형식 패턴도 설정합니다:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## 컨텍스트와 테마

| 내보내기 | 용도 |
|--------|---------|
| `HxRoot` / `useHxContext` | 앱 루트; `$model` 보간 지원, 테마, 언어, 오버레이, 툴팁, 계층, 체크 레지스트리 `checks`, 전역 리셋 플래그를 제공; 고유한 `data-hx-root-handle`과 함께 `data-hx-root` 렌더링 |
| `HxThemeProvider` / `useHxTheme` | 테마 제어: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM`. 전환은 루트/포털 노드에 `data-hx-theme`를 기록하며 자식을 다시 렌더링하지 않음 |
| `HxLanguageProvider` / `useHxLanguage` | 언어 제어 ([I18n](/components/i18n) 참고) |
| `HxOverlayProvider` / `useHxOverlay` | 오버레이 템플릿용 `show(id, $model, callback)` ([Overlay](/components/overlay) 참고) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | 템플릿별 인스턴스 등록 및 숨기기 완료 |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | 인스턴스별 `getHandle()` 및 `hide`; 어떤 컨텍스트에서든 `findClosestHxOverlayInstance(useHxContext())`로 접근 |
| `HxHierarchyProvider` | 컴포넌트 컨텍스트를 조상 체인으로 래핑(React 트리 미러링); `useHxHierarchy` / `useHxHierarchyBound` 및 DOM 파인더와 함께 사용 ([Hooks](/components/hooks#usehxhierarchy) 참고) |
| `HxTooltipProvider` / `useHxTooltip` | 툴팁 포털 및 수명 주기 ([Tooltip](/components/tooltip) 참고) |

`HxRoot`는 이미 테마, 언어, 오버레이, 툴팁 프로바이더를 중첩합니다. 그 바깥에서 빌드할 때만 개별 프로바이더를 렌더링하세요.

## 툴팁 (보조 기능)

툴팁은 독립형 컴포넌트가 아닌 보조 기능입니다. 공통 props를 받는 모든 컴포넌트는 공유 `tooltip` prop을 통해 연결할 수 있으며 `usePropsToDomExpose`가 `onMouseEnter` / `onMouseLeave`를 연결합니다(호버만, 포커스 아님). 완전한 제어가 필요하면 컴포넌트는 툴팁 컨텍스트(`useHxTooltip`)를 사용합니다.

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

12개 위치, 컨텍스트 API, `configHxTooltip` 기본값은 [Tooltip](/components/tooltip)을 참고하세요.

---

## 스타일링 관례

컴포넌트는 스타일링에 `data-*` 속성을 사용합니다 — CSS-in-JS 없음. 모든 디자인 토큰은 `src/styles/variables/`에 있으며 범주별로 분할되고 `variables/index.css`로 집계됩니다. 컴포넌트 스타일은 `src/styles/common/`의 공유 규칙과 `src/styles/components/<name>/`의 컴포넌트별 모듈로 구성됩니다. 각 모듈은 공유 규칙이 소비하는 스타일링 슬롯 변수(`--hx-*-this` / `--hx-*-this-default`)를 설정하므로 부모나 소비자는 내부를 다시 스타일링하는 대신 슬롯 하나를 설정하여 컴포넌트의 한 측면을 재정의합니다.

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

`HxColor`, `HxSize`, `HxDirection` 등의 값은 CSS 사용자 지정 속성에 직접 매핑되는 문자열 리터럴 유니온입니다.

### 캐스케이드 레이어

모든 스타일시트는 `hx` 캐스케이드 레이어로 가져옵니다. `src/styles/index.css`가 각 파일을 `layer(hx)`로 가져오고, 빌드된 `hx-components.css`는 단일 `@layer hx { ... }` 블록으로 제공됩니다. 따라서 레이어가 없는 애플리케이션 스타일은 선택자 특이도와 무관하게 항상 hx 스타일을 이깁니다. 컴포넌트 규칙을 재정의하는 데 `!important`나 더 강한 선택자가 필요 없습니다.

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

디자인 토큰도 같은 규칙을 따릅니다. 레이어 없는 CSS에서 토큰을 선언하면 hx 기본값을 재정의합니다. 컴포넌트 글꼴 토큰(`--hx-button-font-family`, `--hx-input-font-family`, ...)은 `--hx-font-family`를 기본값으로 하며 각 `font-family` 선언은 토큰을 전체 글꼴 스택으로 소비합니다. 따라서 토큰을 재정의할 때 `system-ui` 같은 제네릭 패밀리를 값에 포함하세요.

### 전역 리셋

라이브러리는 자신이 소유한 것만 리셋합니다. `box-sizing: border-box`와 `div { position: relative }`는 `[data-hx-root]`와 `[data-hx-portal-root]` 트리로 범위가 지정되므로 호스트 페이지는 자체 박스 모델을 유지합니다.

`html`과 `body` 리셋은 `data-hx-reset-styles` 속성으로 구동됩니다:

| 요소 | 속성 | 전환 주체 |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | `HxRoot` prop `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | `HxRoot` prop `resetBodyStyles` |

둘 다 기본값이 `true`입니다. 프로바이더별 또는 전역으로 옵트아웃하세요:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## 네이티브 DOM 이벤트 전달

모든 컴포넌트는 네이티브 DOM 이벤트를 기본 HTML 요소로 전달합니다. 내부적으로 소비되지 않는 이벤트는 통과됩니다. 요소 유형별 지원 이벤트 범주:

| 요소 | 이벤트 |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | 위의 모든 것 + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | `<input>`과 동일 |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | 모든 표준 SVG 포인터/포커스 이벤트 |

---

## 일시적 마비

짧은 작업 동안 컨트롤을 잠그는 의도적으로 이상한 속성 이름:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

현재 `HxSelect`만 이를 존중합니다. 속성이 있는 동안 select 입력은 포인터 활성화, 키보드 활성화, 지우기 버튼을 무시하므로 드롭다운을 열 수 없습니다. 시각적 `disabled` 상태가 아닙니다 — 컨트롤은 외관과 포커스를 유지합니다 — 그리고 진입점만 보호합니다. 이미 열린 팝업은 범위 밖입니다.

`HxPagination`은 페이지 또는 페이지 크기 요청이 진행 중일 때 두 select 모두에 속성을 설정하여 select가 두 번째 요청을 시작할 수 없게 합니다. `$disabled` 상태를 변경하지 않고 컨트롤을 잠가야 할 때만 사용하세요. 일반적인 비활성화는 여전히 `$disabled`를 사용해야 합니다.

---

## 선택 옵션

옵션 시스템(`HxSelectOptions`)은 `HxSelect`, `HxMSelect`, `HxMCheckbox`, `HxMRadio`가 공유합니다.

### HxSelectOption

```ts
interface HxSelectOption<V = any, T extends object = object> {
  value: V;
  label: ReactNode;
  selectedLabel?: ReactNode;          // label shown after selection
  $visible?: VisiblePropValue<T>;     // boolean, function, or monitor — same forms as $visible; invisible options don't render
  $disabled?: DisabledPropValue<T>;   // boolean, function, or monitor — same forms as $disabled
}
```

`disabled` 필드와 개방형 인덱스 시그니처는 없습니다.

### HxSelectOptions (유니온 타입)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

함수 형식은 검색 문자열이 **아닌** 모델과 컨텍스트를 받습니다. 옵션이 로드되면 필터링은 레이블에 대한 클라이언트 측입니다. 필터를 변경해도 다시 쿼리하지 않습니다.

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

이 소비자들이 공유하는 관련 props: `optionsDependsOn`(지정한 경로가 변경되면 새로 고침) 및 `onOptionsChange`(`'none' | 'clear' | (options) => HxSelectOption | undefined`, 기본값 `'clear'`).
