# Radio

## 기본 사용법

모델 필드에 바인딩된 단일 라디오 버튼입니다.

`HxWithCheckRadio`는 검증을 추가합니다([WithCheck](/components/with-check) 참고).

```tsx
<HxRadio $model={form} $field="gender" values={['male', 'female']} text="Male" />

// Allow deselect by clicking the already-checked radio
<HxRadio
  $model={form} $field="option"
  values={['A', undefined]}
  allowUnchecked
  text="Option A"
/>
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | 첫 번째 값 = 체크됨, 두 번째 = 체크 해제됨. 선택적 세 번째 요소 `(modelValue) => boolean`은 모델 값이 처음 두 값과 모두 다를 때만 호출됩니다 |
| `allowUnchecked` | `boolean` | `false` | 이미 체크된 라디오의 선택 해제 허용; 클릭 및 키보드에 적용 |
| `text` | `ReactNode` | — | 라디오 버튼 옆의 레이블 텍스트 |
| `enterToSwitchValue` | `boolean` | `false` | Enter 키로 전환 |
| `spaceToSwitchValue` | `boolean` | `true` | Space 키로 전환 |
| `$visible` | `VisiblePropValue<T>` | `true` | `$disabled`와 동일한 세 가지 형식, `HxEditSingleFieldProps`를 통해 |
| `$disabled` | `DisabledPropValue<T>` | — | 클릭과 키보드를 차단하고 컨트롤을 탭 순서에서 제거 |
| `$change` | `ChangePropValue<T>` | — | 모니터링되는 경로가 변경될 때 `(event, model, context)`로 호출되는 리스너 |

## 렌더링 및 이벤트

컨트롤은 네이티브 `<input>`이 아닌 ARIA `<span role="radio">`로 렌더링됩니다. 토글은 `ERO.setValue`만 호출하고 다시 렌더링하므로 네이티브 `change` 이벤트가 발생하지 않습니다. `$model` / `$field` 또는 루트의 `onClick`을 통해 반응하세요.

## 전역 설정

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## 선택 해제 허용

## 검증 포함

검증은 변경 시 실행됩니다. 체크된 라디오를 다시 클릭하여 선택을 해제하세요.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="option" values={['A', void 0]} allowUnchecked text="Option A"/>
		<HxRadio $model={model} $field="option" values={['B', void 0]} allowUnchecked text="Option B"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({gender: 'male'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="gender" values={['male', void 0]} text="Male"/>
		<HxRadio $model={model} $field="gender" values={['female', void 0]} text="Female"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckRadio
			$model={model}
			$field="option"
			values={['A', void 0]} allowUnchecked text="Choose A"
			$check={{handle: (_event, m) => (m as {option?: string}).option ? void 0 : 'An option is required'}}
		/>
	</div>
);
```
