# MSelect

## 기본 사용법

단일 [Select](/components/select)를 기반으로 한 다중 선택 드롭다운입니다. 동일한 팝업, 필터, 키보드 동작에 다중 선택 의미 체계를 제공합니다. 모델 값은 선택된 옵션 값의 배열이고, 팝업에서 선택이 토글되며, 선택된 옵션은 입력에서 제거 가능한 배지로 렌더링됩니다.

`HxWithCheckMSelect`는 검증을 추가합니다([WithCheck](/components/with-check) 참고).

모델 값은 `toModel`/`fromModel` 변환기를 통해 어떤 형태든 될 수 있습니다. 변환기가 없으면 필드는 일반 선택 배열을 담습니다. 빈 선택은 모델에 `(void 0)`을 기록합니다.

컴팩트 모드에서는 선택된 옵션이 한 줄에 렌더링되고, 넘치는 옵션은 `+N` 배지로 접힙니다. 기본(비컴팩트) 모드에서는 각 선택된 옵션이 제거 버튼이 있는 배지로 렌더링됩니다.

**선택 입력**에서 Delete(또는 Mac의 Backspace)는 `clearValue()`를 통해 **모든** 선택을 지웁니다. 이 경로에는 `clearable`이 필요합니다. 개별 **배지**에서는 해당 선택 하나만 제거하며, 배지별 제거 버튼과 배지 수준 Delete / Backspace는 `clearable`과 관계없이 컴포넌트가 `$disabled`가 아니기만 하면 됩니다. 선택된 옵션은 팝업에서 체크 아이콘으로 표시되며, 컴팩트 모드에서는 맨 위로 정렬됩니다(옵션 정렬이 활성화된 경우 각 그룹 내에서 여전히 적용됨).

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## Props

[Select props](/components/select#props)와 같으며, 다음을 더합니다:

`clearable`은 `HxMSelect`에서 기본값이 `true`입니다(단일 select에는 기본값이 없음). 전역 설정은 `configHxMSelect({ clearable: false })`를 사용하세요.

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | 선택된 표시 배열을 모델 값으로 변환 |
| `fromModel` | `(value, context) => Array<any>` | — | 모델 값을 선택된 표시 배열로 변환 |
| `compact` | `boolean` | `false` | 한 줄 렌더링과 오버플로를 `+N` 배지로 접기; 팝업에서 선택된 옵션이 맨 위로 정렬됨 |

또한 지원됩니다(`HxSelect`와 동일한 의미): `downIcon`, `placeholderKey`, `filterPlaceholderKey`, `optionsOnLoadKey`, `noOptionsKey`, `optionsDependsOn`, `onOptionsChange`(기본값 `'clear'`), `enterToOpenPopup`(기본값 `false`), `spaceToOpenPopup`(기본값 `true`), `sameWidthAtMinimum`(기본값 `true`).

`HxMSelect`에는 `maxChecked` prop이 없습니다. 선택 수를 제한하는 것은 `HxMCheckbox`뿐입니다. 팝업은 옵션을 토글하는 동안 열린 상태로 유지되며 옵션은 느슨한 `==`로 비교됩니다.

## 팝업 Props (HxMSelectPopup)

단일 select와 동일한 i18n 키 기본값을 가진 [Select 팝업 props](/components/select#popup-props-hxselectpopup)와 같습니다.

## 키보드 탐색

[Select 키보드 탐색](/components/select#keyboard-navigation)과 같지만 두 가지 차이가 있습니다. 입력에서 Delete / Backspace는 **모든** 선택을 지우고(배지 수준 Delete / Backspace는 해당 배지만 제거), 트리거에서 Tab은 컴팩트 모드이거나 선택된 항목이 없을 때만 필터 입력에 포커스를 맞춥니다. 렌더링된 배지가 있으면 배지가 기본 Tab 순서에 참여합니다.

## 내부 이벤트 시스템

`EvtHxMSelect_*` 이름으로 select의 `EventEmitter`를 미러링합니다:
- `EvtHxMSelect_OptionSelectedChange` — 옵션 클릭/토글됨 (입력이 모델 업데이트)
- `EvtHxMSelect_OptionDeselect` — 배지 제거 버튼으로 옵션 제거됨 (팝업이 활성 표시 지움)
- `EvtHxMSelect_OptionDeselectAll` — 모든 선택 지워짐 (팝업이 모든 활성 표시 지움)
- `EvtHxMSelect_HoverPreviousOption` — Arrow Up
- `EvtHxMSelect_HoverNextOption` — Arrow Down
- `EvtHxMSelect_SelectHoverOption` — 하이라이트된 항목에서 Enter
- `EvtHxMSelect_ClosePopup` — Escape 또는 외부 클릭
- `EvtHxMSelect_GetSelect` — 트리거가 select DOM 노드 요청
- `EvtHxMSelect_GetFilterInput` — 트리거가 필터 입력 DOM 노드 요청

## 전역 설정

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

체인형 설정 API로도 사용 가능: `HxSettings.mSelect({...})`.

## 비동기 옵션

## 검증 포함

검증은 변경 시 실행됩니다. × 버튼으로 선택을 지우세요.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```
