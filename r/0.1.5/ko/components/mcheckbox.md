# MCheckbox

## 기본 사용법

다중 선택 체크박스 그룹입니다. 옵션 소스에서 체크박스 목록을 렌더링합니다.

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 (선택된 값의 배열을 담음) |
| `options` | `HxSelectOptions<T>` | — | 옵션 소스 — 정적 배열, 또는 배열 / promise를 반환하는 함수 ([공통](/components/common#select-options) 참고) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | 지정한 경로가 변경되면 옵션 다시 로드 |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | 옵션이 변경될 때 현재 값을 어떻게 처리할지 |
| `toModel` | `(value, context) => any` | — | 체크된 표시 배열을 모델 값으로 변환 |
| `fromModel` | `(value, context) => Array<any>` | — | 모델 값을 체크된 표시 배열로 변환 |
| `maxChecked` | `number` | — | 동시 선택 최대 수. 상한에 도달하면 체크되지 않은 옵션이 비활성화되고 체크된 옵션은 활성 상태 유지 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | 레이아웃 방향 |
| `lanes` | `number` | — | 그리드 컬럼 수, 1–10 (`dir-x` 레이아웃용이며 세로 방향일 때는 무시됨) |
| `gapX` | size token | — | 옵션 간 가로 간격 |
| `gapY` | size token | — | 옵션 간 세로 간격 |
| `enterToSwitchValue` | `boolean` | `false` | Enter 키로 값 전환 |
| `spaceToSwitchValue` | `boolean` | `true` | Space 키로 값 전환 |
| `$disabled` | `DisabledPropValue<T>` | — | 전체 그룹 비활성화 |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | 로딩 상태 텍스트 |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | 옵션 없음 텍스트 |

`option.$disabled`는 개별 옵션을 비활성화합니다. 빈 선택은 `(void 0)`으로 기록되며 선택 동등성은 느슨한 `==`를 사용합니다.

## 키보드 탐색

그룹 수준의 화살표 탐색은 없습니다. 각 옵션은 자체 탭 정지점이며 Enter/Space로 포커스된 옵션을 토글합니다.

## 렌더링

각 옵션은 네이티브 input이 아닌 ARIA `<span role="checkbox">`로 렌더링됩니다. 개별 이벤트 리스너는 거의 필요하지 않습니다. 선택은 `$model`/`$field` 바인딩으로 처리됩니다.

## 전역 설정

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue`는 체크박스 기본값에서 옵션별로 확인됩니다. `configHxMCheckbox`가 아닌 `configHxCheckbox`로 구성하세요. 미리 감싼 `HxWithCheckMCheckbox` 변형이 있습니다([WithCheck](/components/with-check) 참고).

## 참고

- [HxMRadio](/components/mradio) — 단일 선택 라디오 변형
- [HxSelectOptions](/components/common#select-options) — 옵션 타입 참조

## 가로 레인

## 검증 포함

검증은 변경 시 실행됩니다. 모든 옵션을 선택 해제하세요.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```
