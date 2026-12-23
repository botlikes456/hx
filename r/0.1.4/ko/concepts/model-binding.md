# 모델 바인딩

모델은 [`@hxbl/data`](/data/overview)에서 제공되며, 컴포넌트는 `$model`과 `$field` 두 prop을 통해 모델에 바인딩됩니다. 이 페이지에서는 모델이 무엇인지와 모든 컴포넌트가 공유하는 바인딩 규칙을 다룹니다.

## 반응형 모델이란

`reactive()`는 일반 객체를 `Proxy`로 감쌉니다. 읽기와 쓰기는 가로채지고, 중첩 객체는 접근 시 감싸지며, 모든 변경은 이전 값, 새 값, 루트로부터의 경로를 담은 이벤트를 발생시킵니다.

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

루트 객체는 객체여야 합니다. 배열은 루트가 아니라 중첩 속성으로 지원됩니다. 경로는 점 표기법(`user.name`, `items.[0].name`)으로 트리의 주소를 지정하며 값 접근(`ERO.getValue` / `ERO.setValue`)과 구독(`ERO.on`) 모두에 쓰입니다. 전체 데이터 계층 API는 [`@hxbl/data` 개요](/data/overview)를 참고하세요.

## 컴포넌트가 반응형 데이터를 사용하는 방식

### `$model` / `$field` 패턴

폼을 지원하는 모든 컴포넌트는 다음을 받습니다.

- `$model` — 반응형 객체 (`HxObject<T>`).
- `$field` — 그 객체 안의 경로 (`ModelPath<T> | HxDataPath`).

컴포넌트는 `ERO.getValue(model, field)`로 읽고 `ERO.setValue(model, field, value)`로 씁니다. 변경 이벤트를 내보내지 않아야 할 때(예: 입력 디바운스)는 `ERO.setValueSilent()`를 사용합니다.

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### 모델 자동 전파

`$model`은 `DOMUtils.interposeToChildren()`을 통해 자손에게 전파됩니다. 컨테이너에 한 번 선언하면 자식은 `$field`만으로 바인딩할 수 있습니다.

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

조상이 `$model`을 제공하지 않으면 바인딩된 자식은 `undefined`를 받고 필드를 읽을 때 예외를 던집니다. 이는 의도된 것입니다. `$field`는 있지만 모델이 없는 컨트롤은 표시하거나 쓸 값이 없으므로, 빈 입력을 렌더링하는 대신 설정 오류가 즉시 드러납니다. `null`로 해석되는 `$field`는 다릅니다. 컨테이너는 그 자리에 `{}`를 생성하고 자식은 바인딩된 상태로 남습니다.

### 필드 경로 형식

`$field`는 컴포넌트의 `$model`을 기준으로 해석되며 `@hxbl/data`와 같은 표기법을 사용합니다.

| 형식 | 예시 | 의미 |
|------|------|------|
| 점 경로 | `user.name` | `$model` 기준 상대 경로 |
| 점 상대 경로 | `./name`, `../name` | `$model`에서 내려가기 / 올라가기 |
| 절대 경로 | `/user.name` | 반응형 루트 기준; 세그먼트는 여전히 `.` 사용 |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

세 가지 모두 같은 필드에 바인딩됩니다. 와일드카드(`*`)는 이벤트 패턴 전용이며 `$field`에서는 허용되지 않습니다.

### 반응형 상태 Prop

`$visible`, `$disabled`, `$readonly`는 세 가지 형식을 받습니다.

- `boolean` — 상수.
- `(model) => boolean` — 마운트 시와 함수 식별자가 바뀔 때 평가됩니다. 모델이 변경될 때 다시 평가되지 않으므로, 부모 렌더의 수명 동안 정적인 값에 적합합니다.
- `{on, handle, default}` — 모니터. `on`은 모델 경로 또는 경로 배열이며, 그중 하나가 바뀌면 `handle(event, model, context)`가 실행되고, `default`는 초기 값을 제공합니다. `$visible`의 기본값은 `true`이고 `$disabled`와 `$readonly`의 기본값은 `false`입니다.

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

초기 값은 `default`에서 가져오며, 그것을 도출하기 위해 `handle`이 실행되지는 않습니다. 모니터 핸들러는 모델을 읽기 전용으로 취급해야 합니다.

### 세밀한 구독

컴포넌트는 `ERO.on`을 통해 실제로 사용하는 경로를 구독합니다. `useDataMonitor`는 위의 상태 prop을 선언된 경로에 대한 구독으로 변환하고, `visible` / `disabled` / `readonly`가 실제로 바뀔 때 또는 `$change` 핸들러가 다시 그리기를 요청할 때만 `forceUpdate()`를 호출합니다. 값 바인딩은 `$field` 경로를 직접 구독합니다. 예를 들어 `HxLabel`은 바인딩된 경로에 리스너를 등록하므로 외부의 모델 쓰기가 텍스트를 갱신합니다.

따라서 변경은 전체 React 트리가 아니라 그 경로에 바인딩된 컴포넌트만 깨웁니다. 그래서 큰 모델을 많은 컴포넌트가 공유해도 모든 키 입력이 트리 전체 렌더가 되지 않습니다. 대가는 모델이 React 상태가 아니라는 점입니다. 컴포넌트가 구독하지 않는 한 React는 직접 변경을 알아채지 못합니다.
