# WithCheck

## 기본 사용법

검증 HOC 및 독립형 메시지 컴포넌트입니다. 반응형 필드 모니터링으로 트리거되는 사용자 지정 `handle` 함수를 통해 모델 데이터를 검증합니다.

---

## HxWithCheck (HOC)

반응형 컴포넌트를 검증으로 감쌉니다. 내부적으로 `ERO.on()`을 통해 필드 변경을 구독하고, 모니터링되는 필드가 변경되면 `handle` 함수를 호출하며, 감싼 컴포넌트 아래에 결과를 오류/경고 메시지로 표시합니다.

두 개의 진입점이 있습니다:

- `HxWithCheckWithSupplyOn(C, options)`는 필수 `options.$supplyOn`을 통해 생성 시점에 모니터 경로를 제공합니다.
- `HxWithCheck(C)`는 props를 통해 인스턴스별로 `$supplyOn`을 제공합니다.

둘 다 있으면 생성 시점의 `options.$supplyOn`이 인스턴스 prop보다 우선합니다.

```tsx
import { HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn supplies the monitor path for rules that omit `on`
const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
  $supplyOn: props => props.$field
});

<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      const v = model.email;
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+$/.test(v)) return 'Invalid email format';
      return undefined;  // pass
    },
  }}
/>
```

`HxWithCheck(C)`에서는 대신 각 인스턴스에 `$supplyOn`을 전달하세요:

```tsx
import { HxWithCheck } from '@hxbl/components';

const ValidatedInput = HxWithCheck(HxInput);

<ValidatedInput
  $model={form}
  $field="email"
  $supplyOn={props => props.$field}
  $check={{ handle: validateEmail }}
/>
```

### Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$check` | `DynamicCheck` | — | 검증 검사(단일 규칙), 아래 DynamicCheck 참고 |
| `$supplyOn` | `(props: P) => string \| string[]` | — | 모니터할 필드 경로를 반환; 자체 `on`을 생략한 검사에 `on`으로 사용됨. `HxWithCheck`에서 사용 가능; 생성 시점 옵션이 우선 |
| `alwaysKeepMessageDOM` | `boolean` | `false` | 레이아웃 이동을 방지하기 위해 메시지 DOM 요소를 항상 렌더링 |
| `$domCheckBox` | HTML attributes | — | 래퍼 `<div>`의 추가 속성 |
| `$domCheckMsg` | HTML attributes | — | 메시지 `<span>`의 추가 속성 |

감싼 컴포넌트의 모든 props도 허용되며 그대로 전달됩니다. HOC는 `$visible`, `$disabled`, `$readonly`를 직접 해석합니다 — 다른 컴포넌트와 동일한 불리언 / 함수 / 모니터 형식(함수 형식은 마운트 / 부모 재렌더링 시 평가되며 모델 변경을 따르지 않고, 모델 기반 변경에는 모니터 형식을 사용) — 그리고 해석된 불리언을 아래로 전달하므로 감싼 컴포넌트와 래퍼 `<div>`의 상태가 항상 일치합니다. 레이아웃 props(`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`)는 감싼 컴포넌트가 아닌 래퍼가 소비하며, 해석된 `data-hx-visible`, `data-hx-disabled`, `data-hx-readonly`도 레이아웃 래퍼 `<div data-hx-with-check-box="">`에 함께 기록되므로 래퍼를 외부에서 스타일링할 수 있습니다. 래퍼는 `$check` 규칙이 선언된 경우에만 `data-hx-with-check=""`도 가집니다.

### DynamicCheck

```ts
interface DynamicCheck<T extends object> {
  on?: string | string[];          // field path(s) to monitor; $supplyOn applies when omitted
  handle: MonitorCheckFunc<T>;     // validation function
  scopes?: string | string[];      // scopes of the manual dispatches that run this rule
}

type MonitorCheckFunc<T> = (
  event: ValueChangedEvent,        // the change event that triggered validation, or the manual one
  model: HxObject<T>,              // the reactive model
  context: HxContext               // component context
) => HxCheckResult;

type HxCheckResult =
  | undefined                      // pass — no error
  | string                         // error message (shown in red)
  | { level: 'warn' | 'error'; message: ReactNode };  // message with level
```

`$check`는 단일 규칙을 받습니다. 같은 필드의 여러 검사는 하나의 `handle` 안에서 실행하고 첫 실패를 반환하세요. 검사가 다른 필드에 의존하면 모두 `on`에 나열하세요.

- **`on`**: 모니터할 모델 필드 경로. 생략하면 HOC는 `$supplyOn`을 사용합니다 — `HxWithCheckWithSupplyOn`의 생성 옵션 또는 `HxWithCheck`의 `$supplyOn` prop(보통 감싼 컴포넌트의 `$field`). 둘 다 없으면 규칙은 값 변경 시 실행되지 않습니다: 경고가 로그되고 [수동으로 디스패치](#manual-check)할 때만 실행됩니다. 미리 구성된 컴포넌트(`HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)`로 생성)만 `$field`를 자동으로 제공합니다.
- **`handle`**: 모니터링되는 필드가 변경될 때와 규칙이 수동으로 디스패치될 때 호출됩니다. 통과하려면 `undefined`, 오류 메시지는 `string`, 경고/오류 레벨 메시지는 `{ level, message }`를 반환하세요(경고=노랑, 오류=빨강).
- **`scopes`**: 규칙을 이 스코프 중 하나를 지정한 수동 디스패치로 제한합니다. 값 변경은 이를 무시합니다. [수동 검사](#manual-check) 참고.

### 일반적인 패턴

```tsx
// Single-field validation (omitting `on` — only works when $supplyOn is provided)
<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      if (!model.email) return 'Required';
      return undefined;
    },
  }}
/>

// Multi-field validation (explicit `on`)
<ValidatedInput
  $model={form}
  $field="confirmPassword"
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
/>

// Several checks on one field: one handle returns the first failure
<ValidatedInput
  $model={form}
  $field="username"
  $check={{
    handle: (event, model) => {
      if (!model.username) return 'Username is required';
      if (model.username.length < 3) return 'At least 3 characters';
      return undefined;
    },
  }}
/>

// Warning-level message (yellow, non-blocking)
$check={{
  handle: (event, model) => {
    if (model.stock < 10) return { level: 'warn', message: 'Low stock' };
    return undefined;
  },
}}
```

### alwaysKeepMessageDOM

`true`이면 메시지 DOM 요소가 항상 존재합니다(오류가 없을 때 빈 텍스트로). 이는 검증 메시지가 나타나고 사라질 때 레이아웃 이동을 방지합니다.

`$check` 규칙이 선언된 경우에만 적용됩니다. non-null `handle`이 없으면 플래그는 효과가 없고 메시지 DOM이 전혀 렌더링되지 않습니다.

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### 수동 검사

검증된 모든 컴포넌트는 프로바이더에 규칙을 등록하므로 한 번의 호출로 모두 실행됩니다(예: 제출 시). `useHxContext().checks.check(callback, options?)`는 등록된 규칙을 실행하고 메시지를 업데이트합니다. 콜백은 객체 하나를 받으며 비동기적으로 호출됩니다. 규칙이 메시지를 반환하면 모든 규칙이 실행되고 메시지가 렌더링된 후 `callback({ hasError: true, errors })`를 호출하고, 아무 규칙도 메시지를 반환하지 않으면 규칙 실행 후 `callback({ hasError: false })`를 호출합니다. `options`는 `scopes`(`$check.scopes`와 같은 형식), 그리고 기본값이 `configHxWithCheckContext`에서 오는 `autofocus`, `ignoreWarn`을 받습니다.

- `hasError`는 하나 이상의 규칙이 메시지를 반환하면 `true`입니다. `warn` 레벨도 포함됩니다.
- `errors`는 규칙이 실행된 순서대로 결과를 나열하며 각각 `{ error, context, el }`: `HxCheckResultWithLevel`, 이를 발생시킨 컴포넌트의 컨텍스트, 메시지의 요소입니다.
- `el`은 메시지로 스크롤하거나 포커스를 맞추는 데만 도움이 됩니다. 메시지 요소가 렌더링되면 그 요소이며, 규칙이 메시지를 렌더링하지 않으면 없습니다.
- `scopes`는 실행할 규칙을 선택합니다. `scopes`가 있는 규칙은 그중 하나를 지정한 디스패치에서만 실행됩니다. `scopes`에 `HxAnyCheckScope`가 있거나 `scopes`가 없는 규칙은 모든 디스패치에서 실행됩니다. `scopes`가 없거나 배열에 `HxAnyCheckScope`가 있는 디스패치는 모든 규칙을 실행합니다.

각 규칙에는 `invokeTimeout`(기본값 100ms, 최소 100)의 호출 예산이 있습니다. 동기적으로 throw하거나 예산 내에 보고하지 않는 규칙은 디스패치를 폐쇄 실패(fail closed)시킵니다. 콜백은 `{ hasError: true, errors: [] }`를 받습니다. `errors`는 부분 목록이 아닌 의도적으로 비어 있으므로 `hasError: true`에 오류가 없는 경우는 "규칙을 평가할 수 없음"으로 취급하세요.

```tsx
const context = useHxContext();

// run every rule, save when none of them returned a message
const onSave = () => {
  context.checks.check(({ hasError }) => {
    if (!hasError) save();
  });
};

// run the rules of the "save" scope, and every rule that runs on every dispatch
context.checks.check(onChecked, { scopes: 'save' });
```

```tsx
// a rule that only the "save" dispatch runs
$check={{ scopes: ['save'], handle: (event, model) => model.agreed ? undefined : 'Confirm the terms' }}
```

규칙은 값이 변경되지 않았으므로 `pathToParent`가 `HxManualCheckField`인 변경 이벤트를 받습니다.

---

## HxCheckMessage

독립형 검증 메시지 — 메시지가 입력과 별도로 표시되어야 하거나 단일 입력에 묶이지 않은 교차 필드 검증에 유용합니다.

```tsx
<HxCheckMessage
  $model={form}
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
  $checkProps={{}}
  $supplyOn={() => ['password', 'confirmPassword']}
/>
```

### Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$check` | `DynamicCheck` | — | 검증 검사(단일 규칙) |
| `$checkProps` | `P` | — | `$supplyOn`으로 전달되는 props |
| `$supplyOn` | `(props: P) => string \| string[]` | — | 모니터할 필드 경로를 반환; 자체 `on`을 지정하지 않은 검사에 `on`으로 사용됨 |
| `alwaysKeepMessageDOM` | `boolean` | `false` | 메시지 DOM 항상 렌더링 |

메시지가 표시되는 동안 요소는 `data-hx-checked="warn"` 또는 `data-hx-checked="error"`를 가집니다.

---

## 사전 구성된 검증 컴포넌트

각각 `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)`로 생성됩니다(textarea 및 upload 변형은 직접 작성한 래퍼). 기본 컴포넌트의 모든 props와 `$check`, `alwaysKeepMessageDOM`, `$domCheckBox`, `$domCheckMsg`를 받습니다:

| 컴포넌트 | 기본 |
|-----------|------|
| `HxWithCheckInput` | `HxInput` |
| `HxWithCheckFormatInput` | `HxFormatInput` |
| `HxWithCheckTextarea` | `HxTextarea` |
| `HxWithCheckSelect` | `HxSelect` |
| `HxWithCheckCheckbox` | `HxCheckbox` |
| `HxWithCheckRadio` | `HxRadio` |
| `HxWithCheckMCheckbox` | `HxMCheckbox` |
| `HxWithCheckMRadio` | `HxMRadio` |
| `HxWithCheckMSelect` | `HxMSelect` |
| `HxWithCheckDateTimePicker` | `HxDateTimePicker` |
| `HxWithCheckTable` | `HxTable` |
| `HxWithCheckUpload` | `HxUpload` |

---

## 사용자 지정 검증 컴포넌트 만들기

```tsx
import { HxWithCheck, HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn (takes precedence over the instance prop)
const ValidatedCustom = HxWithCheckWithSupplyOn(MyComponent, {
  $supplyOn: (props) => props.$field,  // monitors the component's own $field by default
});

// Per-instance $supplyOn through props
const ValidatedCustomPerInstance = HxWithCheck(MyComponent);
<ValidatedCustomPerInstance $supplyOn={(props) => props.$field} />
```

`$supplyOn`이 제공되면 — `HxWithCheckWithSupplyOn`의 생성 옵션 또는 `HxWithCheck`의 인스턴스 prop으로 — `on`을 생략한 모든 `DynamicCheck`가 이를 모니터 경로로 사용합니다. 둘 다 제공되면 생성 옵션이 우선합니다. `HxWithCheckInput`이 이 방식으로 작동합니다 — `on`이 `$field`에서 추론됩니다.

## 전역 설정

```ts
import { configHxWithCheck, configHxWithCheckContext } from '@hxbl/components';
configHxWithCheck({ alwaysKeepMessageDOM: false });
// defaults used by the manual dispatch
configHxWithCheckContext({ autoFocusFirst: true, ignoreWarn: false, invokeTimeout: 100 });
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithCheckWithSupplyOn} from '@hxbl/components';

const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
	$supplyOn: props => props.$field
});
const model = ERO.reactive({email: ''});

export default () => (
	<div style={{width: 240}}>
		<ValidatedInput
			$model={model}
			$field="email"
			placeholder="you@example.com"
			$check={{
				handle: (_event, m) => (m as {email?: string}).email ? void 0 : 'Email is required'
			}}
		/>
	</div>
);
```
