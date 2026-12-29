# WithLabel

## 기본 사용법

어떤 반응형 컴포넌트 위에 레이블 행을 배치하는 레이블 HOC입니다. 레이블은 `HxLabel`을 통해 렌더링되므로 `~`로 시작하는 문자열은 i18n 키로 번역됩니다. 선택적 툴팁이 레이블 옆의 아이콘에 연결됩니다.

---

## HxWithLabel (HOC)

반응형 컴포넌트를 레이블 행으로 감쌉니다. 첫 번째 행에는 `$label`과 툴팁 아이콘이 있고, 두 번째 행에는 감싼 컴포넌트가 있습니다. 래퍼는 세로 flex 컨테이너이며 감싼 컴포넌트는 전체 너비를 차지합니다. HOC는 `$visible`, `$disabled`, `$readonly`를 해석하여 해석된 불리언을 감싼 컴포넌트에 전달하며, 레이아웃 props(`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`)는 직접 소비하여 래퍼 `<div data-hx-with-label-box="">`에 기록합니다.

```tsx
import { HxWithLabel, HxInput } from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);

<LabeledInput
  $model={form}
  $field="email"
  $label="Email"
  $labelTooltip={{ content: 'This field is required' }}
  placeholder="you@example.com"
/>
```

### Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$label` | `ReactNode` | — | `HxLabel`을 통해 렌더링되는 레이블 콘텐츠. i18n 키에는 `~` 접두사 사용 |
| `$labelTooltip` | `HxWithLabelTooltipProps` | — | 레이블 아이콘에 표시할 툴팁. 생략하면 아이콘 숨김 |
| `$domLabelBox` | HTML 속성 | — | 래퍼 `<div>`의 추가 속성 |

### `$labelTooltip`

공유 툴팁 옵션(`content`, `position`, `zIndex`, `showDelay`, `hideDelay`)에 `icon` 필드를 추가하여 확장합니다. 툴팁은 아이콘에만 연결됩니다.

| `icon` | 렌더링되는 아이콘 | 색상 |
|--------|---------------|-------|
| `'required'` (기본값) | `Asterisk` | `danger` |
| `'info'` | `Info` | `info` |
| `'question'` | `Question` | `primary` |
| 임의의 `ReactNode` | 그대로 렌더링 | — |

`info`와 `question`은 원형 실루엣이 레이블 텍스트에 너무 가깝지 않도록 추가 인라인 시작 여백을 받습니다.

### 데이터 속성

| 속성 | 사용법 |
|-----------|-------|
| `data-hx-with-label-box` | 래퍼 `<div>`; 레이아웃 props와 래퍼 HTML props를 받음 |
| `data-hx-with-label-row` | 레이블과 아이콘을 담는 첫 번째 행 `<div>` |
| `data-hx-with-label-text` | 레이블 `HxLabel` span |
| `data-hx-with-label-icon` | 아이콘 `HxLabel` span |
| `data-hx-with-label-icon-kind` | 사전 설정 아이콘 종류: `required` / `info` / `question`; 사용자 지정 아이콘에는 없음 |

---

## 레이블이 있는 컴포넌트 만들기

```tsx
import { HxWithLabel } from '@hxbl/components';

const LabeledSelect = HxWithLabel(HxSelect);
const LabeledTextarea = HxWithLabel(HxTextarea);
```

렌더 함수 안에서 `HxWithLabel`을 호출하기보다 모듈당(또는 `const`당) 감싼 컴포넌트를 하나 유지하여 React가 컴포넌트 identity를 안정적으로 유지하도록 하세요.


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithLabel} from '@hxbl/components';

const LabeledInput = HxWithLabel(HxInput);
const model = ERO.reactive({email: '', nickname: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 16, width: 280}}>
		<LabeledInput
			$model={model}
			$field="email"
			$label="Email"
			$labelTooltip={{content: 'This field is required'}}
			placeholder="you@example.com"
		/>
		<LabeledInput
			$model={model}
			$field="nickname"
			$label="Nickname"
			$labelTooltip={{content: 'Shown to other users', icon: 'info'}}
			placeholder="Your nickname"
		/>
	</div>
);
```
