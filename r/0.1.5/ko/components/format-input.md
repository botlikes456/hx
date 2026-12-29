# FormatInput

## 기본 사용법

숫자, 정수, 날짜, 시간, 날짜-시간을 위한 형식 입력입니다. `HxInputBox(HxFormatInputDispatcher)`로 생성됩니다. `prefix` / `suffix` 배열을 포함한 모든 `HxInputBox` HOC props를 상속합니다.

`HxWithCheckFormatInput`은 검증을 추가합니다([WithCheck](/components/with-check) 참고).

```tsx
// Unsigned grouped integer, max 7 digits
<HxFormatInput $model={form} $field="amount" pattern="@nugd7" />

// Signed decimal, 5 integer + 2 fraction digits
<HxFormatInput $model={form} $field="price" pattern="@nd5f2" />

// Unsigned, grouped, padded to 2 fixed fraction digits
<HxFormatInput $model={form} $field="total" pattern="@nugd7f2x" />

// Date: year/month/day order
<HxFormatInput $model={form} $field="birthDate" pattern="@d/ymd" />

// Date: month/day/year with dash separator
<HxFormatInput $model={form} $field="eventDate" pattern="@d-mdy" />

// DateTime with seconds
<HxFormatInput $model={form} $field="createdAt" pattern="@d/ymd :hns" />

// Time only
<HxFormatInput $model={form} $field="startTime" pattern="@d:hns" />

// Integer bounded by min/max, zero-padded to 2 digits
<HxFormatInput $model={form} $field="hour" pattern="@iu23z" />

// Integer in an all-negative domain
<HxFormatInput $model={form} $field="temp" pattern="@il-100u-10" />

// Show character placeholders on empty (datetime option, not a prop)
<HxFormatInput $model={form} $field="date" pattern="@d/ymd"
                options={{charPlaceholderOnEmpty: true}} />
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | 패턴 문자열 또는 파싱된 패턴 객체 |
| `options` | `HxFormatInputDateTimeOptions` | — | 날짜-시간 전용: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | 포커스 시 모든 텍스트 선택 |
| `emitChangeOnBlur` | `boolean` | `false` | 모델은 각 변경 시 조용히 기록되며, 변경 이벤트는 blur 또는 Enter 시 발생 |
| `emitChangeDelay` | `number` | `150` | `emitChangeOnBlur`가 `false`일 때 변경 이벤트 발생 전 지연; `0`은 동기적으로 발생 |
| `toModel` | `(display, context) => model` | 키트 제공 | 표시 텍스트를 모델 값으로 변환; 각 키트가 자체 변환기를 설치 |
| `fromModel` | `(model, context) => display` | 키트 제공 | 모델 값을 표시 텍스트로 변환; 각 키트가 자체 변환기를 설치 |

또한 모든 `HxInputBox` HOC props: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. 네이티브 `type` 속성은 `"text"`로 고정됩니다.

`forceUseEnFormat`과 `datetimeCharPlaceholderOnEmpty`는 컴포넌트 props가 아닌 **전역 구성 키**입니다. 패턴별 EN 강제에 해당하는 것은 `e` 토큰이며, 인스턴스별 날짜-시간 자리 표시자 플래그는 `options.charPlaceholderOnEmpty`에 있습니다.

인식되지 않는 패턴은 조용히 일반 `HxInput`으로 저하되고 콘솔 오류를 로그합니다.

## 숫자 패턴 구문

고정 순서: `@n[u][g][d{N}][f{N}[x]][e]`. 단독 `@n`도 유효합니다.

| 토큰 | 설명 |
|-------|-------------|
| `u` | 부호 없음 — 앞에 마이너스 없음 |
| `g` | 그룹화 — 천 단위 구분자 |
| `d{N}` | 최대 정수 자릿수 (`d0`은 정수 부분이 `0`이어야 함) |
| `f{N}` | 최대 소수 자릿수 |
| `x` | 고정 표시: **모델 표시**를 최소 `N` 소수 자릿수로 패딩. 추가 모델 소수 자릿수는 보존되며 입력은 여전히 `N`으로 제한됨 |
| `e` | 구분자/그룹화에 `en` 로케일 강제 |

그룹화 및 소수 구분자는 현재 언어를 따릅니다(`333` 서양식 또는 `223` 인도식). `e`는 `en`을 강제합니다. 숫자 포맷팅은 반올림이 아닌 절단입니다. `d` / `f` 제한은 편집 가드이며, 범위를 벗어난 모델 값은 수정 없이 표시됩니다.

예:
- `@nugd7` → 부호 없는 그룹화 정수, 최대 7자리
- `@nd5f2` → 부호 있는 소수, 정수 5자리 + 소수 2자리
- `@nugd7f2x` → 부호 없음, 그룹화, 표시를 소수 2자리로 패딩

`toModel`은 변환이 손실 없으면 `number`를, 그렇지 않으면 정규 문자열을 반환합니다. 잘못된 텍스트는 그대로 통과합니다.

## 정수 패턴 구문

패턴: `@i[l{low}][u{upper}][z]`

일반 정수를 위한 경량 패턴 — 부호 규칙, 그룹화, 소수 없음. 최소 하나의 경계(`l` / `u`)가 필요하며, 단독 `@i`는 저하됩니다.

| 토큰 | 설명 |
|-------|-------------|
| `l{low}` | 허용되는 최소값, 음수 가능. 생략 = `0`, 또는 `u`가 음수일 때 `-Infinity` |
| `u{upper}` | 허용되는 최대값, 음수 가능; 생략 = 무제한 |
| `z` | 표시를 `upper`의 자릿수 폭으로 제로 패딩; `min < 0` 또는 `max`가 무제한이면 무시됨 |

동작 참고:
- 음수 입력은 도메인으로 활성화됩니다. `min < 0`(예: `@il-5u59`)이면 앞의 마이너스를 입력할 수 있습니다.
- 음수 `max`만 있으면(`@iu-10`) 아래쪽이 무제한입니다. 도메인은 `(-∞, -10]`입니다.
- 경계는 문자열로 비교되므로 모든 크기의 값이 정확합니다. `Number.MAX_SAFE_INTEGER`를 넘는 값은 모델에 문자열로 남습니다.

예:
- `@iu23z` → 0-23 시간 입력, 2자리로 패딩
- `@il-100u-10` → 모두 음수인 도메인
- `@iu-10` → -10 미만의 모든 값

## 날짜-시간 패턴 구문

패턴: `@d[/-ymd ][:hns]`. `@d` 뒤의 문자가 표시 순서와 구분자를 정의합니다.

- `y` 연, `m` 월, `d` 일
- `h` 시, `n` 분, `s` 초
- `/`, `-`, `:` 구분자; 공백은 날짜와 시간을 분리

유효한 형식에는 `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns`, 그리고 `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns` 같은 컴팩트 형식이 있습니다. 편집 중에는 `/`, `-`, `:` 대신 `.`이, 공백 대신 `T`가 허용됩니다.

문법 규칙(위반 시 오류를 로그하고 저하):

- 날짜 부분은 인접해야 합니다: `yd`는 유효하지 않습니다.
- 시간 부분은 인접해야 하며 `h < n < s` 순서여야 합니다. `s`는 `n`이 필요합니다.
- 구분자는 해당 그룹에 최소 두 부분이 있어야 합니다.
- `h`와 날짜 부분은 `d`가 필요합니다.
- 시간 없는 분/초는 날짜 부분을 전혀 허용하지 않습니다.
- 공백 구분자는 날짜 그룹과 시간 그룹이 모두 있어야 합니다.

### 날짜-시간 옵션과 모델 값

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel`은 항상 전체 `valueFormat` 문자열을 발생시킵니다. 입력된 패턴에 없는 부분은 `options.defaultValue`에서 오며, 없으면 `0`입니다. 따라서 `@d:hns` 같은 시간 전용 패턴은 `valueFormat`을 설정하지 않는 한 `0000/00/00T14:30:00`을 기록합니다(예: `'h:n:s'`).

**범위 검증은 없습니다**: `2024/13/40`도 허용되어 패딩된 채 통과됩니다. 어떤 키트에도 화살표 키 스텝 컨트롤은 없습니다.

## 기타 동작

- 복사는 먼저 대기 중인 표시 값을 커밋하고(`emitChangeOnBlur`이 켜져 있을 때) 그런 다음 **모델** 값(표시 텍스트 아님)을 클립보드에 쓰고 `preventDefault`를 호출합니다.
- `onDrop` prop을 전달하지 않으면 드롭이 차단됩니다.
- blur 시 표시는 모델에서 다시 파생되며 다르면 재작성됩니다.
- IME 구성이 활성화된 동안 텍스트는 키트 보정 없이 통과하며, 보정된 값은 구성 종료 시 커밋됩니다.
- 그룹화 또는 날짜 구분자를 삭제하면 캐럿을 그 너머로 이동시키는 no-op입니다. Backspace와 Delete는 구분자의 서로 다른 측에 착지합니다.
- 내보내는 상수: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern`, 그리고 숫자/정수/날짜-시간 키트 및 파서 클래스.

## 네이티브 DOM 이벤트

[HxInput](/components/input)과 같은 실무 지침: `onChange` / `onInput`은 사용 가능하지만 보통 중복입니다 — 값 변경은 `$model` / `$field`로 처리됩니다. `onFocus` / `onBlur` / `onKeyDown`이 가장 자주 유용합니다.

## 지연 발생 경합 (알려진 제한)

`emitChangeOnBlur: false`와 양수 `emitChangeDelay`(기본값 150ms)에서는 모델이 키 입력마다 조용히 업데이트되며 변경 이벤트는 지연 후 발생합니다. 그 창 안에서 모델 값이 **외부에서** 변경되면 지연된 이벤트가 오래된 `old` / `new` 값을 가질 수 있습니다.

- **표시**는 영향을 받지 않습니다. 렌더링 중 모델 값에서 파생됩니다.
- 이벤트 페이로드만 오래될 수 있으며, 소비자는 모델을 진실의 원천으로 취급해야 합니다.
- `emitChangeOnBlur: true`에는 이런 경합이 없습니다 — 이벤트는 blur 시 한 번 발생합니다.

## 전역 설정

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat`은 무조건 재할당되므로 이를 생략한 구성 호출은 전달된 값으로 재설정합니다(전체 객체 사용).

## 패턴 키트

내장 키트: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, `HxFormatInputPatternKitsInner`에 등록됩니다. 추상 기본 클래스는 패키지 진입점(barrel)에서 내보내지 않으므로 현재 사용자 지정 키트는 이를 확장하여 작성할 수 없습니다. `HxFormatInputPatternKitsInner.register(builder)`는 `[kit, remainingProps]` 또는 `false`를 반환하는 빌더를 받습니다.

## 고정 소수

## 검증 포함

검증은 변경 시 실행됩니다. `0`을 입력하거나 필드를 지우세요.

## 날짜 패턴

날짜 패턴은 `@d` 접두사를 사용하며 필드 순서와 구분자를 제어합니다. 편집 중에는 `/`, `-`, `:` 대신 `.`이 허용되고 공백 대신 `T`가 사용됩니다.

모델 값은 표시 패턴과 무관하게 `options.valueFormat`(기본값 `y/m/dTh:n:s`)에 유지됩니다 — 위의 `@d-mdy` 필드는 모델에서 `2026/12/09`를 읽어 `12-09-2026`으로 렌더링합니다.

## 정수 키트

정수 패턴은 `@i` 접두사를 사용하며 숫자 키트(`@n`)보다 의도적으로 가볍습니다. 그룹화, 소수, 부호 토큰이 없고 선택적 하한/상한과 제로 패딩만 있습니다. 최소 하나의 경계(`l` 또는 `u`)가 필요하며 단독 `@i`는 저하됩니다. 경계는 문자열로 비교되므로 `Number.MAX_SAFE_INTEGER`를 넘는 값도 정확합니다.

| 패턴 | 의미 |
|---------|---------|
| `@iu23z` | 0–23, 앞에 0을 붙여 표시(`09`) |
| `@il-100u-10` | 모두 음수인 도메인, 부호 입력 가능 |
| `@iu-10` | 아래쪽 무제한, -10까지 |

아래 숫자 키트와 비교하세요: `@nugd7`은 숫자를 그룹화하고 부호가 없으며, `@nd5f2`는 부호와 소수 두 자리를 허용합니다.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({total: 98.5, price: 123.456});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 1234567, price: 123.45, total: 98.5});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
	</div>
);
```


#### Demo: date-patterns

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	ymd: '2026/12/09',
	mdy: '2026/12/09',
	datetime: '2026/12/09T10:30:45'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="@d/ymd"/>
		<HxFormatInput $model={model} $field="ymd" pattern="@d/ymd"/>
		<HxLabel text="@d-mdy"/>
		<HxFormatInput $model={model} $field="mdy" pattern="@d-mdy"/>
		<HxLabel text="@d/ymd :hns"/>
		<HxFormatInput $model={model} $field="datetime" pattern="@d/ymd :hns"/>
	</HxFlex>
);
```


#### Demo: integer-kit

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxFormatInput, HxLabel} from '@hxbl/components';

const model = ERO.reactive({hour: 9, offset: -20, amount: 1234567, price: 123.45});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 300}}>
		<HxLabel text="@iu23z — integer, 0-23, zero padded"/>
		<HxFormatInput $model={model} $field="hour" pattern="@iu23z"/>
		<HxLabel text="@il-100u-10 — integer, negative domain"/>
		<HxFormatInput $model={model} $field="offset" pattern="@il-100u-10"/>
		<HxLabel text="@nugd7 — number, grouped digits"/>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxLabel text="@nd5f2 — number, sign + decimals"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 10});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckFormatInput
			$model={model}
			$field="amount"
			pattern="@nugd7"
			$check={{handle: (_event, m) => ((m as {amount?: number}).amount ?? 0) > 0 ? void 0 : 'Amount must be greater than zero'}}
		/>
	</div>
);
```
