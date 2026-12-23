# Checkbox

## 기본 사용법

모델 필드에 바인딩된 단일 체크박스입니다. 값은 구성 가능한 값 쌍과 일치 비교됩니다.

`HxWithCheckCheckbox`는 검증을 추가합니다([WithCheck](/components/with-check) 참고).

```tsx
// Boolean toggle (checked=true, unchecked=false)
<HxCheckbox $model={form} $field="agreed" text="I agree to the terms" />

// Custom value pair
<HxCheckbox $model={form} $field="status" values={['active', 'inactive']} text="Active" />

// Custom checked test as the 3rd element
<HxCheckbox
  $model={form}
  $field="selectAll"
  values={[true, false, (modelValue) => isPartialSelection(modelValue)]}
  text="Select All"
/>
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | 첫 번째 값 = 체크됨, 두 번째 = 체크 해제됨. 선택적 세 번째 요소 `(modelValue) => boolean`은 모델 값이 처음 두 값과 모두 다를 때만 호출됩니다 |
| `text` | `ReactNode` | — | 체크박스 옆에 표시되는 레이블 텍스트 |
| `enterToSwitchValue` | `boolean` | `false` | Enter 키로 값 전환 |
| `spaceToSwitchValue` | `boolean` | `true` | Space 키로 값 전환 |

## 렌더링 및 이벤트

컨트롤은 네이티브 `<input>`이 아닌 ARIA `<span role="checkbox">`로 렌더링됩니다. 토글은 `ERO.setValue`를 호출하고 다시 렌더링합니다. 따라서 네이티브 `change` 이벤트가 발생하지 않으므로 `$model` / `$field` 또는 루트의 `onClick`을 통해 반응하세요.

`$disabled`는 클릭과 키보드를 차단하고 컨트롤을 탭 순서에서 제거합니다. `$visible`은 `HxEditSingleFieldProps`를 통해 사용할 수 있습니다.

모든 표준 `<div>` 이벤트가 전달됩니다. 자주 사용되는 것: `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onClick`, `onMouseEnter`, `onMouseLeave`.

## 전역 설정

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## 사용자 지정 값 쌍

## 검증 포함

검증은 변경 시 실행됩니다. 상자를 선택 해제하세요.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({status: 'active'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="status" values={['active', 'inactive']} text="Active"/>
		<HxCheckbox $model={model} $field="status" values={['inactive', 'active']} text="Inactive"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true, subscribed: false});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="agreed" text="I agree to the terms"/>
		<HxCheckbox $model={model} $field="subscribed" text="Subscribe to updates"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckCheckbox
			$model={model}
			$field="agreed"
			text="I agree to the terms"
			$check={{handle: (_event, m) => (m as {agreed?: boolean}).agreed ? void 0 : 'Please accept the terms'}}
		/>
	</div>
);
```
