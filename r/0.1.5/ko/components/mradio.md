# MRadio

## 기본 사용법

단일 선택 라디오 버튼 그룹입니다. 옵션 소스에서 라디오 버튼 목록을 렌더링합니다.

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
/>
```

## Props

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 반응형 모델 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 모델 필드 경로 |
| `options` | `HxSelectOptions<T>` | — | 옵션 소스 ([공통](/components/common#select-options) 참고) |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | 지정한 경로가 변경되면 옵션 다시 로드 |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | 옵션이 변경될 때 현재 값을 어떻게 처리할지 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | 레이아웃 방향 |
| `lanes` | `number` | — | 그리드 컬럼 수, 1–10 (`dir-x` 레이아웃용이며 세로 방향일 때는 무시됨) |
| `gapX` | size token | — | 옵션 간 가로 간격 |
| `gapY` | size token | — | 옵션 간 세로 간격 |
| `enterToSwitchValue` | `boolean` | `false` | Enter 키로 전환 |
| `spaceToSwitchValue` | `boolean` | `true` | Space 키로 전환 |
| `$disabled` | `DisabledPropValue<T>` | — | 전체 그룹 비활성화 |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | 로딩 상태 텍스트 |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | 옵션 없음 텍스트 |

`option.$disabled`는 개별 옵션을 비활성화합니다. 선택 동등성 검사는 엄격한 `===`입니다. `toModel` / `fromModel`은 없으며, 그룹 `allowUnchecked`도 없습니다. 선택된 옵션을 클릭해도 선택이 해제되지 않습니다.

## 키보드 탐색

그룹 수준의 화살표 탐색은 없습니다. 각 옵션은 자체 탭 정지점이며, Enter/Space로 포커스된 옵션을 선택합니다.

## 렌더링

각 옵션은 네이티브 input이 아닌 ARIA `<span role="radio">`로 렌더링됩니다. 개별 이벤트 리스너는 거의 필요하지 않습니다. 선택은 `$model`/`$field` 바인딩으로 처리됩니다.

## 전역 설정

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue`는 라디오 기본값에서 옵션별로 확인됩니다. `configHxMRadio`가 아닌 `configHxRadio`로 구성하세요. 미리 감싼 `HxWithCheckMRadio` 변형이 있습니다([WithCheck](/components/with-check) 참고).

## 참고

- [HxMCheckbox](/components/mcheckbox) — 다중 선택 변형
- [HxRadio](/components/radio) — 단일 라디오 버튼

## 세로 레이아웃

## 검증 포함

검증은 변경 시 실행됩니다. Large를 선택하세요.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```
