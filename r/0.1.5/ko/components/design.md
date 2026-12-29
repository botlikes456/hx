# 컴포넌트 설계

이 페이지는 `@hxbl/components`가 **코드로 어떻게 설계되었는지** — 모든 컴포넌트 뒤에 반복되는 패턴 — 와 그 패턴이 주는 이점을 다룹니다. 시각적 디자인에 관한 것이 아닙니다(스타일링 토큰은 [Common Concepts](/components/common)를, 참조는 [Data-Attributes](/components/data-attributes)를 참고하세요). 아래 아홉 가지 아이디어를 보면 ~35개 컴포넌트가 위젯 더미가 아닌 하나의 시스템처럼 느껴집니다.

---

## 1. 구성 가능한 Prop 타입 — 하나의 API, 어디서나

컴포넌트는 같은 개념을 두 번 정의하지 않습니다. `src/types/`에서 소규모 공유 인터페이스 집합이 구성됩니다:

- `HxStdProps` = `$visible` + change props; `HxEditProps`는 `$disabled`를 추가; `HxEditSingleFieldProps`는 `$model`/`$field`를 추가.
- 모델을 *가질 수만* 있는 컴포넌트는 props를 인라인으로 선언하는 대신 `HxComponentMightHaveDataProps`(선택적 `$model`) 또는 `HxComponentMightHaveDataSingleFieldProps`(선택적 `$model` + `$field`)를 사용합니다. 레이아웃 컨테이너(box/flex/grid/panel/tabs), label, button, separator, actions, tooltip/toast 통과 props 모두 이를 구성합니다.
- `HxCommonProps<ExDAT, T>`는 너비/높이, 패딩/여백, 테두리, flex 셀, grid 셀 props **그리고** 타입이 지정된 `data-hx-*` 통과 인덱스 시그니처를 묶습니다. 각 컴포넌트는 자신이 소유한 `data-hx-*` 속성을 `Excluded…DataAttrNames` 유니온으로 선언하고 `ExDAT`로 전달하므로, 스스로 기록하는 속성은 공개 props에 포함되지 않습니다.
- 크기 지정은 디자인 토큰에 1:1로 매핑되는 엄격한 토큰 유니온(`HxColor`, `HxSize`, `HxPadding`, `HxBorderRadius`, …)을 사용합니다. 원시 CSS 길이는 이 props가 아닌 `style`을 통해 전달됩니다.

**이점 — 한 번 배우고 어디서나 사용.** `color`, `variant`, `paddingX`, `border`, `$visible`, `$disabled`는 모든 컴포넌트에서 같은 의미입니다. 팀은 prop 표를 다시 읽지 않고 API를 예측하기 시작합니다. 재정의와 추가는 타입이 지정된 `data-hx-*` 인덱스 시그니처에 들어가므로 컴포넌트는 자체 prop 표면을 넓히지 않고도 확장에 열려 있습니다.

## 2. 데이터 속성을 통한 스타일링 — CSS-in-JS 없음

컴포넌트는 일반 DOM을 렌더링하고 `data-hx-*` 속성을 스타일링/상태 표면으로 기록합니다:

```html
<button data-hx-button data-hx-color="danger" data-hx-button-variant="solid" data-hx-disabled="">Delete</button>
```

- 컴포넌트 **타입 마커**(`data-hx-button`, `data-hx-label`, …)는 항상 루트 요소에 있습니다 — CSS가 모든 규칙의 키로 삼는 안정적인 선택자입니다.
- 상태(호버, 활성, 포커스, 비활성, 체크됨, …)도 속성이므로 **CSS가 상태에 네이티브로 반응합니다** — 클래스 이름을 바꾸는 JavaScript 클래스 조작이나 인라인 스타일 diff가 없습니다.
- props에서 속성으로의 매핑은 컴포넌트별 `HxDataPropToAttrValueComputer`에 중앙화되어 있습니다([Utilities](/components/utilities) 참고). `DOMUtils.exposePropsToDOM()`이 컴퓨터를 실행하고 **소비한 props를 제거**(`trimOffKeys`)하여 DOM으로 누출되지 않게 한 다음 나머지를 스프레드합니다. 속성 값은 `($model, context)`의 함수일 수 있으며 정규화됩니다(`true` → `''`, `false`/`null` → 속성 없음).

**이점 — JS 없이 스타일링.** 번들에 CSS-in-JS 런타임도, 모든 상태 변경 시 style 태그 diff도, 애플리케이션 코드의 특이도 추측도 없습니다. 소비자는 `[data-hx-button][data-hx-color="danger"]`를 직접 대상으로 합니다. 상태가 속성에 있으므로 같은 CSS 규칙이 마우스와 키보드 포커스를 모두 다룹니다.

## 3. 슬롯 변수 + 캐스케이드 레이어 — 싸우지 않고 재정의

hx 트리의 모든 요소는 **슬롯 사용자 지정 속성**(`--hx-*-this` / `--hx-*-this-default`)에서 스타일을 파생합니다:

- `src/styles/common/`의 공유 규칙이 슬롯을 소비하고 `src/styles/components/<name>/`의 컴포넌트별 모듈이 슬롯 기본값을 제공합니다.
- 컴포넌트의 한 측면을 재정의하려면 내부를 다시 스타일링하는 대신 **슬롯 하나**(`--hx-button-font-family`, `--hx-bg-color-this-default`, …)를 설정합니다.

모든 hx 스타일시트는 `hx` 캐스케이드 레이어(`@layer hx`)로 가져옵니다. 따라서 레이어가 없는 애플리케이션 CSS는 특이도와 무관하게 **항상 hx 규칙을 이깁니다** — `!important`도 `:where()` 트릭도 필요 없습니다([Common](/components/common#cascade-layer) 참고).

**이점 — 소비자가 기본적으로 이깁니다.** 한 줄짜리 레이어 없는 규칙이 컴포넌트 전체의 모습을 바꿉니다. 라이브러리가 호스트와 싸우지 않게도 합니다. 마크업도 테마도 최종 결정도 당신의 것입니다.

## 4. 유일한 척도로서의 디자인 토큰

모든 간격, 크기, 색상, 타이포그래피는 `src/styles/variables/`의 범주별 토큰 모듈에서 옵니다([Common](/components/common#styling-convention) 참고). prop 유니온이 토큰에 직접 매핑되므로 `paddingX="md"`와 `--hx-padding-x-…`는 같은 언어입니다.

**이점 — 일관된 리듬과 테마 전환.** 스킨을 바꾸는 것은 컴포넌트별 원정이 아닌 토큰 교체이며, 컴포넌트가 임시 픽셀 값으로 표류할 수 없습니다.

## 5. 반응형 바인딩 — `$model` / `$field`

폼 가능 컴포넌트는 `ERO` 반응형 시스템을 통해 읽기/쓰기를 바인딩하며 `$model`은 **자식에게 자동 전파됩니다**(`DOMUtils.interposeToChildren()`). 따라서 최상위 컨테이너에서 한 번 설정하면 됩니다. `$visible` / `$disabled` / `$readonly`는 불리언, 마운트 / 부모 재렌더링 시 평가되는 함수, 또는 감시 경로가 변경될 때 다시 실행되는 `{on, handle}` 모니터를 받습니다. 전달된 이벤트 핸들러는 `(event, model, context)`를 받습니다.

컨테이너의 `$field`가 `null`/`undefined`로 해석되면 `resolveChildModel`이 렌더링 중 해당 슬롯에 `{}`를 기록하여 자식이 쓰기 가능한 모델을 받도록 합니다. 렌더링 중에 발생하므로 쓰기는 조용합니다(`mute-all`).

```ts
const form = reactive<{profile: {name?: string} | null}>({profile: null});
```

```tsx
<HxPanel $model={form} $field="profile">
    <HxInput $field="name"/>
</HxPanel>
```

첫 렌더 시 `form.profile`이 `{}`가 되고, 입력하면 `form.profile.name`에 씁니다. 구체화에 대해 변경 이벤트는 발생하지 않습니다. 슬롯을 지우면(`ERO.setValue(form, 'profile', null)`) 다음 렌더 시 다시 구체화됩니다.

객체만 구체화됩니다 — 런타임에서 숫자 키는 문자열이므로 `[]`를 추론할 수 없습니다. 따라서 `resolveChildModel`은 객체 전용입니다. 현재 Hx 컴포넌트는 객체 `$model`만 전파하며 `HxMCheckbox` 같은 리프 컴포넌트는 배열 **값**을 직접 바인딩합니다. 컨테이너와 서드파티 컴포넌트는 배열 슬롯에 이를 사용하면 안 됩니다. `{}`가 생성됩니다. `HxObject`도 타입 수준에서 배열을 `$model`로 거부합니다.

**이점 — prop 드릴링 없음, 파생 상태 배선 없음.** 큰 폼은 `$model`을 한 번 선언하고 하위 필드는 자체 `$field`를 사용합니다. 데이터에 의존하는 가시성/비활성화는 임시 `useEffect` 상태 동기화가 아닌 `{on, handle}` 모니터로 표현됩니다.

## 6. 렌더 시점에 읽히는 전역 설정

각 컴포넌트 그룹은 `configHx*()` 함수를 노출합니다. 기본값은 모듈 수준에 있으며 **렌더링 시점에 읽히므로**(클로저에 캡처되지 않음) 구성이 전역적으로 즉시 적용됩니다. 명시적 prop이 항상 우선합니다.

**이점 — 라이브러리 수준 기본값, 앱 수준 재정의, 마이그레이션 부담 제로.** 모든 소비자에게 같은 컴포넌트 기본값을 제공하면서도 소비자는 구성 파일을 건드리지 않고 단일 인스턴스를 조정할 수 있습니다.

## 7. 프로바이더 범위 이벤트 버스

팝업, select, datetime-picker, actions, upload는 상태를 공유 루트로 끌어올리거나 모든 계층에 prop 콜백을 강제하는 대신, 프로바이더 범위의 `EventEmitter` 인스턴스(`EvtHx*` 채널 이름)를 통해 내부 트리에서 통신합니다.

**이점 — 결합도 낮은 내부, 선택적 재렌더링.** 열린 팝업은 전체 페이지 트리를 다시 렌더링하지 않고 자식에게 포커스/호버/선택 이벤트를 푸시할 수 있습니다. 전역적인 것이 바뀌지 않았으므로 부모는 조용히 있습니다.

## 8. 안전하게 임베드 가능한 리셋

라이브러리는 자신이 소유한 것만 리셋합니다. `box-sizing`과 `position: relative`는 `[data-hx-root]` / `[data-hx-portal-root]` 하위 트리 안에서만 적용되며, `html`/`body` 리셋은 `data-hx-reset-styles`로 옵트인합니다([Common](/components/common#global-reset) 참고).

**이점 — 호스트 페이지를 깨지 않고 드롭인.** 기존 앱에 hx 컴포넌트를 임베드해도 호스트의 박스 모델을 덮어쓰지 않으며, 캐스케이드 레이어가 hx 스타일이 앱의 스타일보다 우선하지 않도록 유지합니다.

## 9. 키보드와 포인터가 하나의 상태를 공유

포커스 가능한 팝업은 단일 하이라이트로 그리드를 구동합니다. 실제 포커스는 컨테이너에 있고, 셀은 시각적 마크이며, 마우스 호버가 같은 하이라이트에 피드백됩니다(호버 팔로우). [DateTimePicker](/components/date-time-picker#keyboard-navigation) 참고.

**이점 — 거의 공짜로 얻는 접근성 동등성.** 키보드 경로와 마우스 경로는 같은 상태이므로 갈라질 수 없습니다.

---

## 트레이드오프

- **CSS는 API의 일부입니다.** 테마 적용과 재정의는 속성 선택자에 대해 CSS를 작성해야 하며, 폴백할 JS 친화적 `sx` prop은 없습니다.
- **DOM의 속성.** `data-hx-*` 표면은 devtools에 보이고 요소당 몇 바이트를 추가합니다 — 스타일링을 순수 CSS에 유지하는 대가입니다.
- **선택자를 범위에 유지하는 규율.** 컴포넌트가 루트에 타입 마커를 기록하고 소유 속성을 제외 목록에 등록하기로 합의하기 때문에 작동합니다. 그 계약을 깨는 컴포넌트는 조용히 스타일링 이상을 누출합니다.

이를 종합하면 라이브러리 수명에 걸쳐 복리로 쌓이는 속성들입니다: **구성에 의한 일관성, 토큰에 의한 테마, 일반 CSS에 의한 재정의, 단일 모델에 의한 바인딩, 변경된 것만 다시 렌더링하는 내부.**
