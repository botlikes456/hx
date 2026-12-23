# Select

## 기본 사용법

선택적 필터링, 정렬, 지우기를 지원하는 드롭다운 선택입니다. 위치 지정을 위해 내부적으로 `HxPopup`을 사용합니다.

`HxWithCheckSelect`는 검증을 추가합니다([WithCheck](/components/with-check) 참고).

긴 선택 레이블은 말줄임표로 잘립니다(한 줄).

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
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
| `clearable` | `boolean` | — | 값을 초기화하는 지우기/X 버튼 표시; Delete(Mac에서는 Backspace)도 활성화 |
| `filter` | `boolean \| undefined` | — | 필터 입력 표시. 생략하면 옵션 수가 `filterWhenOptionExceed`에 도달할 때 나타남; `false`는 비활성화 |
| `sort` | `boolean` | — | 옵션을 레이블 알파벳순으로 정렬 |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | 선택된 옵션으로 닫힌 컨트롤의 레이블 렌더링(옵션 자체의 `selectedLabel` 필드가 여전히 우선) |
| `placeholder` | `boolean` | `true` | 선택이 없을 때 자리 표시자 텍스트 표시 여부 |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | 자리 표시자 텍스트 또는 i18n 키 |
| `downIcon` | `ReactNode` | — | 사용자 지정 드롭다운 아이콘 |
| `showSelectedOnPopupOpen` | `boolean` | `true` | 열 때 현재 선택으로 스크롤 / 하이라이트 |
| `filterWhenOptionExceed` | `number` | `8` | 옵션 수가 이 값 **>=**일 때 필터 자동 활성화(설정은 최소 8로 클램프) |
| `minPopupWidth` | `number` | — | 최소 팝업 너비(px) |
| `maxPopupHeight` | `number` | `258` | 최대 팝업 높이(px); 설정은 최소 200으로 클램프 |
| `sameWidthAtMinimum` | `boolean` | `true` | 팝업이 트리거보다 최소한 넓음 |
| `enterToOpenPopup` | `boolean` | `false` | 닫힌 상태에서 Enter로 팝업 열기 |
| `spaceToOpenPopup` | `boolean` | `true` | 닫힌 상태에서 Space로 팝업 열기 |
| `popupPosition` | `'top' \| 'bottom'` | — | 자동 감지 대신 팝업을 트리거 아래 / 위로 강제 |
| `popupAlignTo` | `'left' \| 'right'` | — | 트리거와의 가로 정렬을 강제; 논리적이므로 RTL에서 미러링됨 |
| `zIndex` | `number` | — | 팝업 z-index |
| `gapToEdge` | `number` | — | 팝업과 **뷰포트** 가장자리 사이의 최소 간격(px) |

## 팝업 Props (HxSelectPopup)

| Prop | Type | 기본값 | 설명 |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | 비동기 옵션 로딩 중 레이블 |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | 일치하는 옵션이 없을 때 레이블 |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | 필터 입력 자리 표시자 |

필터링은 로드된 옵션에 대해 클라이언트 측에서 수행되는 대소문자 무시 레이블 부분 문자열 일치입니다. 필터에 입력해도 옵션 소스를 다시 쿼리하지 않습니다. 필터 텍스트는 옵션 변경 후에도 유지됩니다. 새 옵션이 도착하면 텍스트가 유지되고 새 옵션에 다시 적용됩니다. 이후 옵션 로드가 `filterWhenOptionExceed` 아래로 줄어들면 필터 입력이 숨겨지고 텍스트가 지워지며 숨겨진 옵션이 복원됩니다.

## 키보드 탐색

- **Arrow Up / Down** — 팝업이 닫힌 상태에서는 열고, 열린 상태에서는 하이라이트 이동(대규모 목록에서 리렌더링을 피하기 위해 DOM 속성 조작 사용). 비활성 옵션은 건너뜀
- **Enter** — 하이라이트된 옵션 선택; 팝업이 닫힌 상태에서는 `enterToOpenPopup`이 설정된 경우에만 엶
- **Space** — 팝업이 닫힌 상태에서는 `spaceToOpenPopup`이 설정된 경우 열고, 열린 상태에서는 선택
- **Escape** — 팝업 닫기
- **Delete** / **Backspace (Mac)** — `clearable`일 때 값 지우기
- **Tab** — 포커스 트랩은 없음: 트리거에서 Tab은 필터 입력으로 포커스를 이동하고, 필터에서 Shift+Tab은 트리거로 돌아가며 Tab은 다음 탭 가능 노드로 이동

## 내부 이벤트 시스템

select는 트리거-팝업 통신을 위해 `EventEmitter`를 사용합니다:
- `EvtHxSelect_OptionSelect` — 옵션 클릭/선택됨
- `EvtHxSelect_HoverPreviousOption` — Arrow Up
- `EvtHxSelect_HoverNextOption` — Arrow Down
- `EvtHxSelect_SelectHoverOption` — 하이라이트된 항목에서 Enter
- `EvtHxSelect_ClosePopup` — Escape 또는 외부 클릭
- `EvtHxSelect_GetSelect` — 트리거가 select DOM 노드 요청
- `EvtHxSelect_GetFilterInput` — 트리거가 필터 입력 DOM 노드 요청

## 네이티브 DOM 이벤트

트리거 입력과 팝업은 모든 표준 DOM 이벤트를 전달하지만 실제로는 거의 필요하지 않습니다. 선택은 `$model`/`$field` 바인딩으로 관리되고 키보드 탐색은 내부적으로 처리됩니다. 포커스 상태를 추적해야 하면 `onFocus`/`onBlur`를 사용하세요.

## 전역 설정

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## 비동기 옵션

## 검증 포함

검증은 변경 시 실행됩니다. 국가를 선택한 다음 × 버튼으로 지우세요.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```
